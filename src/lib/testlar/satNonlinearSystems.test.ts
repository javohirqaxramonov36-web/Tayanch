import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const html=readFileSync(new URL('../../pages/uz/sat/qollanma/math-desmos/index.astro',import.meta.url),'utf8');
const section=html.match(/<section class="keyingi" aria-labelledby="nonlinear-system-h">([\s\S]*?)<\/section>/)?.[1];

test('nonlinear systems example is a single optional native disclosure with original example label',()=>{
  assert(section);
  assert.match(section,/Original illustrative example, not an official test question or scored exercise/);
  assert.match(section,/<details class="data-claims nonlinear-system">\s*<summary>Show two intersections, tangency and no intersection<\/summary>/);
  assert.equal((section.match(/<details\b/g)??[]).length,1);
  assert.equal((section.match(/<li>/g)??[]).length,4);
  assert.doesNotMatch(section,/<details[^>]*\bopen\b|<(?:script|form|input|iframe|button|audio)\b|localStorage|\son[a-z]+\s*=/i);
  assert.match(section,/https:\/\/satsuite\.collegeboard\.org\/sat\/whats-on-the-test\/math\/types\/advanced/);
  assert.equal((html.match(/<details class="data-claims(?: [^"]+)?">/g)??[]).length,17);
});

test('parabola and line yield two points, one tangent point, or no real solution',()=>{
  assert(section);
  const parabola=(x:number)=>(x-3)**2+1;
  const line=(x:number,k:number)=>2*x+k;
  const roots=(k:number)=>k+6<0?[]:k+6===0?[4]:[4-Math.sqrt(k+6),4+Math.sqrt(k+6)];
  const points=(k:number)=>roots(k).map(x=>[x,line(x,k)]);
  assert.deepEqual(points(3),[[1,5],[7,17]]);
  assert.deepEqual(points(-6),[[4,2]]);
  assert.deepEqual(points(-7),[]);
  for(const k of [3,-6])for(const [x,y] of points(k))assert.equal(parabola(x),y);
  assert.equal(2*(4-3),2);
  assert.match(section,/\(x − 4\)² = k \+ 6/);
  assert.match(section,/\(1, 5\) and \(7, 17\)/);
  assert.match(section,/parabola at \(4, 2\)/);
  assert.match(section,/\(x − 4\)² = −1/);
  assert.match(section,/two intersections when k is greater than −6, one when k = −6 and none when k is less than −6/);
});
