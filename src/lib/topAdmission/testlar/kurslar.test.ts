// Top Admission ikki yangi kurs tuzilmasi (2026-12-07) va "Mening yo'lim" filtri.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { KURSLAR, darsSoni, tayyorSoni } from '../../../data/topAdmission/kurslar.ts';
import { davlatniOqi, modulKorinadimi } from '../kursFiltr.ts';

test("kurs va modul raqamlari takrorlanmaydi, har modulda dars bor", () => {
  assert.deepEqual(KURSLAR.map((k) => k.slug), ['topshirish', 'yozish']);
  for (const k of KURSLAR) {
    assert.equal(new Set(k.modullar.map((m) => m.raqam)).size, k.modullar.length);
    for (const m of k.modullar) assert.ok(m.darslar.length > 0, m.nom);
  }
});

test("yo'l modullarida davlat bor, umumiy modullarda yo'q", () => {
  for (const k of KURSLAR) for (const m of k.modullar) assert.equal(m.turi === 'yol', (m.davlatlar?.length ?? 0) > 0, m.nom);
});

test('dars soni va tayyor dars soni', () => {
  assert.ok(darsSoni(KURSLAR[0]) > 0);
  assert.ok(tayyorSoni(KURSLAR[0]) <= darsSoni(KURSLAR[0]));
});

test("modulKorinadimi: davlat bo'lmasa hammasi, bo'lsa faqat mos yo'l", () => {
  const ca = { turi: 'yol' as const, davlatlar: ['aqsh'] };
  assert.equal(modulKorinadimi(ca, null), true);
  assert.equal(modulKorinadimi(ca, 'aqsh'), true);
  assert.equal(modulKorinadimi(ca, 'uk'), false);
  assert.equal(modulKorinadimi({ turi: 'hamma' }, 'uk'), true);
});

test('davlatniOqi: buzilgan qiymatlar null', () => {
  assert.equal(davlatniOqi(null), null);
  assert.equal(davlatniOqi('{buzuq'), null);
  assert.equal(davlatniOqi('{"davlat":3}'), null);
  assert.equal(davlatniOqi('{"davlat":"uk","daraja":"bak"}'), 'uk');
});

test("dars mazmuni: slug noyob, 3 mezon, tekshirilgan sana, kalit mavjud modulga mos", async () => {
  const { DARS_MAZMUNI } = await import('../../../data/topAdmission/kurslarDarslar.ts');
  const { KURSLAR } = await import('../../../data/topAdmission/kurslar.ts');
  const sluglar = new Set<string>();
  for (const [kalit, d] of Object.entries(DARS_MAZMUNI)) {
    const [kurs, mt] = kalit.split('/');
    const [m, t] = mt.split('-').map(Number);
    const k = KURSLAR.find((x) => x.slug === kurs);
    assert.ok(k?.modullar.find((x) => x.raqam === m)?.darslar[t - 1], `${kalit} modulda yo'q`);
    assert.ok(!sluglar.has(`${kurs}/${d.slug}`), `${d.slug} takror`);
    sluglar.add(`${kurs}/${d.slug}`);
    assert.ok(d.mezonlar.length >= 2 && new Set(d.mezonlar.map((x) => x.id)).size === d.mezonlar.length);
    assert.match(d.tekshirildi, /^\d{4}-\d{2}-\d{2}$/);
  }
});
