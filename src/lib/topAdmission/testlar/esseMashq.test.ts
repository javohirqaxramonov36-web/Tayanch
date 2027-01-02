import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  activitiesTekshir,
  bahoXulosasi,
  boshEsseMashqHolat,
  bragSheetSanoq,
  tavsiyaXatiYasa,
  esseMashqniTozala,
  esseMatniniYig,
  esseTuriniTop,
  mukofotSanoq,
  resumeMatniYasa,
  resumeSanoq,
  nvcGapYasa,
  whySwapGapYasa,
} from '../esseMashq.ts';

test('esseTuriniTop: 4 ta Type A–D kombinatsiyasi to‘g‘ri qaytadi', () => {
  assert.equal(esseTuriniTop(true, true), 'A');
  assert.equal(esseTuriniTop(false, true), 'B');
  assert.equal(esseTuriniTop(true, false), 'C');
  assert.equal(esseTuriniTop(false, false), 'D');
});

test('esseMashqniTozala: buzilgan qiymatlar xavfsiz tozalanadi', () => {
  assert.deepEqual(esseMashqniTozala(null), boshEsseMashqHolat());
  assert.deepEqual(esseMashqniTozala('noto‘g‘ri'), boshEsseMashqHolat());

  const natija = esseMashqniTozala({
    buyumlar: [{ buyum: 'Daftar', izoh: 'Kutubxona' }],
    q10: ['Adolat', 'Halollik', 'Adolat'],
    q5: ['Adolat', 'MavjudEmas'],
    q3: ['Adolat'],
    q1: 'MavjudEmas',
    qiyinchilik: true,
    yonalish: 'yoq',
    baholar: { values: 2, craft: 5 },
    nvc: { qiyinchilik: 'Til to‘sig‘i', hissiyot: 'Xavotir', ehtiyoj: 'Aniqlik' },
    whySwap: { universitet: 'MIT', imkoniyat: 'UROP' },
    activity: { lavozim: 'Founder', tashkilot: 'Math Club', tavsif: 'Led 15 students' },
    suhbat: { self: 'Toshkentdanman', nomalum: 'x' },
  });

  assert.equal(natija.buyumlar.length, 5);
  assert.equal(natija.buyumlar[0].buyum, 'Daftar');
  assert.deepEqual(natija.q10, ['Adolat', 'Halollik']);
  assert.deepEqual(natija.q5, ['Adolat']);
  assert.deepEqual(natija.q3, ['Adolat']);
  assert.equal(natija.q1, '');
  assert.equal(natija.qiyinchilik, true);
  assert.equal(natija.yonalish, null);
  assert.deepEqual(natija.baholar, { values: 2 });
  assert.equal(natija.nvc.hissiyot, 'Xavotir');
  assert.equal(natija.whySwap.universitet, 'MIT');
  assert.equal(natija.activity.lavozim, 'Founder');
  assert.equal(natija.suhbat.self, 'Toshkentdanman');
  assert.equal(natija.suhbat.nomalum, undefined);
});

test('bahoXulosasi va nvcGapYasa kutilgan natija beradi', () => {
  const kam = bahoXulosasi({ values: 2 });
  assert.equal(kam.bajarildi, 1);
  assert.equal(kam.engZaif, null);

  const orta = bahoXulosasi({ values: 2, vulnerability: 0, sowhat: 1, craft: 2 });
  assert.equal(orta.jami, 5);
  assert.equal(orta.engZaif?.id, 'vulnerability');

  const toliq = bahoXulosasi({ values: 2, vulnerability: 2, sowhat: 2, craft: 1 });
  assert.equal(toliq.jami, 7);

  assert.equal(
    nvcGapYasa({ qiyinchilik: 'Yangi maktab', tasir: '', hissiyot: 'Xavotir', ehtiyoj: 'Daxldorlik', harakat: '', qadriyat: '' }),
    '«Yangi maktab» bilan yuzlashganimda, o‘zimni xavotir his qildim, chunki menga daxldorlik kerak edi.',
  );
  assert.equal(nvcGapYasa({ qiyinchilik: '', tasir: '', hissiyot: '', ehtiyoj: '', harakat: '', qadriyat: '' }), '');
});

test('activitiesTekshir va whySwapGapYasa to‘g‘ri ishlaydi', () => {
  const a1 = activitiesTekshir({ lavozim: 'Founder, Math Club', tashkilot: 'School 12', tavsif: 'Led 18 students; wrote 40 sets.' });
  assert.equal(a1.ok, true);
  assert.equal(a1.raqamBor, true);

  const a2 = activitiesTekshir({ lavozim: 'a'.repeat(55), tashkilot: 'School', tavsif: 'No numbers here' });
  assert.equal(a2.ok, false);
  assert.equal(a2.raqamBor, false);

  const gap = whySwapGapYasa(
    { universitet: 'Alpha U', imkoniyat: 'Design Lab', tajriba: 'Kutubxona sinovi', reja: '2 qidiruv usulini solishtirish', boshqaNom: 'Beta U' },
    true,
  );
  assert.match(gap, /Beta U/);
});

test('esseMatniniYig: barcha 7 mashq turi uchun nusxa matni hosil bo‘ladi', () => {
  const h = boshEsseMashqHolat();
  h.buyumlar[0] = { buyum: 'Eski kompas', izoh: 'Yo‘l qidirish' };
  assert.match(esseMatniniYig('essence-objects', h), /1\. Eski kompas — Yo‘l qidirish/);

  h.q10 = ['Adolat'];
  h.q5 = ['Adolat'];
  h.q3 = ['Adolat'];
  h.q1 = 'Adolat';
  h.qiyinchilik = false;
  h.yonalish = true;
  assert.match(esseMatniniYig('core-values-type', h), /Type B/);

  h.baholar = { values: 2, vulnerability: 1, sowhat: 1, craft: 2 };
  assert.match(esseMatniniYig('great-essay-test', h), /6\/8/);

  h.nvc.qiyinchilik = 'Loyiha xatosi';
  h.nvc.hissiyot = 'Ranjish';
  h.nvc.ehtiyoj = 'Aniqlik';
  assert.match(esseMatniniYig('feelings-needs', h), /Gap shabloni:/);

  h.whySwap = { universitet: 'Alpha U', imkoniyat: 'Design Lab', tajriba: 'Sinov', reja: 'Tadqiqot', boshqaNom: 'Beta U' };
  assert.match(esseMatniniYig('why-swap-test', h), /Why this college/);

  h.activity = { lavozim: 'Founder', tashkilot: 'Club', tavsif: 'Organized 5 events' };
  assert.match(esseMatniniYig('activities-counter', h), /Position \(7\/50\)/);

  h.suhbat = { self: 'Matematika va kod' };
  assert.match(esseMatniniYig('interview-prep', h), /Matematika va kod/);

  h.tavsiyaXat = {
    kim: 'Aziz aka',
    fan: 'Fizika',
    yonalish: 'Engineering',
    muddat: '2027-01-01',
    tizim: 'Common App',
    voqea: 'laboratoriya xatosini topib qayta sinashim',
    til: 'en',
  };
  const enXat = tavsiyaXatiYasa(h.tavsiyaXat);
  assert.match(enXat, /Dear Aziz aka/);
  assert.match(enXat, /Engineering/);
  assert.match(esseMatniniYig('rec-request-builder', h), /2027-01-01/);

  h.bragSheet = {
    tavsiyachi: 'Fizika o‘qituvchisi',
    universitetlar: 'MIT, Cornell (Engineering)',
    muddatlar: '2027-01-01, Common App',
    voqea1: 'Laboratoriyada xatoni topib qayta bajardim',
    voqea2: 'Kichik sinflarga 3 ta dars o‘tdim',
    voqea3: '',
    fazilat: 'Qiziquvchanlik, mas’uliyat',
    faoliyat: 'Fizika olimpiadasi, maktab klubi',
    tarjima: 'Inglizcha tayyor',
  };
  assert.equal(bragSheetSanoq(h.bragSheet), 8);
  assert.match(esseMatniniYig('brag-sheet-builder', h), /Fizika o‘qituvchisi uchun/);
  assert.match(esseMatniniYig('brag-sheet-builder', h), /1\. Laboratoriyada/);
});


test('honors-builder va resume-builder: tozalash, sanoq va matn yig‘ish to‘g‘ri ishlaydi', () => {
  const toz = esseMashqniTozala({
    mukofotlar: [
      { nom: 'Regional Physics Olympiad, 3rd place', daraja: 'regional', sinf: '10' },
      { nom: 'Invalid level', daraja: 'galaxy', sinf: '11' },
    ],
    resume: {
      ism: 'Dilnoza Karimova',
      aloqa: 'dilnoza@example.com · Tashkent',
      talim: 'School No. 12, 2023–2027',
      faoliyatlar: 'Founder, Math Circle',
      mukofotlar: 'Physics Olympiad, 3rd place',
      tillar: 'Uzbek, English',
    },
  });

  assert.equal(toz.mukofotlar.length, 5);
  assert.equal(toz.mukofotlar[0].daraja, 'regional');
  assert.equal(toz.mukofotlar[1].daraja, 'school');
  assert.equal(mukofotSanoq(toz.mukofotlar), 2);
  assert.match(esseMatniniYig('honors-builder', toz), /Regional Physics Olympiad/);
  assert.match(esseMatniniYig('honors-builder', toz), /State \/ Regional/);

  assert.equal(resumeSanoq(toz.resume), 6);
  const rv = resumeMatniYasa(toz.resume);
  assert.match(rv, /DILNOZA KARIMOVA/);
  assert.match(rv, /EDUCATION:/);
  assert.match(rv, /ACTIVITIES & LEADERSHIP:/);
  assert.equal(esseMatniniYig('resume-builder', toz), rv);
});
