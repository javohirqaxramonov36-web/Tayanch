// Status copy for available review questions only. Failed/removed test files are
// never evidence that a learner made no mistakes or completed every review.
export interface ReviewAvailability {
  loading: boolean;
  failed: number;
  unavailable: number;
  deferred?: boolean;
}
interface ReviewCounts { due: number; later: number; mastered: number }
export const incompleteReview = (a: ReviewAvailability): boolean =>
  a.loading || a.failed > 0 || a.unavailable > 0 || a.deferred === true;
const tests = (n: number) => `${n} Reading test${n === 1 ? '' : 's'}`;

export function reviewAvailabilityNotice(a: ReviewAvailability): string {
  const parts: string[] = [];
  if (a.loading) parts.push('Loading Reading test mistakes. Available lesson questions can still be reviewed.');
  if (a.failed) parts.push(`${tests(a.failed)} could not be loaded. Check your connection and reopen this page when your progress has been saved. If saving failed, keep this page open to retain the current session.`);
  if (a.unavailable) parts.push(`${tests(a.unavailable)} from saved attempts ${a.unavailable === 1 ? 'is' : 'are'} not currently available or compatible with this review. This check does not delete saved attempts.`);
  if (a.deferred) parts.push('Newly loaded questions will be included when you return to the list.');
  return parts.join(' ');
}

export function reviewListStatus(c: ReviewCounts, a: ReviewAvailability, nextDate = ''): string {
  const partial = incompleteReview(a);
  if (c.due > 0) return `You have ${c.due} ${partial ? 'loaded ' : ''}${c.due === 1 ? 'question' : 'questions'} to review today.`;
  if (c.later > 0) return `Nothing ${partial ? 'loaded ' : ''}to review today. Next ${partial ? 'loaded review' : 'review'}: ${nextDate}.`;
  if (partial) return c.mastered > 0
    ? 'The loaded mistakes have completed their review schedule. Some Reading questions are not yet included.'
    : 'No loaded mistakes to review yet. Some Reading questions are not yet included.';
  if (c.mastered > 0) return 'All currently listed mistakes have completed their review schedule. New ones will come from lessons and tests.';
  return 'No mistakes found in the available lesson log and Reading test attempts. Questions you get wrong can appear here for spaced review.';
}

export function reviewSessionStatus(correct: number, total: number, due: number, a: ReviewAvailability): string {
  const partial = incompleteReview(a);
  const tail = due > 0 ? `${due} more ${partial ? 'loaded ' : ''}${due === 1 ? 'question' : 'questions'} left today.`
    : partial ? 'Loaded review completed. Return to the list to check for remaining questions.' : "Today's review is done.";
  return `${correct} of ${total} correct. ${tail}`;
}
