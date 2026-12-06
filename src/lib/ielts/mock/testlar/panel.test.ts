import { test } from 'node:test';
import assert from 'node:assert/strict';
import { natijalarniOqi, bolimXulosa, davomEtadiganlar } from '../panel.ts';

const n = (o: Record<string, unknown>) => ({ k: 'x', mid: 'm', title: 'Mock', u: '/uz/ielts/mashq/mock/m/', sec: 'reading', c: 30, t: 40, b: 7, bm: '7.0', pr: false, d: 1, m: 50, ...o });

test('buzilgan yozuvlar tashlanadi, sana bo\'yicha tartiblanadi', () => {
  const r = natijalarniOqi([n({ d: 5, k: 'b' }), { foo: 1 }, n({ d: 2, k: 'a' }), n({ sec: 'speaking' })]);
  assert.deepEqual(r.map((x) => x.k), ['a', 'b']);
  assert.deepEqual(natijalarniOqi('x'), []);
});

test('bo\'lim xulosasi: so\'nggi, eng yaxshi, grafik faqat bandli', () => {
  const r = natijalarniOqi([n({ d: 1, b: 6 }), n({ d: 2, b: 7.5 }), n({ d: 3, b: null, t: 13 }), n({ d: 4, sec: 'listening', b: 8 })]);
  const x = bolimXulosa(r, 'reading');
  assert.equal(x.soni, 3);
  assert.equal(x.oxirgi?.d, 3);
  assert.equal(x.engYaxshi?.b, 7.5);
  assert.equal(x.grafik.length, 2);
});

test('davom etadiganlar: topshirilgan, yo\'lsiz va vaqti tugagan Exam chiqmaydi', () => {
  const ombor: Record<string, unknown> = {
    'tayanch:imtihon:a:reading': { startedAt: 1000, deadline: 1000 + 3600000, title: 'A', u: '/a/' },
    'tayanch:imtihon:b:reading': { startedAt: 2000, deadline: 3000, title: 'B', u: '/b/' },
    'tayanch:imtihon:c:listening': { startedAt: 3000, deadline: 3000 + 60000, practice: true, pauseMs: 0, pausedAt: 4000, title: 'C', u: '/c/' },
    'tayanch:imtihon:d:reading': { startedAt: 4000, submittedAt: 5000, title: 'D', u: '/d/' },
    'tayanch:imtihon:e:reading': { startedAt: 5000, deadline: 9e12 },
    'tayanch:imtihon:profil': {},
  };
  const r = davomEtadiganlar(Object.keys(ombor), (k) => ombor[k], 10000);
  assert.deepEqual(r.map((x) => x.title), ['C', 'A']);
  assert.equal(r[0].paused, true);
  assert.equal(r[0].qolganMs, 60000 - 1000);
});
