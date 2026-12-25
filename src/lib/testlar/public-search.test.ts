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
