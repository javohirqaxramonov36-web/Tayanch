// Top Admission "Topshirish yo'llari": interaktiv byudjet kalkulyatori va offer solishtirish uchun sof funksiyalar.
// Saqlash faqat brauzerda: `tayanch:top-admission-topshirish-mashq` (mavjud progress kalitlariga tegilmaydi).

export const TOPSHIRISH_MASHQ_KALIT = 'tayanch:top-admission-topshirish-mashq';

export type TopshirishInteraktivTur = 'budget-calc' | 'offer-compare';
export type Valyuta = 'USD' | 'EUR' | 'GBP' | 'UZS';
export type OfferTuri = 'shartsiz' | 'shartli';

export interface ByudjetHolat {
  valyuta: Valyuta;
  xarajat: string;
  grant: string;
  oila: string;
}

export interface OfferQator {
  nom: string;
  turi: OfferTuri;
  xarajat: string;
  grant: string;
  muddat: string;
}

export interface TopshirishMashqHolat {
  byudjet: ByudjetHolat;
  offerA: OfferQator;
  offerB: OfferQator;
}

export function boshTopshirishHolat(): TopshirishMashqHolat {
  return {
    byudjet: { valyuta: 'USD', xarajat: '', grant: '', oila: '' },
    offerA: { nom: '', turi: 'shartsiz', xarajat: '', grant: '', muddat: '' },
    offerB: { nom: '', turi: 'shartli', xarajat: '', grant: '', muddat: '' },
  };
}

function son(v: string): number {
  const toza = v.replace(/[\s,_]/g, '');
  if (!toza) return 0;
  const n = Number(toza);
  return Number.isFinite(n) && n >= 0 ? n : 0;
}

export function raqamFormat(n: number, valyuta: Valyuta): string {
  const yaxlit = Math.round(n);
  return `${yaxlit.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} ${valyuta}`;
}

export function byudjetHisobla(b: ByudjetHolat): {
  xarajat: number;
  grant: number;
  oila: number;
  qolgan: number;
  farq: number;
  yetarlimi: boolean;
  toldimi: boolean;
} {
  const xarajat = son(b.xarajat);
  const grant = son(b.grant);
  const oila = son(b.oila);
  const qolgan = Math.max(0, xarajat - grant);
  const farq = xarajat - grant - oila;
  return {
    xarajat,
    grant,
    oila,
    qolgan,
    farq,
    yetarlimi: xarajat > 0 && farq <= 0,
    toldimi: xarajat > 0 || grant > 0 || oila > 0,
  };
}

export function offerSolishtir(a: OfferQator, b: OfferQator): {
  aNet: number;
  bNet: number;
  arzonroq: 'A' | 'B' | 'teng' | null;
  farq: number;
} {
  const aX = son(a.xarajat);
  const bX = son(b.xarajat);
  const aNet = Math.max(0, aX - son(a.grant));
  const bNet = Math.max(0, bX - son(b.grant));
  if (aX === 0 && bX === 0) return { aNet: 0, bNet: 0, arzonroq: null, farq: 0 };
  if (aX === 0 || bX === 0) return { aNet, bNet, arzonroq: null, farq: Math.abs(aNet - bNet) };
  if (aNet < bNet) return { aNet, bNet, arzonroq: 'A', farq: bNet - aNet };
  if (bNet < aNet) return { aNet, bNet, arzonroq: 'B', farq: aNet - bNet };
  return { aNet, bNet, arzonroq: 'teng', farq: 0 };
}

function qator(v: unknown, max = 120): string {
  return typeof v === 'string' ? v.slice(0, max) : '';
}

function valyutaToza(v: unknown): Valyuta {
  return v === 'EUR' || v === 'GBP' || v === 'UZS' ? v : 'USD';
}

function offerToza(v: unknown, defTur: OfferTuri): OfferQator {
  if (!v || typeof v !== 'object' || Array.isArray(v)) {
    return { nom: '', turi: defTur, xarajat: '', grant: '', muddat: '' };
  }
  const o = v as Record<string, unknown>;
  return {
    nom: qator(o.nom, 120),
    turi: o.turi === 'shartsiz' || o.turi === 'shartli' ? o.turi : defTur,
    xarajat: qator(o.xarajat, 24),
    grant: qator(o.grant, 24),
    muddat: qator(o.muddat, 40),
  };
}

export function topshirishMashqniTozala(x: unknown): TopshirishMashqHolat {
  const b = boshTopshirishHolat();
  if (!x || typeof x !== 'object' || Array.isArray(x)) return b;
  const o = x as Record<string, unknown>;
  if (o.byudjet && typeof o.byudjet === 'object' && !Array.isArray(o.byudjet)) {
    const by = o.byudjet as Record<string, unknown>;
    b.byudjet = {
      valyuta: valyutaToza(by.valyuta),
      xarajat: qator(by.xarajat, 24),
      grant: qator(by.grant, 24),
      oila: qator(by.oila, 24),
    };
  }
  b.offerA = offerToza(o.offerA, 'shartsiz');
  b.offerB = offerToza(o.offerB, 'shartli');
  return b;
}

export function topshirishMatniniYig(tur: TopshirishInteraktivTur, h: TopshirishMashqHolat): string {
  if (tur === 'budget-calc') {
    const r = byudjetHisobla(h.byudjet);
    if (!r.toldimi) return 'Byudjet hisob-kitobi hali bo‘sh.';
    return [
      'Byudjet va moliyaviy farq:',
      `Yillik umumiy xarajat: ${raqamFormat(r.xarajat, h.byudjet.valyuta)}`,
      `Tasdiqlangan grant: ${raqamFormat(r.grant, h.byudjet.valyuta)}`,
      `Oila to‘lay oladigan summa: ${raqamFormat(r.oila, h.byudjet.valyuta)}`,
      r.yetarlimi
        ? `Natija: byudjetga sig‘adi (zaxira: ${raqamFormat(Math.abs(r.farq), h.byudjet.valyuta)}).`
        : `Qo‘shimcha kerak bo‘ladigan summa: ${raqamFormat(Math.max(0, r.farq), h.byudjet.valyuta)}.`,
    ].join('\n');
  }

  const s = offerSolishtir(h.offerA, h.offerB);
  const v = h.byudjet.valyuta;
  return [
    'Qabul takliflarini (Offer) solishtirish:',
    `A: ${h.offerA.nom || 'Taklif A'} (${h.offerA.turi}) — qolgan summa: ${raqamFormat(s.aNet, v)}${h.offerA.muddat ? `, muddat: ${h.offerA.muddat}` : ''}`,
    `B: ${h.offerB.nom || 'Taklif B'} (${h.offerB.turi}) — qolgan summa: ${raqamFormat(s.bNet, v)}${h.offerB.muddat ? `, muddat: ${h.offerB.muddat}` : ''}`,
    s.arzonroq === 'A'
      ? `Arzonroq: A (${raqamFormat(s.farq, v)} farq).`
      : s.arzonroq === 'B'
        ? `Arzonroq: B (${raqamFormat(s.farq, v)} farq).`
        : s.arzonroq === 'teng'
          ? 'Ikkala taklifning qolgan summasi teng.'
          : 'Ikkala taklifning yillik xarajatini kiriting.',
  ].join('\n');
}
