// AI Academy dars sxemasi (ADR 007, docs/ai-academy-reja.md 2-bo'lim). Bitta format: bepul darslar repodagi JSON,
// pullik darslar keyin Supabase RPC javobi (3-bosqich). Ikkalasi ham shu tekshiruvdan o'tadi va bitta renderer
// (aiDarsChiz.ts) bilan chiziladi. Sof modul: brauzer API'si yo'q (node --test).
import { QOIDA_IDLAR, type QoidaId } from './promptTekshir.ts';

interface QadamAsos { id: string; sarlavha: string }
export interface MatnQadam extends QadamAsos { tur: 'matn'; matn: string[] }
export interface MisolQadam extends QadamAsos { tur: 'misol'; yomon: string; yaxshi: string; nega: string }
export interface TanlovQadam extends QadamAsos { tur: 'tanlov'; savol: string; variantlar: string[]; togri: number; izoh: string }
export interface PromptMashqQadam extends QadamAsos {
  tur: 'prompt-mashq';
  topshiriq: string;
  /** Boshlash uchun qolip ("Qolipdan boshlash" tugmasi maydonga qo'yadi) */
  qolip?: string;
  /** Majburiy qoidalar: hammasi bajarilmaguncha qadam tugamaydi */
  qoidalar: QoidaId[];
  /** Kamida nechta so'z (uzunlik qoidasi uchun) */
  minSoz?: number;
  /** AI javobini o'quvchi o'zi belgilaydigan ro'yxat */
  tekshiruv: string[];
}
export interface LoyihaQadam extends QadamAsos { tur: 'loyiha'; topshiriq: string; natija: string; tekshiruv: string[] }

export type Qadam = MatnQadam | MisolQadam | TanlovQadam | PromptMashqQadam | LoyihaQadam;
export type QadamTuri = Qadam['tur'];

export interface AiDars {
  kurs: string;
  slug: string;
  tartib: number;
  nomi: string;
  daqiqa: number;
  bepul: boolean;
  /** Ekranda "Namuna" yorlig'i (namuna darslar) */
  namuna?: boolean;
  /** "Bu darsdan keyin" (3 band) */
  maqsad: string[];
  /** 1-qadam tanishtiruv: tur 'matn', hammaga ochiq va indekslanadi */
  qadamlar: Qadam[];
  xulosa: string[];
}

/**
 * Pullik darsning repodagi qismi (ADR 007, 8-band): meta, maqsad va faqat 1-qadam (tanishtiruv).
 * Qolgan qadamlar va xulosa faqat Supabase'da (ai_dars_ol), brauzerga obuna tekshiruvidan keyin keladi.
 */
export interface AiDarsTanishtiruv extends Omit<AiDars, 'qadamlar' | 'xulosa' | 'bepul'> {
  bepul: false;
  qadamlar: [MatnQadam];
  /** To'liq darsdagi qadamlar soni ("N qadam" yozuvi va ko'rsatkich uchun) */
  qadamSoni: number;
}
export type AiDarsYoki = AiDars | AiDarsTanishtiruv;
export const tanishtiruvmi = (d: AiDarsYoki): d is AiDarsTanishtiruv => !d.bepul && 'qadamSoni' in d && d.qadamlar.length === 1;

export const darsId = (d: Pick<AiDars, 'kurs' | 'slug'>) => `${d.kurs}/${d.slug}`;

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const obyekt = (x: unknown): x is Record<string, unknown> => !!x && typeof x === 'object' && !Array.isArray(x);
const matnmi = (x: unknown): x is string => typeof x === 'string' && x.trim().length > 0;
const matnlarmi = (x: unknown, min = 1): x is string[] => Array.isArray(x) && x.length >= min && x.every(matnmi);

function qadamXatolari(q: unknown, i: number): string[] {
  const x: string[] = [];
  const j = `qadamlar[${i}]`;
  if (!obyekt(q)) return [`${j}: obyekt emas`];
  if (!matnmi(q.id) || !SLUG.test(q.id)) x.push(`${j}.id: kichik harf, raqam va "-"`);
  if (!matnmi(q.sarlavha)) x.push(`${j}.sarlavha bo'sh`);
  switch (q.tur) {
    case 'matn':
      if (!matnlarmi(q.matn)) x.push(`${j}.matn: kamida bitta paragraf`);
      break;
    case 'misol':
      for (const k of ['yomon', 'yaxshi', 'nega'] as const) if (!matnmi(q[k])) x.push(`${j}.${k} bo'sh`);
      break;
    case 'tanlov':
      if (!matnmi(q.savol)) x.push(`${j}.savol bo'sh`);
      if (!matnlarmi(q.variantlar, 2)) x.push(`${j}.variantlar: kamida 2 ta`);
      else if (new Set(q.variantlar).size !== q.variantlar.length) x.push(`${j}.variantlar takrorlanadi`);
      if (!Number.isInteger(q.togri) || (q.togri as number) < 0 || (q.togri as number) >= (Array.isArray(q.variantlar) ? q.variantlar.length : 0)) {
        x.push(`${j}.togri: variantlar indeksi`);
      }
      if (!matnmi(q.izoh)) x.push(`${j}.izoh bo'sh`);
      break;
    case 'prompt-mashq':
      if (!matnmi(q.topshiriq)) x.push(`${j}.topshiriq bo'sh`);
      if (q.qolip !== undefined && !matnmi(q.qolip)) x.push(`${j}.qolip bo'sh`);
      if (!Array.isArray(q.qoidalar) || !q.qoidalar.length || !q.qoidalar.every((r) => (QOIDA_IDLAR as readonly unknown[]).includes(r))) {
        x.push(`${j}.qoidalar: ${QOIDA_IDLAR.join(', ')} dan kamida bittasi`);
      }
      if (q.minSoz !== undefined && (!Number.isInteger(q.minSoz) || (q.minSoz as number) < 1)) x.push(`${j}.minSoz musbat butun son`);
      if (!matnlarmi(q.tekshiruv)) x.push(`${j}.tekshiruv: kamida bitta band`);
      break;
    case 'loyiha':
      if (!matnmi(q.topshiriq)) x.push(`${j}.topshiriq bo'sh`);
      if (!matnmi(q.natija)) x.push(`${j}.natija bo'sh`);
      if (!matnlarmi(q.tekshiruv)) x.push(`${j}.tekshiruv: kamida bitta band`);
      break;
    default:
      x.push(`${j}.tur noma'lum: ${String(q.tur)}`);
  }
  return x;
}

export type TekshirRejim = 'toliq' | 'tanishtiruv';

/**
 * Darsni tekshiradi. Build'da (sahifa), importda va RPC javobida ishlatiladi.
 * 'toliq': bepul dars yoki serverdagi pullik dars. 'tanishtiruv': pullik darsning repodagi qismi.
 */
export function darsniTekshir(d: unknown): { ok: true; dars: AiDars } | { ok: false; xatolar: string[] };
export function darsniTekshir(d: unknown, rejim: 'tanishtiruv'): { ok: true; dars: AiDarsTanishtiruv } | { ok: false; xatolar: string[] };
export function darsniTekshir(d: unknown, rejim: TekshirRejim): { ok: true; dars: AiDarsYoki } | { ok: false; xatolar: string[] };
export function darsniTekshir(d: unknown, rejim: TekshirRejim = 'toliq'): { ok: true; dars: AiDarsYoki } | { ok: false; xatolar: string[] } {
  const x: string[] = [];
  if (!obyekt(d)) return { ok: false, xatolar: ['dars obyekt emas'] };
  for (const k of ['kurs', 'slug'] as const) if (!matnmi(d[k]) || !SLUG.test(d[k] as string)) x.push(`${k}: kichik harf, raqam va "-"`);
  if (!matnmi(d.nomi)) x.push("nomi bo'sh");
  if (!Number.isInteger(d.tartib) || (d.tartib as number) < 1) x.push('tartib: 1 dan boshlanadi');
  if (!Number.isInteger(d.daqiqa) || (d.daqiqa as number) < 1) x.push('daqiqa: musbat butun son');
  if (typeof d.bepul !== 'boolean') x.push('bepul: true yoki false');
  if (d.namuna !== undefined && typeof d.namuna !== 'boolean') x.push('namuna: true yoki false');
  if (!matnlarmi(d.maqsad)) x.push('maqsad: kamida bitta band');
  if (rejim === 'tanishtiruv') {
    if (d.bepul !== false) x.push('tanishtiruv faqat pullik dars uchun (bepul: false)');
    if (d.xulosa !== undefined) x.push("tanishtiruvda xulosa bo'lmaydi (u serverda)");
    if (!Number.isInteger(d.qadamSoni) || (d.qadamSoni as number) < 2) x.push('qadamSoni: kamida 2');
    if (!Array.isArray(d.qadamlar) || d.qadamlar.length !== 1) x.push('tanishtiruvda faqat 1-qadam bo\'ladi (qolgani serverda)');
  } else {
    if (!matnlarmi(d.xulosa)) x.push('xulosa: kamida bitta band');
    if (!Array.isArray(d.qadamlar) || d.qadamlar.length < 2) x.push('qadamlar: kamida 2 ta (tanishtiruv + mashq)');
  }
  if (Array.isArray(d.qadamlar) && d.qadamlar.length >= 1) {
    d.qadamlar.forEach((q, i) => x.push(...qadamXatolari(q, i)));
    if (obyekt(d.qadamlar[0]) && d.qadamlar[0].tur !== 'matn') x.push("qadamlar[0]: tanishtiruv, tur 'matn' bo'lishi kerak");
    const idlar = d.qadamlar.map((q) => (obyekt(q) ? q.id : undefined));
    if (new Set(idlar).size !== idlar.length) x.push('qadam id lari takrorlanadi');
  }
  return x.length ? { ok: false, xatolar: x } : { ok: true, dars: d as unknown as AiDarsYoki };
}
