// IELTS Reading engine: scoring, band conversion, gap-fill normalisation, timer restore,
// auto-submit on time-out, random selection, repository, tab lock, schema validation.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { xotiraOmbori, type Ombor } from '../../../navigator/ombor.ts';
import { BAND_JADVALI } from '../../../../data/ielts/bandJadvali.ts';
import { baholash, engZaifTur, readingBahosi } from '../ball.ts';
import { bandMatn, bandTop, jadvalXatolari } from '../band.ts';
import { boshliqTogri, normalMatn } from '../normallash.ts';
import { aniqDalil, filtrla, xabarManzili } from '../ekran/tahlil.ts';
import { akademikBand, keyingiMashqlar, keyingiTahlil, inlineTahlilTanla } from '../ekran/natija.ts';
import { FAOL_KALIT, ESKI_URINISHLAR_KALIT, URINISHLAR_KALIT, urinishOmbori } from '../ombor.ts';
import { QULF_ESKIRADI_MS, QULF_KALIT, qulfBoshat, qulfEgasi, qulfOl } from '../qulf.ts';
import { kalitTekshirilgan, tekshirTest, type ReadingTest, type Savol } from '../sxema.ts';
import { tanlaTest } from '../tanlash.ts';
import { elonDaqiqa, qolganMs, vaqtMatn, vaqtTugadi } from '../taymer.ts';
import { savolTuri } from '../turlar/registr.ts';
import { avtoYakunKerak, tavsiyaTanla, yakunla, yangiUrinish } from '../urinish.ts';

const fixture = JSON.parse(
  readFileSync(new URL('../../../../../tests/fixtures/ielts/reading-fixture.json', import.meta.url), 'utf8'),
) as ReadingTest;
const nusxa = () => JSON.parse(JSON.stringify(fixture)) as ReadingTest;
const TOGRI = { '1': 'FALSE', '2': 'ii', '3': ['A', 'C'], '5': 'forty' };

// ---------- Schema ----------
test('fixture is a valid test for its own question count', () => {
  assert.deepEqual(tekshirTest(fixture, { jamiSavol: 5 }), []);
});

test('a real test must have exactly 40 numbers', () => {
  assert.ok(tekshirTest(fixture).some((x) => x.includes('expected 40')));
});

test('validator reports duplicate and missing numbers', () => {
  const t = nusxa();
  t.passages[0].groups[1].questions[0].number = 1;
  const xato = tekshirTest(t, { jamiSavol: 5 });
  assert.ok(xato.some((x) => x.includes('1 is used more than once')));
  assert.ok(xato.some((x) => x.includes('2 is missing')));
});

test('validator checks answers, evidence and word limits', () => {
  const t = nusxa();
  const [tf, mh, mc, gap] = t.passages[0].groups;
  tf.questions[0].answer = 'MAYBE';
  mh.questions[0].answer = 'ix';
  mc.questions[0].answer = ['A', 'Z'];
  gap.questions[0].acceptedAnswers = ['forty whole minutes'];
  gap.questions[0].evidence = { paragraph: 'Z', quote: 'x' };
  const xato = tekshirTest(t, { jamiSavol: 5 }).join('\n');
  assert.match(xato, /Q1: answer must be one of TRUE/);
  assert.match(xato, /Q2: answer must be one of the heading ids/);
  assert.match(xato, /Q3-4: answer must list two different option ids/);
  assert.match(xato, /Q5: accepted answer "forty whole minutes" is longer than wordLimit 1/);
  assert.match(xato, /Q5: evidence.paragraph "Z" does not exist/);
});

test('validator rejects duplicate paragraph labels and quotes that are not in the text', () => {
  const t = nusxa();
  t.passages[0].paragraphs[1].label = 'A';
  const evidence = t.passages[0].groups[0].questions[0].evidence;
  assert.ok(evidence);
  evidence.quote = 'this sentence is not in the passage';
  const xato = tekshirTest(t, { jamiSavol: 5 }).join('\n');
  assert.match(xato, /duplicate label "A"/);
  assert.match(xato, /Q1: evidence.quote is not found verbatim/);
});

test('missing explanation is an error', () => {
  const t = nusxa();
  t.passages[0].groups[0].questions[0].explanation = ' ';
  assert.ok(tekshirTest(t, { jamiSavol: 5 }).some((x) => x === 'Q1: explanation is required'));
});

// ---------- Scoring ----------
test('all correct answers earn every point', () => {
  const b = baholash(fixture, TOGRI);
  assert.equal(b.raw, 5);
  assert.equal(b.jami, 5);
  assert.equal(b.javobsiz, 0);
  assert.deepEqual(b.perTypeStats, {
    tfng: { togri: 1, jami: 1 }, 'matching-headings': { togri: 1, jami: 1 }, mcq: { togri: 2, jami: 2 }, 'gap-fill': { togri: 1, jami: 1 },
  });
});

test('no answers: zero points, everything unanswered', () => {
  const b = baholash(fixture, {});
  assert.equal(b.raw, 0);
  assert.equal(b.javobsiz, 5);
  assert.deepEqual(b.qatorlar.map((q) => q.number), [1, 2, 3, 4, 5]);
});

test('"Choose TWO": each correct letter is one point, order does not matter', () => {
  assert.equal(baholash(fixture, { '3': ['C', 'A'] }).raw, 2);
  const bitta = baholash(fixture, { '3': ['C', 'B'] });
  assert.equal(bitta.raw, 1);
  const [q3, q4] = bitta.qatorlar.filter((q) => q.kalit === '3');
  assert.deepEqual([q3.togri, q4.togri], [false, true]);
  assert.match(q3.sizning, /^B\./);
  assert.match(q4.sizning, /^C\./);
  assert.equal(baholash(fixture, { '3': ['B', 'D'] }).raw, 0);
  // Only one option chosen: one number counts as answered.
  const yarim = baholash(fixture, { '3': ['A'] });
  assert.equal(yarim.raw, 1);
  assert.equal(yarim.javobsiz, 4);
});

test('corrupted stored answers never earn points', () => {
  const b = baholash(fixture, { '1': ['FALSE'], '2': 'zz', '3': 'A', '5': 5 } as never);
  assert.equal(b.raw, 0);
});

test('"Choose TWO" keeps at most two options', () => {
  const s = fixture.passages[0].groups[2].questions[0];
  const g = fixture.passages[0].groups[2];
  assert.deepEqual(savolTuri('mcq').normalize(['A', 'B', 'C'], s, g), ['A', 'B']);
});

test('weakest type', () => {
  assert.deepEqual(engZaifTur({ tfng: { togri: 2, jami: 8 }, mcq: { togri: 5, jami: 6 } }), { type: 'tfng', ulush: 0.25 });
  assert.equal(engZaifTur({}), null);
});

// ---------- Band ----------
test('band table covers 0..40 exactly once', () => {
  assert.deepEqual(jadvalXatolari(BAND_JADVALI), []);
});

test('band conversion at every boundary', () => {
  const kutilgan: [number, number | null][] = [
    [40, 9], [39, 9], [38, 8.5], [37, 8.5], [36, 8], [35, 8], [34, 7.5], [33, 7.5], [32, 7], [30, 7], [29, 6.5], [27, 6.5],
    [26, 6], [23, 6], [22, 5.5], [19, 5.5], [18, 5], [15, 5], [14, 4.5], [13, 4.5], [12, 4], [10, 4], [9, 3.5], [8, 3.5],
    [7, 3], [6, 3], [5, 2.5], [4, 2.5], [3, null], [0, null],
  ];
  for (const [raw, band] of kutilgan) assert.equal(bandTop(raw), band, `raw ${raw}`);
});

test('band text', () => {
  assert.equal(bandMatn(7, 'past'), '7.0');
  assert.equal(bandMatn(6.5, 'past'), '6.5');
  assert.equal(bandMatn(null, '2.0 dan past'), '2.0 dan past');
});

// ---------- Gap-fill ----------
const gap = (ustama: Partial<Savol> = {}): Savol => ({
  number: 1, prompt: 'x', wordLimit: 2, answer: 'solar power', acceptedAnswers: ['solar energy'], explanation: 'x',
  evidence: { paragraph: 'A', quote: 'x' }, ...ustama,
});

test('gap-fill ignores case and extra spaces', () => {
  assert.equal(normalMatn('  Solar   POWER '), 'solar power');
  assert.ok(boshliqTogri('  Solar   POWER ', gap()));
  assert.ok(boshliqTogri('solar energy', gap()));
});

test('gap-fill: wrong word, empty answer', () => {
  assert.equal(boshliqTogri('wind power', gap()), false);
  assert.equal(boshliqTogri('   ', gap()), false);
});

test('gap-fill: more words than wordLimit is wrong even when the answer is inside', () => {
  assert.equal(boshliqTogri('the solar power', gap()), false);
  assert.equal(boshliqTogri('solar power', gap({ wordLimit: 1, answer: 'solar' })), false);
});

test('gap-fill: curly apostrophes and dashes are unified', () => {
  assert.ok(boshliqTogri('farmer’s co–op', gap({ answer: "farmer's co-op", acceptedAnswers: [] })));
});

// ---------- Timer ----------
test('remaining time comes from the deadline, not from tick counts', () => {
  const boshlangan = Date.parse('2026-11-10T10:00:00Z');
  const u = yangiUrinish({ testId: 't', durationMinutes: 60 }, boshlangan, 'id-1');
  assert.equal(u.deadline, boshlangan + 3_600_000);
  // Page closed for 25 minutes and reopened: the clock continues from the stored deadline.
  assert.equal(qolganMs(u.deadline, boshlangan + 25 * 60_000), 35 * 60_000);
  assert.equal(vaqtMatn(qolganMs(u.deadline, boshlangan + 25 * 60_000)), '35:00');
  assert.equal(qolganMs(u.deadline, boshlangan + 2 * 3_600_000), 0);
});

test('clock text rounds seconds up', () => {
  assert.equal(vaqtMatn(3_600_000), '60:00');
  assert.equal(vaqtMatn(59_001), '01:00');
  assert.equal(vaqtMatn(999), '00:01');
  assert.equal(vaqtMatn(0), '00:00');
});

test('announcements only at 10, 5 and 1 minutes left', () => {
  const m = 60_000;
  assert.equal(elonDaqiqa(null, 10 * m), null);
  assert.equal(elonDaqiqa(10 * m + 500, 10 * m), 10);
  assert.equal(elonDaqiqa(10 * m, 10 * m - 500), null);
  assert.equal(elonDaqiqa(5 * m + 1, 5 * m - 1), 5);
  assert.equal(elonDaqiqa(m + 200, m - 50), 1);
  assert.equal(elonDaqiqa(30 * m, 29 * m), null);
  // A sleeping tab can jump over several marks: only the latest one is announced.
  assert.equal(elonDaqiqa(12 * m, 4 * m), 5);
  assert.equal(elonDaqiqa(500, 0), null);
});

// ---------- Auto-submit ----------
test('attempt restored after the deadline is submitted with the saved answers', () => {
  const o = urinishOmbori(xotiraOmbori());
  const boshlangan = Date.parse('2026-11-10T10:00:00Z');
  const faol = { ...yangiUrinish(fixture, boshlangan, 'id-2'), answers: { '1': 'FALSE', '5': ' FORTY ' } };
  o.saqlaFaol(faol);

  const keyin = boshlangan + 3 * 3_600_000;
  const tiklangan = o.faol()!;
  assert.deepEqual(tiklangan.answers, faol.answers);
  assert.equal(vaqtTugadi(tiklangan.deadline, keyin), true);
  assert.equal(avtoYakunKerak(tiklangan, keyin), true);
  assert.equal(avtoYakunKerak(tiklangan, boshlangan + 60_000), false);

  const { urinish } = yakunla(tiklangan, fixture, keyin);
  assert.equal(urinish.raw, 2);
  assert.equal(urinish.finishedAt, new Date(tiklangan.deadline).toISOString());
  assert.equal(urinish.syncedAt, null);
  assert.deepEqual(Object.keys(urinish).sort(), [
    'answers', 'band', 'finishedAt', 'id', 'perTypeStats', 'raw', 'schemaVersion', 'startedAt', 'syncedAt', 'testId', 'version',
  ]);
});

test('manual submit before the deadline is stamped with the current time', () => {
  const boshlangan = Date.parse('2026-11-10T10:00:00Z');
  const { urinish } = yakunla(yangiUrinish(fixture, boshlangan, 'id-3'), fixture, boshlangan + 10 * 60_000);
  assert.equal(urinish.finishedAt, '2026-11-10T10:10:00.000Z');
});

// ---------- Random selection ----------
test('the last finished test is never picked when there is another one', () => {
  for (const r of [0, 0.3, 0.6, 0.999]) {
    assert.notEqual(tanlaTest(['a', 'b', 'c'], 'b', () => r), 'b');
  }
  assert.equal(tanlaTest(['a', 'b'], 'a', () => 0), 'b');
});

test('with a single test it repeats; with none there is nothing to pick', () => {
  assert.equal(tanlaTest(['a'], 'a'), 'a');
  assert.equal(tanlaTest([], null), null);
  assert.equal(tanlaTest(['a', 'b'], null, () => 0.99), 'b');
  assert.equal(tanlaTest(['a', 'b'], null, () => 1), 'b');
});

// ---------- Repository ----------
test('history keeps attempts in order and replaces the same id', () => {
  const o = urinishOmbori(xotiraOmbori());
  const b = Date.parse('2026-11-10T10:00:00Z');
  const u1 = yakunla(yangiUrinish(fixture, b, 'a'), fixture, b + 1000).urinish;
  const u2 = yakunla({ ...yangiUrinish(fixture, b, 'b'), answers: TOGRI }, fixture, b + 2000).urinish;
  o.qoshUrinish(u1);
  o.qoshUrinish(u2);
  o.qoshUrinish(u1);
  assert.deepEqual(o.urinishlar().map((x) => x.id), ['b', 'a']);
  assert.equal(o.topUrinish('b')!.raw, 5);
  assert.equal(o.topUrinish('yoq'), null);
});

test('corrupted storage is dropped, not thrown', () => {
  const xom = xotiraOmbori();
  xom.yoz(FAOL_KALIT, '{"v":1,');
  xom.yoz(URINISHLAR_KALIT, '[{"id":1},"x"]');
  const o = urinishOmbori(xom);
  assert.equal(o.faol(), null);
  assert.deepEqual(o.urinishlar(), []);
  assert.equal(xom.oqi(FAOL_KALIT), null);
});

test('a failed or memory-only write is reported so the screen can warn the user', () => {
  const tola: Ombor = { ...xotiraOmbori(), doimiy: true, yoz: () => false };
  assert.equal(urinishOmbori(tola).saqlaFaol(yangiUrinish(fixture, 0, 'x')), false);
  const xotira = urinishOmbori(xotiraOmbori());
  assert.equal(xotira.doimiy, false);
  assert.equal(xotira.saqlaFaol(yangiUrinish(fixture, 0, 'x')), false);
  // The attempt is still readable from memory: the test continues.
  assert.equal(xotira.faol()!.id, 'x');
});

// ---------- Tab lock ----------
test('tab lock: free, mine, other tab, stale', () => {
  const o = xotiraOmbori();
  assert.equal(qulfEgasi(o.oqi(QULF_KALIT), 't1', 1000), 'bosh');
  qulfOl(o, 't1', 1000);
  assert.equal(qulfEgasi(o.oqi(QULF_KALIT), 't1', 1500), 'meniki');
  assert.equal(qulfEgasi(o.oqi(QULF_KALIT), 't2', 1500), 'boshqa');
  assert.equal(qulfEgasi(o.oqi(QULF_KALIT), 't2', 1001 + QULF_ESKIRADI_MS), 'bosh');
  qulfBoshat(o, 't2', 1500);
  assert.notEqual(o.oqi(QULF_KALIT), null);
  qulfBoshat(o, 't1', 1500);
  assert.equal(o.oqi(QULF_KALIT), null);
  assert.equal(qulfEgasi('not json', 't1', 0), 'bosh');
});

// ---------- Next step ----------
test('next step: weakest type under 60% gets its lesson, otherwise a new test', () => {
  assert.equal(tavsiyaTanla({ tfng: { togri: 4, jami: 8 }, mcq: { togri: 5, jami: 6 } }).manzil, '/uz/ielts/qollanma/reading/tfng/');
  assert.equal(tavsiyaTanla({ 'matching-headings': { togri: 1, jami: 6 } }).manzil, '/uz/ielts/qollanma/reading/sarlavhalar/');
  assert.equal(tavsiyaTanla({ 'gap-fill': { togri: 0, jami: 4 }, tfng: { togri: 8, jami: 8 } }).manzil, '/uz/ielts/qollanma/reading/');
  assert.equal(tavsiyaTanla({ tfng: { togri: 6, jami: 10 }, mcq: { togri: 9, jami: 10 } }).manzil, '/uz/ielts/mashq/reading/');
});


test('AI provenance requires an explicit reviewed flag and preserves legacy tests', () => {
  const t = nusxa();
  t.drafted_by = 'ai';
  assert.ok(tekshirTest(t, { jamiSavol: 5 }).some((x) => x.includes('test.reviewed')));
  t.reviewed = false;
  const q = t.passages[0].groups[0].questions[0];
  q.drafted_by = 'ai';
  assert.ok(tekshirTest(t, { jamiSavol: 5 }).some((x) => x.includes('questions[0].reviewed')));
  q.reviewed = false;
  assert.deepEqual(tekshirTest(t, { jamiSavol: 5 }), []);
  assert.deepEqual(tekshirTest(fixture, { jamiSavol: 5 }), []);
});

test('review status requires an explicit author type', () => {
  const t = nusxa();
  t.reviewed = false;
  assert.ok(tekshirTest(t, { jamiSavol: 5 }).some((x) => x.includes('test.drafted_by')));
});


test('only imported mocks may explicitly omit unverified source evidence', () => {
  const t = nusxa();
  t.passages[0].groups[0].questions[0].evidence = null;
  assert.ok(tekshirTest(t, { jamiSavol: 5 }).some((x) => x.includes('evidence')));
  t.source = { kind: 'uploaded', file: 'mock.html', rights: 'user-authorized', answerKeyReviewed: false };
  assert.deepEqual(tekshirTest(t, { jamiSavol: 5 }), []);
  const result = baholash(t, TOGRI);
  assert.equal(result.raw, 5);
});

test('active question survives reload while old and malformed positions remain readable', () => {
  const xotira = xotiraOmbori();
  const ombor = urinishOmbori(xotira);
  const urinish = yangiUrinish(fixture, 0, 'position');
  ombor.saqlaFaol(urinish);
  assert.deepEqual(ombor.faol(), urinish);

  ombor.saqlaFaol({ ...urinish, currentQuestion: 3 });
  const tiklangan = urinishOmbori(xotira).faol();
  assert.equal(tiklangan?.currentQuestion, 3);
  assert.equal(tiklangan?.deadline, urinish.deadline);

  xotira.yoz(FAOL_KALIT, JSON.stringify({ ...urinish, currentQuestion: '3' }));
  assert.deepEqual(ombor.faol(), urinish);
});

test('imported completion may allow a number in addition to two words', () => {
  const t = nusxa();
  const q = t.passages[0].groups.find((g) => g.type === 'gap-fill')!.questions[0];
  q.answer = '12 million years';
  q.wordLimit = 2;
  q.allowNumber = true;
  assert.equal(boshliqTogri('12 million years', q), true);
  assert.deepEqual(tekshirTest(t, { jamiSavol: 5 }), []);
  q.allowNumber = false;
  assert.equal(boshliqTogri('12 million years', q), false);
  assert.ok(tekshirTest(t, { jamiSavol: 5 }).some((e) => e.includes('longer than wordLimit')));
});


test('Listening attempt keys keep Reading progress separate and preserve playback position', () => {
  const storage = xotiraOmbori();
  const reading = urinishOmbori(storage);
  const listeningKeys = { faol: 'tayanch:ielts-listening-faol:v1', urinishlar: 'tayanch:ielts-listening-urinishlar:v1' };
  const listening = urinishOmbori(storage, listeningKeys);
  const readingAttempt = yangiUrinish(fixture, 1000, 'reading-active');
  const listeningAttempt = { ...yangiUrinish(fixture, 2000, 'listening-active'), audioPosition: 35 };
  reading.saqlaFaol(readingAttempt);
  listening.saqlaFaol(listeningAttempt);
  assert.equal(reading.faol()?.id, 'reading-active');
  assert.equal(listening.faol()?.audioPosition, 35);
  listening.tozalaFaol();
  assert.equal(listening.faol(), null);
  assert.equal(reading.faol()?.id, 'reading-active');
});

test('Reading history migrates v1 to v2 once and preserves unconvertible attempts', () => {
  const storage = xotiraOmbori();
  const start = Date.parse('2026-11-10T10:00:00Z');
  const good = yakunla(yangiUrinish(fixture, start, 'old'), fixture, start + 100).urinish;
  const { version: _v, ...v1 } = good;
  const broken = { id: 'broken', testId: good.testId, finishedAt: good.finishedAt };
  const original = JSON.stringify([v1, broken]);
  storage.yoz(ESKI_URINISHLAR_KALIT, original);
  const repo = urinishOmbori(storage);
  assert.deepEqual(repo.urinishlar(), [good]);
  assert.equal(repo.topUrinish('old')?.version, 2);
  assert.deepEqual(repo.eskiUrinishlar(), [broken]);
  assert.equal(storage.oqi(ESKI_URINISHLAR_KALIT), original);
  assert.deepEqual(JSON.parse(storage.oqi(URINISHLAR_KALIT)!), [good]);
  assert.deepEqual(urinishOmbori(storage).urinishlar(), [good]);
});

test('invalid JSON history survives and valid saved results still load', () => {
  const storage = xotiraOmbori();
  const corrupt = '{"attempt":';
  storage.yoz(ESKI_URINISHLAR_KALIT, corrupt);
  const repo = urinishOmbori(storage);
  assert.deepEqual(repo.urinishlar(), []);
  assert.equal(repo.eskiUrinishlar().length, 1);
  const attempt = yakunla(yangiUrinish(fixture, 0, 'new'), fixture, 1000).urinish;
  repo.qoshUrinish(attempt);
  assert.deepEqual(repo.topUrinish('new'), attempt);
  assert.equal(storage.oqi(ESKI_URINISHLAR_KALIT), corrupt);

  storage.yoz(URINISHLAR_KALIT, corrupt);
  const fallback = urinishOmbori(storage);
  assert.equal(fallback.qoshUrinish(attempt), false);
  assert.deepEqual(fallback.topUrinish('new'), attempt);
  assert.equal(storage.oqi(URINISHLAR_KALIT), corrupt);
});

test('a partial answer key has no score or band and the attempt keeps its answers', () => {
  const test = structuredClone(fixture);
  const question = test.passages[0].groups[0].questions[0];
  question.answer = null;
  assert.deepEqual(tekshirTest(test, { jamiSavol: 5, qismanKontent: true }), []);
  assert.equal(readingBahosi(test, TOGRI), null);
  const faol = { ...yangiUrinish(test, 0, 'no-key'), answers: TOGRI };
  const result = yakunla(faol, test, 1000);
  assert.equal(result.urinish.raw, null);
  assert.equal(result.urinish.band, null);
  assert.deepEqual(result.urinish.answers, TOGRI);
});

test('review flags stay independent and band applies only to full Academic Reading', () => {
  const test = structuredClone(fixture);
  test.reviewed = true;
  const q = test.passages[0].groups[0].questions[0];
  q.reviewed = false;
  assert.equal(kalitTekshirilgan(test), true);
  assert.equal(readingBahosi(test, TOGRI)?.qatorlar[0].izohTekshirilgan, false);
  test.source = { kind: 'uploaded', file: 'mock.html', rights: 'user-authorized', answerKeyReviewed: false };
  assert.equal(kalitTekshirilgan(test), false);
  q.reviewed = true;
  assert.equal(readingBahosi(test, TOGRI)?.qatorlar[0].izohTekshirilgan, true);
  test.source.answerKeyReviewed = true;
  assert.equal(kalitTekshirilgan(test), true);
  const baho = readingBahosi(test, TOGRI)!;
  assert.equal(akademikBand(test, baho), false);
  assert.equal(akademikBand(test, { ...baho, jami: 40 }), true);
  assert.equal(akademikBand({ ...test, readingType: 'general-training' } satisfies ReadingTest, { ...baho, jami: 40 }), false);
});

test('review uses exact evidence only and Telegram drafts have mock and question', () => {
  const p = { ...fixture.passages[0], paragraphs: [{ label: 'A', text: 'Before, exact evidence. After.' }] };
  assert.deepEqual(aniqDalil(p, { paragraph: 'A', quote: 'exact evidence' }), {
    label: 'A', oldin: 'Before, ', quote: 'exact evidence', keyin: '. After.',
  });
  assert.equal(aniqDalil(p, { paragraph: 'A', quote: 'Exact evidence' }), null);
  assert.equal(aniqDalil(p, { paragraph: 'B', quote: 'exact evidence' }), null);
  assert.equal(aniqDalil(p, null), null);
  const xabar = xabarManzili('Mock 01 & 02', 3);
  const url = new URL(xabar.href);
  assert.equal(url.pathname, '/tayanch_go');
  assert.equal(url.searchParams.get('text'), 'Mock 01 & 02 · 3-savol');
});

test('wrong and unanswered filters are disjoint; recommendations require a matching exercise', () => {
  const score = readingBahosi(fixture, { '1': 'TRUE' })!;
  const wrong = filtrla(score.qatorlar, 'xato');
  const blank = filtrla(score.qatorlar, 'javobsiz');
  assert.ok(wrong.length > 0 && blank.length > 0);
  assert.ok(wrong.every((q) => q.berilgan && !q.togri));
  assert.ok(blank.every((q) => !q.berilgan));
  assert.deepEqual(keyingiMashqlar({
    'gap-fill': { togri: 0, jami: 5 }, tfng: { togri: 12, jami: 20 },
    'matching-headings': { togri: 2, jami: 5 },
  }).map((m) => m.type), ['matching-headings', 'tfng']);
  assert.deepEqual(keyingiMashqlar({ tfng: { togri: 13, jami: 20 }, mcq: { togri: 0, jami: 3 } }), []);
});


test('next-step analysis offers unanswered questions when correct answered items leave unsupported types blank', () => {
  const score = readingBahosi(fixture, { '1': 'FALSE', '2': 'ii' })!;
  assert.equal(score.raw, 2); assert.equal(score.javobsiz, 3);
  assert.deepEqual(keyingiMashqlar(score.perTypeStats), []);
  const next = keyingiTahlil(score.qatorlar)!;
  assert.equal(next.filtr, 'javobsiz'); assert.equal(next.qator.number, 3);
  assert.match(next.nom, /Javobsiz/);
  assert.equal(filtrla(score.qatorlar, next.filtr)[0], next.qator);
});

test('next-step analysis preserves incorrect-answer priority; perfect or no scored rows need no review action', () => {
  const mixed = readingBahosi(fixture, { '1': 'TRUE', '2': 'ii' })!;
  const next = keyingiTahlil(mixed.qatorlar)!;
  assert.equal(next.filtr, 'xato'); assert.equal(next.qator.number, 1);
  assert.equal(filtrla(mixed.qatorlar, next.filtr)[0], next.qator);
  assert.equal(keyingiTahlil(readingBahosi(fixture, TOGRI)!.qatorlar), null);
  assert.equal(keyingiTahlil([]), null);
  const noKey = nusxa(); delete noKey.passages[0].groups[0].questions[0].answer;
  assert.equal(readingBahosi(noKey, {}), null);
});


test('unsaved inline action preserves unanswered filter independently from table filter', () => {
  assert.deepEqual(inlineTahlilTanla({ rnTahlil: '3', rnTahlilFiltr: 'javobsiz' }, 'xato'), { filtr: 'javobsiz', raqam: 3 });
  assert.deepEqual(inlineTahlilTanla({ rnTahlil: '1', rnTahlilFiltr: 'xato' }, 'javobsiz'), { filtr: 'xato', raqam: 1 });
  assert.deepEqual(inlineTahlilTanla({ rnSavol: '4' }, 'javobsiz'), { filtr: 'javobsiz', raqam: 4 });
});
