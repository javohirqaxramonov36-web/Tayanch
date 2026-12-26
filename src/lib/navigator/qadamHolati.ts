// Explicit roadmap checklist, separate from academic progress and account sync.
// A plan key is only the sorted set of public step IDs; no personal profile fields.
import type { Ombor } from './ombor.ts';
import type { Maqsad } from '../../data/navigatorSahifalar.ts';
import type { Qadam } from './yolXaritasi.ts';

export const QADAM_HOLATI_PREFIX = 'tayanch:navigator-bajarildi:v1:';
const ID = /^[a-z0-9-]{1,80}$/;
type PlanQadam = Pick<Qadam, 'id' | 'tayyor' | 'manzil'>;

export function rejaKaliti(qadamlar: readonly PlanQadam[]): string | null {
  const ids = [...new Set(qadamlar.map(q => q.id))].sort();
  if (!ids.length || ids.length > 20 || !ids.every(id => ID.test(id))) return null;
  return QADAM_HOLATI_PREFIX + ids.join('.');
}

export function tayyorQadam(q: PlanQadam): boolean {
  return q.tayyor && !!q.manzil;
}

/** Read without rewriting old data. Unknown IDs, wrong versions and duplicates are ignored. */
export function bajarilganlarniOqi(qadamlar: readonly PlanQadam[], ombor: Ombor): Set<string> {
  const kalit = rejaKaliti(qadamlar);
  if (!kalit) return new Set();
  const ids = new Set(qadamlar.map(q => q.id));
  try {
    const x = JSON.parse(ombor.oqi(kalit) ?? 'null');
    if (x?.v !== 1 || !Array.isArray(x.done)) return new Set();
    return new Set(x.done.filter((id: unknown): id is string => typeof id === 'string' && ids.has(id)));
  } catch { return new Set(); }
}

/** Only user actions on available steps. Returns a new set, never mutates the input. */
export function qadamniBelgila(qadamlar: readonly PlanQadam[], old: ReadonlySet<string>, id: string, done: boolean): Set<string> {
  const next = new Set(old);
  if (!qadamlar.some(q => q.id === id && tayyorQadam(q))) return next;
  if (done) next.add(id); else next.delete(id);
  return next;
}

export function bajarilganlarniYoz(qadamlar: readonly PlanQadam[], done: ReadonlySet<string>, ombor: Ombor): boolean {
  const kalit = rejaKaliti(qadamlar);
  if (!kalit) return false;
  const ids = new Set(qadamlar.map(q => q.id));
  return ombor.yoz(kalit, JSON.stringify({ v: 1, done: [...done].filter(id => ids.has(id)).sort() }));
}

export function qadamXulosa(qadamlar: readonly PlanQadam[], done: ReadonlySet<string>) {
  const tayyor = [...new Set(qadamlar.filter(tayyorQadam).map(q => q.id))];
  const bajarildi = tayyor.filter(id => done.has(id)).length;
  const jami = tayyor.length;
  return { bajarildi, jami, hammasi: jami > 0 && bajarildi === jami };
}

/** Optional public catalogue link after explicit learning-plan marks, never a qualification check. */
export function grantKataloginiTaklifQil(qadamlar: readonly Qadam[], done: ReadonlySet<string>, keyingiBormi: boolean, goals: readonly Maqsad[]): boolean {
  return !keyingiBormi && goals.some(g => g === 'sat' || g === 'ielts')
    && goals.every(g => g === 'sat' || g === 'ielts') && qadamXulosa(qadamlar, done).hammasi
    && qadamlar.some(q => tayyorQadam(q) && (q.maqsad === 'sat' || q.maqsad === 'ielts'))
    && qadamlar.every(q => q.maqsad === 'sat' || q.maqsad === 'ielts' || q.maqsad === 'umumiy');
}
