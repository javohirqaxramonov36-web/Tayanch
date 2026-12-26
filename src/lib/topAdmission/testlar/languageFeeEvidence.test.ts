import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { grantKorinadimi, toliqQoplaydimi } from '../grantKatalog.ts';
import { arizaTolovTuri } from '../arizaHolati.ts';

const grant = (slug: string) => JSON.parse(readFileSync(new URL(`../../../data/topAdmission/grantlar/${slug}.json`, import.meta.url), 'utf8'));
const today = '2026-12-25';
const verified = (f: {holat: string; source_url: string; qiymat: string}) => {
  assert.equal(f.holat, 'tasdiqlangan');
  assert.match(f.source_url, /^https:\/\//);
  assert.ok(f.qiymat);
};

test('KAIST 2027 regular current fee is paid, limited waiver window already closed', () => {
  const g = grant('kaist-stipendiya');
  assert.equal(arizaTolovTuri(g.ariza_toifasi, today), 'pullik');
  assert.match(g.ariza_tolovi.qiymat, /80 USD.*qaytarilmaydi/);
  assert.match(g.ariza_xarajatlari.universitet.qiymat, /top 5%.*O‘zbekiston ro‘yxatda yo‘q/);
  assert.match(g.ariza_xarajatlari.universitet.qiymat, /6–15-oktabr 2026.*yopilgan/);
  assert.match(g.ariza_tolovi.source_url, /Admissions_Guide_for_2027_admission\.pdf#page=12$/);
  assert.match(g.ariza_toifasi.source_url, /Admissions_Guide_for_2027_admission\.pdf#page=17$/);
  assert.equal(g.deadline.qiymat, '2027-01-14');
  assert.equal(toliqQoplaydimi(g), false);
});

test('English qualification waiver or optional test never implies free admission', () => {
  const n = grant('notre-dame-need-based-aid'), h = grant('harvard-moliyaviy-yordam');
  verified(n.oqish_tili); verified(h.oqish_tili);
  assert.match(n.oqish_tili.qiymat, /IELTS 7\.5 tavsiya.*SAT Reading & Writing 650\+/);
  assert.match(n.ariza_xarajatlari.grant.qiymat, /CSS Profile kerak.*College Board istisnosi.*qabul arizasi waiver‘i alohida/);
  assert.match(h.oqish_tili.qiymat, /TOEFL\/IELTS\/DET majburiy emas.*SAT\/ACT/);
  for (const g of [n, h]) assert.equal(arizaTolovTuri(g.ariza_toifasi, today), 'imtiyoz');
});

test('Dartmouth and Bowdoin aid application processes are distinct', () => {
  const d = grant('dartmouth-moliyaviy-yordam'), b = grant('bowdoin-need-based-aid');
  verified(d.oqish_tili); verified(b.oqish_tili);
  assert.match(d.oqish_tili.qiymat, /kamida ikki yil/);
  assert.match(d.ariza_xarajatlari.grant.qiymat, /CSS Profile uchun fee waiver bermaydi.*ISFAA/);
  assert.match(b.oqish_tili.qiymat, /ixtiyoriy.*minimal EPT balli belgilanmagan/);
  assert.match(b.ariza_xarajatlari.grant.qiymat, /qabuldan keyin.*7 kun.*Student Aid Office.*ISFAA\/IACAC.*Xalqaro transferlarga ichki moliyaviy yordam berilmaydi.*College Board istisnosi/);
  for (const g of [d, b]) assert.equal(arizaTolovTuri(g.ariza_toifasi, today), 'imtiyoz');
});

test('international qualification and degree-specific requirements stay scoped', () => {
  const n = grant('ntu-nanyang-global-scholarship'), m = grant('mcgill-major-entrance-scholarships'), h = grant('hbku-undergraduate-aid');
  for (const g of [n, m, h]) { verified(g.oqish_tili); assert.equal(arizaTolovTuri(g.ariza_toifasi, today), 'pullik'); assert.equal(toliqQoplaydimi(g), false); }
  assert.match(n.oqish_tili.qiymat, /Other International Qualifications.*Writing va Speaking 6\.5.*SAT 1250.*600/);
  assert.match(m.oqish_tili.qiymat, /6\.5\+.*6\.0\+.*One Skill Retake qabul qilinmaydi/);
  assert.match(h.oqish_tili.qiymat, /College of Science and Engineering bakalavr.*6\.5.*barcha HBKU dasturlari uchun yagona talab deb olinmasin/);
});

test('Brown and Yale competitive scores are not universal minimum cutoffs', () => {
  const b = grant('brown-need-based-aid'), y = grant('yale-moliyaviy-yordam');
  for (const g of [b, y]) { verified(g.oqish_tili); assert.equal(grantKorinadimi(g), true); }
  assert.match(b.oqish_tili.qiymat, /IELTS 8\.0 aksar holatda kutiladi.*universal qat’iy qabul cutoffi emas/);
  assert.match(y.oqish_tili.qiymat, /IELTS natijasi 7\.0\+.*qat’iy minimal cutoff emas/);
});
