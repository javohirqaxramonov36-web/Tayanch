import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  boshTopshirishHolat,
  byudjetHisobla,
  hujjatSanoq,
  MAX_MUDDATLAR,
  muddatHolatMatni,
  muddatKunFarqi,
  muddatSarala,
  offerSolishtir,
  raqamFormat,
  topshirishMashqniTozala,
  topshirishMatniniYig,
} from '../topshirishMashq.ts';

test('byudjetHisobla: farq va holatni to‘g‘ri hisoblaydi', () => {
  const kam = byudjetHisobla({ valyuta: 'USD', xarajat: '40 000', grant: '25000', oila: '10000' });
  assert.equal(kam.qolgan, 15000);
  assert.equal(kam.farq, 5000);
  assert.equal(kam.yetarlimi, false);

  const yetarli = byudjetHisobla({ valyuta: 'EUR', xarajat: '20000', grant: '15000', oila: '6000' });
  assert.equal(yetarli.yetarlimi, true);
  assert.equal(yetarli.farq, -1000);
});

test('offerSolishtir: arzonroq taklifni aniqlaydi', () => {
  const r = offerSolishtir(
    { nom: 'A', turi: 'shartsiz', xarajat: '50000', grant: '40000', muddat: '1 May' },
    { nom: 'B', turi: 'shartli', xarajat: '35000', grant: '20000', muddat: '1 May' },
  );
  assert.equal(r.aNet, 10000);
  assert.equal(r.bNet, 15000);
  assert.equal(r.arzonroq, 'A');
  assert.equal(r.farq, 5000);
});

test('muddatKunFarqi, muddatHolatMatni va muddatSarala to‘g‘ri ishlaydi', () => {
  assert.equal(muddatKunFarqi('2027-02-28', '2027-02-18'), 10);
  assert.equal(muddatKunFarqi('2027-02-18', '2027-02-18'), 0);
  assert.equal(muddatKunFarqi('2027-02-10', '2027-02-18'), -8);
  assert.equal(muddatKunFarqi('2027-02-30', '2027-02-18'), null);

  assert.equal(muddatHolatMatni('2027-02-28', 'rejada', '2027-02-18'), '10 kun qoldi');
  assert.equal(muddatHolatMatni('2027-02-28', 'topshirildi', '2027-02-18'), 'Topshirildi');
  assert.equal(muddatHolatMatni('2027-02-10', 'jarayonda', '2027-02-18'), '8 kun o‘tib ketdi');

  const saralangan = muddatSarala([
    { id: '1', nom: 'Kecha', turi: 'ariza', sana: '2027-01-10', holat: 'topshirildi' },
    { id: '2', nom: 'Keyinroq', turi: 'grant', sana: '2027-03-31', holat: 'rejada' },
    { id: '3', nom: 'Yaqin', turi: 'ariza', sana: '2027-02-28', holat: 'jarayonda' },
  ]);
  assert.deepEqual(
    saralangan.map((x) => x.id),
    ['3', '2', '1'],
  );
});

test('topshirishMashqniTozala va topshirishMatniniYig xavfsiz ishlaydi', () => {
  assert.deepEqual(topshirishMashqniTozala(null), boshTopshirishHolat());
  assert.equal(raqamFormat(15000, 'USD'), '15 000 USD');

  const kopMuddat = Array.from({ length: MAX_MUDDATLAR + 4 }, (_, i) => ({
    id: `m-${i}`,
    nom: `Uni ${i}`,
    turi: i % 2 === 0 ? 'ariza' : 'noto-gri',
    sana: i === 0 ? '2027-02-28' : 'noto-gri-sana',
    holat: i === 0 ? 'jarayonda' : 'boshqa',
  }));

  const h = topshirishMashqniTozala({
    byudjet: { valyuta: 'GBP', xarajat: '30000', grant: '10000', oila: '12000' },
    offerA: { nom: 'Uni A', turi: 'shartsiz', xarajat: '30000', grant: '20000' },
    offerB: { nom: 'Uni B', turi: 'notogri', xarajat: '28000', grant: '10000' },
    muddatlar: kopMuddat,
    hujjatlar: [
      { id: 'pasport', holat: 'tayyor', eslatma: '2032 gacha amal qiladi' },
      { id: 'tarjima', holat: 'jarayonda', eslatma: 'Notariusga topshirildi' },
      { id: 'noma-lum', holat: 'tayyor', eslatma: 'Ignore' },
    ],
  });
  assert.equal(h.byudjet.valyuta, 'GBP');
  assert.equal(h.offerB.turi, 'shartli');
  assert.equal(h.muddatlar.length, MAX_MUDDATLAR);
  assert.equal(h.muddatlar[0].sana, '2027-02-28');
  assert.equal(h.muddatlar[1].sana, '');
  assert.equal(h.muddatlar[1].turi, 'ariza');
  assert.equal(h.muddatlar[1].holat, 'rejada');

  const hs = hujjatSanoq(h.hujjatlar);
  assert.equal(hs.tayyor, 1);
  assert.equal(hs.jarayonda, 1);
  assert.equal(hs.jami, 6);

  assert.match(topshirishMatniniYig('budget-calc', h), /8 000 GBP/);
  assert.match(topshirishMatniniYig('offer-compare', h), /Arzonroq: A/);
  assert.match(topshirishMatniniYig('deadline-tracker', h, '2027-02-18'), /Uni 0 \(Ariza\) — 2027-02-28 \[Jarayonda, 10 kun qoldi\]/);
  assert.match(topshirishMatniniYig('doc-tracker', h), /1\/6 tayyor/);
  assert.match(topshirishMatniniYig('doc-tracker', h), /2032 gacha amal qiladi/);
});
