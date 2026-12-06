// Mock imtihon: R&W Highlight & notes sof qoidalari (src/lib/sat/mockBelgi.ts).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { belgiQosh, izohQoy, belgiOchir, belgilarTekshir, belgiParchasi, IZOH_MAKS, BELGI_MAKS } from '../sat/mockBelgi.ts';
import { mockMahalliyTekshir, bushMockMahalliy, mockXarita, xaritaSonlari } from '../sat/mock.ts';

test('belgiQosh: tartib, ustma-ust va tegib turganlar birlashadi, izohlar saqlanadi', () => {
  let b = belgiQosh([], { s: 10, e: 20 });
  b = belgiQosh(b, { s: 0, e: 5, izoh: 'first' });
  assert.deepEqual(b, [{ s: 0, e: 5, izoh: 'first' }, { s: 10, e: 20 }]);
  b = belgiQosh(b, { s: 4, e: 12, izoh: 'join' });
  assert.deepEqual(b, [{ s: 0, e: 20, izoh: 'first · join' }]);
  assert.deepEqual(belgiQosh(b, { s: 30, e: 30 }), b);
  assert.deepEqual(belgiQosh([{ s: 0, e: 5 }], { s: 5, e: 8 }), [{ s: 0, e: 8 }]);
});

test('izohQoy va belgiOchir', () => {
  const b = [{ s: 0, e: 5 }, { s: 8, e: 9 }];
  assert.deepEqual(izohQoy(b, 1, '  key word  '), [{ s: 0, e: 5 }, { s: 8, e: 9, izoh: 'key word' }]);
  assert.deepEqual(izohQoy([{ s: 0, e: 5, izoh: 'x' }], 0, '   '), [{ s: 0, e: 5 }]);
  assert.equal(izohQoy(b, 0, 'a'.repeat(300))[0].izoh!.length, IZOH_MAKS);
  assert.deepEqual(belgiOchir(b, 0), [{ s: 8, e: 9 }]);
});

test('belgilarTekshir: buzuq qiymatlar tashlanadi, chegara va son cheklovi', () => {
  assert.deepEqual(belgilarTekshir('x'), []);
  assert.deepEqual(belgilarTekshir([{ s: 2, e: 1 }, { s: -1, e: 3 }, { s: 0, e: 4.5 }, null, { s: 0, e: 4, izoh: 7 }]), [{ s: 0, e: 4 }]);
  assert.deepEqual(belgilarTekshir([{ s: 0, e: 50 }], 40), []);
  const kop = Array.from({ length: 40 }, (_, i) => ({ s: i * 3, e: i * 3 + 1 }));
  assert.equal(belgilarTekshir(kop).length, BELGI_MAKS);
});

test('belgiParchasi', () => {
  assert.equal(belgiParchasi('The quick   brown fox', { s: 4, e: 17 }), 'quick brown');
  assert.equal(belgiParchasi('a'.repeat(100), { s: 0, e: 100 }, 10), `${'a'.repeat(9)}…`);
});

test('mockMahalliyTekshir: belgilar saqlanadi va tekshiriladi', () => {
  const m = mockMahalliyTekshir(JSON.stringify({ ...bushMockMahalliy(2), belgilar: { q1: [{ s: 0, e: 4, izoh: 'n' }, { s: 9, e: 3 }], q2: 'x' } }));
  assert.deepEqual(m.belgilar, { q1: [{ s: 0, e: 4, izoh: 'n' }] });
  assert.deepEqual(mockMahalliyTekshir(null).belgilar, {});
});

test('xaritaSonlari: Check your work sonlari', () => {
  const javoblar = new Map([['a', { answer: 'A' }], ['b', { flagged: true }], ['c', { answer: 'C', flagged: true }]]);
  const x = mockXarita([{ id: 'a' }, { id: 'b' }, { id: 'c' }, { id: 'd' }], javoblar as never, 0);
  assert.deepEqual(xaritaSonlari(x), { javobli: 2, javobsiz: 2, belgilangan: 2 });
  assert.deepEqual(xaritaSonlari([]), { javobli: 0, javobsiz: 0, belgilangan: 0 });
});
