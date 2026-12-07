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
