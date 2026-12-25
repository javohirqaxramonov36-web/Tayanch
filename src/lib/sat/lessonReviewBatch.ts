// A bounded, optional lesson review session. Dates and saved history are not changed.
import type { Guruhlar } from '../takrorlash';

export const QUICK_REVIEW_SIZE = 5;

export function availableLessonReview(g: Guruhlar, available: ReadonlySet<string>) {
  const bugun = g.bugun.filter(id => available.has(id));
  const keyinroq = g.keyinroq.filter(id => available.has(id));
  const ozlashtirildi = g.ozlashtirildi.filter(id => available.has(id));
  return {
    bugun, keyinroq, ozlashtirildi,
    quick: bugun.slice(0, QUICK_REVIEW_SIZE),
    unavailable: g.bugun.length + g.keyinroq.length + g.ozlashtirildi.length
      - bugun.length - keyinroq.length - ozlashtirildi.length,
  };
}

export function lessonReviewRemaining(due: number, unavailable: number): string {
  if (due > 0) return `${due} more lesson ${due === 1 ? 'exercise' : 'exercises'} due today.`;
  return unavailable > 0
    ? 'No available lesson exercises remain due today. Some saved lesson entries are unavailable.'
    : "Today's lesson review is done. Check question bank review separately.";
}
