import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeSearch,publicResult } from '../publicSearch.ts';

test('Uzbek apostrophe variants and case-preserving query normalization',()=>{
  for(const q of ["o'tish so'zlari",'oʻtish soʻzlari','o‘tish so‘zlari','oʼtish soʼzlari','o’tish so’zlari']) assert.equal(normalizeSearch(q),'otish sozlari');
  assert.equal(normalizeSearch('  VinUniversity  '),'VinUniversity');
});
test('only same-origin public Uzbek results, base-aware; no private paths or unexpected query',()=>{
  const origin='https://tayanchedu.uz';
  assert.equal(publicResult('/uz/sat/',origin,'/'),'/uz/sat/');
  assert.equal(publicResult('/Tayanch/uz/sat/',origin,'/Tayanch/'),'/Tayanch/uz/sat/');
  for(const path of ['https://example.com/uz/sat/','/uz/hisob/','/uz/%68isob/','/uz/HISOB/','/uz/%4coyiha-portfeli/','/uz/COMMUNITY-preview/','/uz/top-admission/admission-tracker/','/uz/community/demo/','/uz/loyiha-portfeli/','/uz/community-preview/','/uz/dizayn-lab/','/uz/qidiruv/','/uz/sat/?x=1','/uz/sat/#q','/unrelated/','javascript:alert(1)'])assert.equal(publicResult(path,origin,'/'),null);
});

test('broken local search bundle leaves visible fallback status and no stale results', async()=>{
  const input={disabled:true,value:'KAIST'}, button={disabled:true};
  const status={hidden:true,textContent:''}, results={children:[{}],replaceChildren(){this.children=[];}};
  let submit: ((ev:{preventDefault:()=>void})=>Promise<void>)|undefined;
  const form={hidden:true,dataset:{bundle:'./missing-pagefind-test-module.mjs',base:'/'},
    querySelector:(tag:string)=>tag==='input'?input:button,
    addEventListener:(_type:string,fn:typeof submit)=>{submit=fn;}};
  const previous=globalThis.document;
  Object.defineProperty(globalThis,'document',{configurable:true,value:{
    querySelector:(selector:string)=>selector==='[data-search-form]'?form:selector==='[data-search-status]'?status:results,
  }});
  try{
    const {startSearch}=await import('../publicSearch.ts');startSearch();
    assert.equal(form.hidden,false);assert.equal(status.hidden,false);assert.equal(input.disabled,false);
    assert.ok(submit);let prevented=false;
    await submit({preventDefault:()=>{prevented=true;}});
    assert.equal(prevented,true);assert.match(status.textContent,/Qidiruv hozir ishlamadi/);
    assert.deepEqual(results.children,[]);
  }finally{if(previous===undefined)Reflect.deleteProperty(globalThis,'document');else Object.defineProperty(globalThis,'document',{configurable:true,value:previous});}
});


type Hit = {data:()=>Promise<unknown>};
const hit=(url:string,title?:unknown):Hit=>({data:async()=>({url,meta:{title}})});
const denied=():Hit=>({data:async()=>{throw Error('synthetic fragment error');}});
const syncThrow=():Hit=>({data:()=>{throw Error('synthetic synchronous fragment error');}});

function searchFixture(){
  class Element {
    textContent=''; href=''; hidden=true; disabled=true; value=''; children:Element[]=[];
    append(...nodes:Element[]){this.children.push(...nodes);}
    replaceChildren(){this.children=[];}
  }
  const input=new Element(),button=new Element(),status=new Element(),results=new Element();
  let submit:((ev:{preventDefault:()=>void})=>Promise<void>)|undefined;
  const form={hidden:true,dataset:{bundle:'./synthetic-pagefind.mjs',base:'/'},
    querySelector:(tag:string)=>tag==='input'?input:button,
    addEventListener:(_type:string,fn:typeof submit)=>{submit=fn;}};
  const old=['document','location'].map(key=>Object.getOwnPropertyDescriptor(globalThis,key));
  Object.defineProperty(globalThis,'document',{configurable:true,value:{
    querySelector:(selector:string)=>selector==='[data-search-form]'?form:selector==='[data-search-status]'?status:results,
    createElement:()=>new Element(),
  }});
  Object.defineProperty(globalThis,'location',{configurable:true,value:{origin:'https://tayanchedu.uz'}});
  return {
    status,results,input,
    async search(q:string){input.value=q;assert.ok(submit);await submit({preventDefault(){}});},
    urls:()=>results.children.map(li=>li.children[0].href),
    titles:()=>results.children.map(li=>li.children[0].textContent),
    restore(){['document','location'].forEach((key,i)=>{if(old[i])Object.defineProperty(globalThis,key,old[i]!);else Reflect.deleteProperty(globalThis,key);});},
  };
}

test('partial results survive rejection, synchronous throw and malformed fragments, never expose private paths or titles',async()=>{
  const f=searchFixture();
  try{
    const {startSearch}=await import('../publicSearch.ts');
    let calls=0,loads=0;
    const initial=[hit('/uz/sat/','SAT'),denied(),hit('/uz/hisob/','DO NOT EXPOSE'),syncThrow(),{data:async()=>null},hit('/uz/ielts/',{not:'a string'}),{data:async()=>({url:123})},hit('https://example.com/uz/sat/','DO NOT EXPOSE'),hit('/uz/eyuf/','EYUF'),hit('/uz/qidiruv/','DO NOT EXPOSE'),hit('/uz/ai-academy/','NOT READ')];
    startSearch(async()=>{
      loads++;
      return {options:async()=>{},search:async()=>({results:initial.map(h=>({data:()=>{calls++;return h.data();}}))})};
    });
    await f.search('course');
    assert.deepEqual(f.urls(),['/uz/sat/','/uz/ielts/','/uz/eyuf/']);
    assert.deepEqual(f.titles(),['SAT','/uz/ielts/','EYUF']);
    assert.equal(calls,10);assert.equal(loads,1);
    assert.match(f.status.textContent,/3 ta ochiq sahifa/);assert.match(f.status.textContent,/Ayrim natijalar yuklanmadi/);
    assert.doesNotMatch(f.status.textContent,/11 ta|DO NOT EXPOSE|NOT READ/);
  }finally{f.restore();}
});

test('zero, all filtered and all failed have distinct truthful status; legitimate retry restores results',async()=>{
  const f=searchFixture();
  try{
    const {startSearch}=await import('../publicSearch.ts');
    let loads=0,query=0;
    const pages:Hit[][]=[[],[hit('/uz/%68isob/','hidden')],[denied(),syncThrow(),{data:async()=>({meta:{title:'no url'}})}],[hit('/uz/sat/','SAT')]];
    startSearch(async()=>{loads++;return {options:async()=>{},search:async()=>({results:pages[query++]})};});
    await f.search('zero');assert.equal(f.status.textContent,'Mos sahifa topilmadi.');assert.deepEqual(f.urls(),[]);
    await f.search('filtered');assert.match(f.status.textContent,/Tekshirilgan natijalar/);assert.deepEqual(f.urls(),[]);
    await f.search('failed');assert.match(f.status.textContent,/to‘liq yuklab bo‘lmadi/);assert.deepEqual(f.urls(),[]);
    await f.search('retry');assert.deepEqual(f.urls(),['/uz/sat/']);assert.equal(f.status.textContent,'1 ta ochiq sahifa ko‘rsatildi.');
    assert.equal(loads,2); // Failed fragments reset engine, no reload on zero or filtered results.
  }finally{f.restore();}
});

test('older fragment resolution and rejection cannot replace newer results or reset the active engine',async()=>{
  const f=searchFixture();
  try{
    const {startSearch}=await import('../publicSearch.ts');
    let finishOld:(v:unknown)=>void=()=>{},rejectOld:(e:Error)=>void=()=>{},beginOld:()=>void=()=>{};
    const entered=new Promise<void>(resolve=>{beginOld=resolve;});
    const oldOK=new Promise<unknown>(resolve=>{finishOld=resolve;});
    const oldBad=new Promise<unknown>((_resolve,reject)=>{rejectOld=reject;});
    let loads=0;
    startSearch(async()=>{loads++;return {options:async()=>{},search:async(term)=>({results:term==='old'
      ? [{data:()=>{beginOld();return oldOK;}},{data:()=>oldBad}]
      : [hit('/uz/ielts/','Newest')]})};});
    const pending=f.search('old');await entered;
    await f.search('new');assert.deepEqual(f.titles(),['Newest']);
    const status=f.status.textContent;finishOld({url:'/uz/sat/',meta:{title:'Older'}});rejectOld(Error('late error'));
    await pending;assert.deepEqual(f.titles(),['Newest']);assert.equal(f.status.textContent,status);
    await f.search('again');assert.equal(loads,1);
  }finally{f.restore();}
});

test('new valid query recovers after search-level rejection and short query invalidates old result',async()=>{
  const f=searchFixture();
  try{
    const {startSearch}=await import('../publicSearch.ts');
    let loads=0,finish: (v:unknown)=>void=()=>{},started:()=>void=()=>{};
    const entered=new Promise<void>(resolve=>{started=resolve;});
    const fragment=new Promise<unknown>(resolve=>{finish=resolve;});
    startSearch(async()=>{loads++;return {options:async()=>{},search:async(term)=>{
      if(term==='fail')throw Error('synthetic index load failure');
      return {results:term==='slow'?[{data:()=>{started();return fragment;}}]:[hit('/uz/sat/','SAT')]};
    }};});
    await f.search('fail');assert.match(f.status.textContent,/Qidiruv hozir ishlamadi/);
    const old=f.search('slow');await entered;await f.search('x');
    finish({url:'/uz/ielts/',meta:{title:'stale'}});await old;
    assert.deepEqual(f.urls(),[]);assert.match(f.status.textContent,/Kamida ikki belgi/);
    await f.search('retry');assert.deepEqual(f.urls(),['/uz/sat/']);assert.equal(loads,2);
  }finally{f.restore();}
});
