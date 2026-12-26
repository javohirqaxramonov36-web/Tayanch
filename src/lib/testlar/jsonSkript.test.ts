import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { jsonSkript } from '../jsonSkript.ts';

test('inert JSON script serialization preserves original values and cannot contain raw tag openings', () => {
  const payload = {
    math: '3 < 5 && 6 > 4',
    // A benign inert marker verifies the boundary; no executable code is needed.
    marker: '</ScRiPt><p data-test-marker>marker</p>',
    comment: '<!-- script parser boundary -->',
    unicode: 'oʻzbekcha العربية 日本語 \u2028 \u2029',
    escaped: String.raw`\u003c`,
    arr: [true, false, null, 7, { '<key>': '"<>&"' }],
  };
  const wire = jsonSkript(payload);
  assert.equal(wire.includes('<'), false);
  assert.equal(/<\/script/i.test(wire), false);
  assert.deepEqual(JSON.parse(wire), payload);
  for (const v of [null, 'a < b', 42, true, ['<', '>']]) assert.deepEqual(JSON.parse(jsonSkript(v)), v);
  assert.throws(() => jsonSkript(undefined), /serializable/);
});

test('all Astro inline JSON and JSON-LD data scripts use the same safe serializer', () => {
  const root = new URL('../../', import.meta.url);
  let count = 0;
  function visit(dir: URL) {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const p = new URL(encodeURIComponent(entry.name) + (entry.isDirectory() ? '/' : ''), dir);
      if (entry.isDirectory()) visit(p);
      else if (entry.name.endsWith('.astro')) {
        const source = readFileSync(p, 'utf8');
        for (const match of source.matchAll(/<script\b[^>]*>/g)) {
          const tag = match[0];
          if (!/\btype\s*=\s*["']application\/(?:ld\+)?json["']/.test(tag) || !/\bset:html\s*=/.test(tag)) continue;
          count++;
          assert.match(tag, /set:html\s*=\s*\{jsonSkript\(/, `Unsafe inert JSON script: ${p.pathname}`);
          assert.match(source, /import\s*\{\s*jsonSkript\s*\}\s*from\s*["'][^"']+jsonSkript(?:\.ts)?["']/, `Missing serializer import: ${p.pathname}`);
        }
      }
    }
  }
  visit(root);
  assert.ok(count >= 25, 'Protect all existing script-data sites');
});
