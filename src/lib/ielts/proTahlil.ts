import type { MockNatija } from './mock/panel';
import type { Urinish } from './reading/urinish';

export type IeltsImtihonBolimi = 'reading' | 'listening';
export type TurNatija = Record<string, { togri: number; jami: number }>;
export interface TahlilNatija {
  sarlavha: string;
  bolim: IeltsImtihonBolimi;
  togri: number;
  jami: number;
  tugagan: number;
  vaqtS: number;
  turlar: TurNatija;
}

const turNomi: Record<string, string> = {
  tfng: 'To‘g‘ri / Noto‘g‘ri / Berilmagan',
  ynng: 'Ha / Yo‘q / Berilmagan',
  choice: 'Variant tanlash',
  multi: 'Variant tanlash',
  mcq: 'Variant tanlash',
  gap: 'Bo‘sh joyni to‘ldirish',
  'gap-fill': 'Bo‘sh joyni to‘ldirish',
  'matching-headings': 'Sarlavha moslash',
  match: 'Moslashtirish',
};

function yaroqli(togri: unknown, jami: unknown): boolean {
  return typeof jami === 'number' && Number.isInteger(jami) && jami > 0
    && typeof togri === 'number' && Number.isInteger(togri) && togri >= 0 && togri <= jami;
}

function turMavjud(x: unknown): TurNatija {
  if (!x || typeof x !== 'object') return {};
  return Object.fromEntries(Object.entries(x).filter(([k, v]) => Object.hasOwn(turNomi, k)
    && v && typeof v === 'object' && yaroqli(v.togri, v.jami)));
}

export function mockTahlili(n: MockNatija): TahlilNatija | null {
  if (n.sec === 'writing' || n.c === null || n.t === null || !yaroqli(n.c, n.t)) return null;
  return { sarlavha: n.title, bolim: n.sec, togri: n.c, jami: n.t, tugagan: n.d,
    vaqtS: n.vaqtMs !== undefined && Number.isFinite(n.vaqtMs) ? n.vaqtMs / 1000 : n.m * 60,
    turlar: turMavjud(n.turlar) };
}

export function urinishTahlili(bolim: IeltsImtihonBolimi, u: Urinish): TahlilNatija | null {
  const turlar = turMavjud(u.perTypeStats);
  const jami = Object.values(turlar).reduce((s, t) => s + t.jami, 0);
  if (u.raw === null || !yaroqli(u.raw, jami)) return null;
  const tugagan = Date.parse(u.finishedAt);
  return { sarlavha: u.testId, bolim, togri: u.raw, jami, tugagan,
    vaqtS: (tugagan - Date.parse(u.startedAt)) / 1000, turlar };
}

export function xatolarniGuruhla(natijalar: TahlilNatija[]) {
  const turlar = new Map<string, { nomi: string; xato: number; jami: number }>();
  for (const natija of natijalar) {
    for (const [kod, s] of Object.entries(natija.turlar)) {
      const nomi = turNomi[kod];
      const qator = turlar.get(nomi) ?? { nomi, xato: 0, jami: 0 };
      qator.xato += s.jami - s.togri;
      qator.jami += s.jami;
      turlar.set(nomi, qator);
    }
  }
  return [...turlar.values()].sort((a, b) => b.xato - a.xato || a.nomi.localeCompare(b.nomi, 'uz'));
}
