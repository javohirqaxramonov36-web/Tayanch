import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  aidFormSanoq,
  boshTopshirishHolat,
  MAX_SHAKL_QATOR,
  moliyaHujjatSanoq,
  byudjetHisobla,
  hujjatSanoq,
  MAX_MUDDATLAR,
  MAX_PORTALLAR,
  MAX_REJA_QATOR,
  MAX_UNI_ROYXAT,
  MAX_YORDAM_QATOR,
  muddatHolatMatni,
  muddatKunFarqi,
  muddatSarala,
  offerSolishtir,
  portalSanoq,
  raqamFormat,
  rejaSanoq,
  topshirishMashqniTozala,
  topshirishMatniniYig,
  uniRoyxatSanoq,
  yordamSanoq,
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

  const kopPortal = Array.from({ length: MAX_PORTALLAR + 3 }, (_, i) => ({
    id: `p-${i}`,
    nom: `Portal ${i}`,
    havola: 'https://example.edu/apply',
    muddat: i === 0 ? '2027-02-28' : 'xato-sana',
    tolov: '50 EUR',
    hujjatlar: 'PDF, IELTS',
    holat: i === 0 ? 'topshirildi' : i === 1 ? 'jarayonda' : 'boshqa',
  }));

  const kopYordam = Array.from({ length: MAX_YORDAM_QATOR + 2 }, (_, i) => ({
    id: `y-${i}`,
    nom: `Grant Uni ${i}`,
    tur: i === 0 ? 'need-based' : i === 1 ? 'merit' : 'xato',
    siyosat: i === 0 ? 'need-aware' : i === 1 ? 'need-blind' : 'xato',
    shakl: i === 0 ? 'CSS Profile' : '',
    muddat: i === 0 ? '2027-01-15' : 'noto-gri',
    eslatma: i === 0 ? 'Rasmiy sahifa' : '',
  }));

  const kopUni = Array.from({ length: MAX_UNI_ROYXAT + 2 }, (_, i) => ({
    id: `u-${i}`,
    nom: `Shortlist Uni ${i}`,
    guruh: i === 0 ? 'mos' : i === 1 ? 'tayyorgarlik' : 'xato',
    attestat: 'Qabul qilinadi',
    tilTest: 'IELTS 6.5',
    yordam: 'Need-based',
    manba: 'https://example.edu (2026-12)',
  }));

  const kopReja = Array.from({ length: MAX_REJA_QATOR + 2 }, (_, i) => ({
    id: `r-${i}`,
    nom: `Reja Uni ${i}`,
    reja: i === 0 || i === 1 ? 'ed' : i === 2 ? 'ea' : 'noto-gri',
    muddat: i === 0 ? '2026-11-01' : 'xato',
    sabab: i === 0 ? 'Birinchi tanlov' : '',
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
    portallar: kopPortal,
    yordam: kopYordam,
    uniRoyxat: kopUni,
    rejalar: kopReja,
    aidForms: Array.from({ length: MAX_SHAKL_QATOR + 2 }, (_, i) => ({
      id: `af-${i}`,
      nom: `Aid Uni ${i}`,
      shakl: i === 0 ? 'CSS Profile' : 'ISFAA',
      muddat: i === 0 ? '2027-01-15' : 'noto-gri',
      kanal: 'IDOC',
      holat: i === 0 ? 'yuborildi' : i === 1 ? 'tayyorlanmoqda' : 'xato',
    })),
    moliyaHujjatlar: [
      { id: 'daromad', holat: 'tayyor', tarjimaKerak: true, eslatma: '2026-yil, UZS' },
      { id: 'bank', holat: 'jarayonda', tarjimaKerak: false, eslatma: 'Bank ma’lumotnomasi' },
      { id: 'noma-lum', holat: 'tayyor', tarjimaKerak: true, eslatma: 'Ignore' },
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

  assert.equal(h.portallar.length, MAX_PORTALLAR);
  assert.equal(h.portallar[0].holat, 'topshirildi');
  assert.equal(h.portallar[1].muddat, '');
  assert.equal(h.portallar[2].holat, 'hisob-ochilmagan');
  assert.deepEqual(portalSanoq(h.portallar), { topshirildi: 1, jarayonda: 1, jami: MAX_PORTALLAR });

  assert.equal(h.yordam.length, MAX_YORDAM_QATOR);
  assert.equal(h.yordam[0].tur, 'need-based');
  assert.equal(h.yordam[0].siyosat, 'need-aware');
  assert.equal(h.yordam[1].muddat, '');
  assert.equal(h.yordam[2].tur, 'noma-lum');
  assert.equal(h.yordam[2].siyosat, 'noma-lum');
  assert.deepEqual(yordamSanoq(h.yordam), { jami: MAX_YORDAM_QATOR, needBlind: 1, needAware: 1, shaklli: 1 });

  assert.equal(h.uniRoyxat.length, MAX_UNI_ROYXAT);
  assert.equal(h.uniRoyxat[0].guruh, 'mos');
  assert.equal(h.uniRoyxat[1].guruh, 'tayyorgarlik');
  assert.equal(h.uniRoyxat[2].guruh, 'tekshirish');
  assert.deepEqual(uniRoyxatSanoq(h.uniRoyxat), { jami: MAX_UNI_ROYXAT, mos: 1, tayyorgarlik: 1, tekshirish: 10 });

  assert.equal(h.rejalar.length, MAX_REJA_QATOR);
  assert.equal(h.rejalar[0].reja, 'ed');
  assert.equal(h.rejalar[1].muddat, '');
  assert.equal(h.rejalar[3].reja, 'rd');
  assert.deepEqual(rejaSanoq(h.rejalar), { jami: MAX_REJA_QATOR, ed: 2, ea: 1, rea: 0, rd: 7, rolling: 0 });

  assert.match(topshirishMatniniYig('budget-calc', h), /8 000 GBP/);
  assert.match(topshirishMatniniYig('offer-compare', h), /Arzonroq: A/);
  assert.match(topshirishMatniniYig('deadline-tracker', h, '2027-02-18'), /Uni 0 \(Ariza\) — 2027-02-28 \[Jarayonda, 10 kun qoldi\]/);
  assert.match(topshirishMatniniYig('doc-tracker', h), /1\/6 tayyor/);
  assert.match(topshirishMatniniYig('doc-tracker', h), /2032 gacha amal qiladi/);
  assert.match(topshirishMatniniYig('portal-tracker', h), /1\/8 topshirildi/);
  assert.match(topshirishMatniniYig('portal-tracker', h), /Portal 0 \[Topshirildi\] — muddat: 2027-02-28/);
  assert.match(topshirishMatniniYig('aid-fit-table', h), /1 ta need-blind, 1 ta need-aware/);
  assert.match(topshirishMatniniYig('aid-fit-table', h), /Grant Uni 0 — Need-based \/ Need-aware — shakl: CSS Profile/);
  assert.match(topshirishMatniniYig('uni-list-builder', h), /12 ta: 1 mos, 1 tayyorgarlik, 10 tekshirish/);
  assert.match(topshirishMatniniYig('round-planner', h), /birdan ortiq ED tanlangan/);

  assert.equal(h.aidForms.length, MAX_SHAKL_QATOR);
  assert.equal(h.aidForms[0].holat, 'yuborildi');
  assert.equal(h.aidForms[1].muddat, '');
  assert.equal(h.aidForms[2].holat, 'aniqlanmoqda');
  assert.deepEqual(aidFormSanoq(h.aidForms), { jami: MAX_SHAKL_QATOR, yuborildi: 1, tayyorlanmoqda: 1 });
  assert.deepEqual(moliyaHujjatSanoq(h.moliyaHujjatlar), { tayyor: 1, tarjimaKerak: 1, jami: 5 });
  assert.match(topshirishMatniniYig('aid-form-tracker', h), /1\/8 yuborildi/);
  assert.match(topshirishMatniniYig('fin-doc-tracker', h), /1\/5 tayyor, 1 tasiga tarjima kerak/);
  assert.match(topshirishMatniniYig('fin-doc-tracker', h), /\[Tarjima kerak\]/);
});
