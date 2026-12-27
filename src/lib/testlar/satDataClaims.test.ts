import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('../../pages/uz/sat/qollanma/math-desmos/index.astro', import.meta.url), 'utf8');
const guide = source.match(/<section class="keyingi" aria-labelledby="data-claims-h">([\s\S]*?)<\/section>/)?.[1] ?? '';

test('the guide has optional native disclosures with two separately revealed original explanations', () => {
  assert.match(guide, /Original illustrative scenarios, not official test questions/);
  assert.match(guide, /<details class="data-claims">\s*<summary>Try two study-design examples<\/summary>/);
  assert.equal((guide.match(/<details>\s*<summary>Show reasoning<\/summary>/g) ?? []).length, 2);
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

test('scaffold uses static source links and retains existing bank and lesson links', () => {
  assert.doesNotMatch(guide, /<(?:script|input|button|form|iframe)\b|\sdata-[\w-]+\s*=|\son[a-z]+\s*=/i);
  for (const link of guide.match(/<a\s[^>]*>/g) ?? []) {
    assert.match(link, /^<a href="https:\/\/satsuite\.collegeboard\.org\/media\/pdf\/[^"<>]+">$/);
  }
  assert.match(source, /MATH_DESMOS_BOLIMLAR\.map/);
  assert.match(source, /\/uz\/sat\/mashq\/bank\//);
  assert.match(source, /\/uz\/sat\/qollanma\/math\/statistika\//);
  assert.match(source, /\/uz\/sat\/qollanma\/math\/grafik\//);
});
