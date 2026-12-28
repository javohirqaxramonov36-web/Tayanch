import assert from 'node:assert/strict';
import { test } from 'node:test';
import { MBZUAI_EXAM_COURSE as course } from '../../../data/topAdmission/mbzuaiScreening.ts';

const qs = [...course.topicQuestions, ...course.mockQuestions];
const units = course.groups.flatMap(group => group.units);
const fmt = (n: number) => String(n).replace('-', '−');
const gcd = (a: number, b: number): number => b === 0 ? Math.abs(a) : gcd(b, a % b);
const fraction = (a: number, b: number) => {
  const d = gcd(a, b);
  return String(a / d) + '/' + String(b / d);
};
const mean = (v: number[]) => v.reduce((sum, x) => sum + x, 0) / v.length;
const dot = (a: number[], b: number[]) => a.reduce((sum, x, i) => sum + x * b[i], 0);
const repeat = (start: number, n: number, fn: (x: number) => number) =>
  Array.from({ length: n }).reduce<number>(acc => fn(acc), start);
const pct = (a: number, b: number) => String(a * 100 / b) + '%';

test('MBZUAI independent study bank has the intended groups, provenance, variety and unique items', () => {
  assert.equal(course.id, 'mbzuai-screening');
  assert.equal(course.grantSlug, 'mbzuai-undergraduate-scholarship');
  assert.equal(course.groups.length, 4);
  assert.deepEqual(course.groups.map(group => group.units.length), [7, 1, 3, 1]);
  assert.equal(units.length, 12);
  assert.equal(new Set(units.map(u => u.id)).size, 12);
  assert.deepEqual([course.topicQuestions.length, course.mockQuestions.length], [24, 20]);
  assert.equal(new Set(qs.map(q => q.id)).size, 44);
  assert.equal(new Set(qs.map(q => q.question)).size, 44);
  assert.equal(new Set([...qs.map(q => q.question), ...units.flatMap(u => [u.worked.prompt, u.practice.prompt])]).size, 68);
  for (const unit of units) {
    assert(unit.title && unit.topics && unit.lesson && unit.worked.solution && unit.practice.solution);
    assert.equal(course.topicQuestions.filter(q => q.topic === unit.id).length, 2);
    assert(course.mockQuestions.some(q => q.topic === unit.id));
  }
  const ids = new Set(units.map(u => u.id));
  for (const q of qs) {
    assert(ids.has(q.topic), q.id);
    assert.equal(q.options.length, 4, q.id);
    assert.equal(new Set(q.options).size, 4, q.id);
    assert(q.options.every(x => x.trim().length > 0), q.id);
    assert(Number.isInteger(q.correct) && q.correct >= 0 && q.correct < 4, q.id);
    assert(q.explanation.trim().length > 8, q.id);
    assert.equal(q.source?.scope, 'supplementary-extension', q.id);
    assert.equal(q.source?.scopeText, 'Original related practice, not an official screening item or confirmed detailed syllabus');
    assert(q.source?.family && q.source.pages && q.source.reference, q.id);
  }
  for (const bank of [course.topicQuestions, course.mockQuestions]) {
    assert.deepEqual([0, 1, 2, 3].map(i => bank.filter(q => q.correct === i).length), Array(4).fill(bank.length / 4));
    const keys = bank.map(q => q.correct);
    assert(keys.some((n, i) => i > 0 && n === keys[i - 1]), 'no repeated ABCD progression');
  }
  assert(course.sources.every(s => new URL(s.url).protocol === 'https:'));
  assert.match(course.officialNote, /AED 200/);
  assert.match(course.officialNote, /at least 75%/);
  assert.match(course.officialNote, /reimbursement upon enrollment is separate/);
  assert.match(course.officialNote, /not a guaranteed zero-upfront pathway/);
  assert.match(course.officialNote, /not a reproduced official assessment/);
  assert.match(course.officialNote, /not Civil Engineering/);
});

test('MBZUAI all 44 answers match independent mathematical calculations or explicit concept checks', () => {
  const queue = ['P', 'Q', 'R'];
  queue.shift(); queue.push('S');
  const stack: number[] = []; stack.push(6, 9); stack.pop(); stack.push(3);
  const f = (x: number) => 3 * x - 1;
  const m = (a: number, b: number) => 2 * a + b;
  const matrixRow = [1,3];
  const equationFactors = [3,4];
  assert.equal(-equationFactors.reduce((s,x) => s+x, 0), -7);
  assert.equal(equationFactors.reduce((p,x) => p*x, 1), 12);
  const domainLimit = 12/3;
  assert.equal(Math.sqrt(12-3*domainLimit), 0);
  const truthCases = [false,true].flatMap(a => [false,true].map(b => [a,b]));
  assert(truthCases.every(([a,b]) => !(a || b) === (!a && !b)));
  const alarm = truthCases.filter(([p,q]) => p && !q);
  assert.deepEqual(alarm, [[true,false]]);
  const expected = [
    fmt((28/4+3)/2), fmt((14+2)/4), fmt(2*(3**2-1)+5), fmt(7),
    fraction(3*2,8*7), fraction(1,2*6), fmt(Math.max(18,3,12,24,15)-Math.min(18,3,12,24,15)), fmt(mean([4,7,11,14])),
    fmt(dot([4,-1,3],[2,5,-2])), [5,2].join('×'), fmt(6*2**2-5), fmt(-10/2),
    fmt(8*7/2), fmt(new Set([1,3,5,3,5,8]).size), '(NOT A) AND (NOT B)', fmt(repeat(2,3,n=>2*n+1)),
    fmt([2,4,6].reduce((s,n)=>s+n/2,0)), fmt(Array(15).fill(0).length), fmt(34%6), fmt(f(2)+f(5)),
    queue[0], fmt(new Set([2,7,2,9,7,2,4]).size), 'Binary classification', pct(75,100),
    '(x−3)(x−4)', fraction(5,2), fraction(6*6,8*8), fmt(mean([5,5,5,10,10])),
    fmt(dot(matrixRow,[4,2])), fmt(4*1**3-4*1), fmt((3+2+2+1)/2), 'P=true, Q=false',
    fmt(repeat(1,4,n=>2*n)), fmt(m(4,m(1,3))), fmt(stack.at(-1)!), 'Evaluate on a held-out test set not used for fitting or tuning',
    fmt((3**2-2**2)/(3-2)), 'x≤'+fmt(domainLimit), fraction(18-10,18), fmt(mean([8,10])),
    fmt(Math.hypot(6,8)), fmt(0.5*3*6), 'A729', pct(60,100),
  ];
  const codes = ['A729','B123','A12','A0123'];
  assert.deepEqual(codes.filter(code => code.length === 4 && code[0] === 'A'), ['A729']);
  assert.equal(expected.length, 44);
  for (const [i,q] of qs.entries()) assert.equal(q.options[q.correct], expected[i], q.id);
});
