// Qavat elektron kutubxonalari (E-library) uchun turlar, filtrlash va brauzer saqlash yordamchilari.
// Saqlash birinchi versiyada faqat localStorage da: tayanch:<qavat>-kutubxona.

export type KutubxonaBolim = 'top-admission' | 'sat' | 'ielts' | 'eyuf' | 'ai-academy';
export type KutubxonaTur = 'kitob' | 'pdf' | 'audio' | 'havola';
export type KutubxonaDaraja = 'boshlangich' | 'orta' | 'yuqori' | 'hamma';
export type KutubxonaLitsenziya = 'rasmiy-ochiq' | 'ochiq-litsenziya' | 'tayanch' | 'rasmiy-havola';

export interface KutubxonaElement {
  id: string;
  sarlavha: string;
  muallif: string;
  bolim: string;
  tur: KutubxonaTur;
  daraja: KutubxonaDaraja;
  tavsif: string;
  manba: string;
  havola: string;
  tashqi?: boolean;
  litsenziya: KutubxonaLitsenziya;
  litsenziyaIzoh?: string;
  tekshirilgan: string;
  tekshirishKerak?: boolean;
}

export interface KutubxonaFiltr {
  qidiruv?: string;
  bolim?: string;
  daraja?: string;
  faqatSaqlangan?: boolean;
  saqlanganlar?: Set<string>;
}

export const TUR_NOMI: Record<KutubxonaTur, string> = {
  kitob: 'Kitob',
  pdf: 'PDF',
  audio: 'Audio',
  havola: 'Havola',
};

export const DARAJA_NOMI: Record<KutubxonaDaraja, string> = {
  boshlangich: 'Boshlangʻich',
  orta: 'Oʻrta',
  yuqori: 'Yuqori',
  hamma: 'Barcha darajalar',
};

export const LITSENZIYA_NOMI: Record<KutubxonaLitsenziya, string> = {
  'rasmiy-ochiq': 'Rasmiy bepul',
  'ochiq-litsenziya': 'Ochiq litsenziya',
  tayanch: 'Tayanch materiali',
  'rasmiy-havola': 'Rasmiy manba (himoyalangan)',
};

export const kutubxonaKalit = (qavat: KutubxonaBolim) => `tayanch:${qavat}-kutubxona`;

export function saqlashniOqi(raw: string | null): string[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const seen = new Set<string>();
    for (const x of parsed) {
      if (typeof x === 'string' && x.trim()) seen.add(x);
    }
    return [...seen];
  } catch {
    return [];
  }
}

export function saqlashniAlmashtir(royxat: string[], id: string): string[] {
  const bor = royxat.includes(id);
  return bor ? royxat.filter((x) => x !== id) : [...royxat, id];
}

// Agar brauzer diskka yozolmasa, joriy tabdagi holatni saqlaymiz;
// keyingi storage/pageshow hodisasi uni yo'qotmasligi kerak.
type KutubxonaSaqlash = Pick<Storage, 'getItem' | 'setItem'>;

export function kutubxonaSaqlashHolati(kalit: string, idlar: Iterable<string>, ombor: () => KutubxonaSaqlash) {
  const mavjud = new Set(idlar);
  let barcha: string[] = [];
  let faqatSeans = false;

  const yangila = () => {
    if (!faqatSeans) {
      try { barcha = saqlashniOqi(ombor().getItem(kalit)); }
      catch { faqatSeans = true; }
    }
  };

  const holat = () => ({
    saqlanganlar: new Set(barcha.filter((id) => mavjud.has(id))),
    faqatSeans,
  });

  const almashtir = (id: string) => {
    if (!mavjud.has(id)) return holat();
    // Boshqa tabdagi yangilanish ustidan yozmaslik uchun avval oxirgi holatni o'qi.
    yangila();
    barcha = saqlashniAlmashtir(barcha, id);
    if (!faqatSeans) {
      try { ombor().setItem(kalit, JSON.stringify(barcha)); }
      catch { faqatSeans = true; }
    }
    return holat();
  };

  yangila();
  return { holat, yangila, almashtir };
}

export function filtrlaElementlar(
  elementlar: KutubxonaElement[],
  filtr: KutubxonaFiltr,
): KutubxonaElement[] {
  const q = (filtr.qidiruv ?? '').trim().toLowerCase();
  const bolim = filtr.bolim && filtr.bolim !== 'hammasi' ? filtr.bolim : null;
  const daraja = filtr.daraja && filtr.daraja !== 'hammasi' ? filtr.daraja : null;

  return elementlar.filter((el) => {
    if (filtr.faqatSaqlangan && !filtr.saqlanganlar?.has(el.id)) return false;
    if (bolim && el.bolim !== bolim) return false;
    if (daraja && el.daraja !== daraja && el.daraja !== 'hamma') return false;
    if (!q) return true;
    const matn = `${el.sarlavha} ${el.muallif} ${el.bolim} ${el.tavsif} ${el.manba}`.toLowerCase();
    return matn.includes(q);
  });
}
