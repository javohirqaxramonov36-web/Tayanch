import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { hujjatniTekshir } from '../../../../scripts/malumot/umumiy.ts';
import { arizaTolovTuri, qabulHolati } from '../arizaHolati.ts';

test('NU official university opening is not an Abay scholarship opening or fee waiver', () => {
  const g = JSON.parse(readFileSync(new URL('../../../data/topAdmission/grantlar/nazarbayev-university-abay-scholarship.json', import.meta.url), 'utf8'));
  const today = '2026-12-26';
  assert.deepEqual(hujjatniTekshir('grantlar', g, 'nazarbayev-university-abay-scholarship.json'), []);
  assert.equal(g.universitet_qabuli.boshlanishi.qiymat, '2026-10-12');
  assert.equal(qabulHolati(g.universitet_qabuli, today), 'ochiq');
  assert.equal(g.universitet_qabuli.yakuni.holat, 'topilmadi');
  assert.equal(qabulHolati(g.qabul_holati, today), 'tekshirilmoqda');
  assert.equal(g.deadline.qiymat, '2027-02-02');
  assert.equal(g.deadline.source_url, 'https://nu.edu.kz/admissions/how-to-apply/foundation-undergraduate/financial-aid-end-scholarships/');
  assert.match(g.muddat_izohi.qiymat, /28-yanvar.*14:00.*Astana.*Abay.*ochilish.*tasdiqlanmagan/);
  assert.equal(arizaTolovTuri(g.ariza_toifasi, today), 'pullik');
  assert.match(g.ariza_tolovi.qiymat, /10 000 KZT.*30 000 KZT.*qaytarilmaydi/);
  assert.equal(g.ariza_xarajatlari.grant.holat, 'topilmadi');
  assert.equal(g.katalog_kuzatuv, true);
  assert.equal(g.toliq_qoplaydi?.qiymat, undefined);
  assert.match(g.qollanma.ariza_yoli.qiymat, /alohida moliyaviy yordam arizasi.*pullik qabul taklifini qabul qilsangiz.*ko‘rib chiqilmaydi/);
  assert.match(g.qollanma.rasmiy_faq[0].javob.qiymat, /avtomatik.*Ammo.*Financial Support Application/);
  assert.match(g.qollanma.hujjatlar[0].qiymat, /SAT 5-dekabr 2026, ACT 28-noyabr 2026/);
});
