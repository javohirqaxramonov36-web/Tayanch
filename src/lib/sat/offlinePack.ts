// Small, public, self-contained study pack. Only original public Tayanch lesson
// exercises, never the private/released question bank or a learner's history.
import { rwLugatSavollar } from '../../data/satDarslar/rw-lugat.ts';
import { rwOtishSavollar } from '../../data/satDarslar/rw-otish.ts';
import { statistikaSavollar } from '../../data/satDarslar/statistika.ts';
import type { DarsSavol } from '../../data/satDarslar/turlar.ts';

export const offlinePackFilename = 'tayanch-sat-study-pack.html';
export const offlinePackPath = '/uz/sat/vosita/offline/' + offlinePackFilename;

interface BoLim {
  title: string;
  lesson: string;
  questions: readonly DarsSavol[];
}

/** Intentionally small allowlist of text-only public lesson exercises. */
export const offlineSections: readonly BoLim[] = [
  {
    title: 'Vocabulary in context',
    lesson: 'Use the words around the blank to predict its meaning. Look for an explanation, contrast or example; then substitute each option. A familiar meaning can be a trap if it does not fit the sentence.',
    questions: rwLugatSavollar,
  },
  {
    title: 'Transition words',
    lesson: 'Read both ideas before choosing a transition. Decide whether the second idea adds information, gives an example, contrasts with the first, or follows as a result. Choose the word that expresses that relationship.',
    questions: rwOtishSavollar,
  },
  {
    title: 'Statistics',
    lesson: 'Mean = sum ÷ number of values. Median = middle value after sorting (or the mean of the two middle values). Range = maximum − minimum. An outlier can move the mean and increase spread much more than it changes the median.',
    questions: statistikaSavollar,
  },
];

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const letters = ['A', 'B', 'C', 'D'] as const;
export const offlineQuestionCount = offlineSections.reduce((n, s) => n + s.questions.length, 0);

function questionHtml(q: DarsSavol, number: number): string {
  if (q.belgilash || q.parcha || q.variantlar.length !== 4 || !Number.isInteger(q.togri) || !q.variantlar[q.togri]) {
    throw new Error('Unsupported offline question: ' + q.id);
  }
  const id = esc(q.id);
  // The downloadable pack does not prescribe a population or sample SD formula.
  // This offline-only explanation answers the comparison under either convention.
  const explanation = q.id === 'statistika-5'
    ? 'Both means are 10. Every value in A equals its mean, so its standard deviation is 0. The values in B differ from their mean, so its standard deviation is positive. B has the greater standard deviation under either the population or sample convention.'
    : q.yechim;
  return '<article class="question" id="' + id + '"><h3>Question ' + number + '</h3>' +
    (!q.verified ? '<p class="note">Practice draft · not yet reviewed by the author</p>' : '<p class="note">Author-reviewed practice</p>') +
    '<fieldset><legend>' + esc(q.matn) + '</legend>' +
    q.variantlar.map((v, i) => '<label class="option"><input type="radio" name="' + id + '" value="' + letters[i] + '"><span><strong>' + letters[i] + '.</strong> ' + esc(v.matn) + '</span></label>').join('') +
    '</fieldset><details><summary>Show answer and explanation for question ' + number + '</summary><p><strong>Answer: ' + letters[q.togri] + '.</strong> ' + esc(q.variantlar[q.togri]!.matn) +
    '</p><p><strong>Topic:</strong> ' + esc(q.mavzu) + '</p><p>' + esc(explanation) + '</p></details></article>';
}

const styles = `
:root{color-scheme:light dark;font-family:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;line-height:1.6;font-size:100%;--bg:#f5f7fc;--panel:#fff;--text:#182239;--muted:#46536b;--border:#a9b7ca;--accent:#1349a1;--answer:#eaf2ff}
@media(prefers-color-scheme:dark){:root{--bg:#111827;--panel:#1e293b;--text:#f1f5f9;--muted:#c1ccdb;--border:#8191a8;--accent:#a9ccff;--answer:#243951}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--text)}main{max-width:48rem;margin:auto;padding:clamp(1rem,4vw,2rem)}h1,h2,h3{line-height:1.25;overflow-wrap:anywhere}h1{font-size:clamp(1.7rem,6vw,2.6rem)}h2{font-size:1.4rem;margin-top:2rem}h3{font-size:1.05rem}.note{color:var(--muted);font-size:.9rem}.question{background:var(--panel);border:1px solid var(--border);border-radius:.7rem;padding:1rem;margin:1rem 0;overflow-wrap:anywhere}fieldset{border:0;padding:0;margin:0;min-inline-size:0}legend{padding:0;font-weight:600;margin-bottom:.7rem}.option{display:flex;gap:.65rem;align-items:flex-start;padding:.65rem 0;min-height:44px;cursor:pointer}.option input{margin:.35rem 0 0;accent-color:var(--accent);flex:none;width:1.2rem;height:1.2rem}.option span{min-width:0}details{margin-top:.7rem;padding:.6rem .75rem;background:var(--answer);border:1px solid var(--border);border-radius:.5rem}summary{cursor:pointer;min-height:44px;padding:.45rem 0;font-weight:650}summary:focus-visible,input:focus-visible{outline:3px solid var(--accent);outline-offset:3px}footer{color:var(--muted);border-top:1px solid var(--border);padding-top:1rem;margin-top:2rem}
@media print{body{background:white;color:black}.question{break-inside:avoid;border-color:#aaa}details{background:white;color:black}}
`;

export function offlinePackHtml(): string {
  let number = 0;
  const sections = offlineSections.map((s, i) => '<section aria-labelledby="topic-' + i + '"><h2 id="topic-' + i + '">' + esc(s.title) + '</h2><p>' + esc(s.lesson) + '</p>' + s.questions.map(q => questionHtml(q, ++number)).join('') + '</section>').join('');
  return '<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; img-src data:; form-action \'none\'; base-uri \'none\'"><title>Tayanch SAT offline study pack</title><link rel="icon" href="data:,"><style>' + styles + '</style></head><body><main><header><p class="note">Tayanch · Offline practice</p><h1>Study without internet</h1><p>' + offlineQuestionCount + ' questions across three short lessons. Choose an answer, then open the answer and explanation to check your work. No timer or score.</p><p>Original Tayanch practice, not official SAT questions. Some items are still practice drafts and are labelled individually. This file does not send answers, use accounts, or store progress.</p></header>' + sections + '<footer>© Tayanch · Javohir Qaxramonov. This is a self-contained study file; no internet connection is needed.</footer></main></body></html>\n';
}

export const offlinePackBytes = (): number => new TextEncoder().encode(offlinePackHtml()).length;
