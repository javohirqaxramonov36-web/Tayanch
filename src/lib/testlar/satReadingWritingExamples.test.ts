import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const guide = readFileSync(new URL('../../pages/uz/sat/qollanma/reading-writing/index.astro', import.meta.url), 'utf8');
const block = guide.match(/<section class="bolak rw-examples"[\s\S]*?<\/section>/)?.[0] ?? '';

test('original examples use closed native disclosures with one reasoning disclosure each', () => {
  assert.match(block, /aria-labelledby="rw-examples-h"/);
  assert.match(block, /id="rw-examples-h"/);
  const examples = block.split('<details class="rw-example">').slice(1);
  assert.ok(examples.length >= 2);
  for (const example of examples) {
    assert.equal((example.match(/<details class="rw-reasoning">/g) ?? []).length, 1);
    assert.equal((example.match(/<summary>Show reasoning<\/summary>/g) ?? []).length, 1);
  }
  assert.doesNotMatch(block, /<details[^>]*\bopen\b/);
  assert.doesNotMatch(block, /<script|<form|<button|<input|<audio|localStorage|\bonclick\s*=|\baria-expanded\s*=/);
  for (const link of block.match(/<a\s[^>]*>/g) ?? []) {
    const href = link.match(/^<a href="(https:\/\/[^"<>\s]+)" rel="noopener">$/)?.[1];
    assert.ok(href, 'Examples may contain HTTPS source links');
    const source = new URL(href);
    assert.equal(source.username, '');
    assert.equal(source.password, '');
  }
});

test('cross-text example demonstrates agreement plus a qualification, not opposition', () => {
  assert.match(block, /Cross-Text Connections/);
  assert.match(block, /Both texts support the idea that planted roofs can retain rainfall/);
  assert.match(block, /performance depends on plant health/);
  assert.match(block, /qualification is not the same as rejecting a claim/);
});

test('synthesis example selects facts for the stated goal and avoids unsupported inference', () => {
  assert.match(block, /Rhetorical Synthesis/);
  assert.match(block, /comparing the two models' maintenance needs/);
  assert.match(block, /timber deck.+concrete deck for cracks/);
  assert.match(block, /shared span is irrelevant/);
  assert.match(block, /do not establish that either model is cheaper or easier to maintain/);
  assert.match(block, /not official SAT questions/);
});
