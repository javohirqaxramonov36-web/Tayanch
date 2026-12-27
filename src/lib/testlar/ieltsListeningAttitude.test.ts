import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const page = readFileSync(new URL('../../pages/uz/ielts/qollanma/listening/index.astro', import.meta.url), 'utf8');
const block = page.match(/<div class="kul" id="listening-attitude-example">[\s\S]*?<\/div>/)?.[0] ?? '';

test('attitude rehearsal is an original closed written example with accurate source links', () => {
  assert.match(block, /Original Tayanch Part 3 example · text only, not scored/);
  assert.match(block, /Our tutor has already agreed/);
  assert.match(block, /C is supported/);
  assert.match(block, /Mentioning an option does not necessarily mean choosing it/);
  assert.match(block, /not an audio test or score prediction/);
  assert.equal((block.match(/<details class="listening-attitude">/g) ?? []).length, 1);
  assert.equal((block.match(/<li>/g) ?? []).length, 3);
  assert.doesNotMatch(block, /<details[^>]*\bopen\b|<script|<form|<audio|localStorage|sessionStorage|indexedDB|<iframe|<video/i);
  assert.deepEqual(block.match(/<a\b[^>]*>/g), [
    '<a href="https://takeielts.britishcouncil.org/teach-ielts/teaching-resources/lesson-plans-listening" rel="noopener">',
    '<a href="https://ielts.idp.com/prepare/article-ielts-listening-test-multiple-choice-questions" rel="noopener">',
  ]);
});
