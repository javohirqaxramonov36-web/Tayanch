// AI Academy import: tekshiruv (tanishtiruv bilan moslik, tasdiq) va SQL.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { darsniTayyorla, sqlYasa, faylNomi } from './umumiy.mjs';

const namuna = JSON.parse(readFileSync(new URL('../../src/data/ai-academy/namuna.json', import.meta.url), 'utf8'));
const toliq = () => ({ ...structuredClone(namuna), kurs: 'k', slug: 'pullik', tartib: 3, bepul: false, namuna: undefined, tasdiqlagan: 'muallif' });
const stubDan = (d) => ({ kurs: d.kurs, slug: d.slug, tartib: d.tartib, nomi: d.nomi, daqiqa: d.daqiqa, bepul: false, maqsad: d.maqsad, qadamlar: [d.qadamlar[0]], qadamSoni: d.qadamlar.length });

test('to\'g\'ri pullik dars tayyor, tasdiq maydonlari mazmunga kirmaydi', () => {
  const d = toliq();
  const t = darsniTayyorla(d, `k/${faylNomi(d)}`, stubDan(d));
  assert.deepEqual(t.xatolar, []);
  assert.equal(t.tasdiqlangan, true);
  assert.equal(t.mazmun.tasdiqlagan, undefined);
  assert.equal(t.qator.tasdiqlagan, 'muallif');
});

test('tanishtiruv farqi, qadamSoni, yo\'q stub, bepul dars va fayl nomi xato', () => {
  const d = toliq();
  const s = stubDan(d);
  s.qadamlar[0] = { ...s.qadamlar[0], sarlavha: 'Boshqa' };
  s.qadamSoni = 99;
  const t = darsniTayyorla(d, 'k/yomon.json', s);
  assert.ok(t.xatolar.some((x) => x.includes('1-qadam')));
  assert.ok(t.xatolar.some((x) => x.includes('qadamSoni')));
  assert.ok(t.xatolar.some((x) => x.includes('fayl nomi')));
  assert.ok(darsniTayyorla(d, `k/${faylNomi(d)}`, null).xatolar.some((x) => x.includes('tanishtiruv yo\'q')));
  const b = { ...toliq(), bepul: true };
  assert.ok(darsniTayyorla(b, `k/${faylNomi(b)}`, stubDan(d)).xatolar.some((x) => x.includes('faqat pullik')));
});

test('tasdiqsiz dars belgilanadi', () => {
  const d = { ...toliq(), tasdiqlagan: '  ' };
  assert.equal(darsniTayyorla(d, `k/${faylNomi(d)}`, stubDan(d)).tasdiqlangan, false);
});

test('SQL: upsert, apostrof qochiriladi', () => {
  const d = toliq();
  const sql = sqlYasa([darsniTayyorla(d, `k/${faylNomi(d)}`, stubDan(d))]);
  assert.match(sql, /^begin;$/m);
  assert.match(sql, /on conflict \(kurs, slug\) do update/);
  assert.match(sql, /o''z/);
  assert.match(sql, /'muallif'\)$/m);
  assert.doesNotMatch(sql, /"tasdiqlagan"/);
});
