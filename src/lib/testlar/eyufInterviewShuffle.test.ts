import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { aralashtir } from '../eyuf/iq/aralashtir.ts';

function seeded(values:number[]) { let i=0; return () => values[i++]; }

test('original Fisher–Yates deterministic shuffle and independent input',()=>{
  const original=Object.freeze(['a','b','c','d']);
  assert.deepEqual(aralashtir(original,seeded([0,0.5,0])),['c','d','b','a']);
  assert.deepEqual(original,['a','b','c','d']);
  assert.deepEqual(aralashtir([],()=>{throw Error('no random draws')}),[]);
  assert.deepEqual(aralashtir(['one'],()=>{throw Error('no random draws')}),['one']);
});

test('permutation retains references and original data without storage, audio, or documents',()=>{
  const a={id:'one'},b={id:'two'},c={id:'three'};
  const original=Object.freeze([a,b,c]);
  const mixed=aralashtir(original,()=>0);
  assert.deepEqual(mixed,[b,c,a]);
  assert.equal(mixed[0],b);
  assert.deepEqual(original,[a,b,c]);
});

test('interview imports the dependency-free shuffle, while legacy IQ exports remain supported',()=>{
  const helper=readFileSync(new URL('../eyuf/iq/aralashtir.ts',import.meta.url),'utf8');
  const model=readFileSync(new URL('../eyuf/iq/model.ts',import.meta.url),'utf8');
  const interview=readFileSync(new URL('../../pages/uz/eyuf/suhbat/index.astro',import.meta.url),'utf8');
  assert.doesNotMatch(helper,/^\s*import\s/m);
  assert.doesNotMatch(helper,/localStorage|MediaRecorder|navigator|document/);
  assert.match(model,/export \{ aralashtir \} from '\.\/aralashtir\.ts'/);
  assert.match(interview,/import \{ aralashtir \} from '\.\.\/\.\.\/\.\.\/\.\.\/lib\/eyuf\/iq\/aralashtir'/);
  assert.doesNotMatch(interview,/from ['"][^'"]*\/iq\/model['"]/);
});
