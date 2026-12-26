// Pure helpers for the existing five checkboxes and local calendar days.
import { sanaQosh } from '../leitner.ts';
import { sanaTogri } from '../muddat.ts';
export type NutqKunlari = Readonly<Record<string, readonly boolean[]>>;
export function mashqSoni(vals: readonly boolean[] | undefined): number {
  return (vals ?? []).slice(0, 5).filter(x => x === true).length;
}
export function birinchiMashq(vals: readonly boolean[] | undefined): number | null {
  for (let i = 0; i < 5; i++) if (vals?.[i] !== true) return i;
  return null;
}
/** Only the first two explicit tasks specify a language; never infer one for other exercises. */
export function mashqTili(qadam: number | null): 'uz' | 'en' | null {
  return qadam === 0 ? 'uz' : qadam === 1 ? 'en' : null;
}
export function haftalikMashq(days: NutqKunlari, bugun: string) {
  let kunlar = 0, mashqlar = 0;
  if (!sanaTogri(bugun)) return { kunlar, mashqlar };
  for (let i = 0; i < 7; i++) {
    const n = mashqSoni(days[sanaQosh(bugun,-i)]);
    if (n > 0) kunlar++;
    mashqlar += n;
  }
  return { kunlar, mashqlar };
}
