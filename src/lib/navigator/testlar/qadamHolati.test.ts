import { test } from 'node:test';
import assert from 'node:assert/strict';
import { xotiraOmbori } from '../ombor.ts';
import { QADAM_HOLATI_PREFIX, rejaKaliti, bajarilganlarniOqi, qadamniBelgila, bajarilganlarniYoz, qadamXulosa, grantKataloginiTaklifQil } from '../qadamHolati.ts';
import { tanlaKeyingiQadam, ornatKeyingiQadam, oqiKeyingiQadam, KEYINGI_QADAM_KALITI } from '../keyingiQadam.ts';
import { PROFIL_KALITI } from '../profil.ts';
import type { Qadam } from '../yolXaritasi.ts';

const q = (id: string, tayyor = true): Qadam => ({ id, maqsad: 'sat', nomi:id, izoh:'', manzil:tayyor ? '/uz/sat/' : null, tayyor });
const plan = [q('a'), q('b', false), q('c')];
const next = (qs: Qadam[], done: ReadonlySet<string>) => {
  const k = tanlaKeyingiQadam(qs, null, done);
  return k?.turi === 'qadam' ? k.qadam.id : null;
};

test('explicit ready-only marks advance, complete, and undo without modifying input', () => {
  const empty = new Set<string>();
  assert.equal(next(plan, empty), 'a');
  assert.deepEqual(qadamXulosa(plan, empty), { bajarildi: 0, jami: 2, hammasi: false });
  const a = qadamniBelgila(plan, empty, 'a', true);
  assert.equal(empty.size, 0);
  assert.equal(next(plan, a), 'c');
  assert.deepEqual(qadamniBelgila(plan, a, 'b', true), a);
  assert.deepEqual(qadamniBelgila(plan, a, 'missing', true), a);
  assert.deepEqual(qadamniBelgila(plan, a, 'a', true), a);
  const ac = qadamniBelgila(plan, a, 'c', true);
  assert.equal(next(plan, ac), null);
  assert.deepEqual(qadamXulosa(plan, ac), { bajarildi: 2, jami: 2, hammasi: true });
  assert.deepEqual(qadamXulosa([q('b', false)], ac), { bajarildi: 0, jami: 0, hammasi: false });
  assert.equal(next(plan, qadamniBelgila(plan, ac, 'a', false)), 'a');
});

test('local plan namespaces survive reload, reordering and switching plans without touching previous data', () => {
  const o = xotiraOmbori();
  o.yoz(PROFIL_KALITI, 'existing-profile');
  o.yoz(KEYINGI_QADAM_KALITI, 'existing-override');
  assert.equal(rejaKaliti(plan), QADAM_HOLATI_PREFIX + 'a.b.c');
  assert.equal(rejaKaliti([...plan].reverse()), rejaKaliti(plan));
  assert.equal(rejaKaliti([]), null);
  assert.equal(rejaKaliti([q('invalid.key')]), null);
  const done = qadamniBelgila(plan, bajarilganlarniOqi(plan, o), 'a', true);
  assert.equal(bajarilganlarniYoz(plan, done, o), true);
  assert.deepEqual(bajarilganlarniOqi([...plan].reverse(), o), done);
  const newPlan = [q('a'), q('different')];
  assert.equal(bajarilganlarniOqi(newPlan, o).size, 0);
  bajarilganlarniYoz(newPlan, new Set(['different']), o);
  assert.deepEqual(bajarilganlarniOqi(plan, o), done);
  assert.equal(o.oqi(PROFIL_KALITI), 'existing-profile');
  assert.equal(o.oqi(KEYINGI_QADAM_KALITI), 'existing-override');
});

test('invalid stored version, malformed and unknown marks never count or mutate storage on read', () => {
  const o = xotiraOmbori(); const key = rejaKaliti(plan)!;
  for (const raw of ['bad json', '{"v":0,"done":["a"]}', '{"v":1,"done":"a"}']) {
    o.yoz(key, raw);
    assert.equal(bajarilganlarniOqi(plan, o).size, 0);
    assert.equal(o.oqi(key), raw);
  }
  o.yoz(key, '{"v":1,"done":["a","a","b","unknown",8,null]}');
  const x = bajarilganlarniOqi(plan, o);
  assert.deepEqual(x, new Set(['a','b']));
  assert.equal(qadamXulosa(plan, x).bajarildi, 1);
  assert.equal(next(plan, x), 'c');
  assert.equal(bajarilganlarniYoz(plan, new Set(['unknown', 'c']), o), true);
  assert.deepEqual(bajarilganlarniOqi(plan, o), new Set(['c']));
});

test('existing valid override has precedence even when checklist is complete; expiry resumes first remaining', () => {
  const o = xotiraOmbori();
  const d = new Date('2026-12-25T12:00:00Z');
  const done = new Set(['a','c']);
  assert.equal(ornatKeyingiQadam({ manba:'ielts-reading', sarlavha:'Practice', manzil:'/uz/ielts/', tugaydi:'2026-12-26T00:00:00Z' }, o, d), true);
  assert.equal(tanlaKeyingiQadam(plan, oqiKeyingiQadam(o, d), done)?.turi, 'override');
  const after = oqiKeyingiQadam(o, new Date('2026-12-26T00:00:01Z'));
  assert.equal(after, null);
  assert.equal(tanlaKeyingiQadam(plan, after, done), null);
  assert.equal(next(plan, new Set(['a'])), 'c');
});

test('in-memory storage and failed persistent write return honest outcome', () => {
  const o = xotiraOmbori();
  assert.equal(o.doimiy, false);
  assert.equal(bajarilganlarniYoz(plan, new Set(['a']), o), true);
  assert.deepEqual(bajarilganlarniOqi(plan, o), new Set(['a']));
  const blocked = { ...o, yoz: () => false };
  assert.equal(bajarilganlarniYoz(plan, new Set(['c']), blocked), false);
  assert.deepEqual(bajarilganlarniOqi(plan, blocked), new Set(['a']));
});

// Use actual declared goals in addition to plan steps; some admission rules start with a general deadline step.
const offer = (qs: readonly Qadam[], done: ReadonlySet<string>, next: boolean) => grantKataloginiTaklifQil(qs, done, next, ['sat', 'ielts']);

// Opportunity handoff is an optional view of this plan, not academic mastery or eligibility.
test('offer catalogue only after every available SAT/IELTS plan mark, never while next step exists', () => {
  const ielts: Qadam = { ...q('ielts'), maqsad: 'ielts', manzil: '/uz/ielts/' };
  const study = [q('sat'), ielts, q('unavailable', false)];
  const complete = new Set(['sat', 'ielts']);
  assert.equal(offer(study, complete, false), true);
  assert.equal(offer([ielts], new Set(['ielts']), false), true);
  assert.equal(offer([q('sat')], new Set(['sat']), false), true);
  assert.equal(offer(study, new Set(['sat']), false), false);
  assert.equal(offer(study, complete, true), false);
  assert.equal(offer(study, new Set(['sat', 'unavailable', 'unknown']), false), false);
  assert.equal(offer([], complete, false), false);
  assert.equal(offer([q('sat', false)], complete, false), false);
  assert.equal(offer([{ ...q('sat'), manzil: null }], complete, false), false);
  assert.deepEqual(complete, new Set(['sat', 'ielts']));
});

test('no duplicate opportunity handoff for admission/EYUF steps or unrelated completed plans', () => {
  const generic: Qadam = { ...q('generic'), maqsad: 'umumiy', manzil: '/uz/manbalar/' };
  const admission: Qadam = { ...q('admission'), maqsad: 'top-admission', manzil: '/uz/top-admission/' };
  const eyuf: Qadam = { ...q('eyuf'), maqsad: 'eyuf', manzil: '/uz/eyuf/' };
  assert.equal(offer([generic], new Set(['generic']), false), false);
  assert.equal(offer([q('sat'), generic], new Set(['sat', 'generic']), false), true);
  for (const opportunity of [admission, eyuf]) {
    assert.equal(offer([opportunity], new Set([opportunity.id]), false), false);
    assert.equal(offer([q('sat'), opportunity], new Set(['sat', opportunity.id]), false), false);
    assert.equal(offer([q('sat'), { ...opportunity, tayyor: false, manzil: null }], new Set(['sat']), false), false);
  }
});

test('a general first step must not mask an explicitly selected admission or EYUF goal', () => {
  const learning = [q('sat'), { ...q('deadline'), maqsad: 'umumiy' as const, manzil: '/uz/deadline/' }];
  const done = new Set(['sat','deadline']);
  assert.equal(grantKataloginiTaklifQil(learning, done, false, ['sat']), true);
  assert.equal(grantKataloginiTaklifQil(learning, done, false, ['sat','top-admission']), false);
  assert.equal(grantKataloginiTaklifQil(learning, done, false, ['sat','eyuf']), false);
  assert.equal(grantKataloginiTaklifQil(learning, done, false, []), false);
});
