// Run against a split package built with the local-only public Supabase settings.
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import { chromium } from 'playwright';
import { ieltsKontent } from '../supabase/functions/ielts-kontent/handler.ts';

assert.ok(process.argv[2], 'Pass the split package directory');
const origin = 'http://127.0.0.1:47835';
const target = '/uz/ielts/qollanma/reading/';
const dataPath = '/ielts-mock/fixture.json';
const publicDir = resolve(process.argv[2], 'ochiq');
const privateDir = resolve(process.argv[2], 'xususiy');
const activeEnd = new Date(Date.now() + 3600_000).toISOString();
const expiredEnd = new Date(Date.now() - 3600_000).toISOString();
const matches = { active: { pro: true, ends_at: activeEnd }, free: { pro: false, ends_at: null }, expired: { pro: false, ends_at: expiredEnd } };
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css' };

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url, origin);
    const bearer = req.headers.authorization?.slice('Bearer '.length);
    const entitlement = Object.hasOwn(matches, bearer) ? matches[bearer] : null;
    if (url.pathname === '/rest/v1/rpc/ielts_pro_status') {
      res.writeHead(entitlement ? 200 : 401, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(entitlement));
      return;
    }
    if (url.pathname === '/functions/v1/ielts-kontent') {
      const response = await ieltsKontent(new Request(url, { method: req.method, headers: req.headers }), {
        originlar: [origin],
        huquq: async () => entitlement ? (entitlement.pro ? 'pro' : 'free') : 'anon',
        obyekt: async path => {
          if (path === dataPath.slice(1)) return new Response('{"fixture":true}');
          try { return new Response(await readFile(resolve(privateDir, path))); }
          catch { return new Response(null, { status: 404 }); }
        },
      });
      res.writeHead(response.status, Object.fromEntries(response.headers));
      res.end(Buffer.from(await response.arrayBuffer()));
      return;
    }
    const pathname = decodeURIComponent(url.pathname);
    const file = resolve(publicDir, '.' + pathname + (pathname.endsWith('/') ? 'index.html' : ''));
    if (!file.startsWith(publicDir + sep)) throw new Error('Outside public build');
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404);
    res.end();
  }
});
await new Promise((done, reject) => server.listen(47835, '127.0.0.1', done).once('error', reject));
let browser;
try {
  browser = await chromium.launch();
  assert.equal((await fetch(origin + dataPath)).status, 404);
  assert.equal((await fetch(origin + '/pagefind/pagefind.js')).status, 200);
  for (const [width, theme] of [[390, 'yorug'], [1280, 'qorongi']]) {
    for (const plan of ['guest', 'free', 'expired', 'active']) {
      const context = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: theme === 'qorongi' ? 'dark' : 'light' });
      try {
        await context.addInitScript(({ plan, theme }) => {
          localStorage.setItem('tayanch:mavzu', theme);
          if (plan === 'guest') return;
          localStorage.setItem('tayanch:auth', JSON.stringify({
            access_token: plan, refresh_token: 'local-fixture', expires_at: Math.floor(Date.now() / 1000) + 3600,
            user: { id: '00000000-0000-4000-8000-000000000001', aud: 'authenticated' },
          }));
        }, { plan, theme });
        const page = await context.newPage();
        await page.goto(origin + target);
        if (plan === 'active') {
          await page.waitForFunction(() => !document.querySelector('[data-ielts-darvoza]') && !location.search.includes('__ielts_otish'));
          assert.equal(new URL(page.url()).pathname, target);
          assert.deepEqual(await page.evaluate(async url => (await fetch(url)).json(), dataPath), { fixture: true });
        } else {
          const expected = plan === 'guest' ? 'Sign in to access IELTS.' : 'An active IELTS Pro subscription is required.';
          await page.getByText(expected, { exact: true }).waitFor();
          assert.equal(await page.locator('[data-ielts-darvoza]').count(), 1);
          assert.equal(await page.evaluate(async url => (await fetch(url)).status, dataPath), 404);
        }
        console.log(`IELTS gate: ${width}px ${theme} ${plan} OK`);
      } finally {
        await context.close();
      }
    }
  }
} finally {
  await browser?.close();
  server.close();
}
