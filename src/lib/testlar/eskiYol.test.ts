// Legacy Pages path mapping must stay on the current Tayanch origin.
// Execute the actual inline 404 script against synthetic browser locations.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../../pages/404.astro', import.meta.url), 'utf8');
const script = source.match(/<script is:inline>([\s\S]*?)<\/script>/)?.[1];
assert.ok(script);
const origin = 'https://tayanch.test.invalid';

function yonaltirish(pathname: string, search = '', hash = ''): string[] {
  const called: string[] = [];
  runInNewContext(script!, {
    URL,
    location: { origin, pathname, search, hash, replace: (target: string) => called.push(new URL(target, origin).href) },
  });
  return called;
}

test('eski yoʻl, soʻrov va boʻlak saqlanadi', () => {
  assert.deepEqual(yonaltirish('/Tayanch/uz/sat/', '?d=qatar&x=a%20b', '#section'), [origin + '/uz/sat/?d=qatar&x=a%20b#section']);
  assert.deepEqual(yonaltirish('/Tayanch'), [origin + '/']);
  assert.deepEqual(yonaltirish('/Tayanch/'), [origin + '/']);
});

test('boshqa 404 sahifalar joyida qoladi', () => {
  for (const path of ['/uz/sat/unknown/', '/Tayancha/', '/not-old/']) {
    assert.deepEqual(yonaltirish(path), []);
  }
});

test('noaniq eski yoʻllar boshqa domenga yoʻnaltirmaydi', () => {
  for (const path of ['/Tayanch//example.invalid/', '/Tayanch/\\example.invalid/', '/Tayanch//user@tayanch.test.invalid/']) {
    assert.deepEqual(yonaltirish(path), [], path);
  }
});

test('normallashgan yoʻl boshqa host sifatida qayta talqin qilinmaydi', () => {
  assert.deepEqual(yonaltirish('/Tayanch/uz/../uz/sat/', '?x=1', '#test'), [origin + '/uz/sat/?x=1#test']);
  assert.deepEqual(yonaltirish('/Tayanch/a/..//example.invalid/'), []);
});
