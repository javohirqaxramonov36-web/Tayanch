import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';

const page = readFileSync(new URL('../../pages/uz/sat/mashq/sessiya/index.astro', import.meta.url), 'utf8');
const source = page.slice(page.indexOf('  function mahalliyOgoh('), page.indexOf('  function oqiMahalliy('));
const script = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022 } }).outputText;
function fixture() {
  const m = { qoralama: { a: 'B' }, navbat: [{ qid: 'a', javob: 'B' }] };
  const values = new Map([['unrelated', 'keep'], ['tayanch:sat-sessiya:v1:s', '{"old":true}']]);
  const visual = { content: '', hidden: true };
  let announced = '', announcements = 0, fail = true, writes = 0;
  const context = {
    m, id: 's', ekran: 'yuborish',
    MAHALLIY_KALIT: (id: string) => 'tayanch:sat-sessiya:v1:' + id,
    localStorage: { setItem(key: string, value: string) {
      writes++;
      if (fail) throw new Error('synthetic quota failure');
      values.set(key, value);
    } },
    $: (id: string) => id === 'mahalliy-ogoh' ? {
      get textContent() { return visual.content; }, set textContent(v: string) { visual.content = v; },
      get hidden() { return visual.hidden; }, set hidden(v: boolean) { visual.hidden = v; },
    } : { set textContent(v: string) { announced = v; announcements++; } },
  };
  const { save, clear } = runInNewContext(script + '\n({save: saqla, clear: mahalliyOgoh});', context);
  return { m, values, visual, context, save, clear, allow: () => { fail = false; }, deny: () => { fail = true; }, announced: () => announced, announcements: () => announcements, writes: () => writes };
}

test('SAT local write failure keeps latest answers intact in memory, does not assert saved or overwrite prior state', () => {
  const f = fixture();
  const prior = JSON.stringify(f.m);
  assert.equal(f.save(), false);
  assert.equal(f.visual.hidden, false);
  assert.match(f.visual.content, /could not save.*Keep it open until submission succeeds/);
  assert.equal(f.announced(), f.visual.content);
  assert.equal(JSON.stringify(f.m), prior);
  assert.equal(f.values.get('tayanch:sat-sessiya:v1:s'), '{"old":true}');
  assert.equal(f.values.get('unrelated'), 'keep');
  assert.equal(f.writes(), 1);
  assert.equal(f.save(), false);
  assert.equal(f.announcements(), 1, 'periodic retry should not repeat identical warning');
});

test('successful existing save clears warning, preserves exact key/data and a later failure is visible again', () => {
  const f = fixture();
  f.save();
  f.allow();
  assert.equal(f.save(), true);
  assert.equal(f.visual.hidden, true);
  assert.equal(f.visual.content, '');
  assert.equal(f.values.get('tayanch:sat-sessiya:v1:s'), JSON.stringify(f.m));
  assert.equal(f.values.get('unrelated'), 'keep');
  f.deny();
  f.m.qoralama.a = 'C';
  assert.equal(f.save(), false);
  assert.equal(f.visual.hidden, false);
  assert.match(f.visual.content, /could not save/);
  assert.equal(f.announcements(), 3);
  assert.equal(f.writes(), 3);
});

test('confirmed server result clears obsolete local warning, while pending recovery text never claims a local save', () => {
  const f = fixture();
  f.save();
  f.clear(true);
  assert.equal(f.visual.hidden, true);
  f.context.ekran = 'natija';
  assert.equal(f.save(), false);
  assert.equal(f.visual.hidden, true);
  assert.match(page, /if\(e==='natija'\) \{ mahalliyOgoh\(true\);/);
  assert.match(page, /id="mahalliy-elon" class="sr-only" role="status"/);
  assert.match(page, /yozildi \? 'Answer saved locally\./);
  assert.doesNotMatch(page, /Your answers are saved on this device|Your progress is saved\./);
  assert.match(page, /Submission is pending\. Keep this tab open/);
});
