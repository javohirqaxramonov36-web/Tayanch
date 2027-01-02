import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  boshTopshirishHolat,
  byudjetHisobla,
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

test('topshirishMashqniTozala va topshirishMatniniYig xavfsiz ishlaydi', () => {
  assert.deepEqual(topshirishMashqniTozala(null), boshTopshirishHolat());
  assert.equal(raqamFormat(15000, 'USD'), '15 000 USD');

  const h = topshirishMashqniTozala({
    byudjet: { valyuta: 'GBP', xarajat: '30000', grant: '10000', oila: '12000' },
    offerA: { nom: 'Uni A', turi: 'shartsiz', xarajat: '30000', grant: '20000' },
    offerB: { nom: 'Uni B', turi: 'notogri', xarajat: '28000', grant: '10000' },
  });
  assert.equal(h.byudjet.valyuta, 'GBP');
  assert.equal(h.offerB.turi, 'shartli');
  assert.match(topshirishMatniniYig('budget-calc', h), /8 000 GBP/);
  assert.match(topshirishMatniniYig('offer-compare', h), /Arzonroq: A/);
});
