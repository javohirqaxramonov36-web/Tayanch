// Mock natijasi: savol bo'yicha ko'rib chiqish (src/lib/sat/mockKorish.ts).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  filtrla, filtrSonlari, boshFiltr, qoshniFiltr, savolNatija, tushuntirishQadamlari, qaytaYechishRef, type KorishSavol,
} from '../sat/mockKorish.ts';
import { urlTanlov } from '../savolBanki.ts';

const q = (section: 'rw' | 'math', answered: boolean, is_correct: boolean, flagged = false): KorishSavol => ({ section, answered, is_correct, flagged });
const qs = [q('rw', true, true), q('rw', true, false, true), q('rw', false, false, true), q('math', true, false), q('math', true, true, true)];

test('filtrlar va sonlar', () => {
  assert.deepEqual(filtrSonlari(qs), { all: 5, incorrect: 2, flagged: 3, unanswered: 1 });
  assert.equal(filtrla(qs, 'incorrect').every((x) => x.answered && !x.is_correct), true);
  assert.equal(savolNatija(q('rw', false, false)), 'unanswered');
  assert.equal(savolNatija(q('rw', true, true)), 'correct');
});

test('boshlang\'ich filtr: xato bo\'lsa Incorrect, aks holda All', () => {
  assert.equal(boshFiltr(qs), 'incorrect');
  assert.equal(boshFiltr([q('rw', true, true), q('rw', false, false)]), 'all');
});

test('strelka tugmalari aylanadi', () => {
  assert.equal(qoshniFiltr('all', 'ArrowRight'), 'incorrect');
  assert.equal(qoshniFiltr('all', 'ArrowLeft'), 'unanswered');
  assert.equal(qoshniFiltr('unanswered', 'ArrowRight'), 'all');
  assert.equal(qoshniFiltr('flagged', 'Home'), 'all');
  assert.equal(qoshniFiltr('all', 'End'), 'unanswered');
  assert.equal(qoshniFiltr('all', 'Enter'), null);
});

test('tushuntirish qadamlari: faqat 2–6 ta bo\'sh bo\'lmagan matn', () => {
  assert.deepEqual(tushuntirishQadamlari([' Find the clue. ', 'Predict.', 'Match.']), ['Find the clue.', 'Predict.', 'Match.']);
  assert.equal(tushuntirishQadamlari(['Only one']), null);
  assert.equal(tushuntirishQadamlari(['a', '', 'c']), null);
  assert.equal(tushuntirishQadamlari(['a', 2]), null);
  assert.equal(tushuntirishQadamlari(Array(7).fill('x')), null);
  assert.equal(tushuntirishQadamlari(null), null);
  assert.equal(tushuntirishQadamlari('a. b.'), null);
});

test('Redo incorrect: har bo\'lim uchun bank retry=1', () => {
  const r = qaytaYechishRef(qs);
  assert.deepEqual(r.map((x) => [x.section, x.soni]), [['rw', 1], ['math', 1]]);
  const t = urlTanlov(`?${r[0].ref.split('?')[1]}`);
  assert.equal(t?.qaytaYechish, true);
  assert.equal(t?.section, 'rw');
  assert.equal(t?.rejim, 'practice');
  assert.deepEqual(qaytaYechishRef([q('rw', true, true)]), []);
  const kop = Array.from({ length: 12 }, () => q('math', true, false));
  assert.ok(qaytaYechishRef(kop)[0].ref.includes('size=20'));
});
