// "Mening yo'lim" filtri: Topshirish yo'li vositasidagi davlat javobiga qarab modul ko'rinadimi. Sof funksiya.
export interface FiltrModul { turi: 'hamma' | 'yol'; davlatlar?: readonly string[] }

/** Davlat noma'lum bo'lsa hamma modul ko'rinadi; "yol" modullari faqat o'z davlatlari uchun. */
export function modulKorinadimi(m: FiltrModul, davlat: string | null | undefined): boolean {
  if (!davlat || m.turi !== 'yol') return true;
  return (m.davlatlar ?? []).includes(davlat);
}

/** localStorage qiymatidan davlat id'sini xavfsiz o'qiydi. */
export function davlatniOqi(xom: string | null): string | null {
  if (!xom) return null;
  try {
    const v = JSON.parse(xom) as unknown;
    if (v && typeof v === 'object' && typeof (v as { davlat?: unknown }).davlat === 'string') return (v as { davlat: string }).davlat;
  } catch { /* buzilgan qiymat */ }
  return null;
}
