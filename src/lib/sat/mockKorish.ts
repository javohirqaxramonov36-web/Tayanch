// Mock natijasi: savol bo'yicha ko'rib chiqish (TopTierPrep oqimi, 3-bosqich). Sof funksiyalar, DOM yo'q.
// Sinov: src/lib/testlar/mockKorish.test.ts. Ekrandagi matn inglizcha (SAT bo'limi).
//
// Qoidalar:
//   - Filtrlar: All / Incorrect (javob berilgan, noto'g'ri) / Flagged (imtihonda "for review") / Unanswered.
//   - Boshlang'ich filtr: xato bo'lsa Incorrect, aks holda All.
//   - Bosqichli tushuntirish faqat savolda `explanation_steps` (2–6 bo'sh bo'lmagan matn) bo'lsa;
//     aks holda tushuntirish butun matn holida qoladi. Qadamlarni muallif yozadi va tasdiqlaydi.
//   - "Redo incorrect": har bo'lim uchun savol banki sessiyasi `retry=1` (server `incorrect_only`):
//     mock javoblari public.attempts da, shuning uchun bank ularni ko'radi.
import type { SavolBolim } from '../../data/satTaksonomiya.ts';
import type { MockNatijaSavol } from './mock.ts';
import { bankRef } from './reja.ts';

export type KorishFiltr = 'all' | 'incorrect' | 'flagged' | 'unanswered';
export const FILTRLAR: readonly KorishFiltr[] = ['all', 'incorrect', 'flagged', 'unanswered'];
export const FILTR_NOMI: Record<KorishFiltr, string> = { all: 'All', incorrect: 'Incorrect', flagged: 'Flagged', unanswered: 'Unanswered' };

export type KorishSavol = Pick<MockNatijaSavol, 'section' | 'answered' | 'is_correct' | 'flagged'>;
export type SavolNatija = 'correct' | 'incorrect' | 'unanswered';

export function savolNatija(q: KorishSavol): SavolNatija {
  if (!q.answered) return 'unanswered';
  return q.is_correct ? 'correct' : 'incorrect';
}

export const NATIJA_NOMI: Record<SavolNatija, string> = { correct: 'Correct', incorrect: 'Incorrect', unanswered: 'No answer' };

export function filtrMos(q: KorishSavol, f: KorishFiltr): boolean {
  if (f === 'all') return true;
  if (f === 'flagged') return q.flagged;
  return savolNatija(q) === f;
}

export function filtrla<T extends KorishSavol>(qs: readonly T[], f: KorishFiltr): T[] {
  return qs.filter((q) => filtrMos(q, f));
}

export function filtrSonlari(qs: readonly KorishSavol[]): Record<KorishFiltr, number> {
  return Object.fromEntries(FILTRLAR.map((f) => [f, filtrla(qs, f).length])) as Record<KorishFiltr, number>;
}

export function boshFiltr(qs: readonly KorishSavol[]): KorishFiltr {
  return filtrla(qs, 'incorrect').length ? 'incorrect' : 'all';
}

/** Strelka tugmalari bilan filtrlar orasida yurish (oxiridan boshiga aylanadi). */
export function qoshniFiltr(joriy: KorishFiltr, kalit: string): KorishFiltr | null {
  const i = FILTRLAR.indexOf(joriy);
  if (kalit === 'ArrowRight' || kalit === 'ArrowDown') return FILTRLAR[(i + 1) % FILTRLAR.length];
  if (kalit === 'ArrowLeft' || kalit === 'ArrowUp') return FILTRLAR[(i - 1 + FILTRLAR.length) % FILTRLAR.length];
  if (kalit === 'Home') return FILTRLAR[0];
  if (kalit === 'End') return FILTRLAR[FILTRLAR.length - 1];
  return null;
}

export const QADAM_MIN = 2;
export const QADAM_MAX = 6;

/** Bosqichli tushuntirish: faqat to'g'ri shakldagi `explanation_steps` dan, aks holda null (butun matn ishlatiladi). */
export function tushuntirishQadamlari(xom: unknown): string[] | null {
  if (!Array.isArray(xom)) return null;
  const q = xom.filter((x): x is string => typeof x === 'string').map((x) => x.trim()).filter(Boolean);
  return q.length === xom.length && q.length >= QADAM_MIN && q.length <= QADAM_MAX ? q : null;
}

/** "Redo incorrect": xatosi bor har bo'lim uchun bank havolasi (retry=1, practice). */
export function qaytaYechishRef(qs: readonly KorishSavol[]): { section: SavolBolim; soni: number; ref: string }[] {
  return (['rw', 'math'] as const).flatMap((section) => {
    const soni = qs.filter((q) => q.section === section && savolNatija(q) === 'incorrect').length;
    return soni ? [{ section, soni, ref: bankRef({ section, qayta: true, rejim: 'practice', hajm: soni > 10 ? 20 : 10 }) }] : [];
  });
}
