import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { auditVariants } from '../../../scripts/a11y-variants.mjs';

const variants=['light-390','light-1280','dark-390','dark-1280'];
const pause = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

test('two independent contexts max; reports remain identical in original variant order',async()=>{
  let active=0,max=0;const ended:string[]=[];
  const parallel=await auditVariants(variants,async variant=>{
    active++;max=Math.max(max,active);
    await pause(variant.endsWith('390')?20:1);
    ended.push(variant);active--;
    return {variant, routes:['/a/','/b/'], errors:[{id:'synthetic',variant}]};
  },2);
  assert.equal(max,2);
  assert.notDeepEqual(ended,variants);
  assert.deepEqual(parallel.map(x=>x.variant),variants);
  const serial=await auditVariants(variants,async variant=>({variant,routes:['/a/','/b/'],errors:[{id:'synthetic',variant}]}),1);
  assert.deepEqual(serial,parallel);
});

test('failure drains current pair and rejects before starting next contexts: no hidden successful partial report',async()=>{
  const started:string[]=[],finished:string[]=[];
  const error=new Error('synthetic audit failed');
  await assert.rejects(auditVariants(variants,async variant=>{
    started.push(variant);
    try {
      if(variant===variants[0])throw error;
      await pause(10);
      return variant;
    } finally { finished.push(variant); }
  },2),e=>e===error);
  assert.deepEqual(started,variants.slice(0,2));
  assert.deepEqual(finished.sort(),variants.slice(0,2).sort());
  await assert.rejects(auditVariants(variants,async variant=>variant,4),/expected 1 or 2/);
});

test('source retains all audit rules, route selection, waits, both contrast scans and throw/exit behavior',()=>{
  const source=readFileSync(new URL('../../../scripts/a11y.mjs',import.meta.url),'utf8');
  assert.match(source,/KENGLIKLAR = \[390, 1280\]/);
  assert.match(source,/MAVZULAR = \['yorug', 'qorongi'\]/);
  assert.match(source,/TEGLAR = \['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'\]/);
  assert.match(source,/hammasi \? await hammaSahifalar\(\) : await sitemapSahifalar\(\)/);
  assert.match(source,/waitUntil: 'load'/);
  assert.match(source,/document.fonts.ready/);
  assert.match(source,/axe.run\(document,/);
  assert.match(source,/window.sahifaKontrasti\(document\)/);
  assert.match(source,/process.exitCode = 1/);
  assert.match(source,/finally \{\s*await ctx.close\(\)/);
});
