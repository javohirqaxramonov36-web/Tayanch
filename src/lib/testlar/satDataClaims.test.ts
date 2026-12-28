import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('../../pages/uz/sat/qollanma/math-desmos/index.astro', import.meta.url), 'utf8');
const section = source.match(/<section class="keyingi" aria-labelledby="data-claims-h">([\s\S]*?)<\/section>/)?.[1] ?? '';
const combinedMarker = '<details class="data-claims sampling-assignment">';
const parts = section.split(combinedMarker);
const guide = parts[0] ?? '';
// The section can contain additional sibling exercises. Inspect exactly the
// original outer disclosure, including its nested reasoning disclosure.
function firstDetailsBlock(markup: string): string {
  if (!markup.startsWith('<details')) return '';
  let depth = 0;
  for (const tag of markup.matchAll(/<\/?details\b[^>]*>/g)) {
    depth += tag[0].startsWith('</') ? -1 : 1;
    if (depth === 0) return markup.slice(0, tag.index! + tag[0].length);
  }
  return '';
}
const combined = parts.length === 2 ? firstDetailsBlock(combinedMarker + parts[1]) : '';

test('the guide has optional native disclosures with two separately revealed original explanations', () => {
  assert.match(guide, /Original illustrative scenarios, not official test questions/);
  assert.match(guide, /<details class="data-claims">\s*<summary>Try two study-design examples<\/summary>/);
  assert.equal((guide.match(/<details>/g) ?? []).length, 2);
  assert.equal((guide.match(/<summary>Show reasoning<\/summary>/g) ?? []).length, 2);
  assert.match(guide, /<li><strong>Who\?/);
  assert.match(guide, /<li><strong>What\?/);
  assert.match(guide, /<li><strong>Which claim\?/);
});

test('random selection example has valid estimate and no claim of causation or citywide representativeness', () => {
  const example = guide.match(/randomly selects (\d+) of its members\. Of those surveyed, (\d+) report/) ?? [];
  const [n, yes] = example.slice(1).map(Number);
  assert.ok(Number.isInteger(yes) && yes <= n);
  assert.equal(yes / n * 100, 60);
  assert.match(guide, /48 ÷ 80 = 60%/);
  assert.match(guide, /does not establish the proportion for the entire city/);
  assert.match(guide, /not an exact census/);
  assert.match(guide, /survey alone cannot show what causes/);
});

test('random assignment example has correct group rates and avoids certainty or automatic generalization', () => {
  const example = guide.match(/(\d+) volunteers are randomly assigned.*?\((\d+) in each group\).*?(\d+) in the first group and (\d+) in the second group/s) ?? [];
  const [total, group, first, second] = example.slice(1).map(Number);
  assert.equal(2 * group, total);
  assert.ok(first <= group && second <= group);
  assert.equal(first / group * 100, 60);
  assert.equal(second / group * 100, 40);
  assert.ok(Math.abs((first / group - second / group) * 100 - 20) < 1e-9);
  assert.match(guide, /a difference of 20 percentage points/);
  assert.match(guide, /does not automatically represent all people or prove the effect with certainty/);
  assert.match(guide, /observed association alone would not establish a causal effect/);
});

test('scaffold adds no forms, links, scripts, scoring or storage; existing bank and lessons remain', () => {
  assert.doesNotMatch(guide, /<(?:script|input|button|a|form|iframe)\b|\sdata-[\w-]+\s*=|\son[a-z]+\s*=/i);
  assert.match(source, /MATH_DESMOS_BOLIMLAR\.map/);
  assert.match(source, /\/uz\/sat\/mashq\/bank\//);
  assert.match(source, /\/uz\/sat\/qollanma\/math\/statistika\//);
  assert.match(source, /\/uz\/sat\/qollanma\/math\/grafik\//);
});

test('combined randomization example distinguishes population inference and causal evidence', () => {
  assert.equal(parts.length, 2);
  assert.match(section, /<\/details>\s*<details class="study-scope-quiz">/);
  assert.doesNotMatch(combined, /study-scope-quiz/);
  assert.match(combined, /^<details class="data-claims sampling-assignment">\s*<summary>Try a study using both kinds of randomization<\/summary>/);
  assert.match(combined, /Original illustrative example, not an official test question or scored exercise/);
  assert.equal((combined.match(/<details>/g) ?? []).length, 1);
  assert.equal((combined.match(/<summary>Show the two distinct conclusions<\/summary>/g) ?? []).length, 1);
  const example = combined.match(/randomly selects (\d+) members from its full membership list\. All take part\. The researchers randomly assign (\d+) to each of two practice schedules and keep the other conditions the same\. Both groups complete the same final task\. In schedule A, (\d+) members succeed; in schedule B, (\d+) succeed/) ?? [];
  const [total, group, first, second] = example.slice(1).map(Number);
  assert.deepEqual([total, group, first, second], [100, 50, 35, 25]);
  assert.equal(group * 2, total);
  assert.equal(first / group * 100, 70);
  assert.equal(second / group * 100, 50);
  assert.ok(Math.abs((first / group - second / group) * 100 - 20) < 1e-9);
  assert.match(combined, /with a representative sample the results may inform that membership, not all learners everywhere/);
  assert.match(combined, /35 ÷ 50 = 70% and 25 ÷ 50 = 50%, a difference of 20 percentage points/);
  assert.match(combined, /difference provides evidence about the effect of the schedule; it is not a guarantee of the effect's size/);
  assert.match(combined, /whom can we generalize to, and what supports a causal explanation/);
  assert.doesNotMatch(combined, /<(?:script|input|button|form|iframe|audio|video)\b|\sdata-[\w-]+\s*=|\son[a-z]+\s*=/i);
  assert.deepEqual(combined.match(/<a\b[^>]*>/gi) ?? [], [
    '<a href="https://satsuite.collegeboard.org/media/pdf/assessment-framework-for-digital-sat-suite.pdf#page=201">',
  ]);
  assert.doesNotMatch(section, /<details[^>]*\bopen\b|localStorage|sessionStorage|indexedDB/);
});
