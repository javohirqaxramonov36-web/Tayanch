import { test } from 'node:test';
import assert from 'node:assert/strict';
import { belgilashQosh, belgilashOlib, belgilashlarniOqi, kesishadimi, kesishganniOlib, BELGILASH_CHEGARA, type Belgilash } from '../belgilash.ts';

const b = (id: string, p: number, s: number, e: number): Belgilash => ({ id, p, s, e });

test('alohida oraliqlar saqlanadi, tartib qism va boshi bo\'yicha', () => {
  let r: Belgilash[] = [];
  r = belgilashQosh(r, b('a', 0, 20, 30));
  r = belgilashQosh(r, b('b', 0, 2, 5));
  r = belgilashQosh(r, b('c', 1, 0, 4));
  assert.deepEqual(r, [b('b', 0, 2, 5), b('a', 0, 20, 30), b('c', 1, 0, 4)]);
});

test('ustma-ust va tutash oraliqlar bittaga qo\'shiladi, eski id qoladi', () => {
  let r = [b('a', 0, 10, 20), b('b', 0, 30, 40)];
  r = belgilashQosh(r, b('n', 0, 18, 30));
  assert.equal(r.length, 1);
  assert.equal(r[0].s, 10);
  assert.equal(r[0].e, 40);
  assert.notEqual(r[0].id, 'n');
  // boshqa qism birlashmaydi
  r = belgilashQosh(r, b('x', 1, 10, 40));
  assert.equal(r.length, 2);
  // ichida joylashgan oraliq o'zgarish bermaydi
  assert.deepEqual(belgilashQosh(r, b('y', 0, 12, 15)), r);
});

test('tartiblanmagan saqlangan ro\'yxat ham to\'g\'ri birlashadi', () => {
  const r = belgilashQosh([b('b', 0, 30, 40), b('a', 0, 0, 5)], b('n', 0, 4, 31));
  assert.deepEqual(r.map((x) => [x.s, x.e]), [[0, 40]]);
});

test('kesishish va olib tashlash', () => {
  const r = [b('a', 0, 10, 20), b('b', 0, 30, 40), b('c', 1, 10, 20)];
  assert.equal(kesishadimi(r, 0, 20, 30), false); // faqat tegib turadi
  assert.equal(kesishadimi(r, 0, 19, 31), true);
  assert.deepEqual(kesishganniOlib(r, 0, 15, 35).map((x) => x.id), ['c']);
  assert.deepEqual(belgilashOlib(r, 'b').map((x) => x.id), ['a', 'c']);
});

test('noto\'g\'ri saqlangan qiymat tashlanadi, eski urinishda bo\'sh ro\'yxat', () => {
  assert.deepEqual(belgilashlarniOqi(undefined), []);
  assert.deepEqual(belgilashlarniOqi([b('a', 0, 1, 2), { id: 'x', p: 0, s: 5, e: 5 }, { id: 1, p: 0, s: 0, e: 2 }, null]), [b('a', 0, 1, 2)]);
});

test('chegaradan oshsa yangi oraliq qo\'shilmaydi', () => {
  const r = Array.from({ length: BELGILASH_CHEGARA }, (_, i) => b('h' + i, 0, i * 10, i * 10 + 2));
  assert.equal(belgilashQosh(r, b('n', 0, 50_000, 50_002)), r);
  // birlashadigan oraliq chegarada ham qo'shiladi
  assert.equal(belgilashQosh(r, b('n', 0, 1, 5)).length, BELGILASH_CHEGARA);
});
