// Grant qo'llanmasidagi vaqtga bog'liq yorliqlar: build va brauzer bir xil sof mantiq.
import { arizaTolovTuri, qabulHolati, QABUL_MATNI, TOLOV_MATNI, type QabulSikli } from './arizaHolati.ts';
import { keyingiQadam, type GuidanceInput } from './arizaQadam.ts';
import { faktKorinadimi, type Fakt } from './fakt.ts';
import { routeFee, routeFresh, mixedStatus, ROUTE_MIXED, type GrantYonalish } from './grantYonalish.ts';
import { deadlineSanasi, muddatHolati, MUDDAT_OTGAN_MATNI } from './grantKatalog.ts';

type RouteCost = Pick<GrantYonalish, 'universitet_tolovi' | 'grant_tolovi'>;
type RouteIntake = Pick<GrantYonalish, 'grant_qabuli'>;

export type DetailVaqt =
  | { kind: 'intake'; cycle?: QabulSikli }
  | { kind: 'fee'; fee?: Fakt }
  | { kind: 'routeFee'; route: RouteCost }
  | { kind: 'routeFeeSummary'; routes: RouteCost[] }
  | { kind: 'routeIntakeSummary'; routes: RouteIntake[] }
  | { kind: 'guidance'; input: GuidanceInput }
  | { kind: 'expired'; deadline?: Fakt }
  | { kind: 'dateReview'; fact?: Fakt };

export function detailVaqt(v: DetailVaqt, today: string): { text: string; hidden: boolean } {
  switch (v.kind) {
    case 'intake': return { text: QABUL_MATNI[qabulHolati(v.cycle, today)], hidden: false };
    case 'fee': return { text: TOLOV_MATNI[arizaTolovTuri(v.fee, today)], hidden: false };
    case 'routeFee': return { text: TOLOV_MATNI[routeFee(v.route, today)], hidden: false };
    case 'routeFeeSummary': {
      const value = mixedStatus(v.routes.map(r => routeFee(r, today)));
      return { text: value === 'yonalishga_qarab' ? ROUTE_MIXED : TOLOV_MATNI[value ?? 'nomalum'], hidden: false };
    }
    case 'routeIntakeSummary': {
      const value = mixedStatus(v.routes.map(r => qabulHolati(r.grant_qabuli, today)));
      return { text: value === 'yonalishga_qarab' ? ROUTE_MIXED : QABUL_MATNI[value ?? 'tekshirilmoqda'], hidden: false };
    }
    case 'guidance': return { text: keyingiQadam(v.input, today), hidden: false };
    case 'expired': return { text: MUDDAT_OTGAN_MATNI, hidden: muddatHolati(deadlineSanasi(v.deadline), today) !== 'otgan' };
    // Tarixiy dalil va manba o'chirilmaydi. Joriy muddat deb ishonch bildirilmaydi.
    case 'dateReview': return { text: 'Joriy muddat qayta tekshirilmoqda.', hidden: !faktKorinadimi(v.fact) || routeFresh(v.fact, today) };
  }
}

// Only serialize fields that the existing classifier actually reads. Original
// visible facts, source URLs and quotations stay untouched in the HTML guide.
const cost = (r: RouteCost): RouteCost => ({ universitet_tolovi: r.universitet_tolovi, grant_tolovi: r.grant_tolovi });
export function detailVaqtPayload(v: DetailVaqt): DetailVaqt {
  if (v.kind === 'routeFee') return { kind: v.kind, route: cost(v.route) };
  if (v.kind === 'routeFeeSummary') return { kind: v.kind, routes: v.routes.map(cost) };
  if (v.kind === 'routeIntakeSummary') return { kind: v.kind, routes: v.routes.map(r => ({ grant_qabuli: r.grant_qabuli })) };
  return v;
}
