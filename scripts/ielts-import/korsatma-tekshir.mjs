// Mock ko'rsatmalari (instr) tekshiruvi: tozalashdan oldin va keyin shubhali naqshlar soni.
// Ishlatish: node scripts/ielts-import/korsatma-tekshir.mjs [tests papkasi] (standart: public/ielts-mock/tests)
// Savol yoki passage matni chiqarilmaydi, faqat sanoq va test nomi.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { tozalaKorsatma } from '../../src/lib/ielts/mock/korsatma.ts';

const papka = process.argv[2] ?? 'public/ielts-mock/tests';
if (!existsSync(papka)) { console.log(`korsatma-tekshir: ${papka} yo'q, tekshiruv o'tkazib yuborildi.`); process.exit(0); }
const naqsh = {
  'savol, write': /\?\s*,\s*write\b/,
  'yopishgan gap': /[a-z0-9)\]]\.[A-Z][a-z]/,
  'bir qatorda TRUE/FALSE': /\S[ \t]+(FALSE|NOT GIVEN|NO)[ \t]+if\b/,
  'belgi oldida bo\'sh joy': /\S[ \t]+[,.;:](\s|$)/,
};
const oldin = {}, keyin = {}, testlar = {};
let jami = 0, ozgardi = 0;
function yur(o, slug) {
  if (Array.isArray(o)) return o.forEach((x) => yur(x, slug));
  if (!o || typeof o !== 'object') return;
  for (const [k, v] of Object.entries(o)) {
    if (k === 'instr' && typeof v === 'string') {
      jami++;
      const t = tozalaKorsatma(v);
      if (t !== v) ozgardi++;
      for (const [n, re] of Object.entries(naqsh)) {
        if (re.test(v)) oldin[n] = (oldin[n] ?? 0) + 1;
        if (re.test(t)) { keyin[n] = (keyin[n] ?? 0) + 1; (testlar[n] ??= new Set()).add(slug); }
      }
    } else yur(v, slug);
  }
}
for (const f of readdirSync(papka).filter((x) => x.endsWith('.json'))) {
  try { yur(JSON.parse(readFileSync(join(papka, f), 'utf8')), f.replace(/\.json$/, '')); } catch { console.log(`o'qib bo'lmadi: ${f}`); }
}
console.log(`ko'rsatmalar: ${jami}, tozalashda o'zgaradi: ${ozgardi}`);
for (const n of Object.keys(naqsh)) console.log(`${n}: oldin ${oldin[n] ?? 0}, keyin ${keyin[n] ?? 0}${testlar[n] ? ` (${[...testlar[n]].slice(0, 5).join(', ')})` : ''}`);
process.exit(Object.values(keyin).some(Boolean) ? 1 : 0);
