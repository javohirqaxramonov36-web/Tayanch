// AI Academy kunlik seriyasi: Toshkent kuni bo'yicha (Asia/Tashkent), kunlar 'YYYY-MM-DD' qatori.
// Seriya kunlar to'plamidan hisoblanadi (son saqlanmaydi): ikki qurilmadagi kunlar birlashsa ham to'g'ri chiqadi.
// Sof modul (node --test).

/** Saqlanadigan eng ko'p kun soni (eng yangilari) */
export const MAKS_KUN = 400;

export const toshkentKun = (d: Date = new Date()) =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Tashkent' }).format(d);

const KUN_MS = 86_400_000;
const sanaga = (k: string) => Date.UTC(+k.slice(0, 4), +k.slice(5, 7) - 1, +k.slice(8, 10));
const qatorga = (ms: number) => new Date(ms).toISOString().slice(0, 10);
export const oldingiKun = (k: string) => qatorga(sanaga(k) - KUN_MS);
export const kunmi = (k: unknown): k is string => typeof k === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(k) && !Number.isNaN(sanaga(k));

/** Kunni qo'shadi: tartiblangan, takrorsiz, eng yangi MAKS_KUN tasi */
export function kunQosh(kunlar: readonly string[], kun: string): string[] {
  return [...new Set([...kunlar, kun])].filter(kunmi).sort().slice(-MAKS_KUN);
}

/**
 * Seriya uzunligi. Bugun faol bo'lsa bugundan, bo'lmasa kechadan orqaga uzluksiz kunlar soni
 * (bugun hali qadam qilinmagan bo'lsa seriya uzilmaydi). Kecha ham faol bo'lmasa 0.
 */
export function seriyaUzunligi(kunlar: readonly string[], bugun: string): number {
  const s = new Set(kunlar);
  let k = s.has(bugun) ? bugun : oldingiKun(bugun);
  let n = 0;
  while (s.has(k)) { n++; k = oldingiKun(k); }
  return n;
}
