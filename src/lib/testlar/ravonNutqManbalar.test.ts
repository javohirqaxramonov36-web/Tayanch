import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';
import { mavzular } from '../../data/ravonNutq.ts';
import { nutqManbalar } from '../../data/ravonNutqManbalar.ts';

const languages = ['uz', 'en'] as const;

test('Each Ravon Nutq topic has two distinct attributed HTTPS source recommendations', () => {
  assert.deepEqual(Object.keys(nutqManbalar).sort(), mavzular.map(m => m.id).sort());
  const urls = new Set<string>();
  for (const m of mavzular) for (const lang of languages) {
    const s = nutqManbalar[m.id][lang];
    assert.ok(s.nom && s.title && s.summary && s.question);
    assert.equal(new URL(s.url).protocol, 'https:');
    assert.ok(!urls.has(s.url));
    urls.add(s.url);
    assert.ok(s.summary.length <= 400);
    assert.ok(m[lang].text.length > s.summary.length);
    if (s.sana) assert.match(s.sana, /^\d{4}-\d{2}-\d{2}$/);
  }
  assert.equal(urls.size, 14);
});

test('Actual article selection shows only the selected source and its original practice text with matching prompt', () => {
  const raw = readFileSync(new URL('../ravon-nutq/mashq.ts', import.meta.url), 'utf8');
  const snippet = raw.match(/  function article\(\)\{[\s\S]*?\n  \}/)?.[0];
  assert.ok(snippet);
  const script = ts.transpileModule(snippet, {compilerOptions: {target: ts.ScriptTarget.ES2022}}).outputText;
  const practice = mavzular.flatMap(m => languages.map(lang => ({dataset:{article:m.id,lang},hidden:false,copy:{hidden:false},querySelector(){return this.copy;}})));
  const sources = mavzular.flatMap(m => languages.map(lang => ({dataset:{source:m.id,sourceLang:lang},hidden:false})));
  const nodes: Record<string,{textContent:string,lang?:string}> = {};
  for (const topic of mavzular) for (const lang of languages) for (const hiddenText of [false,true]) {
    runInNewContext(script+'\narticle();', {
      window: {}, selectedLang: () => lang, selected: () => topic, nutqManbalar, hiddenText,
      all: (s:string) => s === '[data-source]' ? sources : practice,
      q: (s:string) => nodes[s] ??= {textContent:''},
    });
    assert.equal(sources.filter(x=>!x.hidden).length,1);
    assert.equal(practice.filter(x=>!x.hidden).length,1);
    assert.equal(sources.find(x=>!x.hidden)?.dataset.source,topic.id);
    assert.equal(sources.find(x=>!x.hidden)?.dataset.sourceLang,lang);
    assert.equal(practice.find(x=>!x.hidden)?.dataset.article,topic.id);
    assert.equal(practice.find(x=>!x.hidden)?.dataset.lang,lang);
    assert.equal(practice.find(x=>!x.hidden)?.copy.hidden,hiddenText);
    assert.equal(nodes['[data-prompt]'].textContent,nutqManbalar[topic.id][lang].question);
    assert.equal(nodes['[data-prompt]'].lang,lang);
  }
});
