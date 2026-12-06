// Mock natijasidan keyingi qadam (TopTierPrep oqimi, 2-bosqich): sof funksiyalar, DOM va tarmoq yo'q.
// Sinov: src/lib/testlar/keyingiQadam.test.ts. Ekrandagi matn inglizcha (SAT bo'limi).
//
// Qoidalar:
//   - Domen va ko'nikma bo'yicha to'g'ri / jami: natijaJadvali (mock.ts), ikkala bo'lim.
//   - Eng zaif ko'nikmalar (ko'pi bilan ZAIF_SONI): faqat kamida bitta xato yoki javobsiz savoli borlar;
//     aniqligi (to'g'ri ÷ jami) eng pasti birinchi; teng bo'lsa savoli ko'pi; u ham teng bo'lsa nomi bo'yicha.
//   - Har zaif ko'nikma: savol banki havolasi (section, skills, mode=practice). Reja havolasi ?zaif=a|b|c.
//   - Hamma javob to'g'ri bo'lsa "Great result": qiyin savollar mashqi (difficulty=hard).
//   - Vaqt: javoblardagi real time_ms (savolga o'rtacha), modul limitidan emas.
//   - Persentil, "X% students" kabi raqamlar yo'q: ma'lumot yetarli emas.
import { savolTaksonomiya, type SavolBolim } from '../../data/satTaksonomiya.ts';
import { natijaJadvali, type MockKonikma, type MockNatijaSavol, type SohaQator } from './mock.ts';
import { bankRef, ZAIF_MAKS } from './reja.ts';

export const ZAIF_SONI = 3;
export const REJA_YOLI = '/uz/sat/vosita/reja/';

export type NatijaSavol = Pick<MockNatijaSavol, 'section' | 'domain' | 'skill' | 'is_correct' | 'answered' | 'time_ms'>;

export interface ZaifKonikma extends MockKonikma { bankRef: string }
export interface BolimVaqti { section: SavolBolim; savollar: number; ortachaMs: number }

export interface KeyingiQadam {
  sohalar: SohaQator[];
  konikmalar: MockKonikma[];
  zaif: ZaifKonikma[];
  /** Hamma savol to'g'ri: "Great result" holati. */
  xatosiz: boolean;
  /** xatosiz bo'lsa: har bo'lim uchun qiyin savollar mashqi. */
  qiyinMashq: { section: SavolBolim; ref: string }[];
  /** zaif bo'sh bo'lmasa: reja sahifasi havolasi (?zaif=). */
  rejaRef: string | null;
  vaqt: BolimVaqti[];
}

const bolimlar: SavolBolim[] = ['rw', 'math'];

/** Eng zaif ko'nikmalar: aniqlik o'sish tartibida, teng bo'lsa savol soni kamayish, keyin nom. */
export function zaifKonikmalar(k: readonly MockKonikma[], n = ZAIF_SONI): MockKonikma[] {
  return k.filter((x) => x.total > 0 && x.correct < x.total)
    .sort((a, b) => a.correct / a.total - b.correct / b.total || b.total - a.total || a.skill.localeCompare(b.skill))
    .slice(0, n);
}

/** Ko'nikma mashqi: savol banki shu ko'nikma filtri bilan, practice rejimi. */
export function konikmaBankRef(section: SavolBolim, skill: string): string {
  return bankRef({ section, skills: [skill], rejim: 'practice', hajm: 10 });
}

export function rejaRef(skills: readonly string[]): string {
  return `${REJA_YOLI}?zaif=${skills.map(encodeURIComponent).join('|')}`;
}

/** Savolga o'rtacha real vaqt (time_ms bor javoblar bo'yicha). */
export function bolimVaqtlari(qs: readonly NatijaSavol[]): BolimVaqti[] {
  return bolimlar.flatMap((section) => {
    const v = qs.filter((q) => q.section === section && q.answered && typeof q.time_ms === 'number' && q.time_ms > 0);
    if (!v.length) return [];
    const jami = v.reduce((s, q) => s + (q.time_ms as number), 0);
    return [{ section, savollar: v.length, ortachaMs: Math.round(jami / v.length) }];
  });
}

export function keyingiQadam(qs: readonly NatijaSavol[]): KeyingiQadam {
  const { sohalar, konikmalar } = natijaJadvali(qs as MockNatijaSavol[]);
  const zaif = zaifKonikmalar(konikmalar).map((k) => ({ ...k, bankRef: konikmaBankRef(k.section, k.skill) }));
  const xatosiz = qs.length > 0 && qs.every((q) => q.is_correct);
  const bor = new Set(qs.map((q) => q.section));
  return {
    sohalar,
    konikmalar,
    zaif,
    xatosiz,
    qiyinMashq: xatosiz
      ? bolimlar.filter((b) => bor.has(b)).map((section) => ({ section, ref: bankRef({ section, qiyinlik: ['hard'], rejim: 'practice', hajm: 10 }) }))
      : [],
    rejaRef: zaif.length ? rejaRef(zaif.map((z) => z.skill)) : null,
    vaqt: bolimVaqtlari(qs),
  };
}

/** Reja sahifasi: ?zaif=a|b|c dan faqat taksonomiyadagi ko'nikmalar, takrorsiz, ko'pi bilan ZAIF_MAKS. */
export function urlZaif(search: string): string[] {
  const xom = new URLSearchParams(search).get('zaif');
  if (!xom) return [];
  const bor = new Set(Object.values(savolTaksonomiya).flatMap((d) => Object.values(d).flat()));
  return [...new Set(xom.split('|').map((x) => x.trim()).filter((x) => bor.has(x)))].slice(0, ZAIF_MAKS);
}

/** "1 min 12 s" / "48 s". */
export function vaqtMatni(ms: number): string {
  const s = Math.round(ms / 1000);
  const m = Math.floor(s / 60);
  return m ? (s % 60 ? `${m} min ${s % 60} s` : `${m} min`) : `${s} s`;
}
