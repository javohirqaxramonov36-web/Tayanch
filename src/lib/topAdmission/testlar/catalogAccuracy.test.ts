import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { grantKorinadimi, toliqQoplaydimi } from '../grantKatalog.ts';
import { arizaTolovTuri, qabulHolati } from '../arizaHolati.ts';

const grant = (slug: string) => JSON.parse(readFileSync(new URL(`../../../data/topAdmission/grantlar/${slug}.json`, import.meta.url), 'utf8'));
const university = (slug: string) => JSON.parse(readFileSync(new URL(`../../../data/topAdmission/universitetlar/${slug}.json`, import.meta.url), 'utf8'));
const today = '2026-12-25';

test('university-specific grants reference existing canonical university entries', () => {
  const refs: Record<string, string> = {
    'ucl-global-undergraduate': 'ucl', 'ucl-global-masters': 'ucl',
    'cambridge-trust-global-impact-scholarship': 'cambridge', 'gates-cambridge': 'cambridge',
    'reach-oxford': 'oxford', 'oxford-clarendon': 'oxford', 'karsh-international-scholars-duke': 'duke-university',
  };
  for (const [slug, ref] of Object.entries(refs)) {
    const g = grant(slug);
    assert.equal(g.universitet, ref);
    assert.equal(university(ref).slug, ref);
    assert.equal(grantKorinadimi(g), true);
  }
});

test('Master Mind award has both amounts and is not a full-cost scholarship', () => {
  const g = grant('flanders-master-mind');
  assert.match(g.nimani_qoplaydi.qiymat, /€5 375 yoki €10 750/);
  assert.match(g.nimani_qoplaydi.qiymat, /EEA kontrakt stavkasi toʻlanadi/);
  assert.equal(g.nimani_qoplaydi.source_url, 'https://www.studyinflanders.be/scholarships/master-mind-scholarships');
  assert.equal(g.toliq_qoplaydi.qiymat, false);
});

test('Princeton keeps admissions and financial aid deadlines distinct and current status cautious', () => {
  const g = grant('princeton-moliyaviy-yordam');
  assert.equal(g.deadline.qiymat, '2027-02-01');
  assert.equal(g.qabul_holati.yakuni.qiymat, g.deadline.qiymat);
  assert.equal(g.qabul_muddati.qiymat, '2027-01-01');
  assert.equal(g.universitet_qabuli.yakuni.qiymat, g.qabul_muddati.qiymat);
  assert.equal(qabulHolati(g.universitet_qabuli, today), 'tekshirilmoqda');
  assert.equal(qabulHolati(g.qabul_holati, today), 'tekshirilmoqda');
  assert.equal(arizaTolovTuri(g.ariza_toifasi, today), 'imtiyoz');
});

test('Chevening and Azerbaijan do not conflate central no-fee applications with all costs', () => {
  const c = grant('chevening'), a = grant('heydar-aliyev-international-education-grant');
  assert.equal(c.ariza_xarajatlari.grant.qiymat, 'Chevening markaziy arizasi: 0.');
  assert.match(c.ariza_xarajatlari.universitet.qiymat, /toʻlov soʻralishi mumkin/);
  assert.equal(c.ariza_xarajatlari.grant.source_url, 'https://www.chevening.org/resource-hub/guidance/application-criteria/');
  assert.match(a.ariza_xarajatlari.universitet.qiymat, /SIACAS.*bepul/);
  assert.equal(a.ariza_xarajatlari.grant.holat, 'topilmadi');
  for (const g of [c, a]) assert.equal(arizaTolovTuri(g.ariza_toifasi, today), 'nomalum');
});

test('MIT admission waiver is separate from CSS Profile, Bristol deadline has an official time', () => {
  const m = grant('mit-moliyaviy-yordam'), b = grant('bristol-think-big');
  assert.equal(arizaTolovTuri(m.ariza_toifasi, today), 'imtiyoz');
  assert.match(m.ariza_xarajatlari.grant.qiymat, /Odatiy tartibda MIT xalqaro CSS Profile uchun fee waiver bermaydi.*College Board istisnosi/);
  assert.equal(m.ariza_xarajatlari.grant.source_url, 'https://sfs.mit.edu/help/faq/how-do-i-get-my-fee-waived-for-the-css-profile/');
  assert.equal(b.deadline.holat, 'tasdiqlangan');
  assert.equal(b.deadline.qiymat, b.qabul_holati.yakuni.qiymat);
  assert.equal(b.deadline.qiymat, '2027-03-19');
  assert.match(b.muddat_izohi.qiymat, /13:00/);
  assert.equal(toliqQoplaydimi(b), false);
});

test('KFUPM 2027 SAT Track guidance separates requirements, online test arrangements and unknown fees', () => {
  const g = grant('kfupm-sat');
  const faq = g.qollanma.rasmiy_faq;
  const guide = 'https://admissions.kfupm.edu.sa/docs/default-source/default-document-library/digital-version_en_2027.pdf';
  assert.equal(faq.length, 3);
  assert.match(faq[0].javob.qiymat, /bitta imtihon/);
  assert.match(faq[1].javob.qiymat, /onlayn.*Ariza muddati tugagach.*aniq imtihon kuni tasdiqlanmagan/);
  assert.ok(faq.slice(0, 2).every((f: { javob: { source_url: string; holat: string } }) => f.javob.source_url === guide + '#page=7' && f.javob.holat === 'tasdiqlangan'));
  const scoreReport = faq[2];
  const scoreFeeSource = 'https://satsuite.collegeboard.org/sat/registration/international-testing/fees';
  assert.match(scoreReport.savol, /SAT hisobotini yuborish/);
  assert.equal(scoreReport.javob.source_url, scoreFeeSource);
  assert.equal(scoreReport.javob.holat, 'tasdiqlangan');
  assert.match(scoreReport.javob.qiymat, /9 kun ichida.*to‘rtta hisobot bepul.*15 AQSh dollari/);
  assert.match(scoreReport.javob.qiymat, /universitet ariza to‘lovidan alohida xarajat/);
  assert.match(scoreReport.javob.qiymat, /imtiyoz, avval yuborilgan natija va joriy narxni tekshiring/);
  assert.ok(g.qollanma.rasmiy_havolalar.some((link: { url: string }) => link.url === scoreFeeSource));
  const requirements = g.qollanma.kim_topshira_oladi;
  assert.ok(requirements.some((f: { qiymat: string; source_url: string }) => f.source_url === guide + '#page=7' && /maktab baholari hisoblanmaydi, lekin bitiruv.*Qudrat, Tahsili va ingliz tili imtihoni/.test(f.qiymat)));
  assert.ok(g.qollanma.hujjatlar.some((f: { qiymat: string; source_url: string }) => f.source_url === guide + '#page=3' && /arabcha yoki inglizcha rasmiy tavsiyanoma/.test(f.qiymat)));
  assert.equal(g.deadline.qiymat, '2027-02-11');
  assert.equal(qabulHolati(g.qabul_holati, today), 'kutilmoqda');
  assert.equal(arizaTolovTuri(g.ariza_toifasi, today), 'nomalum');
  assert.equal(g.toliq_qoplaydi.holat, 'topilmadi');
  assert.equal(g.katalog_kuzatuv, true);
});
