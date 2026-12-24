/** Local prototype contracts only. Production identity/consent must come from a verified server. */
export type Cohort = 'teen' | 'adult';
export type Goal = 'STEM' | 'English' | 'Loyiha';
export type EnglishLevel = 'A2' | 'B1' | 'B2' | 'C1';
export type Interest = 'Muhandislik' | 'Ingliz tili' | 'Dasturlash' | 'Dizayn';
export type MatchCriteria = { goal: Goal; level: EnglishLevel; interest: Interest };
export type OptedProfile = { cohort: Cohort; optIn: boolean };
export type MatchState = 'none' | 'pending' | 'accepted';
export type MatchAction = 'request' | 'accept' | 'cancel';
export type ReportState = 'pending' | 'hidden' | 'restored' | 'dismissed';
export type MembershipRole = 'member' | 'moderator';
export type CommunityGate = { featureEnabled: boolean; authenticated: boolean; ageVerified: boolean; consentVerified: boolean; cohort?: Cohort; moderationReady: boolean };
/** Fail closed; do not use as substitute for server-side authorization. */
export function mayEnterCommunity(g: CommunityGate): boolean {
  return g.featureEnabled && g.authenticated && g.ageVerified && g.consentVerified && !!g.cohort && g.moderationReady;
}
export function canRequestMatch(a: OptedProfile,b: OptedProfile,blocked: boolean): boolean {
  return !blocked && a.optIn && b.optIn && a.cohort===b.cohort;
}
export function matchReasons(a: MatchCriteria,b: MatchCriteria): string[] {
  return [a.goal===b.goal&&'Maqsad: '+a.goal,a.level===b.level&&'Daraja: '+a.level,a.interest===b.interest&&'Qiziqish: '+a.interest].filter((x):x is string=>typeof x==='string');
}
export function advanceMatch(s: MatchState,a: MatchAction): MatchState {
  if(a==='cancel')return 'none';
  if(s==='none'&&a==='request')return 'pending';
  if(s==='pending'&&a==='accept')return 'accepted';
  return s;
}
/** Demo-only heuristic. Real safeguarding needs server validation and human review. */
export function contactLike(text:string):boolean {
  return /(?:https?:\/\/|www\.|[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}|(?:\+?\d[\s().-]*){8,})/i.test(text);
}
