import { test } from 'node:test';
import assert from 'node:assert/strict';
import { bilim, mosVazifa, taxmin } from '../sat/bilim.ts';
import type { Topshiriq } from '../sat/reja.ts';
test('estimate ignores abandoned attempts and older scores', () => {
  assert.equal(taxmin([]), null);
  const scores = [500, 1100, 1200, 1300].map((total, i) => ({
    finished_at: String(i),
    scores: { total },
    status: 'finished' as const,
  }));
  assert.deepEqual(taxmin([...scores, { ...scores[0], status: 'abandoned', finished_at: '5' }]), {
    score: 1200,
    count: 3,
  });
});
test('diagnostic until enough attempts, then weakest first', () => {
  const s = { section: 'rw', domain: '', skill: 'Inferences', attempts: 4, correct: 1 };
  assert.equal(bilim([s])[0].skill, '');
  assert.equal(
    bilim([
      { ...s, attempts: 5 },
      { ...s, skill: 'Boundaries', attempts: 6, correct: 0 },
    ])[0].skill,
    'Boundaries',
  );
});
test('weekly changes leave completed and past tasks intact', () => {
  const t: Topshiriq = {
    id: 'a',
    hafta: 2,
    kun: '2026-12-13',
    tur: 'bank',
    bosqich: 'topic',
    nom: 'Test',
    ref: '/uz/sat/mashq/bank/?size=20&mode=timed',
    daqiqa: 45,
    bajarildi: null,
  };
  const adapt = (task: Topshiriq) => mosVazifa(task, ['Inferences'], 0, t.kun);
  assert.match(adapt(t)!.ref, /skills=Inferences&mode=timed&size=20/);
  assert.equal(adapt({ ...t, bajarildi: t.kun }), null);
  assert.equal(adapt({ ...t, kun: '2026-12-12' }), null);
});
