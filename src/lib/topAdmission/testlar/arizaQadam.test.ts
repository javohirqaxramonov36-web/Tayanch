import test from 'node:test';
import assert from 'node:assert/strict';
import { keyingiQadam, tasdiqFaktlar } from '../arizaQadam.ts';
import type { Fakt } from '../fakt.ts';
import type { QabulSikli } from '../arizaHolati.ts';
const today='2026-12-24';
const f=(qiymat: Fakt['qiymat'], holat: Fakt['holat']='tasdiqlangan'): Fakt => ({
  qiymat, holat, turi:'muddatli', source_url:'https://example.org/source', manba_iborasi:'Example', tekshirilgan_sana:today,
});
const q=(h:string,b?:string,y?:string):QabulSikli=>({sikl:f('2027'),holat:f(h),boshlanishi:b?f(b):undefined,yakuni:y?f(y):undefined});
test('unknown, authored, stale, future and unsupported facts excluded',()=>{
  const known=f('known'); const stale={...f('old'),tekshirilgan_sana:'2026-09-01'}; const future={...f('future'),tekshirilgan_sana:'2027-01-01'};
  assert.deepEqual(tasdiqFaktlar([known,f('draft','qoralama'),f('owner','muallif'),stale,future,{...f('no evidence'),manba_iborasi:undefined},undefined],today),[known]);
});
test('upcoming not falsely open; closed not recommended',()=>{
  assert.match(keyingiQadam({grant:q('kutilmoqda','2027-01-10','2027-02-20')},today),/Ochilish/);
  assert.match(keyingiQadam({grant:q('yopiq')},today),/yopilgan/);
  assert.match(keyingiQadam({grant:q('ochiq','2026-11-01','2026-12-01')},today),/yopilgan/);
});
test('separate university admission cannot imply scholarship open',()=>{
  assert.match(keyingiQadam({university:q('ochiq','2026-12-01','2027-01-01')},today),/grant qabuli tasdiqlanmagan/);
  assert.match(keyingiQadam({grant:q('ochiq','2026-12-01','2027-01-01'),nomination:q('yopiq')},today),/nominatsiya bosqichi yopilgan/);
  assert.match(keyingiQadam({grant:q('ochiq','2026-12-01','2027-01-01'),university:q('tekshirilmoqda')},today),/aniqlashtiring/);
});
test('watch record and genuinely open grant offer safe next steps',()=>{
  const grant=q('ochiq','2026-12-01','2027-01-01');
  assert.match(keyingiQadam({grant,watch:true},today),/tekshirilmoqda/);
  assert.match(keyingiQadam({grant},today),/mos boʻlsa/);
  assert.match(keyingiQadam({},today),/tasdiqlanmagan/);
});
