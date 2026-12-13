// Run against the local Astro dev server. No accounts, microphone or AI access.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const port = Number(process.argv[2] ?? 4321);
assert(Number.isInteger(port) && port > 0 && port <= 65535);
const origin = 'http://127.0.0.1:' + port;
const browser = await chromium.launch(process.env.CHROME_CHANNEL ? { channel: process.env.CHROME_CHANNEL } : {});
try {
  for (const width of [390, 1280]) {
    const p = await browser.newPage({
      viewport: { width, height: 860 }, colorScheme: width === 390 ? 'dark' : 'light', serviceWorkers: 'block',
    });
    p.setDefaultTimeout(5000);
    const errors = [];
    p.on('pageerror', e => errors.push(e.message));
    await p.route('**/*', route => {
      const req = route.request();
      const url = new URL(req.url());
      if (url.origin !== origin || req.method() !== 'GET') return route.abort();
      if (url.pathname === '/src/lib/funksiya.ts') {
        return route.fulfill({ contentType: 'application/javascript', body: `
          export const tokenKirishVaqti = () => null;
          export async function funksiya(name, body, signal) {
            window.calls.push({ name, body });
            if (window.reply === 'wait') return new Promise(resolve => {
              window.finish = resolve;
              signal.onabort = () => { window.cancelled = true; };
            });
            if (window.reply === 'error') throw Error('offline');
            return window.reply;
          }` });
      }
      return route.continue();
    });
    await p.addInitScript(() => {
      window.calls = [];
      window.spoken = [];
      class Voice {
        start() { window.voice = this; }
        stop() { this.onend(); }
        abort() { this.aborted = true; }
      }
      Object.defineProperties(window, {
        SpeechRecognition: { value: location.search.includes('noVoice') ? undefined : Voice },
        webkitSpeechRecognition: { value: undefined },
        speechSynthesis: { value: { cancel() {}, speak(v) { window.spoken.push(v.text); } } },
        SpeechSynthesisUtterance: { value: class { constructor(text) { this.text = text; } } },
      });
    });
    await p.goto(origin + '/uz/ielts/mashq/speaking/', { waitUntil: 'networkidle', timeout: 25000 });
    const summary = p.locator('.coach > summary');
    const answer = p.locator('#speech');
    const consent = p.locator('#consent');
    const send = p.locator('#coach-send');
    const status = p.locator('#coach-status');
    const mic = p.locator('#dictate');
    const setReply = value => p.evaluate(v => { window.reply = v; }, value);
    await summary.press('Enter');
    const initial = await p.innerText('#prompt');
    await p.click('#listen');
    assert.deepEqual(await p.evaluate(() => window.spoken), [initial]);

    await mic.click();
    await p.evaluate(() => window.voice.onerror({ error: 'not-allowed' }));
    assert(await answer.isEditable(), 'Typing must recover even without a subsequent end event');
    await answer.fill('Short sessions help');
    await consent.check();
    await mic.click();
    assert(await send.isDisabled());
    await p.evaluate(() => {
      window.voice.onresult({ results: [[{ transcript: 'me remember.' }]] });
      window.voice.onend();
    });
    const text = 'Short sessions help me remember.';
    assert.equal(await answer.inputValue(), text);
    assert(!await consent.isChecked());
    await consent.check();
    await answer.fill(text + ' I take breaks.');
    assert(await send.isDisabled());
    assert.equal(await p.evaluate(() => window.calls.length), 0);
    await mic.click();
    await summary.click();
    await p.waitForFunction(() => window.voice.aborted);
    await p.evaluate(() => window.voice.onresult({ results: [[{ transcript: 'late' }]] }));
    await summary.click();
    assert.equal(await answer.inputValue(), text + ' I take breaks.');

    const good = { ok: true, data: { feedback: 'Clear example.', question: 'How long is each break?' } };
    await setReply('wait');
    await consent.check();
    await send.click();
    assert(await send.isDisabled());
    await p.click('#coach-reset');
    await p.evaluate(v => window.finish(v), good);
    assert(await p.evaluate(() => window.cancelled));
    assert(await p.isHidden('#review'));
    assert.equal(await answer.inputValue(), '');
    await answer.fill(text);
    for (const [reply, match] of [
      [{ ok: false, status: 401 }, /Sign in/],
      [{ ok: false, status: 429, kod: 'quota_exceeded' }, /daily/],
      [{ ok: true, data: {} }, /unavailable/],
      ['error', /unavailable/],
    ]) {
      await setReply(reply);
      await consent.check();
      await send.click();
      assert.match(await status.innerText(), match);
      assert(await answer.isEditable());
      assert.equal(await answer.inputValue(), text);
      assert(await p.isHidden('#review'));
    }
    await setReply(good);
    await consent.check();
    await send.press('Enter');
    await p.waitForSelector('#feedback');
    assert.deepEqual(await p.evaluate(() => window.calls.at(-1)), {
      name: 'ielts-speaking', body: { consent: true, question: initial, answer: text },
    });
    assert.equal(await p.innerText('#feedback'), good.data.feedback);
    await p.locator('#follow').press('Enter');
    assert.equal(await p.innerText('#prompt'), good.data.question);
    assert.equal(await p.evaluate(() => window.spoken.at(-1)), good.data.question);
    assert.equal(await answer.inputValue(), '');
    assert(!await consent.isChecked());
    assert(!await p.evaluate(t => JSON.stringify([localStorage, sessionStorage]).includes(t), text));
    assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await p.goto(origin + '/uz/ielts/mashq/speaking/?noVoice', { waitUntil: 'networkidle' });
    await summary.press('Enter');
    assert(await mic.isHidden());
    await answer.fill(text);
    await setReply(good);
    await consent.check();
    await send.click();
    await p.waitForSelector('#feedback');
    assert.equal(await p.innerText('#feedback'), good.data.feedback);
    assert.deepEqual(errors, []);
    console.log(width + 'px — voice fallback, consent, cancellation, recovery and follow-up OK');
    await p.close();
  }
} finally {
  await browser.close();
}
