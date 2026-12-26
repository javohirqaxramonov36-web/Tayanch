// IELTS paneli: mock natijalari (hisob bilan user_state ga sinxron, holatBirlashtir.ts) va tugallanmagan urinishlar (faqat brauzer).
// Natijalarni pleyer yozadi (pleyer.js, natijaYoz), bu modul faqat o'qiydi va hisoblaydi.
export const NATIJALAR_KALIT = 'tayanch:ielts-natijalar';
export const NATIJA_CHEGARA = 100;

export type MockBolimId = 'listening' | 'reading' | 'writing';
export interface MockNatija {
  k: string; // urinish kaliti
  mid: string; // mock id
  title: string;
  u: string; // mock sahifasi yo'li
  sec: MockBolimId;
  c: number | null; // to'g'ri javoblar (Writing: null)
  t: number | null; // jami savollar
  b: number | null; // band (faqat to'liq 40 savolda), 0 = eng past chegaradan past
  bm: string | null; // band matni ("6.5", "<2.5")
  pr: boolean; // Practice
  d: number; // topshirilgan vaqt (ms)
  m: number; // sarflangan daqiqa
  vaqtMs?: number;
  turlar?: Record<string, { togri: number; jami: number }>;
}
export interface Davom { kalit: string; title: string; u: string; sec: MockBolimId; practice: boolean; paused: boolean; qolganMs: number | null; boshlangan: number }

const BOLIMLAR: MockBolimId[] = ['listening', 'reading', 'writing'];
const obyekt = (x: unknown): x is Record<string, unknown> => !!x && typeof x === 'object' && !Array.isArray(x);
const son = (x: unknown): x is number => typeof x === 'number' && Number.isFinite(x);

export function natijalarniOqi(xom: unknown): MockNatija[] {
  if (!Array.isArray(xom)) return [];
  return xom.filter((x): x is MockNatija => obyekt(x)
    && typeof x.k === 'string' && typeof x.mid === 'string' && typeof x.title === 'string' && typeof x.u === 'string'
    && BOLIMLAR.includes(x.sec as MockBolimId) && son(x.d) && son(x.m)
    && (x.c === null || son(x.c)) && (x.t === null || son(x.t)) && (x.b === null || son(x.b)))
    .sort((a, b) => a.d - b.d);
}

export interface BolimXulosa { soni: number; oxirgi: MockNatija | null; engYaxshi: MockNatija | null; grafik: MockNatija[] }
export function bolimXulosa(natijalar: MockNatija[], sec: MockBolimId): BolimXulosa {
  const ular = natijalar.filter((n) => n.sec === sec);
  const bandli = ular.filter((n) => n.b !== null);
  const engYaxshi = bandli.reduce<MockNatija | null>((eng, n) => (!eng || (n.b as number) > (eng.b as number) ? n : eng), null);
  return { soni: ular.length, oxirgi: ular[ular.length - 1] ?? null, engYaxshi, grafik: bandli.slice(-10) };
}

// localStorage kalitlari ro'yxatidan tugallanmagan mock urinishlari (eng yangisi birinchi)
export function davomEtadiganlar(kalitlar: string[], oqi: (k: string) => unknown, hozir: number, chegara = 3): Davom[] {
  const r: Davom[] = [];
  for (const kalit of kalitlar) {
    const m = /^tayanch:imtihon:(.+):(listening|reading|writing)$/.exec(kalit);
    if (!m) continue;
    const s = oqi(kalit);
    if (!obyekt(s) || !son(s.startedAt) || son(s.submittedAt)) continue;
    if (typeof s.title !== 'string' || typeof s.u !== 'string' || !s.u.startsWith('/')) continue; // eski yozuvlarda yo'l yo'q
    const practice = s.practice === true;
    const paused = practice && son(s.pausedAt);
    let qolganMs: number | null = null;
    if (son(s.deadline)) {
      const pauza = (son(s.pauseMs) ? s.pauseMs : 0) + (paused ? hozir - (s.pausedAt as number) : 0);
      qolganMs = practice ? (s.deadline - s.startedAt) - Math.max(0, hozir - s.startedAt - pauza) : s.deadline - hozir;
    }
    if (!practice && qolganMs !== null && qolganMs <= 0) continue; // Exam vaqti tugagan: pleyer o'zi topshiradi
    r.push({ kalit, title: s.title, u: s.u, sec: m[2] as MockBolimId, practice, paused, qolganMs, boshlangan: s.startedAt });
  }
  return r.sort((a, b) => b.boshlangan - a.boshlangan).slice(0, chegara);
}

export function daqiqaMatn(ms: number): string {
  const d = Math.max(0, Math.ceil(ms / 60000));
  return `${d} min`;
}
