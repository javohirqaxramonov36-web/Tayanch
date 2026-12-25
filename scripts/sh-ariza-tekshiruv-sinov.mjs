// Build first: npm run build && node scripts/sh-ariza-tekshiruv-sinov.mjs
// Tests the generated public grant guide, not private application records.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = path => readFile(new URL(path, import.meta.url), 'utf8');
const sh = await read('../dist/uz/top-admission/grantlar/stipendium-hungaricum/index.html');
const marker = 'id="ariza-tekshiruv"';
const start = sh.indexOf(marker), end = sh.indexOf('</section>', start);
assert.ok(start > sh.indexOf('id="hujjatlar"') && start < sh.indexOf('id="bosqichlar"'), 'checklist follows documents before steps');
assert.ok(end > start, 'checklist section closes');
const body = sh.slice(start, end);
assert.match(body, /aria-labelledby="ariza-tekshiruv-h"/);
assert.match(body, /id="ariza-tekshiruv-h"/);
assert.equal((sh.match(/href="#ariza-tekshiruv"/g) || []).length, 2, 'both desktop and mobile TOC');
for (const page of ['page=10','page=13','page=25','page=16']) assert.ok(body.includes(page), 'official source '+page);
assert.match(body, /Certificate of Withdrawal barcha arizachilar uchun majburiy deb tasdiqlanmagan/);
assert.match(body, /transcript o‘rnini bosmaydi/);
assert.match(body, /15-yanvar 2027, 18:00/);
assert.match(body, /1-fevralgacha uzaytirilgan/);
assert.match(body, /1-avgust 2027/);
assert.match(body, /4 MB/);
assert.match(body, /Submit/);
assert.doesNotMatch(body, /muallifining tajribasi|saralashdan o‘tmagan|rad etilishning aniq sababi/i, 'no identifiable rejection anecdote');
const nonSh = await read('../dist/uz/top-admission/grantlar/king-saud-external-scholarship/index.html');
assert.ok(!nonSh.includes(marker) && !nonSh.includes('href="#ariza-tekshiruv"'), 'SH-only section');
const data = JSON.parse(await read('../src/data/topAdmission/grantlar/stipendium-hungaricum.json'));
const transcript = data.qollanma.hujjatlar.find(x => x.qiymat.startsWith('Transcript of Records:'));
const missing = data.qollanma.hujjatlar.find(x => x.qiymat.startsWith('Kechiktirish faqat'));
assert.match(transcript.qiymat, /eng yuqori ta’lim bosqichingizdagi barcha tugallangan semestr/);
assert.match(transcript.qiymat, /muddatidan keyin yuklab bo‘lmaydi/);
assert.match(missing.qiymat, /2027-yil 1-avgustgacha/);
assert.match(missing.qiymat, /Transcript bu istisnoga kirmaydi/);
assert.equal(data.deadline.qiymat,'2027-02-01','general portal deadline unchanged');
assert.equal(data.qollanma.bosqichlar[0].sana.qiymat,'2027-01-15','safe Uzbekistan earlier target unchanged');
assert.ok(data.qollanma.rasmiy_havolalar.some(h=>h.url.endsWith('Checklist_2027.pdf')));
console.log('SH guide checklist: generated route, order, headings, both TOCs, official sources, scope, privacy and deadline distinctions passed.');
