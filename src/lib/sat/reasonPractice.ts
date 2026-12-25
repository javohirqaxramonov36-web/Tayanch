// Optional guidance from the learner's own saved reason. No inference, score or scheduling.
import { sababTogrimi, type Sabab } from './sessiya.ts';

const TIPS: Readonly<Record<Sabab, string>> = {
  careless: 'Redo the question slowly. Check copied values, signs, units and the final answer before submitting.',
  concept_gap: 'Review the relevant concept or method, write the rule in your own words, then try a similar question and return to this one.',
  time_pressure: 'Try the question without a timer first. When the method feels clear, try a timed set at your usual pace.',
  misread: 'Restate what the question asks, mark the important conditions, and then solve it.',
  other: 'Write a specific note about what happened (if you want) and choose one small change to try next time.',
};
export const reasonPracticeText = (reason: unknown): string | null =>
  sababTogrimi(reason) ? TIPS[reason] : null;

type Result = { status: 'saved' | 'failed' | 'ignored'; reason: Sabab | null };

/** Same-key replacement bank records may belong to a fresh account response. */
export const reasonRecordCurrent = (record: { manba: 'dars' | 'bank' }, currentBankRecords: readonly object[]): boolean =>
  record.manba === 'dars' || currentBankRecords.includes(record);

/** Serialize reason changes per question even if the list is redrawn during a save. */
export function reasonSaveGuard() {
  const pending = new Set<string>();
  return {
    busy: (key: string) => pending.has(key),
    async choose(key: string, current: Sabab | null, choice: unknown, save: (next: Sabab | null) => boolean | Promise<boolean>): Promise<Result> {
      if (pending.has(key) || !sababTogrimi(choice)) return { status: 'ignored', reason: current };
      const next = current === choice ? null : choice;
      pending.add(key);
      try {
        return await save(next) ? { status: 'saved', reason: next } : { status: 'failed', reason: current };
      } catch {
        return { status: 'failed', reason: current };
      } finally {
        pending.delete(key);
      }
    },
  };
}
