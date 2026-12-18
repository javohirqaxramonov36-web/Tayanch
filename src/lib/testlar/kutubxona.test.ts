import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filtrlaElementlar,
  kutubxonaKalit,
  saqlashniAlmashtir,
  saqlashniOqi,
  type KutubxonaElement,
} from '../kutubxona.ts';
import { KUTUBXONALAR } from '../../data/kutubxona.ts';

const namuna: KutubxonaElement[] = [
  {
    id: 'a1',
    sarlavha: 'Reading Sample',
    muallif: 'IELTS.org',
    bolim: 'Reading',
    tur: 'havola',
    daraja: 'boshlangich',
    tavsif: 'Rasmiy o‘qish namunalari',
    manba: 'IE03',
    havola: 'https://ielts.org',
    tashqi: true,
    litsenziya: 'rasmiy-ochiq',
    tekshirilgan: '2026-12-18',
  },
  {
    id: 'a2',
    sarlavha: 'Algebra 2e',
    muallif: 'OpenStax',
    bolim: 'Matematika',
    tur: 'kitob',
    daraja: 'orta',
    tavsif: 'Ochiq darslik',
    manba: 'OpenStax',
    havola: 'https://openstax.org',
    tashqi: true,
    litsenziya: 'ochiq-litsenziya',
    tekshirilgan: '2026-12-18',
  },
];

test('kutubxonaKalit qavat nomidan tayanch kaliti yasaydi', () => {
  assert.equal(kutubxonaKalit('ielts'), 'tayanch:ielts-kutubxona');
  assert.equal(kutubxonaKalit('top-admission'), 'tayanch:top-admission-kutubxona');
});

test('saqlashniOqi buzuq JSON va takrorlarni xavfsiz tozalaydi', () => {
  assert.deepEqual(saqlashniOqi(null), []);
  assert.deepEqual(saqlashniOqi('{bad'), []);
  assert.deepEqual(saqlashniOqi('["a1", 123, "", "a1", "a2"]'), ['a1', 'a2']);
});

test('saqlashniAlmashtir elementni qo‘shadi va olib tashlaydi', () => {
  const qoshildi = saqlashniAlmashtir(['a1'], 'a2');
  assert.deepEqual(qoshildi, ['a1', 'a2']);
  assert.deepEqual(saqlashniAlmashtir(qoshildi, 'a1'), ['a2']);
});

test('filtrlaElementlar qidiruv, bo‘lim, daraja va saqlanganlarni tekshiradi', () => {
  assert.equal(filtrlaElementlar(namuna, { qidiruv: 'openstax' }).length, 1);
  assert.equal(filtrlaElementlar(namuna, { bolim: 'Reading' })[0].id, 'a1');
  assert.equal(filtrlaElementlar(namuna, { daraja: 'orta' })[0].id, 'a2');
  assert.equal(
    filtrlaElementlar(namuna, { faqatSaqlangan: true, saqlanganlar: new Set(['a2']) })[0].id,
    'a2',
  );
});

test('barcha qavat kutubxonalarida id noyob va majburiy maydonlar to‘liq', () => {
  for (const [qavat, royxat] of Object.entries(KUTUBXONALAR)) {
    const idlar = new Set<string>();
    if (qavat !== 'ai-academy') {
      assert.ok(royxat.elementlar.length >= 5, `${qavat} kamida 5 element`);
    }
    for (const el of royxat.elementlar) {
      assert.ok(!idlar.has(el.id), `takroriy id: ${el.id}`);
      idlar.add(el.id);
      assert.ok(el.sarlavha && el.muallif && el.bolim && el.manba && el.havola && el.tekshirilgan);
      if (el.tashqi) assert.ok(el.havola.startsWith('https://'), `${el.id} tashqi havola https bo'lishi kerak`);
      else assert.ok(el.havola.startsWith('/uz/'), `${el.id} ichki havola /uz/ bilan boshlanishi kerak`);
    }
  }
});
