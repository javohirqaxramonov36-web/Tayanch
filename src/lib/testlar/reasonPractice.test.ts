import { test } from 'node:test';
import assert from 'node:assert/strict';
import { reasonPracticeText, reasonSaveGuard, reasonRecordCurrent } from '../sat/reasonPractice.ts';
import { SABABLAR, type Sabab } from '../sat/sessiya.ts';

test('self-selected reason gives an actionable suggestion; unknown and unset never infer a cause', () => {
  const tips = SABABLAR.map(s => reasonPracticeText(s.kalit));
  assert.equal(new Set(tips).size, 5);
  assert.match(tips[0]!, /copied values, signs, units/);
  assert.match(tips[1]!, /concept or method/);
  assert.match(tips[2]!, /without a timer first/);
  assert.match(tips[3]!, /Restate what the question asks/);
  assert.match(tips[4]!, /if you want/);
  for (const x of [null, undefined, '', 'no-such-reason', '__proto__', { reason: 'misread' }]) assert.equal(reasonPracticeText(x), null);
});

test('successful save switches guidance, reselecting clears; failed/throw keeps saved reason', async () => {
  const guard = reasonSaveGuard();
  let stored: Sabab | null = 'careless';
  const writes: (Sabab | null)[] = [];
  const save = (next: Sabab | null) => { writes.push(next); stored = next; return true; };
  assert.deepEqual(await guard.choose('dars:q', stored, 'misread', save), { status: 'saved', reason: 'misread' });
  assert.match(reasonPracticeText(stored)!, /Restate/);
  assert.deepEqual(await guard.choose('dars:q', stored, 'misread', save), { status: 'saved', reason: null });
  assert.equal(reasonPracticeText(stored), null);
  assert.deepEqual(await guard.choose('dars:q', stored, 'invalid', save), { status: 'ignored', reason: null });
  assert.deepEqual(writes, ['misread', null]);
  assert.deepEqual(await guard.choose('dars:q', 'careless', 'time_pressure', () => false), { status: 'failed', reason: 'careless' });
  assert.deepEqual(await guard.choose('dars:q', 'careless', 'careless', async () => { throw Error('failed'); }), { status: 'failed', reason: 'careless' });
  assert.equal(guard.busy('dars:q'), false);
});

test('concurrent save for same question cannot replace pending save; another question is independent', async () => {
  const guard = reasonSaveGuard();
  let resolve!: (value: boolean) => void;
  const writes: (Sabab | null)[] = [];
  const first = guard.choose('bank:q1', 'careless', 'concept_gap', next => {
    writes.push(next);
    return new Promise<boolean>(r => { resolve = r; });
  });
  assert.equal(guard.busy('bank:q1'), true);
  assert.equal(reasonPracticeText('careless')?.includes('copied values'), true);
  assert.deepEqual(await guard.choose('bank:q1', 'careless', 'misread', next => {writes.push(next); return true;}), { status: 'ignored', reason: 'careless' });
  // Different source/question keys never conflict.
  assert.deepEqual(await guard.choose('dars:q1', null, 'time_pressure', () => true), { status: 'saved', reason: 'time_pressure' });
  resolve(true);
  assert.deepEqual(await first, { status: 'saved', reason: 'concept_gap' });
  assert.equal(guard.busy('bank:q1'), false);
  assert.deepEqual(writes, ['concept_gap']);
  assert.deepEqual(await guard.choose('bank:q1', 'concept_gap', 'misread', () => true), { status: 'saved', reason: 'misread' });
});

test('old bank save result is not projected into a same-ID replacement row', () => {
  const old = { manba: 'bank' as const, kalit: 'bank:q1', teg: 'careless' };
  const fresh = { manba: 'bank' as const, kalit: 'bank:q1', teg: null };
  assert.equal(reasonRecordCurrent(old, [old]), true);
  assert.equal(reasonRecordCurrent(old, [fresh]), false);
  assert.equal(reasonRecordCurrent(old, []), false);
  assert.equal(reasonRecordCurrent({ manba: 'dars' }, []), true);
});
