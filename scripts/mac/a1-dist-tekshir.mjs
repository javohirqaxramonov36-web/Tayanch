#!/usr/bin/env node
// A1 statik build'i saytga chiqishidan oldin: xususiy paketdagi savol matnlari dist/ ga tushmaganini tekshiradi.
// Ishlatish: node scripts/mac/a1-dist-tekshir.mjs <xususiy content papkasi> <dist papkasi>
// Faqat sonlarni chiqaradi, matnning o'zini hech qachon chiqarmaydi. Topilsa chiqish kodi 1.
import fs from 'node:fs';
import path from 'node:path';

const [manba, dist] = process.argv.slice(2);
if (!manba || !dist) {
  console.error('Ishlatish: a1-dist-tekshir.mjs <content papkasi> <dist papkasi>');
  process.exit(2);
}

const norm = (s) => s.replace(/\s+/g, ' ').trim();

function fayllar(papka, mos) {
  const natija = [];
  for (const e of fs.readdirSync(papka, { withFileTypes: true })) {
    const p = path.join(papka, e.name);
    const st = fs.statSync(p);
    if (st.isDirectory()) natija.push(...fayllar(p, mos));
    else if (mos(e.name)) natija.push(p);
  }
  return natija;
}

const matnlar = [];
const yigish = (v) => {
  if (typeof v === 'string') {
    const s = norm(v);
    if (s.length >= 40 && s.includes(' ') && !/^https?:/.test(s)) matnlar.push(s.slice(0, 60));
  } else if (Array.isArray(v)) v.forEach(yigish);
  else if (v && typeof v === 'object') Object.values(v).forEach(yigish);
};
const savolFayllari = fayllar(manba, (n) => n === 'questions.json');
for (const f of savolFayllari) yigish(JSON.parse(fs.readFileSync(f, 'utf8')));

const ochish = (s) => s
  .replace(/&quot;/g, '"').replace(/&#0*39;|&#x0*27;|&apos;/gi, "'")
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
let matn = '';
for (const f of fayllar(dist, (n) => /\.(html|js|json|txt|xml)$/.test(n))) {
  const x = fs.readFileSync(f, 'utf8');
  matn += norm(ochish(x)) + '\n' + norm(ochish(x.replace(/<[^>]+>/g, ' '))) + '\n';
}

const topildi = matnlar.filter((s) => matn.includes(s)).length;
console.log(`a1-dist-tekshir: ${savolFayllari.length} ta questions.json, ${matnlar.length} ta matn, dist'da topilgan: ${topildi}`);
if (savolFayllari.length === 0 || matnlar.length === 0) {
  console.error('a1-dist-tekshir: xususiy paketda savol topilmadi, tekshiruv ma’nosiz');
  process.exit(1);
}
process.exit(topildi > 0 ? 1 : 0);
