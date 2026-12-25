// Execute the actual component script in a synthetic DOM, not a browser layout test.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';

const astro = readFileSync(new URL('../../components/HeaderAmallar.astro', import.meta.url), 'utf8');
const source = astro.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(source);
const script = ts.transpileModule(source, {compilerOptions: {target: ts.ScriptTarget.ES2022}}).outputText;
type Event = {target: FakeNode; key?: string; relatedTarget?: FakeNode; preventDefault: () => void};
class FakeNode {
  children: FakeNode[] = [];
  parentElement: FakeNode | null = null;
  hidden = false;
  attrs = new Map<string,string>();
  listeners = new Map<string, ((e: Event) => void)[]>();
  doc: {activeElement: FakeNode | null};
  constructor(doc: {activeElement: FakeNode | null}) {this.doc = doc;}
  append(...nodes: FakeNode[]) {for (const n of nodes) {n.parentElement = this; this.children.push(n);}}
  contains(n: FakeNode | null): boolean {return n === this || this.children.some(x => x.contains(n));}
  focus() {this.doc.activeElement = this;}
  setAttribute(k: string, v: string) {this.attrs.set(k, v);}
  querySelector() {return this.children[0] ?? null;}
  addEventListener(t: string, f: (e: Event) => void) {this.listeners.set(t, [...(this.listeners.get(t) ?? []), f]);}
  fire(t: string, fields: Partial<Event> = {}) {
    let prevented = false;
    for (const fn of this.listeners.get(t) ?? []) fn({target: this, preventDefault: () => {prevented = true;}, ...fields});
    return prevented;
  }
}
function fixture() {
  const focus = {activeElement: null as FakeNode | null};
  const wrapper = new FakeNode(focus), trigger = new FakeNode(focus), panel = new FakeNode(focus), current = new FakeNode(focus), outside = new FakeNode(focus);
  wrapper.append(trigger, panel); panel.append(current);
  panel.hidden = true; trigger.setAttribute('aria-expanded', 'false');
  const document = Object.assign(new FakeNode(focus), {querySelector: () => trigger, getElementById: () => panel});
  Object.defineProperty(document, 'activeElement', {get: () => focus.activeElement});
  runInNewContext(script, {document, Node: FakeNode});
  const openByKeyboard = () => {
    trigger.focus(); assert.equal(trigger.fire('keydown', {key: 'ArrowDown'}), true);
    assert.equal(panel.hidden, false); assert.equal(trigger.attrs.get('aria-expanded'), 'true');
    assert.equal(focus.activeElement, current);
  };
  const closed = () => {assert.equal(panel.hidden, true); assert.equal(trigger.attrs.get('aria-expanded'), 'false');};
  return {focus, wrapper, trigger, panel, current, outside, document, openByKeyboard, closed};
}
test('current language activation closes disclosure and restores trigger focus', () => {
  const f = fixture(); f.openByKeyboard();
  f.panel.fire('click', {target: f.current}); f.document.fire('click', {target: f.current});
  f.closed(); assert.equal(f.focus.activeElement, f.trigger);
});
test('Escape closes and restores trigger focus', () => {
  const f = fixture(); f.openByKeyboard(); f.document.fire('keydown', {key: 'Escape'});
  f.closed(); assert.equal(f.focus.activeElement, f.trigger);
});
test('Tab out closes without stealing focus from its destination', () => {
  const f = fixture(); f.openByKeyboard(); f.outside.focus();
  f.wrapper.fire('focusout', {target: f.current, relatedTarget: f.outside});
  f.closed(); assert.equal(f.focus.activeElement, f.outside);
});
test('pointer dismissal and toggle do not steal outside focus', () => {
  const f = fixture(); f.outside.focus(); f.trigger.fire('click');
  assert.equal(f.panel.hidden, false);
  f.panel.fire('click', {target: f.current}); f.closed(); assert.equal(f.focus.activeElement, f.outside);
  f.trigger.fire('click'); f.document.fire('click', {target: f.outside});
  f.closed(); assert.equal(f.focus.activeElement, f.outside);
  f.trigger.focus(); f.trigger.fire('click'); f.trigger.fire('click');
  f.closed(); assert.equal(f.focus.activeElement, f.trigger);
});
test('both supported current-language labels include the visible language code and language name', () => {
  assert.ok(astro.includes('EN, current language: English'));
  assert.ok(astro.includes('UZ, joriy til: Oʻzbekcha'));
  assert.ok(astro.includes('aria-label={T.tugma}'));
  assert.ok(astro.includes('disabled={!t.faol}'));
});
