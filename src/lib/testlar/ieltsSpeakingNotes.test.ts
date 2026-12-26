// Execute the topic bank's actual page script with synthetic DOM and storage.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';

const page = readFileSync(new URL('../../pages/uz/ielts/mashq/speaking/mavzular/index.astro', import.meta.url), 'utf8');
const source = page.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(source);
const script = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022 } }).outputText;
const key = 'tayanch:ielts-speaking-mavzular';

class Element extends EventTarget {
  dataset: Record<string, string> = {};
  value = '';
  hidden = false;
  children: Record<string, Element> = {};
  setAttribute() { /* Only note persistence is under test. */ }
  focus() { /* No real DOM in this fixture. */ }
  querySelector(selector: string) { return this.children[selector] ??= new Element(); }
}

interface Holat { v: 1; bajarildi: string[]; eslatma: Record<string, string> }
function fixture(storage = JSON.stringify({v: 1, bajarildi: ['travel'], eslatma: {travel: 'Old note'}})) {
  let storageError: string | undefined;
  const rows = ['travel','study'].map(id => { const row = new Element(); row.dataset.spMavzu = id; return row; });
  const root = new Element();
  const win = Object.assign(new EventTarget(), {setTimeout: () => 1, setInterval: () => 1, clearInterval: () => {}});
  runInNewContext(script, {
    document: {querySelector: () => ({querySelector: (s: string) => root.querySelector(s), querySelectorAll: (s: string) => s === '[data-sp-mavzu]' ? rows : []})},
    window: win, location: {hash: ''}, Date, clearTimeout: () => {},
    localStorage: {getItem: (k: string) => { assert.equal(k,key); return storage; }, setItem: (k: string,v: string) => {assert.equal(k,key); if (storageError) throw new DOMException('Synthetic storage failure',storageError); storage = v;}},
  });
  const note = (i: number) => rows[i].querySelector('[data-eslatma]');
  const edit = (i: number, value: string) => {const el = note(i); el.value = value; el.dispatchEvent(new Event('input'));};
  return {edit, note, failStorage: (name?: string) => {storageError = name;}, pagehide: () => win.dispatchEvent(new Event('pagehide')), saved: (): Holat => JSON.parse(storage), raw: () => storage};
}

test('Speaking note persists even when leaving immediately', () => {
  const f = fixture();
  f.edit(0,'Latest practice note'); f.pagehide();
  assert.equal(f.saved().eslatma.travel,'Latest practice note');
  assert.equal(fixture(f.raw()).note(0).value,'Latest practice note');
  assert.deepEqual(f.saved().bajarildi,['travel']);
});

test('Clearing a note persists immediately', () => {
  const f = fixture(); f.edit(0,'   '); f.pagehide();
  assert.equal(f.saved().eslatma.travel,undefined);
  assert.equal(fixture(f.raw()).note(0).value,'');
});

test('Separate topic notes persist without deferred overwrites', () => {
  const f = fixture(); f.edit(0,'First'); f.edit(1,'Second'); f.edit(0,'Last');
  assert.deepEqual(f.saved().eslatma,{travel:'Last',study:'Second'});
});

test('Speaking note retains the existing 600-character limit', () => {
  const f = fixture(); f.edit(0,'a'.repeat(601));
  assert.equal(f.saved().eslatma.travel.length,600);
});

for (const error of ['SecurityError', 'QuotaExceededError']) {
  test(`Speaking note remains usable after ${error}`, () => {
    const f = fixture(); f.failStorage(error);
    f.edit(0,'In-memory note');
    assert.equal(f.note(0).value,'In-memory note');
    assert.equal(f.saved().eslatma.travel,'Old note');
    f.failStorage(); f.edit(1,'Another topic');
    assert.deepEqual(f.saved().eslatma,{travel:'In-memory note',study:'Another topic'});
  });
}
