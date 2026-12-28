import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import assert from 'node:assert/strict';

const guide = readFileSync(new URL('../../pages/uz/sat/qollanma/reading-writing/index.astro', import.meta.url), 'utf8');
const block = guide.match(/<section class="bolak rw-examples"[\s\S]*?<\/section>/)?.[0] ?? '';

test('original examples use closed native disclosures with one reasoning disclosure each', () => {
  assert.match(block, /aria-labelledby="rw-examples-h"/);
  assert.match(block, /id="rw-examples-h"/);
  const examples = block.split('<details class="rw-example">').slice(1);
  const cbAlignment = '<a href="https://satsuite.collegeboard.org/k12-educators/about/alignment/reading" rel="noopener">';
  const cbBank = '<a href="https://satsuite.collegeboard.org/practice/student-question-bank/reading-writing" rel="noopener">';
  const expectedLinks = [
    ['Cross-Text Connections: agreement with a qualification', []],
    ['Rhetorical Synthesis: write for a specific goal', []],
    ['Command of Evidence: compare changes, not just totals', []],
    ['Text Structure and Purpose: the job of a sentence', [cbAlignment]],
    ['Boundaries: match both sides of a supplement', ['<a href="https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b%3Adigital-sat-grammar-practice/x0d47bcec73eb6c4b%3Aboundaries-supplements/a/boundaries-grammar-guide-supplements" rel="noopener">', cbAlignment]],
    ['Transitions: connect the ideas before choosing a word', ['<a href="https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b%3Afoundations-expression-of-ideas-and-standard-english-conventions/x0d47bcec73eb6c4b%3Atransitions/v/transitions-worked-example" rel="noopener">', cbAlignment]],
    ['Form, Structure, and Sense: find the subject before choosing the verb', ['<a href="https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b%3Adigital-sat-grammar-practice/x0d47bcec73eb6c4b%3Afss-sva/a/fss-grammar-guide-subject-verb-agreement" rel="noopener">', cbAlignment]],
    ['Words in Context: use the contrast to predict a precise word', ['<a href="https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b%3Afoundations-craft-and-structure/x0d47bcec73eb6c4b%3Awords-in-context/a/words-in-context-top-tips" rel="noopener">', cbBank]],
    ['Central Ideas and Details: separate the main point from a true detail', ['<a href="https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b%3Afoundations-information-and-ideas/x0d47bcec73eb6c4b%3Acentral-ideas-and-details/a/central-ideas-and-details-top-tips" rel="noopener">', cbBank]],
    ['Subject-modifier placement: identify who performs the opening action', ['<a href="https://owl.purdue.edu/owl/general_writing/mechanics/dangling_modifiers_and_how_to_correct_them.html" rel="noopener">', cbBank]],
    ['Inferences: choose the conclusion supported by the evidence', ['<a href="https://satsuite.collegeboard.org/media/pdf/assessment-framework-for-digital-sat-suite.pdf" rel="noopener">', '<a href="https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b%3Afoundations-information-and-ideas/x0d47bcec73eb6c4b%3Ainferences/v/inferences-worked-example" rel="noopener">']],
    ['Cross-Text Connections: challenge a causal conclusion', [cbBank, '<a href="https://www.youtube.com/watch?v=8Dxfa7nPhFQ" rel="noopener">']],
    ['Command of Evidence: find the detail that supports the claim', [cbBank]],
    ['Command of Evidence: check both the count and proportion', ['<a href="https://www.khanacademy.org/test-prep/get-ready-for-sat-prep-reading-and-writing/x07a01ed1f1ffc4bd%3Aget-ready-information-and-ideas/x07a01ed1f1ffc4bd%3Acommand-of-evidence-quantitative/v/command-of-quantitative-evidence-reading-and-writing-test-sat-khan-academy" rel="noopener">','<a href="https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b%3Afoundations-information-and-ideas/x0d47bcec73eb6c4b%3Acommand-of-evidence-textual/v/command-of-evidence-scientific-worked-example" rel="noopener">',cbAlignment]],
    ['Command of Evidence: a two-part literary claim', ['<a href="https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b%3Afoundations-information-and-ideas/x0d47bcec73eb6c4b%3Acommand-of-evidence-textual/v/v2-sat-command-of-evidence-textual-video" rel="noopener">',cbAlignment]],
    ['Pronoun-antecedent agreement: find what owns the feature', ['<a href="https://www.khanacademy.org/test-prep/sat-reading-and-writing/x0d47bcec73eb6c4b%3Adigital-sat-grammar-practice/x0d47bcec73eb6c4b%3Afss-pronoun-antecedent-agreement/v/pronoun-antecedent-agreement-video" rel="noopener">',cbBank]],
  ] as const;
  assert.equal(examples.length, expectedLinks.length);
  assert.equal(examples.length, 16);
  for (const [i, [title, links]] of expectedLinks.entries()) {
    assert.equal(examples[i].match(/<summary>([^<]+)<\/summary>/)?.[1], title);
    assert.deepEqual(examples[i].match(/<a\b[^>]*>/gi) ?? [], [...links]);
  }
  for (const example of examples) {
    assert.equal((example.match(/<details class="rw-reasoning">/g) ?? []).length, 1);
    assert.equal((example.match(/<summary>Show reasoning<\/summary>/g) ?? []).length, 1);
  }
  assert.doesNotMatch(block, /<details[^>]*\bopen\b/);
  assert.doesNotMatch(block, /<script|<form|<button|<input|<audio|localStorage|\bonclick\s*=|\baria-expanded\s*=/);
  assert.deepEqual(block.match(/<a\b[^>]*>/gi) ?? [], expectedLinks.flatMap(([, links]) => [...links]));
  assert.doesNotMatch(block, /<(?:iframe|video)\b|\sdata-[\w-]+\s*=|\son[a-z]+\s*=|sessionStorage|indexedDB/i);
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

test('inference example distinguishes a limited conclusion from an unsupported universal claim', () => {
  assert.match(block, /Inferences: choose the conclusion supported by the evidence/);
  assert.match(block, /The film was the only planned difference/);
  assert.match(block, /A is the best inference/);
  assert.match(block, /does not prove a universal rule/);
  assert.match(block, /D contradicts the passage/);
});

test('causal cross-text challenge accepts the decline but rejects attribution to labels alone', () => {
  assert.match(block, /Cross-Text Connections: challenge a causal conclusion/);
  assert.match(block, /C is best/);
  assert.match(block, /Text B does not dispute the decline/);
  assert.match(block, /simultaneous barcode checks offer another possible explanation/);
  assert.match(block, /D claims that labels cannot have an effect, which Text B does not establish/);
});


test('textual evidence targets the claim rather than a related but insufficient fact', () => {
  const example = block.split('<details class="rw-example">').slice(1)[12] ?? '';
  assert.match(example, /Command of Evidence: find the detail that supports the claim/);
  assert.equal((example.match(/<li>/g) ?? []).length, 4);
  assert.match(example, /printed fields named only its origin and destination; its handwritten note identified an intermediate stop at Quarry Road station/);
  assert.match(example, /B is best/);
  assert.match(example, /specific claim rather than merely discussing the same subject/);
});

test('two-condition evidence examples check count and rate or pride and teaching separately', () => {
  const examples = block.split('<details class="rw-example">').slice(1);
  const quantitative = examples[13], literary = examples[14];
  assert.match(quantitative, /Command of Evidence: check both the count and proportion/);
  assert.equal((quantitative.match(/<ol type="A">[\s\S]*?<\/ol>/)?.[0].match(/<li>/g) ?? []).length, 4);
  assert(35 < 72 && 35/50 > 72/120);
  assert.equal(35/50, .7);assert.equal(72/120, .6);assert.equal(48/80, .6);
  assert.match(quantitative, /C is best/);
  assert.match(quantitative, /Both conditions must be true for the same two groups/);
  assert.match(literary, /Command of Evidence: a two-part literary claim/);
  assert.equal((literary.match(/<li>/g) ?? []).length,4);
  assert.match(literary, /B is best/);
  assert.match(literary, /A supports pride but not teaching/);
  assert.match(literary, /C supports teaching but does not show personal pride/);
});

test('pronoun agreement uses the logical antecedent and distinguishes possession from contractions', () => {
  const example = block.split('<details class="rw-example">').slice(1)[15] ?? '';
  assert.match(example, /Pronoun-antecedent agreement: find what owns the feature/);
  const choices = example.match(/<ol type="A">([\s\S]*?)<\/ol>/)?.[1].match(/<li>[^<]+<\/li>/g);
  assert.deepEqual(choices, ['<li>their</li>', "<li>it's</li>", '<li>its</li>', "<li>they're</li>"]);
  assert.match(example, /C is correct/);
  assert.match(example, /search bar belongs to the singular exhibit, not the physical tools/);
  assert.match(example, /Its expresses possession/);
  assert.match(example, /It's means it is; they're means they are/);
  assert.match(example, /Read the whole passage/);
});
