import { test } from 'node:test';
import assert from 'node:assert/strict';
import { type Fakt } from '../fakt.ts';
import { internationalMatches, routeFee, mixedStatus, type GrantYonalish, type XalqaroGrant } from '../grantYonalish.ts';
import { internationalGrantSchema } from '../grantYonalishSxema.ts';
const today='2026-12-24';
const f=(qiymat:string|boolean,source_url:string,manba_iborasi:string):Fakt=>({qiymat,source_url,manba_iborasi,turi:'muddatli',holat:'tasdiqlangan',tekshirilgan_sana:today});
const un:Fakt={holat:'topilmadi',turi:'muddatli'};
const unk={toifa:un,izoh:un};
const ait='https://ait.ac.th/financial/asian-development-bank-japan-scholarship-program-adb-jsp/';
const kobe='https://www.gsics.kobe-u.ac.jp/en/prospective/adb.html';
const adb='https://www.adb.org/work-with-us/careers/japan-scholarship-program';
const fee='https://ait.ac.th/eligibility/';
const wb='https://www.worldbank.org/en/programs/scholarships/jj-wbgsp';
const ihe='https://www.un-ihe.org/education/master-programmes/joint-japan-world-bank-graduate-scholarship';
const kit='https://www.kit.nl/institute/study/scholarship-information/';
const eu='https://erasmus-plus.ec.europa.eu/programme-guide/part-b/key-action-2/erasmus-mundus';
const resco='https://resco-master.eu/admission/deadlines/';
const ground='https://www.groundwatermaster.eu/home';
const cy=(name:string,status:string,url:string,start:string|undefined,end:string)=>({sikl:f(name,url,name),holat:f(status,url,name),...(start ? {boshlanishi:f(start,url,name)} : {}),yakuni:f(end,url,name)});
const route=(slug:string,host:string,url:string):GrantYonalish=>({slug,nom:slug,daraja:'magistr',harakat:'bitta_host',hostlar:[{davlat:host,dalil:f(host,url,slug)}],universitet_tolovi:unk,grant_tolovi:unk,nimani_qoplaydi:f('Coverage per programme',url,slug),kuzatuv:false});
const a={...route('ait','tailand',ait),universitet_tolovi:{toifa:f('pullik',fee,'US$25'),izoh:f('US$25 / THB800',fee,'US$25')},grant_qabuli:cy('Aug 2027 AIT','tekshirilmoqda',ait,undefined,'2027-03-31')};
const k={...route('kobe','yaponiya',kobe),grant_qabuli:cy('Jan 2027 Kobe','kutilmoqda',kobe,'2027-01-04','2027-01-12')};
const parent=(slug:string,url:string,rs:GrantYonalish[]):XalqaroGrant=>({slug,nom:slug,homiy:f(slug,url,slug),yonalishlar:rs});
const adbP=parent('adb-jsp',adb,[a,k]);
test('ADB same-route matching prohibits Thailand fee / Japan host crossjoin',()=>{
 assert.equal(internationalMatches(adbP,{davlatlar:['yaponiya'],tolovlar:['pullik']},today),false);
 assert.equal(internationalMatches(adbP,{davlatlar:['tailand'],tolovlar:['pullik']},today),true);
 assert.equal(internationalMatches(adbP,{davlatlar:['yaponiya'],qabullar:['kutilmoqda']},today),true);
 assert.equal(routeFee(k,today),'nomalum');
});
test('unknown required fees do not become free; explicit no separate grant application can be free',()=>{
 const free={toifa:f('bepul',eu,'application fees'),izoh:f('No fee',eu,'application fees')};
 const no={toifa:f('talab_qilinmaydi',eu,'application fees'),izoh:f('No separate fee',eu,'application fees')};
 assert.equal(routeFee({...k,universitet_tolovi:free},today),'nomalum');
 assert.equal(routeFee({...k,universitet_tolovi:free,grant_tolovi:no},today),'bepul');
 assert.equal(routeFee({...k,universitet_tolovi:free,grant_tolovi:no},'2027-04-01'),'nomalum');
});
test('JJWBGSP IHE and KIT distinct university and nomination deadlines, sponsor not host',()=>{
 const i={...route('ihe','niderlandiya',ihe),grant_qabuli:cy('W2','kutilmoqda',wb,'2027-03-29','2027-05-21'),universitet_qabuli:cy('admission','tekshirilmoqda',ihe,undefined,'2027-03-07'),nominatsiya:cy('nomination','tekshirilmoqda',ihe,undefined,'2027-03-14'),fuqarolik:f('eligible citizenship','https://www.worldbank.org/en/brief/2026/07/15/countries-eligible-for-jjwbgsp-scholarship','eligible countries')};
 const t={...route('kit-vu','niderlandiya',kit),grant_qabuli:cy('W1','kutilmoqda',wb,'2027-01-18','2027-02-26')};
 const g=parent('jj-wbgsp',wb,[i,t]);assert.equal(internationalMatches(g,{davlatlar:['ozbekiston']},today),false);assert.equal(internationalMatches(g,{davlatlar:['niderlandiya'],qabullar:['kutilmoqda']},today),true);
});
test('EMJM mandatory mobility retains ordered hosts and separate route fee/intake',()=>{
 const free={toifa:f('bepul',eu,'application fees'),izoh:f('No application fee',eu,'application fees')};
 const r={...route('resco','vengriya',resco),harakat:'majburiy_mobillik' as const,hostlar:[{davlat:'vengriya',dalil:f('Hungary','https://resco-master.eu/wp-content/uploads/2026/03/resco_complete_syllabus-pdf-6.pdf','RESCO')},{davlat:'ispaniya',dalil:f('Spain','https://resco-master.eu/wp-content/uploads/2026/03/resco_complete_syllabus-pdf-6.pdf','RESCO')}],universitet_tolovi:free,grant_tolovi:free,grant_qabuli:cy('RESCO','ochiq',resco,'2026-11-16','2027-02-28')};
 const g={...route('groundwatch','portugaliya',ground),harakat:'majburiy_mobillik' as const,hostlar:['portugaliya','niderlandiya','germaniya'].map(d=>({davlat:d,dalil:f(d,ground,'GroundwatCh')})),grant_qabuli:cy('GroundwatCh','ochiq',ground,'2026-10-01','2027-01-03')};
 const p=parent('emjm',eu,[r,g]);assert.deepEqual(g.hostlar.map(x=>x.davlat),['portugaliya','niderlandiya','germaniya']);assert.equal(internationalMatches(p,{davlatlar:['germaniya'],tolovlar:['bepul']},today),false);assert.equal(internationalMatches(p,{davlatlar:['ispaniya'],tolovlar:['bepul']},today),true);
 assert.equal(mixedStatus(['bepul','nomalum']),'yonalishga_qarab');
});
test('standalone schema rejects invalid route geometry or duplicate slugs',()=>{
 const s=internationalGrantSchema();assert.equal(s.safeParse(adbP).success,true);
 assert.equal(s.safeParse({...adbP,yonalishlar:[a,a]}).success,false);
 assert.equal(s.safeParse({...adbP,yonalishlar:[{...a,harakat:'majburiy_mobillik'}]}).success,false);
});

import { BOSH_HOLAT, filtrdanOtadimi, grantXulosasi, grantKorinadimi, type GrantKirish } from '../grantKatalog.ts';
import { grantSxema, oddiyRef } from '../sxema.ts';
import { readFileSync } from 'node:fs';
const actual = (slug:string) => JSON.parse(readFileSync(new URL('../../../data/topAdmission/grantlar/'+slug+'.json',import.meta.url),'utf8')) as GrantKirish;
test('production parent schema and filter use one actual route, not cross-join',()=>{
  const g=actual('adb-jsp'); assert.equal(grantSxema(oddiyRef).safeParse(g).success,true);
  assert.equal(grantSxema(oddiyRef).safeParse({...g,davlat:'yaponiya'}).success,false);
  const x=grantXulosasi(g,today);
  assert.equal(grantKorinadimi(g),true);
  assert.equal(filtrdanOtadimi(x,{...BOSH_HOLAT,davlatlar:['tailand'],tolovlar:['pullik']}),true);
  assert.equal(filtrdanOtadimi(x,{...BOSH_HOLAT,davlatlar:['yaponiya'],tolovlar:['pullik']}),false);
  assert.equal(filtrdanOtadimi(x,{...BOSH_HOLAT,davlatlar:['tailand'],qabullar:['kutilmoqda']}),false);
  assert.equal(filtrdanOtadimi(x,{...BOSH_HOLAT,davlatlar:['yaponiya'],qabullar:['kutilmoqda']}),true);
  assert.equal(filtrdanOtadimi(x,{...BOSH_HOLAT,davlatlar:['ozbekiston']}),false);
});
test('actual EMJM and JJ/WBGSP sponsor and route-only countries and dates',()=>{
 const e=actual('erasmus-mundus-joint-masters'); const w=actual('jj-wbgsp');for(const g of [e,w])assert.equal(grantSxema(oddiyRef).safeParse(g).success,true);
 const ex=grantXulosasi(e,today); const wx=grantXulosasi(w,today);
 assert.equal(filtrdanOtadimi(ex,{...BOSH_HOLAT,davlatlar:['portugaliya'],tolovlar:['bepul'],qabullar:['ochiq']}),true);
 assert.equal(filtrdanOtadimi(ex,{...BOSH_HOLAT,davlatlar:['yevropa-ittifoqi']}),false);
 assert.equal(filtrdanOtadimi(wx,{...BOSH_HOLAT,davlatlar:['niderlandiya'],tolovlar:['bepul']}),false);
 assert.equal(filtrdanOtadimi(wx,{...BOSH_HOLAT,davlatlar:['yaponiya']}),false);
 assert.deepEqual(e.yonalishlar![0].hostlar.map(h=>h.davlat),['vengriya','ispaniya','portugaliya','fransiya']);
});
