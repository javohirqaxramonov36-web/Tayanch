// Qavat elektron kutubxonalaridagi barcha ichki va tashqi havolalarni tekshiradi.
// Ishlatish: npm run kutubxona:tekshir
import fs from 'node:fs';
import path from 'node:path';
import { KUTUBXONALAR } from '../src/data/kutubxona.ts';

const ildiz = process.cwd();
const SANA_RE = /^\d{4}-\d{2}-\d{2}$/;
const qattiq = process.argv.includes('--qattiq');
const ichkiFaqat = process.argv.includes('--ichki');

function ichkiBormi(yol) {
  const toza = yol.replace(/^\/+|\/+$/g, '');
  const index = path.join(ildiz, 'src/pages', toza, 'index.astro');
  const astro = path.join(ildiz, 'src/pages', `${toza}.astro`);
  return fs.existsSync(index) || fs.existsSync(astro);
}

async function tashqiTekshir(url) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 8000);
  try {
    let res = await fetch(url, { method: 'HEAD', redirect: 'follow', signal: ctrl.signal });
    if (res.status === 405 || res.status === 403 || res.status >= 500) {
      res = await fetch(url, { method: 'GET', redirect: 'follow', signal: ctrl.signal });
    }
    return { ok: res.ok, status: res.status };
  } catch (err) {
    return { ok: false, status: err?.name === 'AbortError' ? 'TIMEOUT' : String(err?.message ?? err) };
  } finally {
    clearTimeout(t);
  }
}

let xato = 0;
let jami = 0;
const idlar = new Set();

for (const [qavat, k] of Object.entries(KUTUBXONALAR)) {
  for (const el of k.elementlar) {
    jami++;
    if (idlar.has(el.id)) {
      console.error(`[XATO] ${qavat}: takroriy id: ${el.id}`);
      xato++;
    }
    idlar.add(el.id);

    if (!SANA_RE.test(el.tekshirilgan)) {
      console.error(`[XATO] ${el.id}: tekshirilgan sana noto'g'ri: ${el.tekshirilgan}`);
      xato++;
    }

    if (el.tashqi) {
      if (ichkiFaqat) continue;
      const r = await tashqiTekshir(el.havola);
      const belgi = r.ok ? 'OK' : 'OGOH';
      console.log(`[${belgi}] ${qavat}/${el.id} -> ${r.status} (${el.havola})`);
      if (r.status === 404 || r.status === 410 || (qattiq && !r.ok && r.status !== 403)) xato++;
    } else {
      const bor = ichkiBormi(el.havola);
      console.log(`[${bor ? 'OK' : 'XATO'}] ${qavat}/${el.id} -> ${el.havola}`);
      if (!bor) xato++;
    }
  }
}

console.log(`\nkutubxona:tekshir: ${jami} ta element tekshirildi, ${xato} ta xato.`);
if (xato > 0) process.exit(1);
