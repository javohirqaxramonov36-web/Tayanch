import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import vm from 'node:vm';
const html=readFileSync(new URL('../../pages/uz/loyiha-portfeli/balka/index.astro',import.meta.url),'utf8');const js=readFileSync(new URL('../engineering/beamLab.js',import.meta.url),'utf8');const a=js.indexOf('// Original teaching model'),b=js.indexOf('// END_MODEL');const s=js.slice(a,b);
const c=vm.createContext({});vm.runInContext(s+'\nthis.api={solveBeam,validValue,compareGuess,describe,defaults,fmt};',c);
const {solveBeam,compareGuess,validValue,describe}=c.api;
test('original simple hand calculation 12 kN, 6 m, x=2.1m => A 7.8 and B 4.2',()=>{const r=solveBeam({span:6,load:12,position:35});assert(Math.abs(r.x-2.1)<1e-10);assert(Math.abs(r.RA-7.8)<1e-10);assert(Math.abs(r.RB-4.2)<1e-10);assert.equal(r.greater,'A');assert.equal(r.H,0);});
test('all valid 7161 combinations conserve vertical forces and moments, reactions nonnegative',()=>{let cases=0;for(let span=2;span<=12;span++)for(let load=0;load<=30;load++)for(let position=0;position<=100;position+=5){const r=solveBeam({span,load,position});assert(r);assert(Math.abs(r.force)<1e-10);assert(Math.abs(r.moment)<1e-10);assert(r.RA>=0&&r.RB>=0);cases++;}assert.equal(cases,7161);});
test('center and endpoints and zero load',()=>{const r=(position:number,load=20)=>solveBeam({span:8,load,position});assert.equal(r(0).RA,20);assert.equal(r(0).RB,0);assert.equal(r(100).RA,0);assert.equal(r(100).RB,20);assert.equal(r(50).RA,10);assert.equal(r(50).greater,'equal');assert.equal(r(25,0).greater,'equal');assert.match(describe(r(25,0)),/nol/);});
test('symmetry and proportion',()=>{const a=solveBeam({span:12,load:30,position:15}),b=solveBeam({span:12,load:30,position:85});assert.equal(a.RA,b.RB);assert.equal(a.RB,b.RA);assert.equal(solveBeam({span:2,load:10,position:30}).RB,3);assert.equal(solveBeam({span:12,load:10,position:30}).RB,3);});
test('invalid, nonfinite, out-of-range and off-step values fail closed',()=>{for(const x of [-1,101,NaN,Infinity,1,2.5,'50'])assert.equal(solveBeam({span:5,load:15,position:x}),null);assert.equal(validValue('bogus',5),false);assert.equal(solveBeam({span:0,load:12,position:50}),null);assert.equal(solveBeam({span:6,load:-1,position:50}),null);});
test('prediction correct/incorrect and no guess',()=>{let s={span:8,load:10,position:75};assert.equal(compareGuess(s,'A').correct,false);assert.equal(compareGuess(s,'B').correct,true);assert.equal(compareGuess(s,'unknown'),null);});
test('route script is valid, local, no storage, labels and educational disclaimer',()=>{assert.doesNotThrow(()=>new vm.Script(js));for(const k of ['span','load','position']){assert(html.includes('<label for="beam-'+k+'">'));assert(html.includes('type="range" id="beam-'+k+'"'));assert(html.includes('id="beam-'+k+'-number"'));assert(html.includes('id="beam-'+k+'-output"'));}assert.match(html,/role="status" aria-atomic="true"/);assert.match(html,/Real konstruksiyani loyihalash yoki tekshirish uchun emas/);assert(!/\b(fetch|WebSocket|getUserMedia|localStorage|sessionStorage)\s*[.(]/.test(js));assert.match(html,/\/uz\/loyiha-portfeli\//);const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);assert.equal(ids.length,new Set(ids).size);assert(ids.every(id=>id.startsWith('beam-')));});
function simulateDOM(){
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1].replace(/^beam-/,''));
 class Element {
  id: string; value: string; textContent=''; className='feedback astro-scope'; hidden=false; disabled=false; checked=false; style:Record<string,string>={}; attrs:Record<string,string>={}; events:Record<string,Array<(event:{currentTarget:Element})=>void>>={};
  constructor(id:string,value=''){this.id='beam-'+id;this.value=value;}
  get valueAsNumber(){return this.value.trim()===''?NaN:Number(this.value);}
  setAttribute(k:string,v:unknown){this.attrs[k]=String(v)} removeAttribute(k:string){delete this.attrs[k]}
  addEventListener(k:string,fn:(event:{currentTarget:Element})=>void){(this.events[k]??=[]).push(fn)}
  emit(k:string){for(const f of this.events[k]??[])f({currentTarget:this})}
 }
 const nodes=Object.fromEntries(ids.map(id=>[id,new Element(id)]));
 for(const [id,v] of Object.entries({span:'6',load:'12',position:'35'}))nodes[id].value=nodes[id+'-number'].value=v;
 const radios=['A','B','equal'].map(v=>new Element('guess-'+v,v));
 const context=vm.createContext({document:{getElementById:(id:string)=>nodes[id.replace(/^beam-/,'')],querySelectorAll:()=>radios}});
 vm.runInContext(js,context);
 return {nodes,radios,guess(v:string){radios.forEach(r=>r.checked=r.value===v);radios.find(r=>r.checked)!.emit('change');},input(id:string,v:string){nodes[id].value=String(v);nodes[id].emit('input');},click(id:string){nodes[id].emit('click')}};
}
test('actual UI handlers gate result behind prediction, then display equilibrium and reset on parameter change',()=>{const u=simulateDOM(),n=u.nodes;assert(n.check.disabled);u.guess('A');assert(!n.check.disabled);u.click('check');assert(!n.result.hidden);assert.equal(n.ra.textContent,'7.8 kN');assert.equal(n.rb.textContent,'4.2 kN');assert.match(n.residual.textContent,/0 kN; ΣM_A = 0 kN·m/);assert.match(n.feedback.className,/astro-scope/);u.input('position','100');assert(n.result.hidden);assert(n.check.disabled);assert(u.radios.every(r=>!r.checked));assert.equal(n['position-number'].value,'100');u.guess('B');u.click('check');assert.equal(n.ra.textContent,'0 kN');assert.equal(n.rb.textContent,'12 kN');assert.equal(n['arrow-A'].style.display,'none');u.click('reset');assert(n.result.hidden);assert.equal(n.position.value,'35');assert.equal(n['span-number'].value,'6');assert(n.check.disabled);});
test('actual invalid numeric input disables prediction and keeps last valid diagram, correction restores work',()=>{const u=simulateDOM(),n=u.nodes;const prior=n['model-summary'].textContent;u.input('load-number','');assert(!n['input-error'].hidden);assert(n.prediction.disabled);assert(n.check.disabled);assert.equal(n['model-summary'].textContent,prior);assert.equal(n['load-number'].attrs['aria-invalid'],'true');assert.equal(n['load-number'].attrs['aria-describedby'],'beam-input-error');u.input('load-number','0');assert(n['input-error'].hidden);assert(!n.prediction.disabled);assert.equal(n.load.value,'0');assert.equal(n['load-number'].attrs['aria-invalid'],undefined);u.guess('equal');u.click('check');assert(!n.result.hidden);assert.equal(n.ra.textContent,'0 kN');assert.equal(n.rb.textContent,'0 kN');assert.equal(n['fbd-load'].style.display,'none');});

test('disabled prediction keeps readable colors and no transition on re-enable',()=>{assert.match(html,/button:disabled\{opacity:1;color:var\(--muted\);background:var\(--surface\);border-color:var\(--muted\);cursor:not-allowed\}button\{transition:none\}/);});


test('static ideal-model hand exercise is independent of JavaScript, has correct dimensions and a closed answer disclosure',()=>{
  const section=html.match(/<section class="card" aria-labelledby="beam-hand-title">([\s\S]*?)<\/section>/)?.[1];
  assert(section);
  assert.match(section,/Faqat ideal o‘quv modeli/);
  assert.match(section,/L = 4 m, P = 8 kN, yuk A dan 25%/);
  assert.match(section,/1 kN = 1000 N/);
  assert.match(section,/kN bilan kN·m ni bir-biriga qo‘shib bo‘lmaydi/);
  assert.match(section,/<details>\s*<summary>Javob va muvozanat tekshiruvini ochish<\/summary>/);
  assert.match(section,/x = 1 m.*R_A = 6 kN, R_B = 2 kN/);
  assert.match(section,/6 kN \+ 2 kN − 8 kN = 0 kN/);
  assert.match(section,/2 kN × 4 m − 8 kN × 1 m = 0 kN·m/);
  assert.match(section,/haqiqiy konstruksiyaning xavfsizligini tasdiqlamaydi/);
  assert.match(section,/https:\/\/engineeringstatics\.org\/Chapter_05-free-body-diagrams\.html/);
  assert.match(section,/https:\/\/www\.nist\.gov\/pml\/special-publication-811/);
  const r=solveBeam({span:4,load:8,position:25});
  assert.equal(r.x,1);assert.equal(r.RA,6);assert.equal(r.RB,2);
  assert.equal(r.force,0);assert.equal(r.moment,0);
  assert(html.indexOf('aria-labelledby="beam-hand-title"')>html.indexOf('</section>',html.indexOf('id="beam-result"')));
});
