import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const html=readFileSync(new URL('../../pages/uz/sat/qollanma/math-desmos/index.astro',import.meta.url),'utf8');
const block=html.match(/<details class="study-scope-quiz">[\s\S]*?<\/section>/)?.[0]??'';
test('observational study practice is distinct and explicitly unofficial',()=>{
 assert.equal((html.match(/<details class="study-scope-quiz">/g)??[]).length,1);
 assert.match(block,/Original Tayanch practice · Not official SAT questions or scored exercises/);
 assert.equal((block.match(/<ol type="A">/g)??[]).length,2);
 assert.equal((block.match(/<details class="study-scope-answer">/g)??[]).length,2);
 assert.equal((block.match(/<summary>Reveal the best answer and reasoning<\/summary>/g)??[]).length,2);
 assert.equal((block.match(/<li>/g)??[]).length,8);
 assert.match(block,/College Board SAT Math question domains/);
 assert.match(block,/Khan Academy: Types of statistical studies/);
 assert.match(block,/Random sampling and avoiding bias/);
});
test('random observational sample supports bounded association, not causation or individuals',()=>{
 const q=block.split('Question 2')[0];
 assert.match(q,/randomly select 120 streetlights from all 4,800 streetlights in District A/);
 assert.match(q,/in the sample use less energy on average/);
 assert.match(q,/<strong>C\.<\/strong> A suitable random sample supports estimating an association within District A/);
 assert.match(q,/observed existing bulbs rather than assigning bulb types at random/);
 assert.match(q,/does not establish causation/);
 assert.match(q,/do not describe every individual light/);
 assert.equal((q.match(/<li>/g)??[]).length,4);
});
test('convenience sample supports only the actual 15 of 25 surveyed',()=>{
 const q=block.split('Question 2')[1];
 assert.equal(100*15/25,60);
 assert.match(q,/first 25 volunteers/);
 assert.match(q,/15 report using it\. No app is assigned/);
 assert.match(q,/<strong>B\.<\/strong> 15 ÷ 25 = 60% of the surveyed volunteers/);
 assert.match(q,/not a random sample of club members or city students/);
 assert.match(q,/no evidence of a causal effect/);
 assert.equal((q.match(/<li>/g)??[]).length,4);
});
