// AI Academy pullik darslarini tekshirish va import SQL'ini yasash (ADR 007, docs/ai-academy-reja.md 4-bo'lim).
//   npm run ai-dars:import                      dry-run: tekshiradi va hisobot beradi, hech narsa yozmaydi
//   npm run ai-dars:import -- --sql <fayl>      tasdiqlangan darslar uchun upsert SQL (faqat repodan tashqarida)
// Keyin: supabase db query --linked --yes --file <fayl> (link qilingan worktree'dan; jonli bazaga faqat muallif tasdig'i bilan).
// Manba: TAYANCH_AI_DARSLAR_DIR (standart ~/Tayanch-ai-darslar), ichida <kurs>/<NN>-<slug>.json.
// Har faylda "tasdiqlagan" (muallif) bo'lmasa, dars SQL'ga kirmaydi.
import { readFileSync, readdirSync, existsSync, writeFileSync, statSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve, relative, isAbsolute } from 'node:path';
import { fileURLToPath } from 'node:url';
import { darsniTayyorla, sqlYasa } from './ai-dars/umumiy.mjs';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const DIR = resolve(process.env.TAYANCH_AI_DARSLAR_DIR || join(homedir(), 'Tayanch-ai-darslar'));
const i = process.argv.indexOf('--sql');
const sqlYol = i > -1 ? process.argv[i + 1] : null;

const ichidami = (ota, bola) => { const r = relative(ota, bola); return r === '' || (!r.startsWith('..') && !isAbsolute(r)); };

if (ichidami(ROOT, DIR)) { console.error(`Darslar papkasi repo ichida bo'lmasligi kerak: ${DIR}`); process.exit(1); }
if (!existsSync(DIR)) { console.error(`Darslar papkasi yo'q: ${DIR}`); process.exit(1); }
if (i > -1 && !sqlYol) { console.error('--sql dan keyin fayl yo\'li kerak'); process.exit(1); }
if (sqlYol && ichidami(ROOT, resolve(sqlYol))) { console.error('SQL faylida pullik matn bor: uni repodan tashqariga yozing'); process.exit(1); }

const tayyorlar = [];
const xatolar = [];
const tasdiqsiz = [];
for (const kurs of readdirSync(DIR).filter((k) => statSync(join(DIR, k)).isDirectory()).sort()) {
  for (const f of readdirSync(join(DIR, kurs)).filter((x) => x.endsWith('.json')).sort()) {
    const fayl = `${kurs}/${f}`;
    let xom;
    try { xom = JSON.parse(readFileSync(join(DIR, kurs, f), 'utf8')); } catch (e) { xatolar.push(`${fayl}: JSON o'qilmadi (${e.message})`); continue; }
    const stubYol = join(ROOT, 'src/data/ai-academy', kurs, f);
    const stub = existsSync(stubYol) ? JSON.parse(readFileSync(stubYol, 'utf8')) : null;
    const t = darsniTayyorla(xom, fayl, stub);
    if (t.xatolar.length) { xatolar.push(...t.xatolar); continue; }
    if (!t.tasdiqlangan) { tasdiqsiz.push(fayl); continue; }
    tayyorlar.push(t);
  }
}

console.log(`Papka: ${DIR}`);
console.log(`Tayyor (tasdiqlangan): ${tayyorlar.length}${tayyorlar.length ? ' — ' + tayyorlar.map((t) => `${t.qator.kurs}/${t.qator.slug}`).join(', ') : ''}`);
console.log(`Tasdiqlanmagan (o'tkazib yuboriladi): ${tasdiqsiz.length}${tasdiqsiz.length ? ' — ' + tasdiqsiz.join(', ') : ''}`);
if (xatolar.length) {
  console.error(`Xatolar: ${xatolar.length}`);
  for (const x of xatolar) console.error(`  - ${x}`);
  process.exit(1);
}
if (!sqlYol) { console.log('Dry-run: hech narsa yozilmadi. SQL uchun: --sql <repodan tashqaridagi fayl>'); process.exit(0); }
if (!tayyorlar.length) { console.error('Tasdiqlangan dars yo\'q: SQL yozilmadi'); process.exit(1); }
writeFileSync(resolve(sqlYol), sqlYasa(tayyorlar));
console.log(`SQL yozildi: ${resolve(sqlYol)} (${tayyorlar.length} dars). Repoga qo'shmang.`);
