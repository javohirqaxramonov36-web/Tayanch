import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  bahoXulosasi,
  boshEsseMashqHolat,
  esseMashqniTozala,
  esseMatniniYig,
  esseTuriniTop,
  nvcGapYasa,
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

test('esseMatniniYig: barcha 4 mashq turi uchun nusxa matni hosil bo‘ladi', () => {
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
});
