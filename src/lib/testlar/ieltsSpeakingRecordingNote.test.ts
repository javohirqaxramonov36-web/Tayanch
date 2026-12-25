import { readFileSync } from 'node:fs';
import test from 'node:test';
import assert from 'node:assert/strict';

const component = readFileSync(new URL('../../components/ielts/SpeakingMashq.astro', import.meta.url), 'utf8');
const guide = readFileSync(new URL('../../pages/uz/ielts/qollanma/speaking/index.astro', import.meta.url), 'utf8');

test('recording notice accurately warns a learner to download before replacement or closing', () => {
  assert.match(component, /Practice recordings stay in this tab only/);
  assert.match(component, /Each part keeps only its latest take/);
  assert.match(component, /Use Download before recording again or closing the tab/);
  assert.equal((component.match(/data-amal="yuklab" download/g) ?? []).length, 3);
});

test('the guide makes week-to-week comparison conditional on downloaded recordings', () => {
  assert.match(guide, /Download each recording that you want to keep before recording again or closing the tab/);
  assert.match(guide, /compare your downloaded first and last recordings using one item from the self-check/);
});

test('next focus uses the existing unticked items and is explicitly not a band score', () => {
  assert.match(component, /Choose one unticked item to focus on in your next recording/);
  assert.match(component, /your own practice review, not an IELTS band score/);
  assert.match(component, /data-band=\{id\}/);
});
