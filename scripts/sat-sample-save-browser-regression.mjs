// Built public SAT sample, local synthetic persistence only. No external connections.
export const SAT_SAMPLE_SAVE_ROUTE = '/uz/sat/mashq/test/';
const WIDTHS = [320, 390, 1280];
const CASES = ['normal-and-skip', 'quota', 'read-denied', 'empty-corrupt', 'malformed-corrupt', 'mixed-and-reset'];
export const SAT_SAMPLE_SAVE_EXPECTED_CHECKS = WIDTHS.length * CASES.length;
const KEY = 'tayanch:sat-javoblar';
const SEED = [{ id: 'synthetic-prev', mavzu: 'Linear equations', bolim: 'Math', sana: 'January 1', javob: 'A', togriJavob: 'B', togri: false }];
const WARN = 'This answer could not be confirmed as saved in this browser.';
const Q = new URLSearchParams({ mavzular: 'Linear equations|Percentages and ratios|Quadratic equations' });
const assert = (value, name) => { if (!value) throw Error(name); };
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const bounded = async (work, ms, label) => {
  let timer;
  try {
    return await Promise.race([work, new Promise((_, reject) => {
      timer = setTimeout(() => reject(Error(label + ' timed out')), ms);
    })]);
  } finally { clearTimeout(timer); }
};

export async function satSampleSaveBrowserRegression(browser, base, axeSource, tags) {
  const parsed = new URL(base);
  assert(/^http:\/\/127\.0\.0\.1:[1-9][0-9]{0,4}\/$/.test(base) && parsed.href === base &&
    parsed.protocol === 'http:' && parsed.hostname === '127.0.0.1' && parsed.port && parsed.pathname === '/' &&
    !parsed.username && !parsed.password && !parsed.search && !parsed.hash, 'exact loopback fixture base required');
  const origin = parsed.origin;
  const expectedURL = new URL(SAT_SAMPLE_SAVE_ROUTE + '?' + Q, origin).href;
  const reports = [];
  for (const width of WIDTHS) {
    const report = { width, passed: [], failures: [], blockedMutation: 0, blockedWebSockets: 0, blockedMedia: 0, pageErrors: 0, fatal: false };
    reports.push(report);
    for (const scenario of CASES) {
      let context, cancelled = false, caseComplete = false;
      const errorsBefore = report.pageErrors;
      try {
        await bounded((async () => {
        const raw = scenario === 'empty-corrupt' ? '' : scenario === 'malformed-corrupt' ? '{broken' : JSON.stringify(SEED);
        const mode = scenario === 'quota' ? 'quota' : scenario === 'read-denied' ? 'read' : 'ok';
        const created = await browser.newContext({ viewport: { width, height: 900 }, serviceWorkers: 'block' });
        if (cancelled) {
          await bounded(created.close(), 3000, 'late context cleanup');
          return;
        }
        context = created;
        context.setDefaultTimeout(6000);
        await context.route('**/*', async route => {
          const request = route.request();
          const method = request.method();
          if (method !== 'GET' && method !== 'HEAD') { report.blockedMutation++; return route.abort(); }
          if (request.resourceType() === 'media') { report.blockedMedia++; return route.abort(); }
          if (new URL(request.url()).origin !== origin) return route.abort();
          return route.continue();
        });
        await context.routeWebSocket('**/*', async ws => { report.blockedWebSockets++; await ws.close(); });
        await context.addInitScript(({ key, raw, mode, origin }) => {
          if (location.origin !== origin || window.top !== window) return;
          const get = Storage.prototype.getItem, set = Storage.prototype.setItem;
          const actualStorage = window.localStorage;
          set.call(actualStorage, key, raw);
          let state = mode, attempts = 0, writes = 0, readFailures = 0;
          Object.defineProperties(window, {
            __sampleFixture: { value: {
              mode: value => { state = value; },
              snapshot: () => ({ raw: get.call(actualStorage, key), attempts, writes, readFailures }),
            } },
          });
          Storage.prototype.getItem = function(name) {
            if (this === actualStorage && name === key && state === 'read') {
              readFailures++; throw new DOMException('Synthetic read denied', 'SecurityError');
            }
            return get.apply(this, arguments);
          };
          Storage.prototype.setItem = function(name, value) {
            if (this !== actualStorage || name !== key) return set.apply(this, arguments);
            attempts++;
            if (state === 'quota') throw new DOMException('Synthetic quota', 'QuotaExceededError');
            const result = set.apply(this, arguments);
            writes++;
            return result;
          };
        }, { key: KEY, raw, mode, origin });
        const page = await context.newPage();
        page.on('pageerror', () => { report.pageErrors++; });
        const response = await page.goto(expectedURL, { waitUntil: 'load' });
        assert(response?.status() === 200 && page.url() === expectedURL, 'exact built sample route');
        await page.waitForFunction(() => document.querySelector('#fokus-progress')?.getAttribute('aria-valuemax') === '3');
        const qs = await page.locator('#savollar-data').evaluate(el => JSON.parse(el.textContent).filter(s =>
          ['Linear equations', 'Percentages and ratios', 'Quadratic equations'].includes(s.mavzu)).map(s => [s.id,s.togri]));
        assert(eq(qs, [['m-chiziqli-2',1],['m-foiz-2',1],['m-kvadrat-2',2]]), 'exact three public sample fixtures');
        const snapshot = () => page.evaluate(() => window.__sampleFixture.snapshot());
        const visible = id => page.locator('#' + id).isVisible();
        const text = id => page.locator('#' + id).textContent();
        const focus = id => page.waitForFunction(id => document.activeElement?.id === id, id);
        const number = n => page.waitForFunction(n => document.querySelector('#savol-raqam')?.textContent === 'Question ' + n, n);
        const check = async (answer, sentence, failed) => {
          const radio = page.locator('input[name="javob"][value="' + answer + '"]');
          await radio.focus();
          await radio.press('Space');
          assert(await radio.isChecked(), 'native keyboard radio selected');
          const button = page.locator('#tekshir');
          assert(await button.isEnabled(), 'Check enabled');
          await button.focus();
          await button.press('Enter');
          await focus('keyingi');
          assert(await visible('izoh') && !(await visible('tekshir')) && !(await visible('otkazish')), 'checked controls');
          assert(await text('izoh-sarlavha') === sentence, 'correctness feedback unchanged');
          assert(await visible('saqlash-xabari') === failed, 'save warning visibility');
          assert(await text('saqlash-xabari') === (failed ? WARN : ''), 'save warning exact');
          const status = page.locator('#izoh-xabar');
          assert(await status.getAttribute('role') === 'status' && await status.getAttribute('aria-atomic') === 'true', 'status semantics');
          assert(await status.textContent() === sentence + (failed ? ' ' + WARN : ''), 'live feedback');
        };
        const go = async (id, n) => {
          const button = page.locator('#' + id);
          await button.focus(); await button.press('Enter');
          if (n) {
            await number(n); await focus('savol');
            assert(!(await visible('saqlash-xabari')) && await text('saqlash-xabari') === '', 'warning cleared');
          } else {
            await focus('tugadi-h'); assert(await visible('tugadi') && !(await visible('mashq')), 'set complete controls');
            assert(await text('fokus-progress-matn') === '3 / 3', 'completion progress');
          }
        };
        const summary = async expected => assert(await text('tugadi-matn') === expected, 'exact score and storage summary');
        const failedCase = !['normal-and-skip','mixed-and-reset'].includes(scenario);
        await number(1);
        await check(1, 'Correct! Answer: B', failedCase);
        if (failedCase) {
          assert((await snapshot()).raw === raw, 'failed write preserves prior raw byte-for-byte');
          await go('keyingi', 2); await go('otkazish', 3); await go('otkazish');
          await summary('You answered 1 of 3 questions correctly. 0 checked answers were saved in this browser. 1 checked answer could not be confirmed as saved.');
          const s = await snapshot();
          assert(s.writes === 0 && s.raw === raw, 'failed/skip history unchanged');
          assert(s.attempts === (scenario === 'quota' ? 1 : 0), 'only quota reaches target write');
          assert(scenario !== 'read-denied' || s.readFailures > 0, 'key read actually denied');
        } else {
          const first = await snapshot();
          const rows = JSON.parse(first.raw);
          assert(first.attempts === 1 && first.writes === 1 && rows.length === 2 && eq(rows[1], SEED[0]) &&
            rows[0].id.startsWith('m-chiziqli-2-') && rows[0].javob === 'B' && rows[0].togriJavob === 'B' && rows[0].togri === true, 'first exact target write');
          await go('keyingi', 2);
          const mixed = scenario === 'mixed-and-reset';
          if (mixed) await page.evaluate(() => window.__sampleFixture.mode('quota'));
          await check(0, 'Not this time. Correct answer: B', mixed);
          await go('keyingi', 3); await go('otkazish');
          await summary('You answered 1 of 3 questions correctly. ' + (mixed
            ? '1 checked answer was saved in this browser. 1 checked answer could not be confirmed as saved.'
            : '2 checked answers were saved in this browser.'));
          const saved = await snapshot();
          assert(saved.attempts === 2 && saved.writes === (mixed ? 1 : 2), 'checked-only write count');
          if (mixed) {
            assert(saved.raw === first.raw, 'mixed failure preserves first write');
            await go('qayta', 1);
            await go('otkazish', 2); await go('otkazish', 3); await go('otkazish');
            await summary('You answered 0 of 3 questions correctly. No answers were checked in this set.');
            assert(eq(await snapshot(), saved), 'restart/all-skip retains raw and write counts');
          } else {
            const final = JSON.parse(saved.raw);
            assert(final.length === 3 && eq(final.slice(1), rows) && final[0].id.startsWith('m-foiz-2-') &&
              final[0].javob === 'A' && final[0].togriJavob === 'B' && final[0].togri === false, 'second exact target write and old history');
          }
        }
        await page.addScriptTag({ content: axeSource });
        const violations = await page.evaluate(async tags => (await axe.run(document, { runOnly: { type: 'tag', values: tags }, resultTypes: ['violations'] })).violations.map(v => v.id), tags);
        assert(violations.length === 0, 'completion dynamic axe: ' + violations.join(','));
        assert(report.blockedMutation === 0 && report.blockedWebSockets === 0 && report.blockedMedia === 0, 'unexpected network mutation, WebSocket or media');
        assert(report.pageErrors === errorsBefore, 'uncaught page error');
        })(), 20000, 'scenario');
        caseComplete = true;
      } catch (error) {
        cancelled = true;
        const message = error instanceof Error ? error.message : String(error);
        if (message === 'scenario timed out') report.fatal = true;
        report.failures.push({ case: scenario, message });
      } finally {
        cancelled = true;
        if (context) {
          try { await bounded(context.close(), 3000, 'context cleanup'); }
          catch { report.fatal = true; report.failures.push({ case: scenario, message: 'context cleanup failed or timed out' }); }
        }
      }
      if (caseComplete && !report.fatal && report.pageErrors === errorsBefore && report.blockedMutation === 0 && report.blockedWebSockets === 0 && report.blockedMedia === 0) report.passed.push(scenario);
      else if (caseComplete && !report.fatal) report.failures.push({ case: scenario, message: 'late runtime/network failure' });
      if (report.fatal) return { expected: SAT_SAMPLE_SAVE_EXPECTED_CHECKS, passed: reports.reduce((n,r) => n + r.passed.length, 0), reports };
    }
  }
  return { expected: SAT_SAMPLE_SAVE_EXPECTED_CHECKS, passed: reports.reduce((n,r) => n + r.passed.length, 0), reports };
}
