// Mock imtihon: R&W matnida Highlight & notes (TopTierPrep oqimi, 4-bosqich).
// Faqat shu brauzerda, urinish kaliti ichida (tayanch:sat-mock:v1:<id> → `belgilar`), serverga yuborilmaydi.
// Belgi = passage matnidagi belgi oralig'i [s, e) va ixtiyoriy qisqa izoh. Ustma-ust tushganlari birlashtiriladi.
// Sof qism node testida (src/lib/testlar/mockBelgi.test.ts); DOM qismi faqat brauzerda chaqiriladi.

export interface Belgi { s: number; e: number; izoh?: string }

export const IZOH_MAKS = 200;
export const BELGI_MAKS = 30;

/** Yangi oraliqni qo'shadi: ustma-ust yoki tegib turganlar bitta bo'ladi, izohlar " · " bilan qo'shiladi. */
export function belgiQosh(bor: readonly Belgi[], yangi: Belgi): Belgi[] {
  if (!(yangi.e > yangi.s)) return [...bor];
  let s = yangi.s;
  let e = yangi.e;
  const izohlar: string[] = yangi.izoh ? [yangi.izoh] : [];
  const qolgan: Belgi[] = [];
  for (const b of bor) {
    if (b.e < s || b.s > e) { qolgan.push(b); continue; }
    s = Math.min(s, b.s);
    e = Math.max(e, b.e);
    if (b.izoh) izohlar.unshift(b.izoh);
  }
  const izoh = izohlar.join(' · ').slice(0, IZOH_MAKS);
  return [...qolgan, izoh ? { s, e, izoh } : { s, e }].sort((a, b) => a.s - b.s).slice(0, BELGI_MAKS);
}

export function izohQoy(bor: readonly Belgi[], i: number, izoh: string): Belgi[] {
  return bor.map((b, k) => {
    if (k !== i) return b;
    const t = izoh.trim().slice(0, IZOH_MAKS);
    return t ? { s: b.s, e: b.e, izoh: t } : { s: b.s, e: b.e };
  });
}

export function belgiOchir(bor: readonly Belgi[], i: number): Belgi[] {
  return bor.filter((_, k) => k !== i);
}

/** localStorage dan kelgan qiymatni tekshiradi (matn uzunligidan oshganlari va buzuqlari tashlanadi). */
export function belgilarTekshir(xom: unknown, matnUzunligi = Number.POSITIVE_INFINITY): Belgi[] {
  if (!Array.isArray(xom)) return [];
  let r: Belgi[] = [];
  for (const x of xom) {
    if (!x || typeof x !== 'object') continue;
    const b = x as Partial<Belgi>;
    if (!Number.isInteger(b.s) || !Number.isInteger(b.e) || b.s! < 0 || b.e! <= b.s! || b.e! > matnUzunligi) continue;
    r = belgiQosh(r, { s: b.s!, e: b.e!, ...(typeof b.izoh === 'string' && b.izoh.trim() ? { izoh: b.izoh.trim().slice(0, IZOH_MAKS) } : {}) });
  }
  return r;
}

/** Ro'yxatdagi qisqa ko'rinish: "…matn…" (40 belgigacha). */
export function belgiParchasi(matn: string, b: Belgi, uzunlik = 40): string {
  const t = matn.slice(b.s, b.e).replace(/\s+/g, ' ').trim();
  return t.length > uzunlik ? `${t.slice(0, uzunlik - 1)}…` : t;
}

// ---------- DOM (faqat brauzer) ----------

/** Tanlovning ildiz matnidagi oralig'i; tanlov ildizdan tashqarida yoki bo'sh bo'lsa null. */
export function tanlovOraligi(ildiz: Node, r: Range): { s: number; e: number } | null {
  if (r.collapsed || !ildiz.contains(r.startContainer) || !ildiz.contains(r.endContainer)) return null;
  const old = document.createRange();
  old.selectNodeContents(ildiz);
  old.setEnd(r.startContainer, r.startOffset);
  const s = old.toString().length;
  const e = s + r.toString().length;
  return e > s ? { s, e } : null;
}

/** Eski <mark> larni olib tashlab, belgilarni qaytadan qo'yadi. */
export function belgilarniChiz(ildiz: HTMLElement, belgilar: readonly Belgi[]): void {
  for (const m of [...ildiz.querySelectorAll('mark.mk-belgi')]) {
    m.replaceWith(...m.childNodes);
  }
  ildiz.normalize();
  if (!belgilar.length) return;
  const matnlar: { n: Text; bosh: number }[] = [];
  const w = document.createTreeWalker(ildiz, NodeFilter.SHOW_TEXT);
  let pos = 0;
  for (let n = w.nextNode() as Text | null; n; n = w.nextNode() as Text | null) {
    matnlar.push({ n, bosh: pos });
    pos += n.data.length;
  }
  belgilar.forEach((b, i) => {
    for (const { n, bosh } of [...matnlar]) {
      const oxir = bosh + n.data.length;
      const s = Math.max(b.s, bosh);
      const e = Math.min(b.e, oxir);
      if (e <= s || !n.parentNode) continue;
      const r = document.createRange();
      r.setStart(n, s - bosh);
      r.setEnd(n, e - bosh);
      const mark = document.createElement('mark');
      mark.className = 'mk-belgi';
      mark.dataset.belgi = String(i);
      r.surroundContents(mark);
    }
    // Keyingi belgi uchun matn tugunlari qayta yig'iladi (surroundContents tugunlarni bo'ladi).
    matnlar.length = 0;
    const w2 = document.createTreeWalker(ildiz, NodeFilter.SHOW_TEXT);
    let p2 = 0;
    for (let n = w2.nextNode() as Text | null; n; n = w2.nextNode() as Text | null) {
      matnlar.push({ n, bosh: p2 });
      p2 += n.data.length;
    }
  });
}
