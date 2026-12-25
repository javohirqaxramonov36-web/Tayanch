import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ACTION_GATEWAYS, selectedGateway } from '../actionCenter.ts';
import { MAQSADLAR } from '../../../data/navigatorSahifalar.ts';

test('action center has one fixed unique local gateway for each established goal and two elective actions', () => {
  assert.equal(ACTION_GATEWAYS.length, 6);
  const ids = ACTION_GATEWAYS.map(g => g.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(MAQSADLAR.every(g => ids.includes(g)));
  assert.ok(ids.includes('ravon-nutq') && ids.includes('portfolio'));
  for (const g of ACTION_GATEWAYS) {
    assert.match(g.path, /^\/uz\/[a-z-]+(?:\/[a-z-]+)*\/(?:#[a-z-]+)?$/);
    assert.ok(!g.path.includes('?') && !g.path.startsWith('//'));
    assert.ok(g.title && g.description && g.action);
  }
  const portfolio = ACTION_GATEWAYS.find(g => g.id === 'portfolio')!;
  assert.equal(portfolio.nofollow, true);
  assert.match(portfolio.description, /faqat shu brauzerda/i);
  assert.match(portfolio.description, /sertifikat emas/);
});

test('highlight only the explicitly selected existing primary goal, never infer progress from other data', () => {
  for (const primaryGoal of MAQSADLAR) {
    const profile = Object.freeze({ skipped: false, primaryGoal, goals: Object.freeze([primaryGoal]), tracker: { private: 'not read' }, done: ['anything'] });
    assert.equal(selectedGateway(profile), primaryGoal);
  }
  assert.equal(selectedGateway(null), null);
  assert.equal(selectedGateway({}), null);
  assert.equal(selectedGateway({ skipped: true, primaryGoal: 'sat', goals: ['sat'] }), null);
  assert.equal(selectedGateway({ skipped: false, primaryGoal: 'sat', goals: ['ielts'] }), null);
  assert.equal(selectedGateway({ skipped: false, primaryGoal: 'portfolio', goals: ['portfolio'] }), null);
  assert.equal(selectedGateway({ skipped: false, primaryGoal: 'https://evil.example', goals: ['https://evil.example'] }), null);
});
