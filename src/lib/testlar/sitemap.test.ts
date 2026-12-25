// scripts/sitemap.mjs: qaysi sahifa sitemap'ga kiradi.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { sitemapYoli, sitemapXml } from '../../../scripts/sitemap.mjs';

test('oddiy sahifa yo\'li', () => {
  assert.equal(sitemapYoli('<html><head></head></html>', join('uz', 'deadline', 'index.html')), '/uz/deadline/');
  assert.equal(sitemapYoli('<html></html>', 'index.html'), '/');
});

test('noindex sahifa kirmaydi', () => {
  assert.equal(sitemapYoli('<meta name="robots" content="noindex">', join('uz', 'sat', 'index.html')), null);
  assert.equal(sitemapYoli('<meta name="robots" content="noindex, nofollow">', join('uz', 'a', 'index.html')), null);
});

test("yo'naltiruvchi sahifa kirmaydi", () => {
  assert.equal(sitemapYoli('<meta http-equiv="refresh" content="0; url=/uz/">', 'index.html'), null);
});

test('no fabricated build date; deterministic, unique sorted absolute URL list', () => {
  const a = 'https://example.org/z/';
  const b = 'https://example.org/a/?x=1&y=2';
  const output = sitemapXml([a, b, a]);
  assert.equal(output, sitemapXml([b, a]));
  assert.doesNotMatch(output, /<lastmod>/);
  assert.equal((output.match(/<loc>/g) ?? []).length, 2);
  assert.match(output, /<loc>https:\/\/example.org\/a\/\?x=1&amp;y=2<\/loc>/);
  assert.ok(output.indexOf('example.org/a/') < output.indexOf('example.org/z/'));
  assert.match(output, /xmlns="http:\/\/www.sitemaps.org\/schemas\/sitemap\/0.9"/);
});
