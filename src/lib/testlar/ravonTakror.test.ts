import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('../../pages/uz/ravon-nutq/index.astro', import.meta.url), 'utf8');
const section = source.match(/<section id="nutq"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? '';
const disclosure = section.match(/<details id="nutq-takror">([\s\S]*?)<\/details>/)?.[1] ?? '';

test('same-question guide is a collapsed native disclosure before the existing manual recording controls', () => {
  assert.ok(disclosure);
  assert.match(disclosure, /^\s*<summary>[^<]*ixtiyoriy[^<]*<\/summary>/);
  assert.ok(section.indexOf('data-prompt') < section.indexOf('id="nutq-takror"'));
  assert.ok(section.indexOf('data-random') < section.indexOf('id="nutq-takror"'));
  assert.ok(section.indexOf('id="nutq-takror"') < section.indexOf('data-rec>'));
  assert.equal((section.match(/data-prompt/g) ?? []).length, 1);
});

test('both languages retain three planning cues, optional recording and one same-question retry', () => {
  const uz = disclosure.match(/<div lang="uz">([\s\S]*?)<\/div>/)?.[1] ?? '';
  const en = disclosure.match(/<div lang="en">([\s\S]*?)<\/div>/)?.[1] ?? '';
  assert.match(uz, /asosiy fikr · sabab · misol yoki keyingi qadam/);
  assert.match(uz, /Yozuv olish shart emas/);
  assert.match(uz, /savolni almashtirmasdan yana bir marta/);
  assert.match(en, /main point · reason · example or next step/);
  assert.match(en, /Recording is optional/);
  assert.match(en, /answer the same question once more/);
  assert.equal((uz.match(/<li>/g) ?? []).length, 2);
  assert.equal((en.match(/<li>/g) ?? []).length, 2);
});

test('guide is text-only: no extra input, completion, recording, timers, links or controllers', () => {
  assert.doesNotMatch(disclosure, /<(?:input|button|audio|video|script|form|a)\b|\bdata-|\bon[a-z]+=/i);
  assert.match(section, /<button[^>]*data-rec>/);
  assert.match(section, /<button[^>]*data-rec-stop disabled>/);
  assert.match(section, /<audio controls data-recording hidden/);
});
