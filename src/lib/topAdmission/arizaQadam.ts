// Read-only guidance: no applicant profiling, no admission probability or unsupported requirements.
import type { Fakt } from './fakt.ts';
import { routeFresh } from './grantYonalish.ts';
import { qabulHolati, type QabulSikli } from './arizaHolati.ts';

export const tasdiqFaktlar = (facts: readonly (Fakt | undefined)[], today: string): Fakt[] =>
  facts.filter((f): f is Fakt => routeFresh(f, today));

export type GuidanceInput = {
  grant?: QabulSikli;
  university?: QabulSikli;
  nomination?: QabulSikli;
  watch?: boolean;
};

/** Guidance is deliberately not a submission instruction. Gates are separate, without guessed ordering. */
export function keyingiQadam(input: GuidanceInput, today: string): string {
  const grant = qabulHolati(input.grant, today);
  const other = [input.university, input.nomination].filter(Boolean).map(x => qabulHolati(x, today));
  if (grant === 'yopiq') return 'Koʻrsatilgan grant qabuli yopilgan. Keyingi sikl eʼlonini tekshiring.';
  if (input.watch) return 'Qoplash yoki joriy sikl hali tekshirilmoqda. Rasmiy shartlar va xarajatlarni aniqlashtiring.';
  if (other.includes('yopiq')) return 'Universitet qabuli yoki nominatsiya bosqichi yopilgan. Rasmiy muqobil bosqich borligini tekshiring.';
  if (other.some(x => x === 'tekshirilmoqda' || x === 'elon_qilinmagan')) return 'Alohida qabul yoki nominatsiya bosqichini rasmiy manbada aniqlashtiring.';
  if (grant === 'kutilmoqda' || other.includes('kutilmoqda')) return 'Ochilish sanalarini tekshiring va aniq tasdiqlangan hujjatlarni tayyorlang.';
  if (grant === 'ochiq') return 'Rasmiy shartlar, hujjatlar va barcha alohida muddatlarni tekshiring; mos boʻlsa rasmiy ariza portaliga oʻting.';
  if (qabulHolati(input.university, today) === 'ochiq') return 'Universitet qabuli ochiq, grant qabuli tasdiqlanmagan. Ikki ariza yoʻli va xarajatlarini alohida tekshiring.';
  return 'Joriy qabul ochilgani tasdiqlanmagan. Rasmiy eʼlon va ariza tartibini tekshiring.';
}
