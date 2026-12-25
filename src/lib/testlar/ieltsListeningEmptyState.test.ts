import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const page = readFileSync(new URL('../../pages/uz/ielts/mashq/listening/index.astro', import.meta.url), 'utf8');
const empty = page.slice(page.indexOf(') : ('), page.indexOf('</section>'));

test('empty legacy Listening route honestly discloses local unavailability and practice voice', () => {
  assert.match(empty, /No full audio mocks on this page/);
  assert.match(empty, /browser's voice to read original practice material/);
  assert.match(empty, /not official IELTS recordings/);
  assert.doesNotMatch(empty, /Start|Coming soon|<audio/);
});

test('empty state offers local source-backed guide and existing drills plus official sample link', () => {
  for (const path of ['/uz/ielts/qollanma/listening/', '/uz/ielts/mashq/listening-imlo/', '/uz/ielts/mashq/listening-raqamlar/']) {
    assert.ok(empty.includes("href={yol('" + path + "')}"));
  }
  assert.match(empty, /Browse the Tayanch Listening practice catalogue<\/a> \(availability varies\)/);
  assert.ok(empty.includes("yol('/uz/ielts/mashq/mock/') + '?skill=listening'"));
  assert.match(empty, /https:\/\/ielts\.org\/take-a-test\/preparation-resources\/sample-test-questions\/academic-test/);
});

test('existing nonempty mock path and initialization guard are preserved', () => {
  assert.match(page, /tests\.length > 0/);
  assert.match(page, /aria-describedby="ls-practice-note"/);
  assert.match(page, /<audio id="ls-audio" controls/);
  assert.match(page, /if \(document\.getElementById\('ls-tanlov'\)\) ishgaTushirListening\(\)/);
});
