// AI Academy progressi va XP (docs/ai-academy-reja.md 5-bo'lim). Sof funksiyalar: holatni o'zgartirmaydi, yangisini qaytaradi.
// Kalit tayanch:ai-progress, hisob bilan user_state ga sinxron (holatBirlashtir.ts: har dars va har kun alohida yozuv).
// XP har darsning o'z yozuvida (dars yozuvi butunicha birlashadi), jami XP darslar yig'indisi; seriya kunlardan hisoblanadi.
import type { QadamTuri } from './darsSxema.ts';
import { kunQosh, kunmi } from './seriya.ts';

export const PROGRESS_KALIT = 'tayanch:ai-progress';

export const XP = { qadam: 5, birinchiUrinish: 5, promptMashq: 10, dars: 20 } as const;

export interface DarsHolat {
  /** Oxirgi ochilgan qadam indeksi */
  qadam: number;
  /** Bajarilgan qadam id lari (XP bir marta) */
  bajarilgan: string[];
  /** Kamida bir marta noto'g'ri javob berilgan tanlov qadamlari (birinchi urinish bonusi berilmaydi) */
  xato: string[];
  xp: number;
  tugadi: boolean;
  /** Oxirgi o'zgarish (ms) */
  t: number;
}
export interface AiProgress { versiya: 1; darslar: Record<string, DarsHolat>; kunlar: string[] }

export const boshProgress = (): AiProgress => ({ versiya: 1, darslar: {}, kunlar: [] });
const boshDars = (): DarsHolat => ({ qadam: 0, bajarilgan: [], xato: [], xp: 0, tugadi: false, t: 0 });

const obyekt = (x: unknown): x is Record<string, unknown> => !!x && typeof x === 'object' && !Array.isArray(x);
const matnlar = (x: unknown) => (Array.isArray(x) ? [...new Set(x.filter((s): s is string => typeof s === 'string'))] : []);
const son = (x: unknown) => (typeof x === 'number' && Number.isFinite(x) && x >= 0 ? Math.floor(x) : 0);

/** Noto'g'ri yoki eski qiymatdan xavfsiz holat (localStorage yoki serverdan kelgan) */
export function darsHolatTozala(x: unknown): DarsHolat | null {
  if (!obyekt(x)) return null;
  return { qadam: son(x.qadam), bajarilgan: matnlar(x.bajarilgan), xato: matnlar(x.xato), xp: son(x.xp), tugadi: x.tugadi === true, t: son(x.t) };
}
export function progressniTozala(x: unknown): AiProgress {
  const p = boshProgress();
  if (!obyekt(x)) return p;
  if (obyekt(x.darslar)) for (const [id, d] of Object.entries(x.darslar)) {
    const h = darsHolatTozala(d);
    if (h) p.darslar[id] = h;
  }
  if (Array.isArray(x.kunlar)) p.kunlar = x.kunlar.filter(kunmi).reduce<string[]>((a, k) => kunQosh(a, k), []);
  return p;
}

const darsniOl = (p: AiProgress, id: string) => p.darslar[id] ?? boshDars();
const qoy = (p: AiProgress, id: string, d: DarsHolat, kun?: string): AiProgress => ({
  ...p,
  darslar: { ...p.darslar, [id]: d },
  kunlar: kun ? kunQosh(p.kunlar, kun) : p.kunlar,
});

/** Qadam uchun beriladigan XP (birinchi bajarilishda) */
export function qadamXp(tur: QadamTuri, birinchiUrinish: boolean): number {
  return XP.qadam + (tur === 'tanlov' && birinchiUrinish ? XP.birinchiUrinish : 0) + (tur === 'prompt-mashq' ? XP.promptMashq : 0);
}

/** Qadam bajarildi. Oldin bajarilgan bo'lsa XP qo'shilmaydi (faqat vaqt va kun). */
export function qadamniBajar(p: AiProgress, dars: string, qadam: { id: string; tur: QadamTuri }, kun: string, t: number): AiProgress {
  const d = darsniOl(p, dars);
  if (d.bajarilgan.includes(qadam.id)) return qoy(p, dars, { ...d, t }, kun);
  const xp = qadamXp(qadam.tur, !d.xato.includes(qadam.id));
  return qoy(p, dars, { ...d, bajarilgan: [...d.bajarilgan, qadam.id], xp: d.xp + xp, t }, kun);
}

/** Tanlov qadamida noto'g'ri javob: shu qadamda birinchi urinish bonusi endi yo'q */
export function xatoniQayd(p: AiProgress, dars: string, qadamId: string, t: number): AiProgress {
  const d = darsniOl(p, dars);
  if (d.xato.includes(qadamId) || d.bajarilgan.includes(qadamId)) return p;
  return qoy(p, dars, { ...d, xato: [...d.xato, qadamId], t });
}

/** Qaysi qadamda turgani ("Davom etish" shu yerdan) */
export function joyniYoz(p: AiProgress, dars: string, qadam: number, t: number): AiProgress {
  const d = darsniOl(p, dars);
  if (d.qadam === qadam) return p;
  return qoy(p, dars, { ...d, qadam, t });
}

/** Dars tugadi: XP bir marta */
export function darsniTugat(p: AiProgress, dars: string, kun: string, t: number): AiProgress {
  const d = darsniOl(p, dars);
  if (d.tugadi) return p;
  return qoy(p, dars, { ...d, tugadi: true, xp: d.xp + XP.dars, t }, kun);
}

export const jamiXp = (p: AiProgress) => Object.values(p.darslar).reduce((a, d) => a + d.xp, 0);

/** Oxirgi o'zgartirilgan, tugamagan dars ("Davom etish" uchun; katalog 2-bosqichda ishlatadi) */
export function oxirgiDars(p: AiProgress): { id: string; qadam: number } | null {
  const e = Object.entries(p.darslar).filter(([, d]) => !d.tugadi && d.t > 0).sort((a, b) => b[1].t - a[1].t)[0];
  return e ? { id: e[0], qadam: e[1].qadam } : null;
}
