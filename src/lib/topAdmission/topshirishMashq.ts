// Top Admission "Topshirish yo'llari": interaktiv byudjet kalkulyatori, offer solishtirish,
// muddatlar kuzatuvchisi, hujjatlar holati, portal kuzatuvchisi, grant moslik jadvali,
// universitetlar ro'yxati va ED/EA/RD strategiya rejalashtirgichi.
// Saqlash faqat brauzerda: `tayanch:top-admission-topshirish-mashq` (mavjud progress kalitlariga tegilmaydi).

export const TOPSHIRISH_MASHQ_KALIT = 'tayanch:top-admission-topshirish-mashq';
export const MAX_MUDDATLAR = 8;
export const MAX_PORTALLAR = 8;
export const MAX_YORDAM_QATOR = 8;
export const MAX_UNI_ROYXAT = 12;
export const MAX_REJA_QATOR = 10;
export const MAX_SHAKL_QATOR = 8;

export type TopshirishInteraktivTur =
  | 'budget-calc'
  | 'offer-compare'
  | 'deadline-tracker'
  | 'doc-tracker'
  | 'portal-tracker'
  | 'aid-fit-table'
  | 'uni-list-builder'
  | 'round-planner'
  | 'aid-form-tracker'
  | 'fin-doc-tracker';

export type Valyuta = 'USD' | 'EUR' | 'GBP' | 'UZS';
export type OfferTuri = 'shartsiz' | 'shartli';

export type MuddatTuri = 'ariza' | 'grant' | 'tavsiyanoma' | 'test' | 'hujjat';
export type MuddatHolat = 'rejada' | 'jarayonda' | 'topshirildi';

export type HujjatHolat = 'kutilmoqda' | 'jarayonda' | 'tayyor';
export type PortalHolat = 'hisob-ochilmagan' | 'jarayonda' | 'topshirildi';
export type YordamTuri = 'need-based' | 'merit' | 'ikkalasi' | 'yoq' | 'noma-lum';
export type YordamSiyosat = 'need-blind' | 'need-aware' | 'noma-lum';
export type UniGuruh = 'mos' | 'tayyorgarlik' | 'tekshirish';
export type QabulReja = 'ed' | 'ea' | 'rea' | 'rd' | 'rolling';
export type AidFormHolat = 'aniqlanmoqda' | 'tayyorlanmoqda' | 'yuborildi';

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

export interface MuddatQator {
  id: string;
  nom: string;
  turi: MuddatTuri;
  sana: string;
  holat: MuddatHolat;
}

export interface HujjatQator {
  id: string;
  nom: string;
  holat: HujjatHolat;
  eslatma: string;
}

export interface PortalQator {
  id: string;
  nom: string;
  havola: string;
  muddat: string;
  tolov: string;
  hujjatlar: string;
  holat: PortalHolat;
}

export interface YordamQator {
  id: string;
  nom: string;
  tur: YordamTuri;
  siyosat: YordamSiyosat;
  shakl: string;
  muddat: string;
  eslatma: string;
}

export interface UniRoyxatQator {
  id: string;
  nom: string;
  guruh: UniGuruh;
  attestat: string;
  tilTest: string;
  yordam: string;
  manba: string;
}

export interface RejaQator {
  id: string;
  nom: string;
  reja: QabulReja;
  muddat: string;
  sabab: string;
}

export interface AidFormQator {
  id: string;
  nom: string;
  shakl: string;
  muddat: string;
  kanal: string;
  holat: AidFormHolat;
}

export interface MoliyaHujjatQator {
  id: string;
  nom: string;
  holat: HujjatHolat;
  tarjimaKerak: boolean;
  eslatma: string;
}

export interface TopshirishMashqHolat {
  byudjet: ByudjetHolat;
  offerA: OfferQator;
  offerB: OfferQator;
  muddatlar: MuddatQator[];
  hujjatlar: HujjatQator[];
  portallar: PortalQator[];
  yordam: YordamQator[];
  uniRoyxat: UniRoyxatQator[];
  rejalar: RejaQator[];
  aidForms: AidFormQator[];
  moliyaHujjatlar: MoliyaHujjatQator[];
}

export const BOSH_HUJJATLAR: ReadonlyArray<{ id: string; nom: string }> = [
  { id: 'pasport', nom: 'Pasport (skan va amal qilish muddati)' },
  { id: 'attestat', nom: 'Attestat / baholar ko‘chirmasi (transkript)' },
  { id: 'tarjima', nom: 'Tasdiqlangan inglizcha tarjima / notarius' },
  { id: 'til-testi', nom: 'Til sertifikati (IELTS / TOEFL / DET)' },
  { id: 'tavsiya', nom: 'Tavsiyanoma xatlari va School Report' },
  { id: 'moliya', nom: 'Moliyaviy hujjatlar (bank / daromad)' },
];

export const MUDDAT_TURI_NOM: Record<MuddatTuri, string> = {
  ariza: 'Ariza',
  grant: 'Grant / Yordam',
  tavsiyanoma: 'Tavsiyanoma',
  test: 'Test',
  hujjat: 'Hujjat',
};

export const MUDDAT_HOLAT_NOM: Record<MuddatHolat, string> = {
  rejada: 'Rejada',
  jarayonda: 'Jarayonda',
  topshirildi: 'Topshirildi',
};

export const HUJJAT_HOLAT_NOM: Record<HujjatHolat, string> = {
  kutilmoqda: 'Kutilmoqda',
  jarayonda: 'Tayyorlanmoqda',
  tayyor: 'Tayyor',
};

export const PORTAL_HOLAT_NOM: Record<PortalHolat, string> = {
  'hisob-ochilmagan': 'Hisob ochilmagan',
  jarayonda: 'Jarayonda',
  topshirildi: 'Topshirildi',
};

export const YORDAM_TURI_NOM: Record<YordamTuri, string> = {
  'need-based': 'Need-based',
  merit: 'Merit',
  ikkalasi: 'Ikkalasi',
  yoq: 'Yordam yo‘q',
  'noma-lum': 'Tekshirilmoqda',
};

export const YORDAM_SIYOSAT_NOM: Record<YordamSiyosat, string> = {
  'need-blind': 'Need-blind',
  'need-aware': 'Need-aware',
  'noma-lum': 'Tekshirilmoqda',
};

export const UNI_GURUH_NOM: Record<UniGuruh, string> = {
  mos: 'Talabga mos',
  tayyorgarlik: 'Tayyorgarlik kerak',
  tekshirish: 'Tekshirish kerak',
};

export const BOSH_MOLIYA_HUJJATLAR: ReadonlyArray<{ id: string; nom: string }> = [
  { id: 'daromad', nom: 'Ota-onaning daromad ma’lumotnomasi (ish joyidan)' },
  { id: 'soliq', nom: 'Soliq / pensiya yoki daromad deklaratsiyasi' },
  { id: 'bank', nom: 'Bank hisob ma’lumotnomasi (so‘ralgan davr bo‘yicha)' },
  { id: 'mulk', nom: 'Uy-joy / kredit yoki asosiy xarajat hujjati (so‘ralsa)' },
  { id: 'tarjima', nom: 'Inglizcha tarjima va tasdiqlash (talab bo‘lsa)' },
];

export const AID_FORM_HOLAT_NOM: Record<AidFormHolat, string> = {
  aniqlanmoqda: 'Aniqlanmoqda',
  tayyorlanmoqda: 'Tayyorlanmoqda',
  yuborildi: 'Yuborildi',
};

export function boshMoliyaHujjatlar(): MoliyaHujjatQator[] {
  return BOSH_MOLIYA_HUJJATLAR.map((h) => ({
    id: h.id,
    nom: h.nom,
    holat: 'kutilmoqda',
    tarjimaKerak: false,
    eslatma: '',
  }));
}

export const QABUL_REJA_NOM: Record<QabulReja, string> = {
  ed: 'ED (Majburiy)',
  ea: 'EA (Erkin)',
  rea: 'REA / SCEA (Cheklovli)',
  rd: 'RD (Oddiy)',
  rolling: 'Rolling (Ochiq)',
};

export function boshHujjatlar(): HujjatQator[] {
  return BOSH_HUJJATLAR.map((h) => ({ id: h.id, nom: h.nom, holat: 'kutilmoqda', eslatma: '' }));
}

export function boshTopshirishHolat(): TopshirishMashqHolat {
  return {
    byudjet: { valyuta: 'USD', xarajat: '', grant: '', oila: '' },
    offerA: { nom: '', turi: 'shartsiz', xarajat: '', grant: '', muddat: '' },
    offerB: { nom: '', turi: 'shartli', xarajat: '', grant: '', muddat: '' },
    muddatlar: [],
    hujjatlar: boshHujjatlar(),
    portallar: [],
    yordam: [],
    uniRoyxat: [],
    rejalar: [],
    aidForms: [],
    moliyaHujjatlar: boshMoliyaHujjatlar(),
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

function sanaParse(sana: string): number | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(sana)) return null;
  const [y, m, d] = sana.split('-').map(Number);
  const ms = Date.UTC(y, m - 1, d);
  const dt = new Date(ms);
  if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) {
    return null;
  }
  return ms;
}

export function bugunIso(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const k = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${k}`;
}

export function muddatKunFarqi(sana: string, bugun = bugunIso()): number | null {
  const maqsadMs = sanaParse(sana);
  const bugunMs = sanaParse(bugun);
  if (maqsadMs === null || bugunMs === null) return null;
  return Math.round((maqsadMs - bugunMs) / 86_400_000);
}

export function muddatHolatMatni(sana: string, holat: MuddatHolat, bugun = bugunIso()): string {
  if (holat === 'topshirildi') return 'Topshirildi';
  const kun = muddatKunFarqi(sana, bugun);
  if (kun === null) return 'Sana kiritilmagan';
  if (kun < 0) return `${Math.abs(kun)} kun o‘tib ketdi`;
  if (kun === 0) return 'Bugun oxirgi kun';
  return `${kun} kun qoldi`;
}

export function muddatSarala(royxat: MuddatQator[]): MuddatQator[] {
  return [...royxat].sort((a, b) => {
    if (a.holat === 'topshirildi' && b.holat !== 'topshirildi') return 1;
    if (b.holat === 'topshirildi' && a.holat !== 'topshirildi') return -1;
    const sa = a.sana || '9999-99-99';
    const sb = b.sana || '9999-99-99';
    return sa.localeCompare(sb);
  });
}

export function hujjatSanoq(royxat: HujjatQator[]): { tayyor: number; jarayonda: number; jami: number } {
  const tayyor = royxat.filter((h) => h.holat === 'tayyor').length;
  const jarayonda = royxat.filter((h) => h.holat === 'jarayonda').length;
  return { tayyor, jarayonda, jami: royxat.length };
}

export function portalSanoq(royxat: PortalQator[]): { topshirildi: number; jarayonda: number; jami: number } {
  const topshirildi = royxat.filter((p) => p.holat === 'topshirildi').length;
  const jarayonda = royxat.filter((p) => p.holat === 'jarayonda').length;
  return { topshirildi, jarayonda, jami: royxat.length };
}

export function yordamSanoq(royxat: YordamQator[]): {
  jami: number;
  needBlind: number;
  needAware: number;
  shaklli: number;
} {
  return {
    jami: royxat.length,
    needBlind: royxat.filter((y) => y.siyosat === 'need-blind').length,
    needAware: royxat.filter((y) => y.siyosat === 'need-aware').length,
    shaklli: royxat.filter((y) => y.shakl.trim().length > 0).length,
  };
}

export function uniRoyxatSanoq(royxat: UniRoyxatQator[]): {
  jami: number;
  mos: number;
  tayyorgarlik: number;
  tekshirish: number;
} {
  return {
    jami: royxat.length,
    mos: royxat.filter((u) => u.guruh === 'mos').length,
    tayyorgarlik: royxat.filter((u) => u.guruh === 'tayyorgarlik').length,
    tekshirish: royxat.filter((u) => u.guruh === 'tekshirish').length,
  };
}

export function rejaSanoq(royxat: RejaQator[]): {
  jami: number;
  ed: number;
  ea: number;
  rea: number;
  rd: number;
  rolling: number;
} {
  return {
    jami: royxat.length,
    ed: royxat.filter((r) => r.reja === 'ed').length,
    ea: royxat.filter((r) => r.reja === 'ea').length,
    rea: royxat.filter((r) => r.reja === 'rea').length,
    rd: royxat.filter((r) => r.reja === 'rd').length,
    rolling: royxat.filter((r) => r.reja === 'rolling').length,
  };
}

export function aidFormSanoq(royxat: AidFormQator[]): {
  jami: number;
  yuborildi: number;
  tayyorlanmoqda: number;
} {
  return {
    jami: royxat.length,
    yuborildi: royxat.filter((a) => a.holat === 'yuborildi').length,
    tayyorlanmoqda: royxat.filter((a) => a.holat === 'tayyorlanmoqda').length,
  };
}

export function moliyaHujjatSanoq(royxat: MoliyaHujjatQator[]): {
  tayyor: number;
  tarjimaKerak: number;
  jami: number;
} {
  return {
    tayyor: royxat.filter((h) => h.holat === 'tayyor').length,
    tarjimaKerak: royxat.filter((h) => h.tarjimaKerak).length,
    jami: royxat.length,
  };
}

function aidFormHolatToza(v: unknown): AidFormHolat {
  return v === 'tayyorlanmoqda' || v === 'yuborildi' ? v : 'aniqlanmoqda';
}

function qator(v: unknown, max = 120): string {
  return typeof v === 'string' ? v.slice(0, max) : '';
}

function sanaToza(v: unknown): string {
  const s = qator(v, 10);
  return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : '';
}

function valyutaToza(v: unknown): Valyuta {
  return v === 'EUR' || v === 'GBP' || v === 'UZS' ? v : 'USD';
}

function muddatTuriToza(v: unknown): MuddatTuri {
  return v === 'grant' || v === 'tavsiyanoma' || v === 'test' || v === 'hujjat' ? v : 'ariza';
}

function muddatHolatToza(v: unknown): MuddatHolat {
  return v === 'jarayonda' || v === 'topshirildi' ? v : 'rejada';
}

function hujjatHolatToza(v: unknown): HujjatHolat {
  return v === 'jarayonda' || v === 'tayyor' ? v : 'kutilmoqda';
}

function portalHolatToza(v: unknown): PortalHolat {
  return v === 'jarayonda' || v === 'topshirildi' ? v : 'hisob-ochilmagan';
}

function yordamTuriToza(v: unknown): YordamTuri {
  return v === 'need-based' || v === 'merit' || v === 'ikkalasi' || v === 'yoq' ? v : 'noma-lum';
}

function yordamSiyosatToza(v: unknown): YordamSiyosat {
  return v === 'need-blind' || v === 'need-aware' ? v : 'noma-lum';
}

function uniGuruhToza(v: unknown): UniGuruh {
  return v === 'mos' || v === 'tayyorgarlik' ? v : 'tekshirish';
}

function qabulRejaToza(v: unknown): QabulReja {
  return v === 'ed' || v === 'ea' || v === 'rea' || v === 'rolling' ? v : 'rd';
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

function muddatlarToza(v: unknown): MuddatQator[] {
  if (!Array.isArray(v)) return [];
  const chiqish: MuddatQator[] = [];
  for (let i = 0; i < v.length && chiqish.length < MAX_MUDDATLAR; i++) {
    const x = v[i];
    if (!x || typeof x !== 'object' || Array.isArray(x)) continue;
    const o = x as Record<string, unknown>;
    const id = qator(o.id, 32).trim() || `m-${i + 1}`;
    chiqish.push({
      id,
      nom: qator(o.nom, 120),
      turi: muddatTuriToza(o.turi),
      sana: sanaToza(o.sana),
      holat: muddatHolatToza(o.holat),
    });
  }
  return chiqish;
}

function hujjatlarToza(v: unknown): HujjatQator[] {
  const asos = boshHujjatlar();
  if (!Array.isArray(v)) return asos;
  const xarita = new Map<string, Record<string, unknown>>();
  for (const x of v) {
    if (!x || typeof x !== 'object' || Array.isArray(x)) continue;
    const o = x as Record<string, unknown>;
    if (typeof o.id === 'string') xarita.set(o.id, o);
  }
  return asos.map((h) => {
    const top = xarita.get(h.id);
    if (!top) return h;
    return {
      id: h.id,
      nom: h.nom,
      holat: hujjatHolatToza(top.holat),
      eslatma: qator(top.eslatma, 160),
    };
  });
}

function portallarToza(v: unknown): PortalQator[] {
  if (!Array.isArray(v)) return [];
  const chiqish: PortalQator[] = [];
  for (let i = 0; i < v.length && chiqish.length < MAX_PORTALLAR; i++) {
    const x = v[i];
    if (!x || typeof x !== 'object' || Array.isArray(x)) continue;
    const o = x as Record<string, unknown>;
    const id = qator(o.id, 32).trim() || `p-${i + 1}`;
    chiqish.push({
      id,
      nom: qator(o.nom, 120),
      havola: qator(o.havola, 240),
      muddat: sanaToza(o.muddat),
      tolov: qator(o.tolov, 60),
      hujjatlar: qator(o.hujjatlar, 160),
      holat: portalHolatToza(o.holat),
    });
  }
  return chiqish;
}

function yordamToza(v: unknown): YordamQator[] {
  if (!Array.isArray(v)) return [];
  const chiqish: YordamQator[] = [];
  for (let i = 0; i < v.length && chiqish.length < MAX_YORDAM_QATOR; i++) {
    const x = v[i];
    if (!x || typeof x !== 'object' || Array.isArray(x)) continue;
    const o = x as Record<string, unknown>;
    const id = qator(o.id, 32).trim() || `y-${i + 1}`;
    chiqish.push({
      id,
      nom: qator(o.nom, 120),
      tur: yordamTuriToza(o.tur),
      siyosat: yordamSiyosatToza(o.siyosat),
      shakl: qator(o.shakl, 80),
      muddat: sanaToza(o.muddat),
      eslatma: qator(o.eslatma, 160),
    });
  }
  return chiqish;
}

function uniRoyxatToza(v: unknown): UniRoyxatQator[] {
  if (!Array.isArray(v)) return [];
  const chiqish: UniRoyxatQator[] = [];
  for (let i = 0; i < v.length && chiqish.length < MAX_UNI_ROYXAT; i++) {
    const x = v[i];
    if (!x || typeof x !== 'object' || Array.isArray(x)) continue;
    const o = x as Record<string, unknown>;
    const id = qator(o.id, 32).trim() || `u-${i + 1}`;
    chiqish.push({
      id,
      nom: qator(o.nom, 120),
      guruh: uniGuruhToza(o.guruh),
      attestat: qator(o.attestat, 80),
      tilTest: qator(o.tilTest, 80),
      yordam: qator(o.yordam, 80),
      manba: qator(o.manba, 160),
    });
  }
  return chiqish;
}

function rejalarToza(v: unknown): RejaQator[] {
  if (!Array.isArray(v)) return [];
  const chiqish: RejaQator[] = [];
  for (let i = 0; i < v.length && chiqish.length < MAX_REJA_QATOR; i++) {
    const x = v[i];
    if (!x || typeof x !== 'object' || Array.isArray(x)) continue;
    const o = x as Record<string, unknown>;
    const id = qator(o.id, 32).trim() || `r-${i + 1}`;
    chiqish.push({
      id,
      nom: qator(o.nom, 120),
      reja: qabulRejaToza(o.reja),
      muddat: sanaToza(o.muddat),
      sabab: qator(o.sabab, 160),
    });
  }
  return chiqish;
}

function aidFormsToza(v: unknown): AidFormQator[] {
  if (!Array.isArray(v)) return [];
  const chiqish: AidFormQator[] = [];
  for (let i = 0; i < v.length && chiqish.length < MAX_SHAKL_QATOR; i++) {
    const x = v[i];
    if (!x || typeof x !== 'object' || Array.isArray(x)) continue;
    const o = x as Record<string, unknown>;
    const id = qator(o.id, 32).trim() || `af-${i + 1}`;
    chiqish.push({
      id,
      nom: qator(o.nom, 120),
      shakl: qator(o.shakl, 80),
      muddat: sanaToza(o.muddat),
      kanal: qator(o.kanal, 100),
      holat: aidFormHolatToza(o.holat),
    });
  }
  return chiqish;
}

function moliyaHujjatlarToza(v: unknown): MoliyaHujjatQator[] {
  const asos = boshMoliyaHujjatlar();
  if (!Array.isArray(v)) return asos;
  const xarita = new Map<string, Record<string, unknown>>();
  for (const x of v) {
    if (!x || typeof x !== 'object' || Array.isArray(x)) continue;
    const o = x as Record<string, unknown>;
    if (typeof o.id === 'string') xarita.set(o.id, o);
  }
  return asos.map((h) => {
    const top = xarita.get(h.id);
    if (!top) return h;
    return {
      id: h.id,
      nom: h.nom,
      holat: hujjatHolatToza(top.holat),
      tarjimaKerak: Boolean(top.tarjimaKerak),
      eslatma: qator(top.eslatma, 160),
    };
  });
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
  b.muddatlar = muddatlarToza(o.muddatlar);
  b.hujjatlar = hujjatlarToza(o.hujjatlar);
  b.portallar = portallarToza(o.portallar);
  b.yordam = yordamToza(o.yordam);
  b.uniRoyxat = uniRoyxatToza(o.uniRoyxat);
  b.rejalar = rejalarToza(o.rejalar);
  b.aidForms = aidFormsToza(o.aidForms);
  b.moliyaHujjatlar = moliyaHujjatlarToza(o.moliyaHujjatlar);
  return b;
}

export function topshirishMatniniYig(
  tur: TopshirishInteraktivTur,
  h: TopshirishMashqHolat,
  bugun = bugunIso(),
): string {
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

  if (tur === 'deadline-tracker') {
    if (h.muddatlar.length === 0) return 'Muddatlar ro‘yxati hali bo‘sh.';
    const saralangan = muddatSarala(h.muddatlar);
    return [
      'Muddatlar va taqvim:',
      ...saralangan.map((m, i) => {
        const nom = m.nom || 'Nomsiz muddat';
        const sana = m.sana || 'sana yo‘q';
        const izoh = muddatHolatMatni(m.sana, m.holat, bugun);
        return `${i + 1}. ${nom} (${MUDDAT_TURI_NOM[m.turi]}) — ${sana} [${MUDDAT_HOLAT_NOM[m.holat]}, ${izoh}]`;
      }),
    ].join('\n');
  }

  if (tur === 'doc-tracker') {
    const s = hujjatSanoq(h.hujjatlar);
    return [
      `Hujjatlar papkasi (${s.tayyor}/${s.jami} tayyor):`,
      ...h.hujjatlar.map((d) => {
        const eslatma = d.eslatma.trim() ? ` — ${d.eslatma.trim()}` : '';
        return `- ${d.nom}: ${HUJJAT_HOLAT_NOM[d.holat]}${eslatma}`;
      }),
    ].join('\n');
  }

  if (tur === 'portal-tracker') {
    if (h.portallar.length === 0) return 'Universitet portallari ro‘yxati hali bo‘sh.';
    const s = portalSanoq(h.portallar);
    return [
      `Universitet portallari (${s.topshirildi}/${s.jami} topshirildi):`,
      ...h.portallar.map((p, i) => {
        const qismlar = [
          `${i + 1}. ${p.nom || 'Nomsiz universitet'} [${PORTAL_HOLAT_NOM[p.holat]}]`,
          p.muddat ? `muddat: ${p.muddat}` : '',
          p.tolov.trim() ? `to‘lov: ${p.tolov.trim()}` : '',
          p.hujjatlar.trim() ? `hujjatlar: ${p.hujjatlar.trim()}` : '',
          p.havola.trim() ? `portal: ${p.havola.trim()}` : '',
        ].filter(Boolean);
        return qismlar.join(' — ');
      }),
    ].join('\n');
  }

  if (tur === 'aid-fit-table') {
    if (h.yordam.length === 0) return 'Moliyaviy yordam jadvali hali bo‘sh.';
    const s = yordamSanoq(h.yordam);
    return [
      `Moliyaviy yordam va grant mosligi (${s.jami} ta universitet, ${s.needBlind} ta need-blind, ${s.needAware} ta need-aware):`,
      ...h.yordam.map((y, i) => {
        const qismlar = [
          `${i + 1}. ${y.nom || 'Nomsiz universitet'} — ${YORDAM_TURI_NOM[y.tur]} / ${YORDAM_SIYOSAT_NOM[y.siyosat]}`,
          y.shakl.trim() ? `shakl: ${y.shakl.trim()}` : '',
          y.muddat ? `muddat: ${y.muddat}` : '',
          y.eslatma.trim() ? `eslatma: ${y.eslatma.trim()}` : '',
        ].filter(Boolean);
        return qismlar.join(' — ');
      }),
    ].join('\n');
  }

  if (tur === 'uni-list-builder') {
    if (h.uniRoyxat.length === 0) return 'Universitetlar ro‘yxati hali bo‘sh.';
    const s = uniRoyxatSanoq(h.uniRoyxat);
    return [
      `Universitetlar ro‘yxati (${s.jami} ta: ${s.mos} mos, ${s.tayyorgarlik} tayyorgarlik, ${s.tekshirish} tekshirish):`,
      ...h.uniRoyxat.map((u, i) => {
        const qismlar = [
          `${i + 1}. ${u.nom || 'Nomsiz universitet'} [${UNI_GURUH_NOM[u.guruh]}]`,
          u.attestat.trim() ? `attestat: ${u.attestat.trim()}` : '',
          u.tilTest.trim() ? `til/test: ${u.tilTest.trim()}` : '',
          u.yordam.trim() ? `yordam: ${u.yordam.trim()}` : '',
          u.manba.trim() ? `manba: ${u.manba.trim()}` : '',
        ].filter(Boolean);
        return qismlar.join(' — ');
      }),
    ].join('\n');
  }

  if (tur === 'round-planner') {
    if (h.rejalar.length === 0) return 'ED/EA/RD strategiya rejasi hali bo‘sh.';
    const s = rejaSanoq(h.rejalar);
    const ogoh = s.ed > 1 ? '\nDiqqat: birdan ortiq ED tanlangan — ED majburiy kelishuv.' : '';
    return (
      [
        `ED/EA/RD strategiya rejasi (${s.jami} ta: ${s.ed} ED, ${s.ea} EA, ${s.rd} RD):`,
        ...h.rejalar.map((r, i) => {
          const qismlar = [
            `${i + 1}. ${r.nom || 'Nomsiz universitet'} — ${QABUL_REJA_NOM[r.reja]}`,
            r.muddat ? `muddat: ${r.muddat}` : '',
            r.sabab.trim() ? `sabab: ${r.sabab.trim()}` : '',
          ].filter(Boolean);
          return qismlar.join(' — ');
        }),
      ].join('\n') + ogoh
    );
  }

  if (tur === 'aid-form-tracker') {
    if (h.aidForms.length === 0) return 'Moliyaviy yordam shakllari ro‘yxati hali bo‘sh.';
    const s = aidFormSanoq(h.aidForms);
    return [
      `Moliyaviy yordam shakllari (${s.yuborildi}/${s.jami} yuborildi):`,
      ...h.aidForms.map((a, i) => {
        const qismlar = [
          `${i + 1}. ${a.nom || 'Nomsiz universitet'} [${AID_FORM_HOLAT_NOM[a.holat]}]`,
          a.shakl.trim() ? `shakl: ${a.shakl.trim()}` : '',
          a.muddat ? `muddat: ${a.muddat}` : '',
          a.kanal.trim() ? `kanal: ${a.kanal.trim()}` : '',
        ].filter(Boolean);
        return qismlar.join(' — ');
      }),
    ].join('\n');
  }

  if (tur === 'fin-doc-tracker') {
    const s = moliyaHujjatSanoq(h.moliyaHujjatlar);
    return [
      `Moliyaviy hujjatlar papkasi (${s.tayyor}/${s.jami} tayyor, ${s.tarjimaKerak} tasiga tarjima kerak):`,
      ...h.moliyaHujjatlar.map((d) => {
        const tarjima = d.tarjimaKerak ? ' [Tarjima kerak]' : '';
        const eslatma = d.eslatma.trim() ? ` — ${d.eslatma.trim()}` : '';
        return `- ${d.nom}: ${HUJJAT_HOLAT_NOM[d.holat]}${tarjima}${eslatma}`;
      }),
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
