import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {statistikaSavollar} from '../../data/satDarslar/statistika.ts';
const page=(relative:string)=>readFileSync(new URL(relative,import.meta.url),'utf8');
test('fixed amount and fixed proportion produce distinct original tank models',()=>{
 const html=page('../../pages/uz/sat/qollanma/math-desmos/index.astro');
 const part=html.match(/<section class="keyingi" aria-labelledby="rate-percent-contrast-h">([\s\S]*?)<\/section>/)?.[1];
 assert(part);
 assert.match(part,/Original illustrative example, not an official test question or scored exercise/);
 assert.match(part,/<details class="data-claims rate-percent-contrast">/);
 assert.equal((part.match(/<li>/g)??[]).length,4);
 assert.doesNotMatch(part,/<details[^>]*\bopen\b|<(?:form|script|input|button)\b|localStorage/);
 const first=240, remain=first*.75, linear=first-(first-remain)*2, exponential=first*(.75**2);
 assert.deepEqual([remain,linear,exponential],[180,120,135]);
 assert.match(part,/<strong>A: 120 L and 135 L\.<\/strong>/);
 assert.match(part,/12 L per minute/);
});
test('equal range and equal mean do not imply equal standard deviation',()=>{
 const q=statistikaSavollar.find(x=>x.id==='statistika-6');assert(q);
 assert.equal(statistikaSavollar.length,6);
 const A=[6,10,10,10,14],B=[6,6,10,14,14];
 const stats=(xs:number[])=>{const m=xs.reduce((a,b)=>a+b,0)/xs.length;return [m,Math.max(...xs)-Math.min(...xs),Math.sqrt(xs.reduce((s,x)=>s+(x-m)**2,0)/xs.length)]};
 const a=stats(A),b=stats(B);
 assert.deepEqual(a.slice(0,2),[10,8]);assert.deepEqual(b.slice(0,2),[10,8]);assert(b[2]>a[2]);
 assert.equal(q.togri,2);assert.equal(q.variantlar[q.togri].matn,'Set B has a greater standard deviation');
 assert.match(q.yechim,/Equal ranges do not guarantee equal standard deviations/);
 const html=page('../../pages/uz/sat/qollanma/math/statistika/index.astro');
 assert.match(html,/6 exercises/);assert.match(html,/spread out values are around their mean/);
});
test('semicolon explanation distinguishes clause joining and complex lists',()=>{
 const html=page('../../pages/uz/sat/qollanma/reading-writing/xatoni-toping/index.astro');
 assert.equal((html.match(/Semicolons can also separate complex list items containing commas\./g)??[]).length,3);
 assert.match(html,/When joining clauses, a semicolon needs an independent clause on both sides/);
 assert.match(html,/Although the road was icy\[;\] the driver stayed calm/);
});
