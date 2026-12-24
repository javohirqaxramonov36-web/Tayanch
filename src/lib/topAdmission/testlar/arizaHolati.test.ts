import { test } from 'node:test';
import assert from 'node:assert/strict';
import { arizaTolovTuri, qabulHolati, type QabulSikli } from '../arizaHolati.ts';
import type { Fakt } from '../fakt.ts';
import { BOSH_HOLAT, holatniOqi, holatniYoz, filtrdanOtadimi } from '../grantKatalog.ts';
const f = (qiymat:string, sana='2026-12-24'): Fakt => ({ qiymat, turi:'muddatli', holat:'tasdiqlangan', source_url:'https://example.org', tekshirilgan_sana:sana, manba_iborasi:'Test' });
const q: QabulSikli = { sikl:f('2027'), holat:f('kutilmoqda'), boshlanishi:f('2027-01-10'), yakuni:f('2027-02-20') };
test('fee category requires a sourced, fresh verification; waiver is never free',()=>{
  assert.equal(arizaTolovTuri(f('bepul'),'2026-12-24'),'bepul');
  assert.equal(arizaTolovTuri(f('imtiyoz'),'2026-12-24'),'imtiyoz');
  assert.equal(arizaTolovTuri({ ...f('bepul'), source_url:undefined },'2026-12-24'),'nomalum');
  assert.equal(arizaTolovTuri(f('bepul','2026-09-01'),'2026-12-24'),'nomalum');
  assert.equal(arizaTolovTuri(undefined,'2026-12-24'),'nomalum');
});
test('official window date-aware; future deadline alone never proves opening',()=>{
  assert.equal(qabulHolati(q,'2026-12-24'),'kutilmoqda');
  assert.equal(qabulHolati(q,'2027-01-10'),'ochiq');
  assert.equal(qabulHolati(q,'2027-02-20'),'ochiq');
  assert.equal(qabulHolati(q,'2027-02-21'),'yopiq');
  assert.equal(qabulHolati({ ...q, boshlanishi:undefined },'2027-01-10'),'tekshirilmoqda');
  assert.equal(qabulHolati({ ...q, holat:f('yopiq') },'2027-01-10'),'yopiq');
  assert.equal(qabulHolati(undefined,'2027-01-10'),'tekshirilmoqda');
  assert.equal(qabulHolati({ ...q, holat:f('elon_qilinmagan') },'2026-12-24'),'elon_qilinmagan');
  assert.equal(qabulHolati({ ...q, holat:f('ochiq'), boshlanishi:undefined,yakuni:undefined },'2026-12-25'),'tekshirilmoqda');
});
test('fee/intake query filters combine with existing filters and ignore invalid values',()=>{
  const h=holatniOqi('?tolov=bepul,xxx&qabul=ochiq,zzz&dr=bakalavr',[]);
  assert.deepEqual(h.tolovlar,['bepul']);assert.deepEqual(h.qabullar,['ochiq']);
  assert.equal(holatniYoz(h),'?dr=bakalavr&tolov=bepul&qabul=ochiq');
  const x={turi:'davlat' as const,davlat:'sinov',daraja:'bakalavr' as const,toliq:true, tolov:'bepul' as const,qabul:'ochiq' as const};
  assert.equal(filtrdanOtadimi(x,h),true);
  assert.equal(filtrdanOtadimi({...x,tolov:'imtiyoz'},h),false);
  assert.equal(filtrdanOtadimi({...x,qabul:'kutilmoqda'},h),false);
  assert.equal(filtrdanOtadimi(x,BOSH_HOLAT),true);
});

test('keyingi tasdiqlangan batch ochilishi birinchi batchdan keyin ham qabulni ochiq qiladi',()=>{
 const first: QabulSikli={sikl:f('Batch 2'),holat:f('ochiq'),boshlanishi:f('2026-10-05'),yakuni:f('2026-12-31'),keyingi:[{sikl:f('Batch 3'),holat:f('kutilmoqda'),boshlanishi:f('2027-01-01'),yakuni:f('2027-03-31')}]};
 assert.equal(qabulHolati(first,'2027-01-01'),'ochiq');
});