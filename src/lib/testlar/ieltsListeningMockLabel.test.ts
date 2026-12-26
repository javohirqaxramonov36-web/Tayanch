import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const page = readFileSync(new URL('../../pages/uz/ielts/mashq/listening/index.astro', import.meta.url), 'utf8');

test('the Listening mock identifies guided practice clearly before Start', () => {
  const note = page.indexOf('id="ls-practice-note"');
  const start = page.indexOf('id="ls-boshla"');
  assert.ok(note > 0 && start > note);
  assert.match(page, /Guided practice: you can pause or replay the audio, but the test timer keeps running/);
  assert.match(page, /official IELTS Listening test, you hear each recording only once/);
  assert.match(page, /id="ls-boshla" aria-describedby="ls-practice-note"/);
});

test('existing native audio controls and save/resume affordances remain present', () => {
  assert.match(page, /<audio id="ls-audio" controls/);
  assert.match(page, /id="ls-davom" hidden>Continue in this tab/);
  assert.match(page, /id="ls-chiqish"[^>]+aria-label="Save and exit"/);
  assert.match(page, /import \{ ishgaTushirListening \}/);
});
