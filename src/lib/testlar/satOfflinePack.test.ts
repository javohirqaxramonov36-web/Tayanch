import { test } from 'node:test';
import assert from 'node:assert/strict';
import { offlinePackBytes, offlinePackFilename, offlinePackHtml, offlinePackPath, offlineQuestionCount, offlineSections } from '../sat/offlinePack.ts';
import { rwLugatSavollar } from '../../data/satDarslar/rw-lugat.ts';
import { rwOtishSavollar } from '../../data/satDarslar/rw-otish.ts';
import { statistikaSavollar } from '../../data/satDarslar/statistika.ts';

test('offline study pack selects only the existing fifteen text-only lesson questions', () => {
  assert.equal(offlineSections.length, 3);
  assert.deepEqual(offlineSections.map(s => s.questions), [rwLugatSavollar, rwOtishSavollar, statistikaSavollar]);
  const questions = offlineSections.flatMap(s => [...s.questions]);
  assert.equal(offlineQuestionCount, 15);
  assert.equal(new Set(questions.map(q => q.id)).size, questions.length);
  assert.ok(questions.every(q => !q.parcha && !q.belgilash && q.variantlar.length === 4 && q.variantlar[q.togri]));
});

test('offline HTML has native answer reveal, no network/storage/runtime or external resources', () => {
  const h = offlinePackHtml();
  assert.match(h, /^<!doctype html>\n<html lang="en">/);
  assert.match(h, /default-src 'none'/);
  assert.match(h, /form-action 'none'/);
  assert.equal((h.match(/<details>/g) || []).length, offlineQuestionCount);
  assert.equal((h.match(/<fieldset>/g) || []).length, offlineQuestionCount);
  assert.equal((h.match(/<legend>/g) || []).length, offlineQuestionCount);
  assert.equal((h.match(/type="radio"/g) || []).length, 4 * offlineQuestionCount);
  assert.equal((h.match(/not yet reviewed by the author/g) || []).length, offlineSections.flatMap(s => [...s.questions]).filter(q => !q.verified).length);
  assert.doesNotMatch(h, /<script\b|<form\b|<iframe\b|<img\b|<audio\b|<video\b|https?:\/\/|localStorage|sessionStorage|indexedDB|serviceWorker|@import|url\(/i);
  assert.match(h, /not official SAT questions/);
  assert.equal(offlinePackBytes(), new TextEncoder().encode(h).length);
  assert.ok(offlinePackBytes() <= 24 * 1024);
  assert.equal(offlinePackPath, '/uz/sat/vosita/offline/' + offlinePackFilename);
});

test('each public question and its correct answer are preserved and grouped separately', () => {
  const h = offlinePackHtml();
  const letters = ['A', 'B', 'C', 'D'];
  const escape = (s: string) => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
  for (const [index, q] of offlineSections.flatMap(s => [...s.questions]).entries()) {
    const group = h.match(new RegExp('<article class="question" id="' + q.id + '">([\\s\\S]*?)</article>'))?.[1];
    assert.ok(group);
    assert.ok(group.includes(escape(q.matn)));
    assert.ok(group.includes('<strong>Answer: ' + letters[q.togri] + '.</strong> ' + escape(q.variantlar[q.togri]!.matn)));
    const [prompt, reveal] = group.split('<details>');
    assert.ok(prompt?.includes('<h3>Question ' + (index + 1) + '</h3>'));
    assert.ok(!prompt?.includes('<h3>Question ' + (index + 1) + ' ·'));
    assert.ok(reveal?.includes('<strong>Topic:</strong> ' + escape(q.mavzu)));
    assert.ok(!prompt?.includes('<strong>Topic:</strong>'));
    if (q.id === 'statistika-5') {
      assert.match(reveal!, /Both means are 10/);
      assert.match(reveal!, /standard deviation is 0/);
      assert.match(reveal!, /standard deviation is positive/);
      assert.match(reveal!, /either the population or sample convention/);
      assert.doesNotMatch(reveal!, /√5|2\.24/);
    } else {
      assert.ok(reveal?.includes(escape(q.yechim)));
    }
    assert.equal((group.match(new RegExp('name="' + q.id + '"', 'g')) || []).length, 4);
  }
});

test('independent key and numeric verification for all fifteen original draft items', () => {
  const questions = offlineSections.flatMap(s => [...s.questions]);
  const expected = ['hazardous','deal with','reserved','remarkable','sudden',
    'However,','Therefore,','For instance,','In addition,','Nevertheless,',
    '8','7','13','Median','The means are equal, and the standard deviation of B is greater'];
  assert.deepEqual(questions.map(q=>q.variantlar[q.togri]?.matn),expected);
  assert.ok(questions.every(q=>q.verified===false));
  const mean=(a:number[])=>a.reduce((x,y)=>x+y,0)/a.length;
  const median=(a:number[])=>{const x=[...a].sort((b,c)=>b-c);const mid=Math.floor(x.length/2);return x.length%2?x[mid]!:(x[mid-1]!+x[mid]!)/2;};
  const range=(a:number[])=>Math.max(...a)-Math.min(...a);
  const sd=(a:number[],sample:boolean)=>Math.sqrt(a.reduce((s,v)=>s+(v-mean(a))**2,0)/(a.length-(sample?1:0)));
  assert.equal(mean([4,7,7,9,13]),8);
  assert.equal(median([3,9,4,18,6,8]),7);
  assert.equal((10*12+23)/11,13);
  const original=[5,6,6,7,8], added=[...original,40];
  const medianChange=median(added)-median(original);
  assert.equal(medianChange,0.5);
  assert.ok(mean(added)-mean(original)>medianChange);
  assert.ok(range(added)-range(original)>medianChange);
  const a=[10,10,10,10],b=[7,9,11,13];
  assert.equal(mean(a),10);assert.equal(mean(b),10);
  for(const sample of [false,true]) {
    assert.ok(sd(added,sample)-sd(original,sample)>medianChange);
    assert.equal(sd(a,sample),0);assert.ok(sd(b,sample)>0);
  }
});
