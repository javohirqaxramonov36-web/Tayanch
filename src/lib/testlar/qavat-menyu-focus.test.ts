// Execute the actual Astro component's browser script in a synthetic DOM.
// This is a deterministic event-sequence regression, not browser layout or axe QA.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';

const astro = readFileSync(new URL('../../components/navigator/QavatMenyu.astro', import.meta.url), 'utf8');
const script = astro.match(/<script>([\s\S]*?)<\/script>/)?.[1];
assert.ok(script);
const js = ts.transpileModule(script, { compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.None } }).outputText;

type FakeEvent = { key?: string; target?: FakeNode; relatedTarget?: FakeNode; preventDefault: () => void; defaultPrevented?: boolean };
class FakeNode {
  children: FakeNode[] = [];
  parent: FakeNode | null = null;
  attrs = new Map<string,string>();
  handlers = new Map<string, ((e:FakeEvent)=>void)[]>();
  classes = new Set<string>();
  dataset: Record<string,string> = {};
  classList = { add: (v:string)=>this.classes.add(v), remove: (v:string)=>this.classes.delete(v) };
  doc: {activeElement: FakeNode|null};
  constructor(doc: {activeElement: FakeNode|null}) { this.doc=doc; }
  append(...els:FakeNode[]) {for(const e of els){e.parent=this;this.children.push(e)}}
  contains(el:FakeNode|null):boolean{return this===el||this.children.some(x=>x.contains(el))}
  setAttribute(k:string,v:string){this.attrs.set(k,v)}
  getAttribute(k:string){return this.attrs.get(k)??null}
  addEventListener(type:string,fn:(e:FakeEvent)=>void){const h=this.handlers.get(type)??[];h.push(fn);this.handlers.set(type,h)}
  fire(type:string,event:Partial<FakeEvent>={}){let prevented=false;const e={...event,target:event.target??this,preventDefault:()=>{prevented=true}};for(const h of this.handlers.get(type)??[])h(e);return prevented}
  focus(){this.doc.activeElement=this}
  closest(_selector:string){return this.parent;}
  querySelector(_selector:string){return this.children[0]??null;}
}
function setup(){
  const doc={activeElement:null as FakeNode|null};
  const nav=new FakeNode(doc), pairs=[new FakeNode(doc),new FakeNode(doc)], tabs=[new FakeNode(doc),new FakeNode(doc)], panels=[new FakeNode(doc),new FakeNode(doc)], links=[new FakeNode(doc),new FakeNode(doc)];
  const outside=new FakeNode(doc); nav.append(...pairs);
  for(let i=0;i<2;i++){pairs[i].append(tabs[i],panels[i]);panels[i].append(links[i]);tabs[i].setAttribute('aria-controls',`p${i}`);tabs[i].setAttribute('aria-expanded','false');}
  const callbacks=new Map<number,()=>void>();let timer=0;
  const document=Object.assign(new FakeNode(doc),{
    querySelectorAll:(s:string)=>s==='[data-qm]'?[nav]:[],
    getElementById:(id:string)=>panels[Number(id[1])],
  });
  Object.defineProperty(document,'activeElement',{get:()=>doc.activeElement});
  Object.assign(nav,{querySelectorAll:(s:string)=>s==='[data-qm-tab]'?tabs:[]});
  runInNewContext(js,{
    document, Node:FakeNode, Element:FakeNode, HTMLElement:FakeNode,
    matchMedia:()=>({matches:true}),performance:{now:()=>1000},
    window:{addEventListener:()=>{},setTimeout:(fn:()=>void)=>{callbacks.set(++timer,fn);return timer}},
    clearTimeout:(id:number)=>callbacks.delete(id),
  });
  const flush=()=>{for(const [id,fn] of [...callbacks]){callbacks.delete(id);fn()}};
  const expanded=(i:number)=>tabs[i].getAttribute('aria-expanded')==='true'&&panels[i].classes.has('ochiq');
  return {doc,nav,pairs,tabs,panels,links,outside,flush,expanded};
}
test('keyboard-focused submenu remains open when pointer leaves; Escape still restores trigger',()=>{
 const x=setup();x.tabs[0].focus();assert.equal(x.tabs[0].fire('keydown',{key:'ArrowDown'}),true);assert.equal(x.doc.activeElement,x.links[0]);assert.equal(x.expanded(0),true);
 x.nav.fire('mouseleave');x.flush();assert.equal(x.expanded(0),true,'mouseleave must not hide focused link');
 assert.equal(x.nav.fire('keydown',{key:'Escape'}),true);assert.equal(x.expanded(0),false);assert.equal(x.doc.activeElement,x.tabs[0]);
});
test('hovering adjacent section cannot hide keyboard-focused submenu, explicit click can switch',()=>{
 const x=setup();x.tabs[0].focus();x.tabs[0].fire('keydown',{key:'ArrowDown'});x.pairs[1].fire('mouseenter');assert.equal(x.expanded(0),true);assert.equal(x.expanded(1),false);
 x.tabs[1].focus();x.tabs[1].fire('click');assert.equal(x.expanded(0),false);assert.equal(x.expanded(1),true);
});
test('hover-only submenu still closes on mouseleave and outside focus',()=>{
 const x=setup();x.pairs[0].fire('mouseenter');assert.equal(x.expanded(0),true);x.nav.fire('mouseleave');x.flush();assert.equal(x.expanded(0),false);
 x.tabs[0].focus();x.tabs[0].fire('keydown',{key:'ArrowDown'});x.outside.focus();x.nav.fire('focusout',{relatedTarget:x.outside});assert.equal(x.expanded(0),false);
});
test('focus arriving during pointer dismissal delay protects open submenu',()=>{
 const x=setup();x.pairs[0].fire('mouseenter');x.nav.fire('mouseleave');x.links[0].focus();x.flush();assert.equal(x.expanded(0),true);
});
