import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const html=readFileSync(new URL('../../pages/uz/sat/qollanma/math-desmos/index.astro',import.meta.url),'utf8');
const section=html.match(/<section class="keyingi" aria-labelledby="circle-coordinates-h">([\s\S]*?)<\/section>/)?.[1];

test('original shifted-circle guide is native, optional, closed and clearly labelled',()=>{
  assert(section);
  assert.match(section,/Original illustrative example, not an official test question/);
  assert.match(section,/<details class="data-claims">\s*<summary>Show midpoint, radius and equation<\/summary>/);
  assert(!/<details[^>]*\bopen\b|<(?:script|input|iframe|button)\b/.test(section));
  assert.match(section,/https:\/\/satsuite\.collegeboard\.org\/sat\/whats-on-the-test\/math\/types\/geometry-trigonometry/);
});
test('worked circle midpoint, radius squared, signs and point check are mathematically consistent',()=>{
  assert(section);
  const M=[-7,9],N=[5,-7],C=M.map((v,i)=>(v+N[i])/2);
  assert.deepEqual(C,[-1,1]);
  const squared=(p:number[])=>p.reduce((a,v,i)=>a+(v-C[i])**2,0);
  assert.equal(squared(M),100);
  assert.equal(squared(N),100);
  assert.equal(squared([9,1]),100);
  assert.equal(Math.sqrt(squared(M)),10);
  assert.match(section,/M\(−7, 9\) and N\(5, −7\)/);
  assert.match(section,/C = .* = \(−1, 1\)/);
  assert.match(section,/√\(36 \+ 64\) = 10/);
  assert.match(section,/\(x \+ 1\)² \+ \(y − 1\)² = 100/);
  assert.match(section,/10² \+ 0² = 100/);
});
test('prior data-claim examples and Math practice navigation remain available',()=>{
  assert.match(html,/aria-labelledby="data-claims-h"/);
  assert.match(html,/Try two study-design examples/);
  assert.match(html,/Example A · Random selection/);
  assert.match(html,/Example B · Random assignment/);
  for(const path of ['/uz/sat/qollanma/math/grafik/','/uz/sat/qollanma/math/hajm/','/uz/sat/qollanma/math/birlik-aylana/','/uz/sat/qollanma/math/statistika/','/uz/sat/mashq/bank/'])assert(html.includes(path));
  assert(html.indexOf('aria-labelledby="data-claims-h"')<html.indexOf('aria-labelledby="circle-coordinates-h"'));
  assert(html.indexOf('aria-labelledby="circle-coordinates-h"')<html.indexOf('aria-labelledby="keyingi-h"'));
});
