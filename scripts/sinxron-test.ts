// holat.ts (saqlash adapteri) sinovi soxta server va soxta localStorage bilan.
// Ishga tushirish: node scripts/sinxron-test.ts
// Ma'lumotlar sun'iy (namuna), haqiqiy foydalanuvchi ma'lumoti emas.
import assert from 'node:assert/strict';

// ---------- brauzer o'rnini bosuvchilar ----------
class Xotira {
  m = new Map<string, string>();
  getItem(k: string) { return this.m.has(k) ? this.m.get(k)! : null; }
  setItem(k: string, v: string) { this.m.set(k, String(v)); }
  removeItem(k: string) { this.m.delete(k); }
  clear() { this.m.clear(); }
}
const g = globalThis as Record<string, unknown>;
g.localStorage = new Xotira();
g.sessionStorage = new Xotira();
g.window = new EventTarget();
let onlayn = true;
Object.defineProperty(globalThis, 'navigator', { value: { get onLine() { return onlayn; } }, configurable: true });

const H = await import('../src/lib/holat.ts');
const ls = g.localStorage as Xotira;

class SoxtaServer {
  qatorlar = new Map<string, string>();
  oqishlar = 0;
  yozishlar = 0;
  yozilganKalitlar: string[] = [];
  async oqi(kalitlar: string[]) {
    if (!onlayn) throw new TypeError('Failed to fetch');
    this.oqishlar++;
    const r: Record<string, unknown> = {};
    for (const k of kalitlar) if (this.qatorlar.has(k)) r[k] = JSON.parse(this.qatorlar.get(k)!);
    return r;
  }
  async yoz(y: { kalit: string; qiymat: unknown }[]) {
    if (!onlayn) throw new TypeError('Failed to fetch');
    this.yozishlar++;
    for (const x of y) { this.qatorlar.set(x.kalit, JSON.stringify(x.qiymat)); this.yozilganKalitlar.push(x.kalit); }
  }
  q(k: string) { return this.qatorlar.has(k) ? JSON.parse(this.qatorlar.get(k)!) : undefined; }
}

let vaqt = 1_000_000;
H.soatniAlmashtir(() => vaqt);
const kut = () => new Promise((r) => setTimeout(r, 0));
const oqi = (k: string) => JSON.parse(ls.getItem(k) ?? 'null');
let n = 0;
const sinov = async (nomi: string, f: () => Promise<void> | void) => {
  await f();
  n++;
  console.log(`  ✓ ${nomi}`);
};

// ---------- sun'iy eski (legacy) ma'lumot: vaqt belgisi yo'q ----------
const eskiJavoblar = [
  { id: 'q2-1700000000002', mavzu: 'Linear equations', bolim: 'Math', sana: 'November 3', javob: 'B', togriJavob: 'B', togri: true },
  { id: 'q1-1700000000001', mavzu: 'Punctuation', bolim: 'Reading & Writing', sana: 'November 2', javob: 'A', togriJavob: 'C', togri: false },
];
const eskiProgress = { 'math-chiziqli': { m1: 'togri', m2: 'xato' }, 'rw-xato': { r1: 'xato' } };
const eskiDaftar = [
  { id: 'm2', modul: 'math-chiziqli', tanlangan: '3', sana: '2026-11-05' },
  { id: 'r1', modul: 'rw-xato', tanlangan: 'its', sana: '2026-11-04' },
];
const eskiTakror = { versiya: 1, savollar: {
  m2: { quti: 3, keyingi: '2026-11-20', xatoSana: '2026-11-01' },
  r1: { quti: 1, keyingi: '2026-11-05', xatoSana: '2026-11-04' },
} };
const tTest = (id: string, nomi: string) => ({ id, t: 1, turi: 'practice', nomi, sana: '2026-11-01', rw: 600, math: 650, daqiqa: null, izoh: '' });
const tXato = (id: string, testId: string, savol: number) => ({ id, t: 1, testId, bolim: 'math', modul: 1, savol, konikma: '', domen: '', sabab: 'other', izoh: '', hal: false });
const eskiTracker = { versiya: 1, testlar: [tTest('ta', 'Practice 1')], xatolar: [tXato('xa', 'ta', 4), tXato('xb', 'ta', 9)] };
const eskiSabab = { versiya: 1, savollar: { m2: { teg: 'careless', izoh: '' }, r1: { teg: null, izoh: 'its / it\'s' } } };
const eskiReja = { sana: '2026-11-01', hozirgi: null, maqsad: 1400, kunlar: 4, fokus: 'teng', belgilar: { 'h1-0': true } };
// Lug'at (P15) endi o'z jadvallarida: P04 uni sinxronlamaydi, faqat tegmasligi tekshiriladi.
const eskiLugat = { ambiguous: 'bilaman', candid: 'organ' };
/** Takrorlash kartasi (Leitner): yozuv darajasidagi ziddiyat sinovlari uchun */
const karta = (quti: number, keyingi: string) => ({ quti, keyingi, xatoSana: '2026-11-01' });
const takror = (savollar: Record<string, unknown>) => ({ versiya: 1, savollar });
const seed = () => {
  ls.clear();
  ls.setItem('tayanch:sat-javoblar', JSON.stringify(eskiJavoblar));
  ls.setItem('tayanch:sat-dars-progress', JSON.stringify(eskiProgress));
  ls.setItem('tayanch:sat-xato-daftari', JSON.stringify(eskiDaftar));
  ls.setItem('tayanch:sat-takrorlash', JSON.stringify(eskiTakror));
  ls.setItem('tayanch:sat-reja', JSON.stringify(eskiReja));
  ls.setItem('tayanch:sat-xato-sabab', JSON.stringify(eskiSabab));
  ls.setItem('tayanch:sat-rasmiy-testlar', JSON.stringify(eskiTracker));
  ls.setItem('tayanch:sat-lugat', JSON.stringify(eskiLugat));
  ls.setItem('tayanch:ielts-xato-daftari', JSON.stringify([{ id: 'x', modul: 'y', tanlangan: 'z', sana: '2026-11-01' }]));
};

console.log('Sinxron adapter sinovi');

await sinov('Hisobsiz: holatYoz avvalgidek localStorage ga yozadi, serverga hech narsa ketmaydi', () => {
  seed();
  const yangi = [{ id: 'q3-1', mavzu: 'x', bolim: 'Math', sana: 'November 4', javob: 'A', togriJavob: 'A', togri: true }, ...eskiJavoblar];
  assert.equal(H.holatYoz('tayanch:sat-javoblar', yangi), true);
  assert.equal(ls.getItem('tayanch:sat-javoblar'), JSON.stringify(yangi));
  assert.equal(H.holatYoz('tayanch:ielts-reja', { a: 1 }), true);
  assert.equal(ls.getItem('tayanch:ielts-reja'), '{"a":1}');
  assert.equal(H._ichki.sinxronFaolmi(), false);
  assert.deepEqual(H._ichki.navbat(), []);
});

const A = new SoxtaServer();
await sinov('Kirish: brauzerda ma\'lumot bor → dialog so\'raladi, rozilikgacha hech narsa yuborilmaydi', async () => {
  seed();
  let sorov: unknown = null;
  H.sinxronSoroviniKut((s) => { sorov = s; });
  assert.equal(H.ulash(A, 'u1'), 'sorov');
  await kut();
  assert.deepEqual(sorov, {
    'tayanch:sat-javoblar': 2, 'tayanch:sat-dars-progress': 3, 'tayanch:sat-xato-daftari': 2,
    'tayanch:sat-takrorlash': 2, 'tayanch:sat-reja': 1, 'tayanch:sat-xato-sabab': 2,
    'tayanch:sat-rasmiy-testlar': 3, 'tayanch:sat-afzallik': 0, 'tayanch:admission-shortlist': 0, 'tayanch:admission-grantlar': 0, 'tayanch:admission-tracker:v1': 0, 'tayanch:ielts-natijalar': 0, 'tayanch:ai-progress': 0,
  });
  assert.equal(A.oqishlar + A.yozishlar, 0);
  // Rozilikdan oldingi yozish ham yuborilmaydi
  H.holatYoz('tayanch:sat-takrorlash', takror({ ...eskiTakror.savollar, q9: karta(1, '2026-11-06') }));
  ls.setItem('tayanch:sat-takrorlash', JSON.stringify(eskiTakror));
  await new Promise((r) => setTimeout(r, 50));
  assert.equal(A.oqishlar + A.yozishlar, 0);
});

await sinov('"Not now" shu sessiyada qayta so\'ramaydi, "Don\'t ask again" shu qurilmada so\'ramaydi', () => {
  H.keyinroq();
  assert.equal(H.ulash(A, 'u1'), 'keyin');
  (g.sessionStorage as Xotira).clear();
  H.soramaslik();
  assert.equal(H.ulash(A, 'u1'), 'mahalliy');
  assert.equal(A.oqishlar + A.yozishlar, 0);
  assert.equal(H.importniQaytaTaklif(), 'sorov');
});

await sinov('Import: hamma kalit serverga, bayroq profilda, Leitner qutilari va sanalari o\'zgarmaydi', async () => {
  vaqt = 2_000_000;
  await H.importQil();
  await kut();
  for (const k of ['tayanch:sat-javoblar', 'tayanch:sat-dars-progress', 'tayanch:sat-xato-daftari', 'tayanch:sat-takrorlash', 'tayanch:sat-reja', 'tayanch:sat-xato-sabab', 'tayanch:sat-rasmiy-testlar']) {
    assert.ok(A.q(k), `${k} serverda yo'q`);
  }
  assert.deepEqual(A.q('tayanch:sat-xato-sabab').qiymat, eskiSabab);
  assert.deepEqual(A.q('tayanch:sat-rasmiy-testlar').qiymat, eskiTracker);
  assert.equal(A.q('tayanch:sat-lugat'), undefined, "Lug'at (P15) user_state ga yozilmasin");
  assert.deepEqual(oqi('tayanch:sat-lugat'), eskiLugat, "Lug'at kaliti o'zgarmasin");
  assert.deepEqual(A.q('tayanch:sat-takrorlash').qiymat, eskiTakror);
  assert.deepEqual(A.q('tayanch:sat-dars-progress').qiymat, eskiProgress);
  assert.deepEqual(A.q('tayanch:sat-javoblar').qiymat, eskiJavoblar);
  assert.equal(A.q('tayanch:sat-import').migrated, true);
  assert.equal(A.q('tayanch:ielts-xato-daftari'), undefined, 'IELTS kalitiga tegilmasin');
  // Mahalliy nusxa (zaxira) qoladi
  assert.deepEqual(oqi('tayanch:sat-takrorlash'), eskiTakror);
  assert.deepEqual(oqi('tayanch:sat-javoblar'), eskiJavoblar);
});

await sinov('Takror import: dublikat yo\'q, ma\'lumot bir xil', async () => {
  const oldin = new Map(A.qatorlar);
  await H.importQil();
  await H.sinxronlaHozir();
  for (const [k, v] of oldin) if (k !== 'tayanch:sat-import') assert.equal(A.qatorlar.get(k), v, `${k} o'zgardi`);
  assert.equal(A.q('tayanch:sat-javoblar').qiymat.length, 2);
  assert.equal(A.q('tayanch:sat-xato-daftari').qiymat.length, 2);
  const b = A.q('tayanch:sat-import');
  assert.equal(b.birinchi, new Date(2_000_000).toISOString());
});

await sinov('Sinxron: yangi yozish debounce bilan serverga ketadi', async () => {
  vaqt = 3_000_000;
  const yozishlar = A.yozishlar;
  H.holatYoz('tayanch:sat-takrorlash', takror({ ...eskiTakror.savollar, q9: karta(1, '2026-11-06') }));
  assert.deepEqual(H._ichki.navbat(), ['tayanch:sat-takrorlash']);
  await H.sinxronlaHozir();
  assert.equal(A.yozishlar, yozishlar + 1);
  assert.deepEqual(A.q('tayanch:sat-takrorlash').qiymat.savollar.q9, karta(1, '2026-11-06'));
  assert.equal(A.q('tayanch:sat-takrorlash').t.q9, 3_000_000);
  assert.deepEqual(H._ichki.navbat(), []);
  // Lug'at yozuvi navbatga tushmaydi (P15 o'zi saqlaydi)
  H.holatYoz('tayanch:sat-lugat', { ...eskiLugat, lucid: 'organ' });
  assert.deepEqual(H._ichki.navbat(), []);
  assert.equal(oqi('tayanch:sat-lugat').lucid, 'organ');
});

await sinov('Ziddiyat: yangiroq updatedAt yutadi (ikki qurilma)', async () => {
  // 2-qurilma: serverdagi takrorlashni 4_000_000 da o'zgartirgan
  const s = A.q('tayanch:sat-takrorlash');
  s.qiymat.savollar.r1 = karta(2, '2026-11-09'); s.t.r1 = 4_000_000;
  s.qiymat.savollar.q9 = karta(4, '2026-11-30'); s.t.q9 = 2_500_000; // eskiroq: shu qurilmaning 3_000_000 dagi qiymati yutishi kerak
  A.qatorlar.set('tayanch:sat-takrorlash', JSON.stringify(s));
  vaqt = 3_500_000;
  const joriy = oqi('tayanch:sat-takrorlash');
  H.holatYoz('tayanch:sat-takrorlash', takror({ ...joriy.savollar, m2: karta(4, '2026-12-01') })); // 3_500_000
  await H.sinxronlaHozir();
  const l = oqi('tayanch:sat-takrorlash');
  assert.deepEqual(l.savollar.r1, karta(2, '2026-11-09'), 'server (yangiroq) yutishi kerak');
  assert.deepEqual(l.savollar.q9, karta(1, '2026-11-06'), 'brauzer (yangiroq) yutishi kerak');
  assert.deepEqual(l.savollar.m2, karta(4, '2026-12-01'));
  assert.deepEqual(A.q('tayanch:sat-takrorlash').qiymat, l);
});

await sinov('Ziddiyat: vaqt teng bo\'lsa server yutadi', async () => {
  const s = A.q('tayanch:sat-takrorlash');
  s.qiymat.savollar.m2 = karta(5, '2026-12-15'); // brauzerdagi bilan bir xil vaqt (3_500_000)
  A.qatorlar.set('tayanch:sat-takrorlash', JSON.stringify(s));
  H.holatYoz('tayanch:sat-reja', { ...eskiReja, maqsad: 1450 }); // navbatga boshqa kalit
  // takrorlashni ham navbatga qo'yish uchun (o'zgarishsiz yozish vaqtni o'zgartirmaydi)
  H.holatYoz('tayanch:sat-takrorlash', oqi('tayanch:sat-takrorlash'));
  await H.sinxronlaHozir();
  assert.deepEqual(oqi('tayanch:sat-takrorlash').savollar.m2, karta(5, '2026-12-15'));
});

await sinov("Xato daftari: to'g'ri javob yozuvni olib tashlasa boshqa qurilmada ham o'chadi (tombstone)", async () => {
  vaqt = 5_000_000;
  H.holatYoz('tayanch:sat-xato-daftari', oqi('tayanch:sat-xato-daftari').filter((x: { id: string }) => x.id !== 'r1'));
  await H.sinxronlaHozir();
  const s = A.q('tayanch:sat-xato-daftari');
  assert.deepEqual(s.qiymat.map((x: { id: string }) => x.id), ['m2']);
  assert.equal(s.o.r1, 5_000_000);
});

await sinov("Xato sababi: teg o'zgarishi va olib tashlangan sabab boshqa qurilmaga o'tadi", async () => {
  vaqt = 5_500_000;
  H.holatYoz('tayanch:sat-xato-sabab', { versiya: 1, savollar: { m2: { teg: 'misread', izoh: 'read too fast' } } });
  await H.sinxronlaHozir();
  const s = A.q('tayanch:sat-xato-sabab');
  assert.deepEqual(s.qiymat.savollar, { m2: { teg: 'misread', izoh: 'read too fast' } });
  assert.equal(s.t.m2, 5_500_000);
  assert.equal(s.o.r1, 5_500_000);
});

await sinov("Test tracker: ikki qurilma birlashadi, testni o'chirish va \"Delete all data\" boshqa qurilmaga o'tadi", async () => {
  // 2-qurilma serverga yangi test va xato qo'shgan
  vaqt = 5_600_000;
  const s = A.q('tayanch:sat-rasmiy-testlar');
  s.qiymat.testlar.push(tTest('tb', 'Practice 2')); s.t['test\ttb'] = 5_600_000;
  s.qiymat.xatolar.push(tXato('xc', 'tb', 1)); s.t['xato\txc'] = 5_600_000;
  A.qatorlar.set('tayanch:sat-rasmiy-testlar', JSON.stringify(s));
  // Shu qurilma xb ni o'chiradi
  vaqt = 5_700_000;
  const joriy = oqi('tayanch:sat-rasmiy-testlar');
  H.holatYoz('tayanch:sat-rasmiy-testlar', { ...joriy, xatolar: joriy.xatolar.filter((x: { id: string }) => x.id !== 'xb') });
  await H.sinxronlaHozir();
  const l = oqi('tayanch:sat-rasmiy-testlar');
  assert.deepEqual(l.testlar.map((t: { id: string }) => t.id).sort(), ['ta', 'tb']);
  assert.deepEqual(l.xatolar.map((x: { id: string }) => x.id).sort(), ['xa', 'xc']);
  assert.equal(A.q('tayanch:sat-rasmiy-testlar').o['xato\txb'], 5_700_000);
  // "Delete all data" (holatOchir): hamma yozuvga tombstone, serverda ham bo'sh
  vaqt = 5_800_000;
  H.holatOchir('tayanch:sat-rasmiy-testlar');
  await H.sinxronlaHozir();
  const srv = A.q('tayanch:sat-rasmiy-testlar');
  assert.deepEqual(srv.qiymat, { versiya: 1, testlar: [], xatolar: [] });
  assert.equal(srv.o['test\tta'], 5_800_000);
  assert.equal(srv.o['xato\txc'], 5_800_000);
});

await sinov('Oflayn: navbat saqlanadi, qayta urinadi, "online" bo\'lganda yuboradi', async () => {
  onlayn = false;
  vaqt = 6_000_000;
  const yangi = { ...oqi('tayanch:sat-dars-progress'), 'rw-xato': { r1: 'togri' } };
  H.holatYoz('tayanch:sat-dars-progress', yangi);
  await H.sinxronlaHozir();
  assert.deepEqual(H._ichki.navbat(), ['tayanch:sat-dars-progress']);
  assert.equal(ls.getItem('tayanch:sat-sinxron-navbat'), '["tayanch:sat-dars-progress"]', 'navbat localStorage da');
  assert.equal(A.q('tayanch:sat-dars-progress').qiymat['rw-xato'].r1, 'xato');
  onlayn = true;
  (g.window as EventTarget).dispatchEvent(new Event('online'));
  await kut(); await kut();
  await H.sinxronlaHozir();
  assert.equal(A.q('tayanch:sat-dars-progress').qiymat['rw-xato'].r1, 'togri');
  assert.deepEqual(H._ichki.navbat(), []);
});

await sinov('Server xatosi (import): brauzerdagi ma\'lumot o\'zgarmaydi', async () => {
  H.uzish();
  seed();
  const B = new SoxtaServer();
  B.qatorlar = new Map(A.qatorlar);
  assert.equal(H.ulash(B, 'u2'), 'sorov');
  const oldin = new Map(ls.m);
  onlayn = false;
  await assert.rejects(H.importQil());
  onlayn = true;
  assert.deepEqual(new Map(ls.m), oldin);
});

await sinov('2-qurilma importi: serverdagi tombstone eski yozuvni o\'chirmaydi (import hech narsani o\'chirmaydi), id bo\'yicha birlashadi', async () => {
  const B = new SoxtaServer();
  B.qatorlar = new Map(A.qatorlar);
  H.uzish();
  assert.equal(H.ulash(B, 'u1'), 'sorov'); // bu qurilmada u1 rozilik bermagan
  vaqt = 7_000_000;
  await H.importQil();
  const d = B.q('tayanch:sat-xato-daftari');
  assert.deepEqual(d.qiymat.map((x: { id: string }) => x.id).sort(), ['m2', 'r1']);
  assert.ok(d.t.r1 > d.o.r1 || d.o.r1 === undefined);
  assert.equal(B.q('tayanch:sat-javoblar').qiymat.length, 2, 'bir xil id dublikat bo\'lmasin');
});

await sinov('Clear local copy: brauzer nusxasi o\'chadi, hisobdagi nusxa qoladi', async () => {
  const B = new SoxtaServer();
  B.qatorlar = new Map(A.qatorlar);
  H.uzish();
  H.ulash(B, 'u1');
  await H.sinxronlaHozir();
  const serverOldin = new Map(B.qatorlar);
  assert.equal(await H.mahalliyNusxaniTozala(), true);
  for (const k of ['tayanch:sat-javoblar', 'tayanch:sat-takrorlash', 'tayanch:sat-sinxron-vaqt']) assert.equal(ls.getItem(k), null);
  assert.ok(ls.getItem('tayanch:ielts-xato-daftari'), 'IELTS kaliti qoladi');
  assert.ok(ls.getItem('tayanch:sat-lugat'), "Lug'at kaliti (P15) qoladi");
  assert.deepEqual(new Map(B.qatorlar), serverOldin);
});

// ---------- Top Admission shortlist (Admission D-seriya, Q4): tayanch:admission-shortlist ----------
await sinov('Shortlist: hisobsiz faqat brauzerda; sinxron yoqilganda user_state ga, olib tashlash boshqa qurilmaga o\'tadi', async () => {
  const SL = 'tayanch:admission-shortlist';
  ls.clear();
  (g.sessionStorage as Xotira).clear();
  H.uzish();
  assert.equal(H.sinxronHolati(), 'hisobsiz');
  // Hisobsiz: faqat localStorage, navbat yo'q
  vaqt = 9_000_000;
  assert.equal(H.holatYoz(SL, [{ id: 'sinov-universiteti-a' }]), true);
  assert.deepEqual(H._ichki.navbat(), []);
  // Kirish: brauzerda shortlist bor → rozilik so'raladi, hech narsa yuborilmaydi
  const S = new SoxtaServer();
  assert.equal(H.ulash(S, 'u9'), 'sorov');
  assert.equal(H.sinxronHolati(), 'sorov');
  assert.equal(S.oqishlar + S.yozishlar, 0);
  // Foydalanuvchi "Hisobga saqlash" (importQil) → serverga
  await H.importQil();
  assert.equal(H.sinxronHolati(), 'faol');
  assert.deepEqual(S.q(SL).qiymat, [{ id: 'sinov-universiteti-a' }]);
  // Qo'shish: debounce navbati → serverga, yangisi birinchi
  vaqt = 9_100_000;
  H.holatYoz(SL, [{ id: 'sinov-universiteti-b' }, { id: 'sinov-universiteti-a' }]);
  await H.sinxronlaHozir();
  assert.deepEqual(S.q(SL).qiymat.map((x: { id: string }) => x.id), ['sinov-universiteti-b', 'sinov-universiteti-a']);
  // Boshqa qurilma uchun shu paytdagi server nusxasi (A va B bor)
  const ikkinchi = new Map(S.qatorlar);
  // Birinchi qurilmada A olib tashlanadi → tombstone serverga
  vaqt = 9_200_000;
  H.holatYoz(SL, [{ id: 'sinov-universiteti-b' }]);
  await H.sinxronlaHozir();
  assert.deepEqual(S.q(SL).qiymat, [{ id: 'sinov-universiteti-b' }]);
  assert.equal(S.q(SL).o['sinov-universiteti-a'], 9_200_000);
  // Eski nusxali boshqa qurilma (A hali bor, vaqti eski) sinxronda A ni o'chiradi, qaytarib qo'ymaydi
  ls.clear();
  H.uzish();
  const eski = JSON.parse(ikkinchi.get(SL)!);
  ls.setItem(SL, JSON.stringify(eski.qiymat));
  ls.setItem('tayanch:sat-sinxron-vaqt', JSON.stringify({ [SL]: { t: eski.t, o: eski.o } }));
  ls.setItem('tayanch:sat-sinxron', JSON.stringify({ foydalanuvchi: 'u9', holat: 'ulangan' }));
  assert.equal(H.ulash(S, 'u9'), 'ulangan');
  await H.sinxronlaHozir();
  assert.deepEqual(oqi(SL), [{ id: 'sinov-universiteti-b' }]);
  assert.deepEqual(S.q(SL).qiymat, [{ id: 'sinov-universiteti-b' }]);
  H.uzish();
});

await sinov("IELTS natijalari: ikki qurilma k bo'yicha birlashadi, tartib d bo'yicha, 100 tagacha", async () => {
  const NK = 'tayanch:ielts-natijalar';
  const nat = (k: string, d: number) => ({ k, mid: 'namuna', title: 'Namuna mock', u: '/uz/ielts/mashq/mock/namuna/', sec: 'reading', c: 30, t: 40, b: 6.5, bm: '6.5', pr: false, d, m: 55 });
  ls.clear();
  (g.sessionStorage as Xotira).clear();
  H.uzish();
  const S = new SoxtaServer();
  // 1-qurilma: avval rozilik bergan, ikkita natija
  ls.setItem('tayanch:sat-sinxron', JSON.stringify({ foydalanuvchi: 'u10', holat: 'ulangan' }));
  assert.equal(H.ulash(S, 'u10'), 'ulangan');
  vaqt = 10_000_000;
  H.holatYoz(NK, [nat('a', 100), nat('b', 300)]);
  await H.sinxronlaHozir();
  assert.deepEqual(S.q(NK).qiymat.map((x: { k: string }) => x.k), ['a', 'b']);
  // 2-qurilma: o'zining natijasi (d=200) va 'a' ning bir xil nusxasi
  H.uzish();
  ls.clear();
  ls.setItem(NK, JSON.stringify([nat('a', 100), nat('c', 200)]));
  ls.setItem('tayanch:sat-sinxron', JSON.stringify({ foydalanuvchi: 'u10', holat: 'ulangan' }));
  vaqt = 10_100_000;
  assert.equal(H.ulash(S, 'u10'), 'ulangan');
  await H.sinxronlaHozir();
  // Dublikat yo'q, tartib topshirilgan vaqt bo'yicha (eskisi birinchi)
  assert.deepEqual(oqi(NK).map((x: { k: string }) => x.k), ['a', 'c', 'b']);
  assert.deepEqual(S.q(NK).qiymat.map((x: { k: string }) => x.k), ['a', 'c', 'b']);
  // 100 tagacha: eng yangilari qoladi
  vaqt = 10_200_000;
  H.holatYoz(NK, Array.from({ length: 105 }, (_, i) => nat('n' + i, 1000 + i)));
  await H.sinxronlaHozir();
  const q = oqi(NK);
  assert.equal(q.length, 100);
  assert.equal(q[0].k, 'n5');
  assert.equal(q[99].k, 'n104');
  H.uzish();
});

await sinov('Admission Tracker: consent, per-record merge and deletion', async () => {
  const key = 'tayanch:admission-tracker:v1';
  ls.clear();
  (g.sessionStorage as Xotira).clear();
  H.uzish();
  vaqt = 12_000_000;
  const app = { id: 'app-1', stage: 'Preparing' };
  H.holatYoz(key, [app]);
  const S = new SoxtaServer();
  assert.equal(H.ulash(S, 'tracker-test'), 'sorov');
  assert.equal(S.oqishlar + S.yozishlar, 0);
  await H.importQil();
  assert.deepEqual(S.q(key).qiymat, [app]);
  vaqt += 1000;
  H.holatYoz(key, [{ id: '_profile', weeklyGoal: 5 }, { ...app, stage: 'Submitted' }]);
  await H.sinxronlaHozir();
  assert.equal(S.q(key).qiymat.length, 2);
  vaqt += 1000;
  H.holatYoz(key, [{ id: '_profile', weeklyGoal: 5 }]);
  await H.sinxronlaHozir();
  assert.deepEqual(S.q(key).qiymat, [{ id: '_profile', weeklyGoal: 5 }]);
  assert.equal(S.q(key).o['app-1'], vaqt);
  H.uzish();
});

console.log(`${n} ta sinov o'tdi`);
