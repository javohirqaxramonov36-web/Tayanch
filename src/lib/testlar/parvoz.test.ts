import test from 'node:test';
import assert from 'node:assert/strict';
import {
  parvozX,
  izoh,
  halqalar,
  yangi,
  tikla,
  oraliq,
  topshiriqlar,
  type Formula,
} from '../sat/parvoz/model.ts';

const { h, k, a } = oraliq;
const markazlar = [
  [6, 8, 6],
  [4.75, 6.75, 6.75],
  [7.5, 7.5, 3.5],
];
topshiriqlar.forEach(({ nishon }, i) => {
  test(`Parvoz ${i + 1} — yagona yechim va halqa markazlari`, () => {
    const yechim: Formula[] = [];
    assert.deepEqual(
      halqalar(i, nishon).map((t) => t.y),
      markazlar[i],
    );
    for (let x = h.min; x <= h.max; x += h.step)
      for (let y = k.min; y <= k.max; y += k.step)
        for (let v = a.min; v <= a.max; v += a.step) {
          const f = { h: x, k: y, a: v };
          if (halqalar(i, f).every((t) => t.otdi)) yechim.push(f);
        }
    assert.deepEqual(yechim, [nishon]);
    assert.notDeepEqual(yangi(i).formula, nishon);
  });
});
test('Oldingi parvoz izi mustaqil, yo‘nalish va masofa saqlanadi', () => {
  const f = yangi();
  f.iz = { ...f.formula };
  f.formula.k = 8;
  const qayta = tikla(JSON.stringify(f));
  assert.deepEqual(qayta, f);
  assert.deepEqual(
    halqalar(0, qayta.iz!).map((n) => n.farq),
    [-3, -3, -3],
  );
  assert.ok(halqalar(0, qayta.formula).every((n) => n.otdi));
  assert.equal(halqalar(0, { ...qayta.formula, a: -0.25 })[0].farq, 1);
});
test('Buzilgan, chegaradan yoki qadamdan tashqari holat tiklanmaydi', () => {
  for (const s of [
    null,
    '',
    '[',
    JSON.stringify(yangi(0)).replace('"bosqich":0', '"bosqich":8'),
    JSON.stringify({ bosqich: 1, formula: { h: 4, k: 8, a: -0.4 } }),
  ]) {
    assert.deepEqual(tikla(s), yangi());
  }
});
test('Barcha 36 formulada kema uchala halqa ustunini kesib o‘tadi', () => {
  for (let x = h.min; x <= h.max; x += h.step)
    for (let y = k.min; y <= k.max; y += k.step)
      for (let v = a.min; v <= a.max; v += a.step) {
        const f = { h: x, k: y, a: v };
        assert.ok(parvozX(f, 0) < 2);
        assert.ok(parvozX(f, 1) > 6);
      }
});
test('Maslahat cho‘qqi, kenglik va balandlikni ajratadi', () => {
  const f = topshiriqlar[2].nishon;
  assert.match(izoh(2, { ...f, h: 5 }), /midpoint/);
  assert.match(izoh(2, { ...f, a: -0.25 }), /too wide/);
  assert.match(izoh(2, { ...f, a: -0.75 }), /too narrow/);
  assert.match(izoh(2, { ...f, k: 6 }), /Raise k by 2/);
  assert.match(izoh(1, { ...topshiriqlar[1].nishon, k: 8 }), /Lower k by 1/);
});
