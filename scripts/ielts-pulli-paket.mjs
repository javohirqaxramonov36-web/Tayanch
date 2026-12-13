// To'liq IELTS buildidan faqat yopiq Storage'ga yuboriladigan fayllarni ajratadi.
// Ochiq build alohida, IELTS manba route'lari bo'lmagan checkout nusxasidan quriladi.
import { cp, lstat, mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { resolve, sep } from 'node:path';

const [toliq, ochiq, yopiq] = process.argv.slice(2).map((p) => resolve(p));
if (!toliq || !ochiq || !yopiq || process.argv.length !== 5) {
  throw new Error('node scripts/ielts-pulli-paket.mjs <toliq-build> <ochiq-build> <yopiq-paket>');
}
const kataloglar = [toliq, ochiq, yopiq];
for (const katalog of kataloglar) {
  if (kataloglar.some((boshqa) => boshqa !== katalog && katalog.startsWith(boshqa + sep))) {
    throw new Error('Build va paket kataloglari bir-biridan mustaqil bo‘lishi kerak.');
  }
}
if (new Set(kataloglar).size !== 3) throw new Error('Build va paket kataloglari turli bo‘lishi kerak.');

async function bormi(yol) {
  try {
    await lstat(yol);
    return true;
  } catch (e) {
    if (e.code === 'ENOENT') return false;
    throw e;
  }
}

async function* fayllar(ildiz, asos = '') {
  for (const element of await readdir(resolve(ildiz, asos), { withFileTypes: true })) {
    const yol = asos ? `${asos}/${element.name}` : element.name;
    if (element.isDirectory()) yield* fayllar(ildiz, yol);
    else if (element.isFile()) yield yol;
    else throw new Error(`Paketda odatiy fayl yoki katalog kutilgan: ${yol}`);
  }
}

const maxfiyPrefikslar = ['uz/ielts', 'ielts-mock', '_ielts-pro'];
const darvozaYoli = 'uz/ielts/kirish/index.html';
const darvoza = await readFile(resolve(ochiq, 'uz/ielts/index.html'), 'utf8');
if (!darvoza.includes('data-ielts-darvoza')) throw new Error('Ochiq buildda IELTS darvozasi topilmadi.');
for (const prefiks of maxfiyPrefikslar.slice(1)) {
  if (await bormi(resolve(ochiq, prefiks))) throw new Error(`Ochiq buildda xususiy katalog: ${prefiks}`);
}
for await (const yol of fayllar(ochiq, 'uz/ielts')) {
  if (!['uz/ielts/index.html', darvozaYoli, 'uz/ielts/worker.js'].includes(yol)) {
    throw new Error(`Ochiq buildda IELTS kontenti topildi: ${yol}`);
  }
}

if (await bormi(yopiq)) throw new Error('Yopiq paket uchun bo‘sh, yangi manzil bering.');
await mkdir(resolve(ochiq, darvozaYoli, '..'), { recursive: true });
await writeFile(resolve(ochiq, darvozaYoli), darvoza, { flag: 'wx' });

// Har safar yangi o‘tish tekshiriladi. Bir martalik ID manzil satrida qolmaydi.
const sessiyaSkripti = `<script>
  const ieltsUrl = new URL(location.href);
  ieltsUrl.searchParams.delete('__ielts_otish');
  history.replaceState(history.state, '', ieltsUrl);
  addEventListener('pageshow', (event) => { if (event.persisted) location.reload(); });
  addEventListener('storage', (event) => {
    if ((event.key === 'tayanch:auth' || event.key === null) && event.newValue === null) {
      navigator.serviceWorker.controller?.postMessage({ tur: 'ielts-chiqish' });
      location.reload();
    }
  });
</script>`;
for (const prefiks of maxfiyPrefikslar) {
  const manba = resolve(toliq, prefiks);
  if (!await bormi(manba)) {
    if (prefiks === 'ielts-mock') continue;
    throw new Error(`To‘liq buildda katalog topilmadi: ${prefiks}`);
  }
  for await (const yol of fayllar(toliq, prefiks)) {
    const obyekt = resolve(yopiq, yol);
    await mkdir(resolve(obyekt, '..'), { recursive: true });
    const sahifaHtml = yol.startsWith('uz/ielts/') && yol.endsWith('/index.html');
    if (sahifaHtml) {
      const html = await readFile(resolve(toliq, yol), 'utf8');
      const joy = html.indexOf('</head>');
      if (joy === -1) throw new Error(`IELTS sahifasida head yakuni yo‘q: ${yol}`);
      await writeFile(obyekt, html.slice(0, joy) + sessiyaSkripti + html.slice(joy), { flag: 'wx' });
    } else {
      await cp(resolve(toliq, yol), obyekt, { errorOnExist: true, force: false });
    }
    if (sahifaHtml && yol !== 'uz/ielts/index.html') {
      // Eski chuqur sahifa manzili brauzerga o'sha yo'l uchun kirish darvozasini beradi.
      const sahifa = resolve(ochiq, yol);
      await mkdir(resolve(sahifa, '..'), { recursive: true });
      await writeFile(sahifa, darvoza, { flag: 'wx' });
    }
  }
}
