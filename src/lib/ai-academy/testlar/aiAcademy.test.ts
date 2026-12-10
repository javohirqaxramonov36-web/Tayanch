import { javobniTekshir, soxtaDars } from '../aiDarsApi.ts';
// AI Academy 1-bosqich: dars sxemasi, prompt tekshiruvi, progress/XP, seriya va user_state birlashtirish shakli.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { darsniTekshir, darsId } from '../darsSxema.ts';
import { promptniTekshir, hammasiBajarildi, normalla, sozSoni } from '../promptTekshir.ts';
import {
  boshProgress, qadamniBajar, xatoniQayd, darsniTugat, joyniYoz, jamiXp, oxirgiDars, progressniTozala, XP,
} from '../progress.ts';
import { seriyaUzunligi, kunQosh, toshkentKun, oldingiKun } from '../seriya.ts';
import { yozuvlar, boshQiymat } from '../../holatBirlashtir.ts';

const namuna = JSON.parse(readFileSync(new URL('../../../data/ai-academy/namuna.json', import.meta.url), 'utf8'));

test('namuna dars sxemadan o\'tadi', () => {
  const r = darsniTekshir(namuna);
  assert.equal(r.ok, true, r.ok ? '' : r.xatolar.join('\n'));
});

test('sxema xatolarni topadi', () => {
  const yomon = structuredClone(namuna);
  yomon.qadamlar[0].tur = 'tanlov';
  yomon.qadamlar[1].id = yomon.qadamlar[2].id;
  const t = yomon.qadamlar.find((q: { tur: string }) => q.tur === 'tanlov');
  t.togri = 99;
  const r = darsniTekshir(yomon);
  assert.equal(r.ok, false);
  if (!r.ok) {
    assert.ok(r.xatolar.some((x) => x.includes('tanishtiruv')));
    assert.ok(r.xatolar.some((x) => x.includes('takrorlanadi')));
    assert.ok(r.xatolar.some((x) => x.includes('togri')));
  }
  assert.equal(darsniTekshir(null).ok, false);
  assert.equal(darsId({ kurs: 'prompt-engineering', slug: 'kirish' }), 'prompt-engineering/kirish');
});

test('prompt tekshiruvi: yaxshi prompt hamma qoidadan o\'tadi', () => {
  const p = "Sen tajribali o'qituvchi sifatida javob ber. Men 10-sinf o'quvchisiman va ertaga biologiyadan test bor. "
    + "Fotosintezni oddiy so'zlar bilan tushuntir, 5 ta band ro'yxat qilib yoz, ko'pi bilan 100 so'z.";
  const r = promptniTekshir(p, ['rol', 'kontekst', 'vazifa', 'format', 'cheklov', 'uzunlik']);
  assert.ok(hammasiBajarildi(r), JSON.stringify(r.filter((x) => !x.bajarildi)));
});

test('prompt tekshiruvi: qisqa prompt yiqiladi, apostroflar bir xil', () => {
  const r = promptniTekshir('Fotosintez haqida', ['rol', 'format', 'uzunlik']);
  assert.deepEqual(r.map((x) => x.bajarildi), [false, false, false]);
  assert.equal(normalla('Oʻzbek koʻpi bilan'), "o'zbek ko'pi bilan");
  assert.ok(promptniTekshir('koʻpi bilan 50', ['cheklov'])[0].bajarildi);
  assert.equal(sozSoni('  bir  ikki\nuch '), 3);
  assert.equal(hammasiBajarildi([]), false);
});

test('prompt tekshiruvi: inglizcha prompt', () => {
  const r = promptniTekshir('You are a career coach. I am a student. Write a list of 3 bullet points, no more than 60 words.', ['rol', 'kontekst', 'vazifa', 'format', 'cheklov']);
  assert.ok(hammasiBajarildi(r));
});

test('XP: qadam, birinchi urinish, prompt-mashq, dars; ikki marta berilmaydi', () => {
  const d = 'k/d';
  let p = boshProgress();
  p = qadamniBajar(p, d, { id: 'a', tur: 'matn' }, '2026-12-07', 1);
  assert.equal(jamiXp(p), XP.qadam);
  p = qadamniBajar(p, d, { id: 'a', tur: 'matn' }, '2026-12-07', 2);
  assert.equal(jamiXp(p), XP.qadam);
  p = qadamniBajar(p, d, { id: 't1', tur: 'tanlov' }, '2026-12-07', 3);
  assert.equal(jamiXp(p), 2 * XP.qadam + XP.birinchiUrinish);
  p = xatoniQayd(p, d, 't2', 4);
  p = qadamniBajar(p, d, { id: 't2', tur: 'tanlov' }, '2026-12-07', 5);
  assert.equal(jamiXp(p), 3 * XP.qadam + XP.birinchiUrinish);
  p = qadamniBajar(p, d, { id: 'pm', tur: 'prompt-mashq' }, '2026-12-07', 6);
  assert.equal(jamiXp(p), 4 * XP.qadam + XP.birinchiUrinish + XP.promptMashq);
  const oldin = jamiXp(p);
  p = darsniTugat(p, d, '2026-12-07', 7);
  p = darsniTugat(p, d, '2026-12-07', 8);
  assert.equal(jamiXp(p), oldin + XP.dars);
  assert.equal(p.darslar[d].tugadi, true);
  assert.deepEqual(p.kunlar, ['2026-12-07']);
});

test('joy va "davom etish": oxirgi tugamagan dars', () => {
  let p = boshProgress();
  p = joyniYoz(p, 'k/a', 2, 10);
  p = joyniYoz(p, 'k/b', 1, 20);
  p = darsniTugat(p, 'k/b', '2026-12-07', 30);
  assert.deepEqual(oxirgiDars(p), { id: 'k/a', qadam: 2 });
});

test('progressniTozala buzuq qiymatni xavfsiz qiladi', () => {
  assert.deepEqual(progressniTozala('x'), boshProgress());
  const p = progressniTozala({ darslar: { 'k/a': { qadam: -1, bajarilgan: ['a', 'a', 3], xp: 'x', tugadi: 1 }, 'k/b': 5 }, kunlar: ['2026-12-07', 'yomon', '2026-12-06'] });
  assert.deepEqual(p.darslar['k/a'], { qadam: 0, bajarilgan: ['a'], xato: [], xp: 0, tugadi: false, t: 0 });
  assert.equal(p.darslar['k/b'], undefined);
  assert.deepEqual(p.kunlar, ['2026-12-06', '2026-12-07']);
});

test('seriya: bugun, kecha, uzilish', () => {
  const k = ['2026-12-04', '2026-12-05', '2026-12-06'];
  assert.equal(seriyaUzunligi(k, '2026-12-06'), 3);
  assert.equal(seriyaUzunligi(k, '2026-12-07'), 3);
  assert.equal(seriyaUzunligi(k, '2026-12-08'), 0);
  assert.equal(seriyaUzunligi(kunQosh(k, '2026-12-08'), '2026-12-08'), 1);
  assert.equal(seriyaUzunligi([], '2026-12-08'), 0);
  assert.equal(oldingiKun('2026-03-01'), '2026-02-28');
  assert.equal(oldingiKun('2027-01-01'), '2026-12-31');
  // Toshkent UTC+5: 2026-12-07 20:00 UTC = 8-dekabr 01:00
  assert.equal(toshkentKun(new Date('2026-12-07T20:00:00Z')), '2026-12-08');
});

test('user_state shakli: dars va kun yozuvlari, qayta yig\'ish', () => {
  let p = boshProgress();
  p = qadamniBajar(p, 'k/a', { id: 'a', tur: 'matn' }, '2026-12-06', 1);
  p = qadamniBajar(p, 'k/b', { id: 'a', tur: 'matn' }, '2026-12-07', 2);
  const y = yozuvlar('tayanch:ai-progress', p);
  assert.deepEqual([...y.keys()].sort(), ['dars\tk/a', 'dars\tk/b', 'kun\t2026-12-06', 'kun\t2026-12-07']);
  assert.deepEqual(boshQiymat('tayanch:ai-progress'), { versiya: 1, darslar: {}, kunlar: [] });
});

test('Prompt Engineering darslari: sxema, fayl nomi, tartib, pullik faqat tanishtiruv', async () => {
  const { readdirSync } = await import('node:fs');
  const papka = new URL('../../../data/ai-academy/prompt-engineering/', import.meta.url);
  const fayllar = readdirSync(papka).filter((f) => f.endsWith('.json')).sort();
  assert.ok(fayllar.length >= 2);
  fayllar.forEach((f, i) => {
    const xom = JSON.parse(readFileSync(new URL(f, papka), 'utf8'));
    // Pullik darsdan repoda faqat tanishtiruv (meta + 1-qadam + qadamSoni); to'liq matn Supabase'da
    const r = darsniTekshir(xom, xom.bepul === false ? 'tanishtiruv' : 'toliq');
    assert.equal(r.ok, true, r.ok ? '' : `${f}: ${r.xatolar.join('; ')}`);
    if (!r.ok) return;
    assert.equal(f, `${String(r.dars.tartib).padStart(2, '0')}-${r.dars.slug}.json`);
    assert.equal(r.dars.tartib, i + 1);
    if (!r.dars.bepul) {
      assert.equal(r.dars.qadamlar.length, 1, `${f}: pullik dars matni repoga yozilmaydi`);
      assert.equal(xom.xulosa, undefined, `${f}: pullik dars xulosasi repoga yozilmaydi`);
    }
    assert.equal(r.dars.kurs, 'prompt-engineering');
  });
});


test('pullik dars: JSONB kalit tartibi qabul qilinadi, tanishtiruv matni farqi rad etiladi', () => {
  const fayl = new URL('../../../data/ai-academy/prompt-engineering/03-few-shot.json', import.meta.url);
  const stub = JSON.parse(readFileSync(fayl, 'utf8'));
  const dars = soxtaDars(stub);
  const qadam = Object.fromEntries(Object.entries(dars.qadamlar[0]).reverse());
  const javob = { ...dars, qadamlar: [qadam, ...dars.qadamlar.slice(1)] };

  assert.equal(javobniTekshir(javob, stub).holat, 'ok');
  qadam.matn = ['Tanishtiruvda boshqa matn.'];
  assert.equal(javobniTekshir(javob, stub).holat, 'xato');
});
