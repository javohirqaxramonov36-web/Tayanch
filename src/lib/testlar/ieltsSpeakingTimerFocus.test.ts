// Run the actual public topic-bank page script with a controlled clock and synthetic DOM.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';

const page = readFileSync(new URL('../../pages/uz/ielts/mashq/speaking/mavzular/index.astro', import.meta.url), 'utf8');
const source = page.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(source);
const script = ts.transpileModule(source, { compilerOptions: { target: ts.ScriptTarget.ES2022 } }).outputText;

function fixture() {
  let active: Element | null = null;
  let now = 0, next = 0;
  const intervals = new Map<number, () => void>();
  class Element extends EventTarget {
    dataset: Record<string,string> = {};
    value = '';
    textContent = '';
    open = true;
    hidden = false;
    children: Record<string,Element> = {};
    setAttribute() {}
    focus() { active = this; }
    querySelector(s: string) {return this.children[s] ??= new Element();}
    contains(el: Element | null): boolean {return el === this || Object.values(this.children).some(x => x.contains(el));}
  }
  const rows = ['a','b'].map(id => {const row = new Element(); row.dataset.spMavzu = id; row.dataset.temaId = 'sample'; row.dataset.matn = id; return row;});
  const root = new Element();
  class FakeDate extends Date {static now() {return now;}}
  const doc = {
    querySelector: () => ({querySelector: (s: string) => root.querySelector(s), querySelectorAll: (s: string) => s === '[data-sp-mavzu]' ? rows : []}),
    get activeElement() {return active;},
  };
  const win = Object.assign(new EventTarget(), {setTimeout: () => 1, setInterval: (fn: () => void) => {intervals.set(++next,fn); return next;}, clearInterval: (id: number) => {intervals.delete(id);}});
  runInNewContext(script,{document: doc,window: win,location:{hash:''},Date: FakeDate,clearTimeout: () => {},localStorage:{getItem: () => null,setItem: () => {}}});
  const prep = (i: number) => rows[i].querySelector('[data-tayyor]');
  const talk = (i: number) => rows[i].querySelector('[data-gapir]');
  const start = (i: number) => {prep(i).focus();prep(i).dispatchEvent(new Event('click'));};
  return {rows,root,prep,talk,start,active: () => active,intervals,advance: (ms: number) => {now += ms;for (const tick of [...intervals.values()]) tick();}};
}

test('Prep completion does not take focus from another topic note', () => {
  const f = fixture();f.start(0);
  const note = f.rows[1].querySelector('[data-eslatma]');note.focus();f.advance(60_000);
  assert.equal(f.active(),note);assert.equal(f.talk(0).hidden,false);assert.equal(f.intervals.size,0);
});

test('Prep completion retains the intended focus handoff when the same row is active and open', () => {
  const f = fixture();f.start(0);f.advance(60_000);
  assert.equal(f.active(),f.talk(0));assert.equal(f.talk(0).hidden,false);
});

test('Collapsed topic completion preserves focus on its summary', () => {
  const f = fixture();f.start(0);
  const row = f.rows[0];row.querySelector('details').open = false;
  const summary = row.querySelector('summary');summary.focus();f.advance(60_000);
  assert.equal(f.active(),summary);assert.equal(f.talk(0).hidden,false);
});

test('Filtered topic completion preserves focus and still completes', () => {
  const f = fixture();f.start(0);f.rows[0].hidden = true;
  f.advance(60_000);
  assert.equal(f.active(),f.prep(0));assert.equal(f.talk(0).hidden,false);assert.equal(f.intervals.size,0);
});

test('Independent topic timers keep their original deadlines and do not move unrelated focus', () => {
  const f = fixture();f.start(0);f.advance(10_000);f.start(1);
  const search = f.root.querySelector('[data-qidiruv]');search.focus();f.advance(50_000);
  assert.equal(f.intervals.size,1);assert.equal(f.talk(0).hidden,false);assert.equal(f.active(),search);
  f.advance(10_000);assert.equal(f.intervals.size,0);assert.equal(f.talk(1).hidden,false);assert.equal(f.active(),search);
});
