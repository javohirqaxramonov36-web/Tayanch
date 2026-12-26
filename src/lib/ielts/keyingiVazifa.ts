// Read-only summary of known, saved Leitner items. No new queue or mutations.
import { sanaTogri } from '../muddat.ts';
const obyekt = (x: unknown): x is Record<string, unknown> => !!x && typeof x === 'object' && !Array.isArray(x);
export function saqlanganTakror(x: unknown, mavjud: ReadonlySet<string>, bugun: string) {
  let jami = 0, bugungi = 0;
  if (!sanaTogri(bugun) || !obyekt(x) || x.versiya !== 1 || !obyekt(x.savollar)) return { jami, bugungi };
  for (const [id,y] of Object.entries(x.savollar)) {
    if (!mavjud.has(id) || !obyekt(y) || typeof y.quti !== 'number' || !Number.isInteger(y.quti) || y.quti < 1 || y.quti >= 5 || !sanaTogri(y.xatoSana) || y.xatoSana > bugun || !sanaTogri(y.keyingi) || y.keyingi < y.xatoSana) continue;
    jami++;
    if (y.keyingi <= bugun) bugungi++;
  }
  return { jami, bugungi };
}
export type KeyingiVazifa = 'reading' | 'mock' | 'review' | 'plan' | 'new-plan';
export function keyingiVazifa(reading: boolean, mock: boolean, bugungi: number, rejaBor: boolean): KeyingiVazifa {
  if (reading) return 'reading';
  if (mock) return 'mock';
  if (bugungi > 0) return 'review';
  return rejaBor ? 'plan' : 'new-plan';
}
