import { test } from 'node:test';
import assert from 'node:assert/strict';
import { saqlanganTakror, keyingiVazifa } from '../ielts/keyingiVazifa.ts';
import { birinchiMashq, haftalikMashq, mashqTili } from '../ravon-nutq/progress.ts';
import { toshkentBugun } from '../muddat.ts';
const ids = new Set(['a','b','c','d','e','f']);
const item = (quti:number,keyingi:string,xatoSana='2026-12-20')=>({quti,keyingi,xatoSana});
test('only known valid scheduled items actually due, mastered and future dates excluded',()=>{
 const x={versiya:1,savollar:{a:item(1,'2026-12-25'),b:item(4,'2026-12-24'),c:item(2,'2026-12-26'),d:item(5,'2026-12-25'),e:item(2,'2026-02-30'),f:item(1,'2026-12-25','2026-12-26'),removed:item(1,'2026-12-25')}};
 assert.deepEqual(saqlanganTakror(x,ids,'2026-12-25'),{jami:3,bugungi:2});
 assert.deepEqual(saqlanganTakror(x,ids,'2026-12-26'),{jami:3,bugungi:3});
 assert.deepEqual(saqlanganTakror(null,ids,'2026-12-25'),{jami:0,bugungi:0});
 assert.deepEqual(saqlanganTakror({versiya:2,savollar:x.savollar},ids,'2026-12-25'),{jami:0,bugungi:0});
});
test('next task respects saved Reading and active mock before due review, then plan',()=>{
 assert.equal(keyingiVazifa(true,true,2,true),'reading');assert.equal(keyingiVazifa(false,true,2,true),'mock');assert.equal(keyingiVazifa(false,false,2,false),'review');assert.equal(keyingiVazifa(false,false,0,true),'plan');assert.equal(keyingiVazifa(false,false,0,false),'new-plan');
});
test('first unchecked action, no all-done action, no mutation',()=>{
 const a=[true,false,true,false,false];assert.equal(birinchiMashq(a),1);assert.deepEqual(a,[true,false,true,false,false]);assert.equal(birinchiMashq(undefined),0);assert.equal(birinchiMashq([true,true,true,true,true]),null);
});
test('7 calendar days includes partial and today, excludes 8th day and future',()=>{
 const d={'2026-12-31':[true,false,false,false,false],'2027-01-01':[true,true,true,true,true],'2026-12-26':[true,false,false,false,false],'2026-12-25':[true,true,true,true,true],'2027-01-02':[true,true,true,true,true],'2026-12-29':[false,false,false,false,false]};
 const copy=JSON.stringify(d);assert.deepEqual(haftalikMashq(d,'2027-01-01'),{kunlar:3,mashqlar:7});assert.equal(JSON.stringify(d),copy);
 assert.deepEqual(haftalikMashq({},'2027-01-01'),{kunlar:0,mashqlar:0});assert.deepEqual(haftalikMashq(d,'2027-02-30'),{kunlar:0,mashqlar:0});
});
test('Tashkent day transition not UTC day transition',()=>{assert.equal(toshkentBugun(new Date('2026-12-31T18:59:59Z')),'2026-12-31');assert.equal(toshkentBugun(new Date('2026-12-31T19:00:00Z')),'2027-01-01');});


test('Ravon opens explicit bilingual tasks in their own language without inferring other task language', () => {
  assert.equal(mashqTili(0), 'uz');
  assert.equal(mashqTili(1), 'en');
  for (const qadam of [2, 3, 4, -1, 5, 0.5, NaN, Infinity, null]) assert.equal(mashqTili(qadam), null);
});
