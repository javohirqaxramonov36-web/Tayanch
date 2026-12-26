// Called only by rls-tekshir.sh with its temporary PostgreSQL socket.
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { basename } from 'node:path';

const [psql, socket, port, devPort] = process.argv.slice(2);
assert(/^tayanch-db\.[A-Za-z0-9]+$/.test(basename(socket)));
assert(/^\d+$/.test(port));
const query = `
  set role authenticated;
  select set_config('request.jwt.claims', :'claims', false) as claims \\gset
  with params as (select :'args'::jsonb as a)
  select public.sat_duel(a->>'p_action', a->>'p_code', (a->>'p_index')::int, a->>'p_choice') from params;
`;
function call(player, args) {
  const claims = { sub: '00000000-0000-4000-8000-00000000da0' + player, role: 'authenticated' };
  return new Promise((resolve, reject) => {
    const proc = execFile(psql, [
      '-XAtq', '-h', socket, '-p', port, '-U', 'postgres', '-d', 'tayanch_sinov',
      '-v', 'ON_ERROR_STOP=1', '-v', 'claims=' + JSON.stringify(claims), '-v', 'args=' + JSON.stringify(args),
    ], { timeout: 10000 }, (err, stdout) => err ? reject(err) : resolve(stdout));
    proc.stdin.end(query);
  }).then(raw => JSON.parse(raw));
}

// Multiple tabs from one account must share a single room.
const creates = await Promise.all(Array.from({ length: 4 }, () => call(1, { p_action: 'create' })));
const code = creates[0].code;
assert(code && creates.every(r => r.code === code));
const act = (player, action, index) => call(player, {
  p_action: action, p_code: code, p_index: index, p_choice: action === 'answer' ? 'A' : null,
});
const joins = await Promise.allSettled([act(2, 'join'), act(3, 'join')]);
assert.equal(joins.filter(r => r.status === 'fulfilled').length, 1);
assert.match(joins.find(r => r.status === 'rejected').reason.message, /ERROR:\s+room/);
const pair = [1, joins[0].status === 'fulfilled' ? 2 : 3];
const both = action => Promise.all(pair.map(player => act(player, action)));
await both('ready');
for (let i = 0; i < 3; i++) {
  const [a, b] = await both('state');
  assert.equal(a.count, i);
  assert.equal(b.count, i);
  assert.deepEqual(a.question, b.question);
  assert(a.question && !('answer' in a.question) && !('correct' in a.question));
  const answers = pair.map(player => act(player, 'answer', i));
  if (i === 0) answers.push(act(1, 'answer', i));
  const results = await Promise.allSettled(answers);
  assert.equal(results.filter(r => r.status === 'fulfilled').length, 2);
  if (i === 0) assert.match(results.find(r => r.status === 'rejected').reason.message, /ERROR:\s+stale/);
}
for (const r of await both('state')) {
  assert.equal(r.phase, 'done');
  assert.equal(r.points, 3);
  assert.equal(r.other, 3);
}
await both('leave');
console.log('OK duel: parallel create, two guests, two players, duplicate answer, draw');

if (devPort) {
  assert(Number(devPort) > 0 && Number(devPort) <= 65535);
  const origin = 'http://127.0.0.1:' + Number(devPort);
  const { chromium } = await import('playwright');
  const browser = await chromium.launch(process.env.CHROME_CHANNEL ? { channel: process.env.CHROME_CHANNEL } : {});
  const errors = [];
  try {
    const pages = await Promise.all([1, 2].map(async player => {
      const page = await browser.newPage({
        viewport: { width: player === 1 ? 390 : 1280, height: 860 },
        colorScheme: player === 1 ? 'dark' : 'light', serviceWorkers: 'block',
      });
      page.setDefaultTimeout(8000);
      page.on('pageerror', e => errors.push(e.message));
      let dropped = false;
      await page.exposeFunction('duelRpc', async args => {
        // Also cover a request that never reached the database.
        if (!dropped && player === 2 && args.p_action === 'answer' && args.p_index === 1) {
          dropped = true;
          return { error: { message: 'offline' } };
        }
        const data = await call(player, args);
        // The database accepted the submission but the response did not reach this player.
        if (args.p_action === 'answer' && ((args.p_index === 0 && player === 1) || args.p_index === 2))
          return { error: { message: 'offline' } };
        return { data };
      });
      await page.route('**/*', async route => {
        const req = route.request();
        const url = new URL(req.url());
        if (url.origin !== origin || req.method() !== 'GET') return route.abort();
        if (url.pathname !== '/src/lib/hisob.ts') return route.continue();
        // Keep the project UI and renderer. Substitute only the auth and RPC transport.
        const response = await route.fetch();
        const body = (await response.text())
          .replace(/function hisobMijoz\(\)\s*\{/, m => m + `
            return { auth: { getSession: async () => ({ data: { session: {} } }),
              onAuthStateChange: () => ({ data: { subscription: {} } }) },
              rpc: (name, args) => ({ abortSignal: () => window.duelRpc(args) }) };`)
          .replace(/function hisobQorovul\(\)\s*\{/, m => m + ' return Promise.resolve({ user: {} });');
        await route.fulfill({ response, body });
      });
      await page.goto(origin + '/uz/sat/vosita/duel/', { waitUntil: 'networkidle', timeout: 25000 });
      return page;
    }));
    const [host, guest] = pages;
    const all = fn => Promise.all(pages.map(fn));
    await host.click('#create');
    await host.waitForSelector('#key:visible');
    await guest.fill('#code', await host.innerText('#key'));
    await guest.press('#code', 'Enter');
    await all(p => p.click('#ready'));
    for (let i = 1; i <= 3; i++) {
      await all(p => p.waitForFunction(n => document.querySelector('#stage').textContent === 'Question ' + n + ' of 3', i));
      assert.equal(await host.innerText('#task'), await guest.innerText('#task'));
      await all(async (p, index) => {
        await p.locator('#task [role=radio]').nth(index).click();
        await p.click('#answer');
      });
      if (i === 1) {
        await host.waitForSelector('#retry:visible');
        assert(await host.isDisabled('#answer'));
        await host.click('#retry');
        await guest.reload({ waitUntil: 'networkidle' });
      } else if (i === 2) {
        await guest.waitForSelector('#retry:visible');
        assert(await guest.isDisabled('#answer'));
        await guest.click('#retry');
        await guest.waitForSelector('#answer:enabled');
        assert.equal(await guest.innerText('#stage'), 'Question 2 of 3');
        await guest.click('#answer');
      }
    }
    await all(p => p.waitForSelector('#retry:visible'));
    await all(p => p.reload({ waitUntil: 'networkidle' }));
    await all(p => p.waitForSelector('#again:visible'));
    assert.equal(await host.innerText('#progress'), 'You 3 · Opponent 0');
    assert.equal(await guest.innerText('#progress'), 'You 0 · Opponent 3');
    await host.click('#again');
    await host.waitForSelector('#create:visible');
    await all(p => p.reload({ waitUntil: 'networkidle' }));
    await host.waitForSelector('#create:visible');
    await guest.waitForSelector('#again:visible');
    assert.equal(await guest.innerText('#progress'), 'You 0 · Opponent 3');
    assert.deepEqual(errors, []);
    console.log('OK duel browser: two sessions, interrupted submissions, reload, 3–0, independent dismissal');
  } finally {
    await browser.close();
  }
}
