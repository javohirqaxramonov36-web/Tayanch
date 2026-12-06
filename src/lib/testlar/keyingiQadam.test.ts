// Mock natijasi: "Your next step" qoidalari (src/lib/sat/keyingiQadam.ts).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { keyingiQadam, zaifKonikmalar, urlZaif, rejaRef, konikmaBankRef, bolimVaqtlari, vaqtMatni, type NatijaSavol } from '../sat/keyingiQadam.ts';
import { urlTanlov } from '../savolBanki.ts';

const q = (section: 'rw' | 'math', domain: string, skill: string, is_correct: boolean, time_ms: number | null = 60000, answered = true): NatijaSavol =>
  ({ section, domain, skill, is_correct, answered, time_ms });

test('zaifKonikmalar: faqat xatosi borlar, aniqlik, keyin savol soni, keyin nom', () => {
  const k = [
    { section: 'rw' as const, domain: 'D', skill: 'Transitions', correct: 1, total: 2 },
    { section: 'rw' as const, domain: 'D', skill: 'Boundaries', correct: 2, total: 4 },
    { section: 'math' as const, domain: 'A', skill: 'Percentages', correct: 0, total: 1 },
    { section: 'math' as const, domain: 'A', skill: 'Linear functions', correct: 3, total: 3 },
    { section: 'rw' as const, domain: 'D', skill: 'Inferences', correct: 1, total: 2 },
  ];
  assert.deepEqual(zaifKonikmalar(k).map((x) => x.skill), ['Percentages', 'Boundaries', 'Inferences']);
  assert.deepEqual(zaifKonikmalar(k, 5).map((x) => x.skill), ['Percentages', 'Boundaries', 'Inferences', 'Transitions']);
});

test('keyingiQadam: ikkala bo\'lim, bank va reja havolalari', () => {
  const r = keyingiQadam([
    q('rw', 'Craft and Structure', 'Words in Context', false),
    q('rw', 'Craft and Structure', 'Words in Context', true),
    q('math', 'Algebra', 'Linear functions', false, null, false),
    q('math', 'Algebra', 'Linear functions', true),
  ]);
  assert.equal(r.sohalar.length, 2);
  assert.equal(r.xatosiz, false);
  assert.deepEqual(r.qiyinMashq, []);
  assert.deepEqual(r.zaif.map((z) => z.skill), ['Linear functions', 'Words in Context']);
  const t = urlTanlov(r.zaif[1].bankRef.split('?')[1] ? `?${r.zaif[1].bankRef.split('?')[1]}` : '');
  assert.equal(t?.section, 'rw');
  assert.deepEqual(t?.skills, ['Words in Context']);
  assert.equal(t?.rejim, 'practice');
  assert.equal(r.rejaRef, '/uz/sat/vosita/reja/?zaif=Linear%20functions|Words%20in%20Context');
});

test('keyingiQadam: xatosiz natija qiyin mashq taklif qiladi', () => {
  const r = keyingiQadam([q('rw', 'D', 'Transitions', true), q('math', 'A', 'Percentages', true)]);
  assert.equal(r.xatosiz, true);
  assert.deepEqual(r.zaif, []);
  assert.equal(r.rejaRef, null);
  assert.deepEqual(r.qiyinMashq.map((x) => x.section), ['rw', 'math']);
  assert.ok(r.qiyinMashq.every((x) => x.ref.includes('difficulty=hard') && x.ref.includes('mode=practice')));
  assert.equal(keyingiQadam([]).xatosiz, false);
});

test('bolimVaqtlari: real time_ms, javobsiz va bo\'shlar hisobga olinmaydi', () => {
  const v = bolimVaqtlari([q('rw', 'D', 'X', true, 30000), q('rw', 'D', 'X', false, 90000), q('rw', 'D', 'X', false, null), q('math', 'A', 'Y', false, 50000, false)]);
  assert.deepEqual(v, [{ section: 'rw', savollar: 2, ortachaMs: 60000 }]);
  assert.equal(vaqtMatni(72000), '1 min 12 s');
  assert.equal(vaqtMatni(48000), '48 s');
  assert.equal(vaqtMatni(60000), '1 min');
});

test('urlZaif: faqat taksonomiya, takrorsiz, 6 tagacha', () => {
  assert.deepEqual(urlZaif('?zaif=Transitions|Nope|Transitions|Percentages'), ['Transitions', 'Percentages']);
  assert.deepEqual(urlZaif(''), []);
  assert.deepEqual(urlZaif(rejaRef(['Words in Context', 'Linear functions']).split('/reja/')[1]), ['Words in Context', 'Linear functions']);
  assert.ok(konikmaBankRef('math', 'Percentages').startsWith('/uz/sat/mashq/bank/?section=math&skills=Percentages'));
});
