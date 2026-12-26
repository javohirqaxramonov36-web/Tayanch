// International route model. Catalog filters match all selected groups against one route.
// One route = one verified host itinerary, degree, fee set and intake; never join different routes.
import { type Fakt, faktEskirganmi } from './fakt.ts';
import { arizaTolovTuri, qabulHolati, type QabulSikli, type QabulHolati, type TolovTuri } from './arizaHolati.ts';

export type RouteDegree = 'bakalavr' | 'magistr' | 'phd';
export type FeeComponent = { toifa: Fakt; izoh: Fakt };
export type Host = { davlat: string; dalil: Fakt };
export interface GrantYonalish {
  slug: string;
  nom: string;
  daraja: RouteDegree;
  harakat: 'bitta_host' | 'majburiy_mobillik';
  hostlar: Host[];
  fuqarolik?: Fakt;
  rezidentlik?: Fakt;
  universitet_tolovi: FeeComponent;
  grant_tolovi: FeeComponent;
  oldindan?: Fakt;
  oqish_tili?: Fakt;
  grant_qabuli?: QabulSikli;
  universitet_qabuli?: QabulSikli;
  nominatsiya?: QabulSikli;
  nimani_qoplaydi: Fakt;
  toliq_qoplaydi?: Fakt;
  kuzatuv?: boolean;
  ariza_havola?: string;
  izoh?: Fakt;
}
export interface XalqaroGrant {
  slug: string;
  nom: string;
  homiy: Fakt;
  yonalishlar: GrantYonalish[];
}
export interface RouteFilter {
  davlatlar?: string[];
  darajalar?: RouteDegree[];
  tolovlar?: TolovTuri[];
  qabullar?: QabulHolati[];
  toliq?: boolean;
  kuzatuv?: boolean;
}
export const routeFresh = (f: Fakt | undefined, today: string): boolean =>
  !!f && f.holat === 'tasdiqlangan' && !!f.source_url && !!f.manba_iborasi &&
  !!f.tekshirilgan_sana && f.tekshirilgan_sana <= today && !faktEskirganmi(f, today);
export function routeFee(r: Pick<GrantYonalish, 'universitet_tolovi' | 'grant_tolovi'>, today: string): TolovTuri {
  const fs = [r.universitet_tolovi, r.grant_tolovi].map(c =>
    !routeFresh(c.toifa, today) || !routeFresh(c.izoh, today) ? 'nomalum' :
    c.toifa.qiymat === 'talab_qilinmaydi' ? 'bepul' : arizaTolovTuri(c.toifa, today));
  if (fs.includes('pullik')) return 'pullik';
  if (fs.includes('nomalum')) return 'nomalum';
  if (fs.includes('imtiyoz')) return 'imtiyoz';
  return 'bepul';
}
export function routeMatches(r: GrantYonalish, h: RouteFilter, today: string): boolean {
  // Only independently confirmed host evidence matches location; citizenship/sponsor never matches location.
  if (h.davlatlar?.length && !r.hostlar.some(x => h.davlatlar!.includes(x.davlat) && routeFresh(x.dalil, today))) return false;
  if (h.darajalar?.length && !h.darajalar.includes(r.daraja)) return false;
  if (h.tolovlar?.length && !h.tolovlar.includes(routeFee(r, today))) return false;
  if (h.qabullar?.length && !h.qabullar.includes(qabulHolati(r.grant_qabuli, today))) return false;
  if (h.toliq && (r.kuzatuv || r.toliq_qoplaydi?.qiymat !== true || !routeFresh(r.toliq_qoplaydi, today))) return false;
  if (h.kuzatuv && !r.kuzatuv) return false;
  return true;
}
export function internationalMatches(g: XalqaroGrant, h: RouteFilter, today: string): boolean {
  return g.yonalishlar.some(r => routeMatches(r, h, today));
}
export function mixedStatus<T extends string>(values: T[]): T | 'yonalishga_qarab' | null {
  if (!values.length) return null;
  return values.every(x => x === values[0]) ? values[0] : 'yonalishga_qarab';
}

export function routeHostId(v: unknown): string {
  return typeof v === 'string' ? v : v && typeof v === 'object' && 'id' in v ? String(v.id) : '';
}
export function routeNormalize(routes: unknown): GrantYonalish[] {
  if (!Array.isArray(routes)) return [];
  return routes.map(r => ({ ...r, hostlar: r.hostlar.map((h: Host) => ({...h,davlat:routeHostId(h.davlat)})) })) as GrantYonalish[];
}
export const ROUTE_MIXED = 'Yoʻnalishga qarab';
