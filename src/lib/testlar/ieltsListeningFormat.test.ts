import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { manbalar, rasmiyManbalar } from '../../data/manbalar.ts';

const page = readFileSync(new URL('../../pages/uz/ielts/qollanma/listening/index.astro', import.meta.url), 'utf8');

test('Listening guide uses official computer timing without paper transfer assumptions', () => {
  assert.match(page, /two minutes to check your answers, not extra time to transfer them/);
  assert.match(page, /recording plays once, without pausing or replaying/);
  assert.doesNotMatch(page, /How answers are entered in the computer test: being checked/);
  assert.doesNotMatch(page, /Time to transfer answers in the paper test: not stated/);
  assert.match(page, /study aid, not the official exam format/);
});

test('transition remains market-dependent and Writing-on-Paper is not Listening', () => {
  assert.match(page, /different timelines by market/);
  assert.match(page, /Writing on Paper option in selected markets applies to Writing only/);
});

test('new source IDs are unique, official and present in guide source block', () => {
  for (const id of ['IE09', 'IE10']) {
    assert.equal(manbalar.filter(x => x.id === id).length, 1);
    const [source] = rasmiyManbalar([id]);
    assert.equal(source.tekshiruvDarajasi, 'rasmiy');
    assert.equal(source.tekshirilganSana, '2026-12-26');
    assert.match(page, new RegExp(id));
  }
  assert.match(page, /<a href=\{ie09\.havola\}/);
  assert.match(page, /<a href=\{ie10\.havola\}/);
});
