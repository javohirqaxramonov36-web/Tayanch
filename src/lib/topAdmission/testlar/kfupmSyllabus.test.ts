import assert from 'node:assert/strict';
import test from 'node:test';
import { KFUPM_UNITS, KFUPM_TOPIC_QUESTIONS } from '../../../data/topAdmission/kfupmMath.ts';
import { KFUPM_MOCK_QUESTIONS } from '../../../data/topAdmission/kfupmMock.ts';
import { KFUPM_PDF_PRACTICES } from '../../../data/topAdmission/kfupmPdfPractice.ts';

const topicQuestions = [...KFUPM_TOPIC_QUESTIONS];
const all = [...topicQuestions, ...KFUPM_MOCK_QUESTIONS, ...KFUPM_PDF_PRACTICES.flatMap(set => set.questions)];
const newQuestions = topicQuestions.filter(q => /^q-syllabus-1[3-8]$/.test(q.id));

test('KFUPM interactive practice has distinct IDs, valid keys and preserved topic coverage', () => {
  assert.equal(KFUPM_UNITS.length, 15);
  assert.equal(topicQuestions.length, 33);
  assert.equal(KFUPM_MOCK_QUESTIONS.length, 12);
  assert.equal(KFUPM_PDF_PRACTICES.length, 17);
  assert.equal(all.length, 119);
  assert.equal(new Set(all.map(q => q.id)).size, all.length);
  const allowedTopics = new Set<string>(KFUPM_UNITS.map(u => u.id));
  for (const q of [...topicQuestions, ...KFUPM_PDF_PRACTICES.flatMap(set => set.questions)]) assert(allowedTopics.has(q.topic), q.id);
  for (const q of KFUPM_MOCK_QUESTIONS) assert(q.topic.trim(), q.id);
  for (const q of all) {
    assert.equal(q.options.length, 4, q.id);
    assert.equal(new Set(q.options).size, 4, q.id);
    assert(Number.isInteger(q.correct) && q.correct >= 0 && q.correct < q.options.length, q.id);
    assert(q.explanation.trim().length > 0, q.id);
  }
  assert.equal(newQuestions.length, 6);
  assert.deepEqual(newQuestions.map(q => q.correct), [1, 2, 0, 3, 1, 2]);
  assert.deepEqual(newQuestions.map(q => q.topic), ['01-real-numbers', '01-real-numbers', ...Array(4).fill('15-functions')]);
  for (const q of newQuestions) {
    assert('source' in q && q.source.scope === 'syllabus-overlap' && q.source.pages === '1');
    assert.equal(q.source.reference, 'KFUPM SAT Track mathematics syllabus p1');
    assert.equal(all.filter(old => old.question === q.question).length, 1);
  }
});

test('new real-number and function questions have independently checked answer keys', () => {
  const answer = (id: string) => {
    const q = newQuestions.find(q => q.id === id);
    assert(q);
    return q.options[q.correct];
  };
  assert.equal((-7 + 12) + 5, -7 + (12 + 5));
  assert.equal(answer('q-syllabus-13'), 'Associative');
  assert.equal(-4/9 + 4/9, 0);
  assert.equal((-4/9) * (-9/4), 1);
  assert.equal(answer('q-syllabus-14'), '4/9, −9/4');
  const f = (x: number) => x/(x*x+4);
  for (const x of [-7, -3, 1, 5]) assert.equal(f(-x), -f(x));
  assert.equal(answer('q-syllabus-15'), 'x/(x²+4)');
  const domain = (x: number) => x >= -2 && x <= 5;
  assert(domain(5) && !domain(-5));
  assert.equal(answer('q-syllabus-16'), 'Neither even nor odd');
  const r = (x: number) => 2 - 6/(x+1);
  for (const [a,b] of [[-8,-3],[-3,-2],[0,2],[2,5]]) assert(r(b)>r(a));
  assert.equal(answer('q-syllabus-17'), 'On (−∞,−1) and (−1,∞), separately');
  const p = (x: number) => x<1?4-x:2*x-6;
  assert.equal(p(1), -4);
  assert.equal(p(3), 0);
  assert(p(0.999)>3 && p(-9)>3);
  assert.equal(answer('q-syllabus-18'), '[−4,0]∪(3,∞)');
});
