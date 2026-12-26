// Existing local-only Ravon state. Read the latest saved state before each explicit edit
// so a stale tab does not overwrite unrelated marks or preferences. No new storage key.
export const RAVON_KALIT = 'tayanch:ravon-nutq:v1';
export type Til = 'uz' | 'en';
export type NutqHolati = { interests: string[]; lang: Til; days: Record<string, boolean[]> };
type Tahrir = { turi: 'til'; til: Til }
  | { turi: 'qiziqish'; id: string; checked: boolean }
  | { turi: 'mashq'; kun: string; index: number; checked: boolean };
interface Ombor { read(): string | null; write(raw: string): void }
const KUN = /^\d{4}-\d{2}-\d{2}$/;
const boSh = (ids: readonly string[]): NutqHolati => ({ interests: [...ids], lang: 'uz', days: {} });

function oqi(raw: string | null, ids: readonly string[]): NutqHolati {
  if (raw === null) return boSh(ids);
  const data = JSON.parse(raw);
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw Error('Unexpected local Ravon storage');
  const interests = Array.isArray(data.interests) ? ids.filter(id => data.interests.includes(id)) : [...ids];
  const days: NutqHolati['days'] = {};
  if (data.days && typeof data.days === 'object') for (const [k, v] of Object.entries(data.days)) {
    if (KUN.test(k) && Array.isArray(v)) days[k] = Array.from({ length: 5 }, (_, i) => v[i] === true);
  }
  return { interests: interests.length ? interests : [...ids], lang: data.lang === 'en' ? 'en' : 'uz', days };
}

export function nutqOmbori(ids: readonly string[], ombor: Ombor) {
  let state = boSh(ids);
  let doimiy = true;
  // Once storage fails, retain the entire current session in memory. Do not subsequently
  // replace its unsaved edits with an older persisted snapshot or overwrite unreadable bytes.
  function yangila() {
    if (doimiy) {
      try { state = oqi(ombor.read(), ids); }
      catch { doimiy = false; }
    }
    return { state, doimiy };
  }
  function tahrir(q: Tahrir) {
    yangila();
    let accepted = true;
    if (q.turi === 'til') state = { ...state, lang: q.til };
    else if (q.turi === 'qiziqish') {
      const interests = new Set(state.interests);
      if (!ids.includes(q.id)) accepted = false;
      else if (q.checked) interests.add(q.id);
      else interests.delete(q.id);
      if (!interests.size) accepted = false;
      if (accepted) state = { ...state, interests: ids.filter(id => interests.has(id)) };
    } else if (!KUN.test(q.kun) || !Number.isInteger(q.index) || q.index < 0 || q.index >= 5) accepted = false;
    else {
      const vals = [...(state.days[q.kun] ?? [false, false, false, false, false])];
      vals[q.index] = q.checked;
      state = { ...state, days: { ...state.days, [q.kun]: vals } };
    }
    if (accepted && doimiy) {
      try { ombor.write(JSON.stringify(state)); }
      catch { doimiy = false; }
    }
    return { state, doimiy, accepted };
  }
  yangila();
  return { yangila, tahrir, holat: () => ({ state, doimiy }) };
}
