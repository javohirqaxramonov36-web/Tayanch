import { test } from 'node:test';
import assert from 'node:assert/strict';
import { royxatTuz, oylikReja, oyOldin, davlatMosmi, darajaMosmi, type Nomzod } from '../shaxsiyRoyxat.ts';

const bugun = '2026-12-06';
const uni = (slug: string, o: Partial<Nomzod> & { ielts?: number | null; usd?: number | null; yordam?: boolean | null } = {}): Nomzod => ({
  tur: 'universitet', slug, nom: slug, davlat: o.davlat ?? 'buyuk-britaniya', davlatNom: '', daraja: 'bakalavr',
  sana: o.sana ?? null, muddatMatn: null, havola: 'https://x.test',
  xulosa: { slug, nom: slug, davlat: o.davlat ?? 'buyuk-britaniya', ielts: o.ielts === undefined ? 6.5 : o.ielts, xarajatUsd: o.usd === undefined ? 40000 : o.usd, yordam: o.yordam ?? true },
});
const grant = (slug: string, o: Partial<Nomzod> = {}): Nomzod => ({
  tur: 'grant', slug, nom: slug, davlat: 'aqsh', davlatNom: '', daraja: 'ikkalasi', sana: '2027-02-01', muddatMatn: null, havola: 'https://x.test', toliq: false, ...o,
});

test('guruhlar: mos, yaqin (0.5 kam), tekshirish; 1 balldan ko\'p kam kirmaydi', () => {
  const r = royxatTuz([uni('a', { ielts: 6.5 }), uni('b', { ielts: 7 }), uni('c', { ielts: 7.5 }), uni('d', { ielts: null })],
    { javob: {}, ielts: 6.5, byudjet: null }, bugun);
  assert.deepEqual(r.map((q) => [q.n.slug, q.guruh]), [['a', 'mos'], ['b', 'yaqin'], ['d', 'tekshirish']]);
});

test('byudjet: qimmat bo\'lsa yaqin; muddat o\'tgan kirmaydi', () => {
  const r = royxatTuz([uni('a', { usd: 50000 }), uni('b', { sana: '2026-11-01' })], { javob: {}, ielts: 7, byudjet: 45000 }, bugun);
  assert.deepEqual(r.map((q) => [q.n.slug, q.guruh]), [['a', 'yaqin']]);
});

test("to'liq grant kerak: yordamsiz universitet va to'liq bo'lmagan grant chiqadi", () => {
  const r = royxatTuz([uni('a', { yordam: false, davlat: 'aqsh' }), grant('g1'), grant('g2', { toliq: true })], { javob: { grant: 'toliq' }, ielts: null, byudjet: null }, bugun);
  assert.deepEqual(r.map((q) => q.n.slug), ['g2']);
});

test('davlat va daraja filtrlari', () => {
  assert.equal(davlatMosmi('uk', 'buyuk-britaniya'), true);
  assert.equal(davlatMosmi('uk', 'aqsh'), false);
  assert.equal(davlatMosmi('boshqa', 'kanada'), true);
  assert.equal(davlatMosmi('boshqa', 'aqsh'), false);
  assert.equal(darajaMosmi('mag', 'bakalavr'), false);
  assert.equal(darajaMosmi('mag', 'ikkalasi'), true);
});

test('tartib: muddati yaqinroq oldin, 12 tadan ko\'p emas', () => {
  const ns = Array.from({ length: 15 }, (_, i) => grant(`g${i}`, { sana: `2027-0${(i % 9) + 1}-01` }));
  const r = royxatTuz(ns, { javob: {}, ielts: null, byudjet: null }, bugun);
  assert.equal(r.length, 12);
  assert.equal(r[0].n.sana, '2027-01-01');
});

test('oylik reja: 2 oy oldin boshlash (o\'tgan bo\'lsa joriy oy) va muddat oyi', () => {
  assert.equal(oyOldin('2027-01-13', 2), '2026-11');
  const r = royxatTuz([grant('g', { sana: '2027-01-13' })], { javob: {}, ielts: null, byudjet: null }, bugun);
  const reja = oylikReja(r, bugun);
  assert.deepEqual(reja.map((b) => b.oy), ['2026-12', '2027-01']);
});

test("IELTS kiritilmasa talabli universitet 'mos' emas; sanasiz grant 'tekshirish'", () => {
  const r = royxatTuz([uni('a', { ielts: 6.5 }), grant('g', { sana: null })], { javob: {}, ielts: null, byudjet: null }, bugun);
  assert.deepEqual(r.map((q) => [q.n.slug, q.guruh]), [['a', 'tekshirish'], ['g', 'tekshirish']]);
});

import { keyingiQadamlar, icsMatni } from '../shaxsiyRoyxat.ts';
test('keyingi qadam: magistr grant SOP, bakalavr universitet essay', () => {
  assert.deepEqual(keyingiQadamlar(grant('g'), 'mag').map((q) => q.dars), ['13-scholarship-esselari', '10-statement-of-purpose', '14-tavsiyanoma-va-hujjatlar']);
  assert.equal(keyingiQadamlar(uni('u'), 'bak')[0].dars, '05-personal-essay-mavzu');
});
test('ics: butun kun, ertasi DTEND, ikki eslatma; sanasiz null', () => {
  const s = icsMatni({ nom: 'A, B', sana: '2027-01-31', havola: 'https://x.test', slug: 'a' }, '20261206T000000Z')!;
  assert.match(s, /DTSTART;VALUE=DATE:20270131/);
  assert.match(s, /DTEND;VALUE=DATE:20270201/);
  assert.equal((s.match(/BEGIN:VALARM/g) ?? []).length, 2);
  assert.match(s, /SUMMARY:A\\, B: ariza muddati/);
  assert.equal(icsMatni({ nom: 'x', sana: null, havola: '', slug: 'x' }, ''), null);
});

test('grantning kelajak muddati va to‘liq qamrovi shaxsiy moslik emas (VinUniversity 5.5/$1000 regressiyasi)', () => {
  const vin = grant('vinuniversity-presidents-excellence-scholarship', {
    davlat:'vetnam', daraja:'bakalavr', sana:'2027-01-15', toliq:true,
    tilTalabi:'IELTS 6.5 overall, har bo‘lim kamida 6.0; muqobil imtihonlar bor.',
    tolovTalabi:'Ariza to‘lovi VND 2 000 000, shartli imtiyoz mavjud.',
  });
  const k = { javob:{davlat:'boshqa',daraja:'bak',grant:'toliq'}, ielts:5.5, byudjet:1000 };
  const before=JSON.stringify(k);
  const result=royxatTuz([vin],k,'2026-12-25');
  assert.equal(result.length,1);
  assert.equal(result[0].guruh,'tekshirish');
  assert.match(result[0].sabab,/IELTS 6\.5/);
  assert.match(result[0].sabab,/VND 2 000 000/);
  assert.match(result[0].sabab,/grant g‘oliblariga/);
  assert.equal(JSON.stringify(k),before,'kirish ma’lumoti o‘zgarmaydi');
  assert.equal(royxatTuz([vin],{...k,ielts:9,byudjet:100000},'2026-12-25')[0].guruh,'tekshirish','baland ball ham to‘liq eligibility emas');
});

test('universitetning shaxsiy mosligi faqat kiritilgan ma’lum mezonlar, to‘liq grant yoki kirish kafolati emas', () => {
  const k={javob:{},ielts:6.5,byudjet:50000};
  const u=uni('u');
  const q=royxatTuz([u],k,bugun)[0];
  assert.equal(q.guruh,'mos');
  assert.match(q.sabab,/Kiritilgan mezonlar/);
  assert.match(q.sabab,/to‘liq qabulga moslik emas/);
  assert.equal(royxatTuz([u],{...k,javob:{grant:'toliq'}},bugun)[0].guruh,'tekshirish');
  assert.equal(royxatTuz([u],{...k,ielts:null,byudjet:null},bugun)[0].guruh,'tekshirish');
  const unknown=uni('unknown');
  unknown.xulosa!.yordam=null;
  assert.equal(royxatTuz([unknown],{...k,javob:{grant:'qisman'}},bugun)[0].guruh,'tekshirish');
});
