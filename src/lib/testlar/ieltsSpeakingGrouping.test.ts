import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const guide = readFileSync(new URL('../../pages/uz/ielts/qollanma/speaking/index.astro', import.meta.url), 'utf8');
const block = guide.match(/<div class="kul" id="speaking-grouping-example">[\s\S]*?<\/div>/)?.[0] ?? '';

test('Speaking grouping exercise is native, text-only and separate from earlier examples', () => {
  assert.equal((guide.match(/id="speaking-grouping-example"/g) ?? []).length, 1);
  assert.match(block, /Original Tayanch pronunciation example · text-only · not scored/);
  assert.match(block, /<details class="speaking-grouping">\s*<summary>Reveal a natural grouping<\/summary>/);
  assert.equal((block.match(/<details\b/g) ?? []).length, 1);
  assert.doesNotMatch(block, /<details[^>]*\bopen\b/);
  assert.doesNotMatch(block, /<(?:script|form|button|input|audio|video|iframe)\b|\son[a-z]+\s*=|\sdata-[\w-]+\s*=|localStorage|sessionStorage|indexedDB|MediaRecorder|getUserMedia|fetch\(/i);
  assert.match(guide, /<details class="speaking-paraphrase">/);
  assert.match(guide, /<details class="part2-pivot">/);
  assert.match(guide, /\.speaking-grouping > summary,/);
  assert.deepEqual(block.match(/<a\b[^>]*>/g), [
    '<a href="https://takeielts.britishcouncil.org/prepare/speaking/tips-pronunciation" rel="noopener">',
    '<a href="https://ielts.org/cdn/ielts-guides/ielts-speaking-key-assessment-criteria.pdf#page=4" rel="noopener">',
  ]);
});

test('Both alternatives contain the same original sentence; only grouping differs', () => {
  const options = [...block.matchAll(/<li lang="en">([^<]+)<\/li>/g)].map(m => m[1]);
  assert.equal(options.length, 2);
  const unsplit = (s: string) => s.replace(/\s*\/\s*/g, ' ');
  assert.equal(unsplit(options[0]), unsplit(options[1]));
  assert.notEqual(options[0], options[1]);
  assert.match(options[0], /At weekends, \/ I usually take the bus to the city centre \/ because it is cheaper than driving\./);
  assert.match(options[1], /At \/ weekends, I usually take the \/ bus/);
  assert.match(block, /A is a natural choice\./);
  assert.match(block, /Other natural groupings are possible depending on emphasis and context\./);
  assert.match(block, /neither records your voice nor assesses pronunciation or an IELTS band\./);
});
