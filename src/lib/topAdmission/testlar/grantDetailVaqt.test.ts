import { test } from 'node:test';
import assert from 'node:assert/strict';
import { detailVaqt, detailVaqtPayload } from '../grantDetailVaqt.ts';
import { toshkentBugun } from '../../muddat.ts';
import { QABUL_MATNI, TOLOV_MATNI, type QabulSikli } from '../arizaHolati.ts';
import { ROUTE_MIXED, type GrantYonalish } from '../grantYonalish.ts';
import type { Fakt } from '../fakt.ts';
const f = (qiymat: string, day='2026-12-24'): Fakt => ({qiymat, holat:'tasdiqlangan', turi:'muddatli', source_url:'https://example.org/official', manba_iborasi:'Synthetic fixture', tekshirilgan_sana:day});
const cycle = (start:string,end:string,status='kutilmoqda'): QabulSikli => ({sikl:f('Synthetic cycle'),holat:f(status),boshlanishi:f(start),yakuni:f(end)});
const a = cycle('2027-01-01','2027-01-03');
const unknown: Fakt = {holat:'topilmadi',turi:'muddatli'};
const free = {toifa:f('bepul'),izoh:f('No fee')};
const nofee = {toifa:f('talab_qilinmaydi'),izoh:f('No separate application')};
const r = (id:string, grant:QabulSikli): GrantYonalish => ({slug:id,nom:id,daraja:'magistr',harakat:'bitta_host',hostlar:[{davlat:'sinov',dalil:f('Host')}],universitet_tolovi:free,grant_tolovi:nofee,nimani_qoplaydi:f('Synthetic coverage'),grant_qabuli:grant});
test('Asia/Tashkent midnight opens and closes on official calendar date, irrespective of UTC day', () => {
  const before = toshkentBugun(new Date('2026-12-31T18:59:59Z'));
  const after = toshkentBugun(new Date('2026-12-31T19:00:00Z'));
  assert.equal(before,'2026-12-31'); assert.equal(after,'2027-01-01');
  assert.equal(detailVaqt({kind:'intake',cycle:a},before).text,QABUL_MATNI.kutilmoqda);
  assert.equal(detailVaqt({kind:'intake',cycle:a},after).text,QABUL_MATNI.ochiq);
  const last=toshkentBugun(new Date('2027-01-03T18:59:59Z')), expired=toshkentBugun(new Date('2027-01-03T19:00:00Z'));
  assert.equal(detailVaqt({kind:'intake',cycle:a},last).text,QABUL_MATNI.ochiq);
  assert.equal(detailVaqt({kind:'intake',cycle:a},expired).text,QABUL_MATNI.yopiq);
  assert.equal(detailVaqt({kind:'expired',deadline:a.yakuni}, last).hidden,true);
  assert.equal(detailVaqt({kind:'expired',deadline:a.yakuni}, expired).hidden,false);
});
test('official closure, incomplete and future evidence do not become open/free',()=>{
  assert.equal(detailVaqt({kind:'intake',cycle:cycle('2026-12-24','2027-01-10','yopiq')},'2026-12-25').text,QABUL_MATNI.yopiq);
  assert.equal(detailVaqt({kind:'intake'},'2026-12-25').text,QABUL_MATNI.tekshirilmoqda);
  assert.equal(detailVaqt({kind:'fee',fee:unknown},'2026-12-25').text,TOLOV_MATNI.nomalum);
  assert.equal(detailVaqt({kind:'fee',fee:f('bepul','2026-12-26')},'2026-12-25').text,TOLOV_MATNI.nomalum);
  assert.equal(detailVaqt({kind:'intake',cycle:{sikl:f('Cycle'),holat:f('tekshirilmoqda'),yakuni:f('2027-01-05')}},'2026-12-25').text,QABUL_MATNI.tekshirilmoqda);
});
test('route labels refresh independently, summaries use the same route aggregation as catalog',()=>{
  const b = r('later',cycle('2027-01-04','2027-01-10'));
  const earlier=r('earlier',a);
  assert.equal(detailVaqt({kind:'routeIntakeSummary',routes:[earlier,b]},'2026-12-30').text,QABUL_MATNI.kutilmoqda);
  assert.equal(detailVaqt({kind:'routeIntakeSummary',routes:[earlier,b]},'2027-01-02').text,ROUTE_MIXED);
  assert.equal(detailVaqt({kind:'intake',cycle:b.grant_qabuli},'2027-01-02').text,QABUL_MATNI.kutilmoqda);
  assert.equal(detailVaqt({kind:'routeFeeSummary',routes:[earlier,b]},'2026-12-25').text,TOLOV_MATNI.bepul);
  const unfee={...b,universitet_tolovi:{toifa:unknown,izoh:unknown}};
  assert.equal(detailVaqt({kind:'routeFee',route:unfee},'2026-12-25').text,TOLOV_MATNI.nomalum);
  assert.equal(detailVaqt({kind:'routeFeeSummary',routes:[earlier,unfee]},'2026-12-25').text,ROUTE_MIXED);
});
test('status guidance checks separate university and nomination gates; stale date remains historical',()=>{
  const grant=cycle('2027-01-01','2027-01-10'), university=cycle('2026-12-24','2027-01-02'), nomination=cycle('2026-12-24','2027-01-03');
  assert.match(detailVaqt({kind:'guidance',input:{grant,university,nomination}},'2027-01-04').text,/nominatsiya bosqichi yopilgan/);
  assert.match(detailVaqt({kind:'guidance',input:{grant}},'2027-01-11').text,/grant qabuli yopilgan/);
  assert.equal(detailVaqt({kind:'dateReview',fact:grant.yakuni},'2027-02-22').hidden,true);
  assert.equal(detailVaqt({kind:'dateReview',fact:grant.yakuni},'2027-02-23').hidden,false);
  assert.equal(detailVaqt({kind:'fee',fee:f('bepul')},'2027-02-23').text,TOLOV_MATNI.nomalum);
  assert.equal(detailVaqt({kind:'intake',cycle:grant},'2027-02-23').text,QABUL_MATNI.tekshirilmoqda);
  assert.equal(detailVaqt({kind:'dateReview',fact:unknown},'2027-02-23').hidden,true);
});
test('confirmed next batch takes precedence over closed prior batch',()=>{
  const batch={...a,keyingi:[cycle('2027-01-04','2027-01-20')]};
  assert.equal(detailVaqt({kind:'intake',cycle:batch},'2027-01-04').text,QABUL_MATNI.ochiq);
});

test('serialized route input has only necessary classifier fields; outputs unchanged',()=>{
  const route=r('test',a);
  const fee={kind:'routeFee' as const,route};
  const compact=detailVaqtPayload(fee);
  assert.equal(compact.kind,'routeFee');
  if (compact.kind==='routeFee') assert.deepEqual(Object.keys(compact.route).sort(),['grant_tolovi','universitet_tolovi']);
  assert.deepEqual(detailVaqt(compact,'2026-12-25'),detailVaqt(fee,'2026-12-25'));
  const group={kind:'routeIntakeSummary' as const,routes:[route]};
  assert.deepEqual(detailVaqt(detailVaqtPayload(group),'2027-01-03'),detailVaqt(group,'2027-01-03'));
});
