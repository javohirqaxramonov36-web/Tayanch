import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filtrlaElementlar,
  kutubxonaKalit,
  kutubxonaSaqlashHolati,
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


test('saqlanganlar faqat mavjud katalog IDlarini sanaydi; begona IDni yo‘qotmaydi', () => {
  let raw = '["a1", "a1", "kelajak", 5, ""]';
  const yozuv = { getItem: () => raw, setItem: (_k: string, v: string) => { raw = v; } };
  const s = kutubxonaSaqlashHolati('namuna', ['a1', 'a2'], () => yozuv);
  assert.deepEqual([...s.holat().saqlanganlar], ['a1']);
  assert.deepEqual([...s.almashtir('a2').saqlanganlar], ['a1', 'a2']);
  assert.deepEqual(JSON.parse(raw), ['a1', 'kelajak', 'a2']);
  assert.deepEqual([...s.almashtir('noma’lum').saqlanganlar], ['a1', 'a2']);
});

test('bloklangan o‘qish saqlanganlarni faqat shu tabda saqlaydi', () => {
  let tries = 0;
  const s = kutubxonaSaqlashHolati('namuna', ['a1', 'a2'], () => {
    tries++;
    throw Error('storage denied');
  });
  assert.equal(s.holat().faqatSeans, true);
  assert.deepEqual([...s.almashtir('a1').saqlanganlar], ['a1']);
  s.yangila();
  assert.deepEqual([...s.holat().saqlanganlar], ['a1']);
  assert.equal(tries, 1);
});

test('quota xatosida o‘qilgan material va yangi holat saqlanadi, keyin qayta yozilmaydi', () => {
  let raw = '["a1"]';
  let yozish = 0;
  const yozuv = {
    getItem: () => raw,
    setItem: () => { yozish++; throw Error('quota'); },
  };
  const s = kutubxonaSaqlashHolati('namuna', ['a1', 'a2'], () => yozuv);
  assert.equal(s.holat().faqatSeans, false);
  assert.deepEqual([...s.almashtir('a2').saqlanganlar], ['a1', 'a2']);
  assert.equal(s.holat().faqatSeans, true);
  raw = '[]';
  s.yangila();
  assert.deepEqual([...s.almashtir('a1').saqlanganlar], ['a2']);
  assert.equal(yozish, 1);
});

test('boshqa tabdagi yangilanish yo‘qolmaydi va yangila orqali ko‘rinadi', () => {
  let raw = '[]';
  const yozuv = { getItem: () => raw, setItem: (_k: string, v: string) => { raw = v; } };
  const a = kutubxonaSaqlashHolati('namuna', ['a1', 'a2'], () => yozuv);
  const b = kutubxonaSaqlashHolati('namuna', ['a1', 'a2'], () => yozuv);
  a.almashtir('a1');
  b.almashtir('a2');
  a.yangila();
  assert.deepEqual([...a.holat().saqlanganlar], ['a1', 'a2']);
  assert.deepEqual(JSON.parse(raw), ['a1', 'a2']);
});
