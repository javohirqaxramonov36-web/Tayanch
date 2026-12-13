import test from 'node:test';
import assert from 'node:assert/strict';
import { halqalar, topshiriqlar, oraliq } from '../sat/parvoz/model.ts';
import { bank, keyingiSinov, qayd, sinovniTikla, teng, yechim, type Sinov } from '../sat/parvoz/sinov.ts';

test('Har bir yangi sinovda uchta ko‘rinadigan halqa, bitta yechim va hisoblangan izoh bor', () => {
  const { h, k, a } = oraliq;
  assert.ok(bank.length > 1);
  for (const f of bank) {
    assert.ok(!topshiriqlar.some((t) => teng(t.nishon, f)));
    const halqa = halqalar(f, f);
    assert.ok(halqa.every((n) => n.y > 0 && n.y <= 8));
    let son = 0;
    for (let x = h.min; x <= h.max; x += h.step)
      for (let y = k.min; y <= k.max; y += k.step)
        for (let v = a.min; v <= a.max; v += a.step)
          if (halqalar(f, { h: x, k: y, a: v }).every((n) => n.otdi)) son++;
    assert.equal(son, 1);
    const [u, v, w] = halqa;
    const aHaqiqiy = (u.y + w.y - 2 * v.y) / 8;
    const hHaqiqiy = 4 - (w.y - u.y) / (8 * aHaqiqiy);
    const kHaqiqiy = v.y - aHaqiqiy * (4 - hHaqiqiy) ** 2;
    const matn = yechim(f);
    assert.ok(matn.joy.endsWith('h = ' + hHaqiqiy + '.'));
    assert.ok(matn.egri.endsWith('= −' + -aHaqiqiy + '.'));
    assert.ok(matn.tepa.endsWith('= ' + kHaqiqiy + '.'));
  }
});
test('Bitta davrda takror yo‘q, chegarada ham oldingi nishon qaytmaydi', () => {
  let s: Sinov | undefined;
  for (let m = 0; m < 3; m++) {
    const bor = new Set();
    for (let i = 0; i < bank.length; i++) {
      const old = s;
      s = keyingiSinov(s);
      if (old) assert.ok(!teng(s.nishon, old.nishon));
      bor.add(JSON.stringify(s.nishon));
      s = qayd(s);
    }
    assert.equal(bor.size, bank.length);
  }
});
test('Qaytish, ikki marta bosish va qayta yuklashda aynan bitta urinish hisoblanadi', () => {
  const s = keyingiSinov();
  assert.deepEqual(keyingiSinov({ ...s, faol: false }), s);
  const bir = qayd(s);
  assert.equal(bir.jami, 1);
  assert.equal(bir.yutuq, 0);
  assert.deepEqual(qayd(sinovniTikla(JSON.stringify(bir))!), bir);
  const ikki = keyingiSinov(bir);
  const uch = qayd({ ...ikki, formula: { ...ikki.nishon } });
  assert.equal(uch.jami, 2);
  assert.equal(uch.yutuq, 1);
  assert.deepEqual(sinovniTikla(JSON.stringify(uch)), uch);
});
test('Buzilgan hisob yoki diapazondan tashqari holat qabul qilinmaydi', () => {
  const s = keyingiSinov();
  for (const val of [
    null,
    '{',
    JSON.stringify({ ...s, qolgan: [-1] }),
    JSON.stringify({ ...s, formula: { h: 8 } }),
    JSON.stringify({ ...s, yutuq: 1 }),
    JSON.stringify({ ...s, yakun: true }),
  ])
    assert.equal(sinovniTikla(val), undefined);
});
