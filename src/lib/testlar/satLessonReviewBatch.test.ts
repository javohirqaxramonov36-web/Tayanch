import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { availableLessonReview, lessonReviewRemaining } from '../sat/lessonReviewBatch.ts';

test('quick review is optional, due-order preserved, and oldest five only', () => {
  const g = { bugun:['old','a','b','c','d','e','new'],keyinroq:['future'],ozlashtirildi:['done'] };
  const before = JSON.stringify(g);
  const r = availableLessonReview(g,new Set([...g.bugun,...g.keyinroq,...g.ozlashtirildi]));
  assert.deepEqual(r.quick,['old','a','b','c','d']);
  assert.deepEqual(r.bugun,g.bugun);
  assert.deepEqual(r.keyinroq,['future']);
  assert.deepEqual(r.ozlashtirildi,['done']);
  assert.equal(r.unavailable,0);
  assert.equal(JSON.stringify(g),before);
});

test('obsolete saved lesson IDs used to enter all review and dereference undefined: all queues now filter without deleting history', () => {
  const g = {bugun:['removed-old','a','b','c','d','e','f'],keyinroq:['gone-future','future'],ozlashtirildi:['gone-mastered','done']};
  const before=JSON.stringify(g);
  const r=availableLessonReview(g,new Set(['a','b','c','d','e','f','future','done']));
  assert.deepEqual(r.quick,['a','b','c','d','e']);
  assert.deepEqual(r.bugun,['a','b','c','d','e','f']);
  assert.deepEqual(r.keyinroq,['future']);
  assert.deepEqual(r.ozlashtirildi,['done']);
  assert.equal(r.unavailable,3);
  assert.equal(JSON.stringify(g),before);
  const none=availableLessonReview(g,new Set());
  assert.deepEqual(none.quick,[]);
  assert.deepEqual(none.bugun,[]);
  assert.equal(none.unavailable,11);
});

test('batch finish reports actual playable lesson backlog, not global mastery or completion', () => {
  assert.equal(lessonReviewRemaining(2,0),'2 more lesson exercises due today.');
  assert.equal(lessonReviewRemaining(1,1),'1 more lesson exercise due today.');
  assert.match(lessonReviewRemaining(0,1),/Some saved lesson entries are unavailable/);
  assert.match(lessonReviewRemaining(0,0),/lesson review is done.*question bank review separately/);
});

test('all, quick and future buttons use the filtered lesson queue and retain account review separately', () => {
  const page=readFileSync(new URL('../../pages/uz/sat/vosita/takrorlash/index.astro',import.meta.url),'utf8');
  assert.match(page,/tez.hidden = g.bugun.length <= g.quick.length/);
  for (const [id,field] of [['boshla','bugun'],['tez-boshla','quick'],['oldin','keyinroq']]){
    assert.ok(page.includes("  $('"+id+"').addEventListener('click', () => boshla(lessonGroups()."+field+"));"));
  }
  assert.match(page,/id="bank-boshla"/);
  assert.match(page,/id="tez-boshla" hidden aria-describedby="tez-izoh"/);
  assert.match(page,/Your history is kept/);
});
