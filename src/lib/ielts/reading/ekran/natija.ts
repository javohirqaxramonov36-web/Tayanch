import { BAND_ACADEMIC_MANBA_HAVOLA, BAND_JADVALI } from '../../../../data/ielts/bandJadvali.ts';
import { TUR_NOMI } from '../../../../data/ielts/readingMatn.ts';
import { RN } from '../../../../data/ielts/readingNatijaMatn.ts';
import { ieltsPro } from '../../../../data/ielts/pro.ts';
import { yol } from '../../../yol.ts';
import { readingBahosi, type Baho, type Stat, type SavolNatija } from '../ball.ts';
import { bandMatn, bandTop } from '../band.ts';
import { akademikReading, kalitTekshirilgan, type ReadingTest, type SavolTuriNomi } from '../sxema.ts';
import { vaqtMatn } from '../taymer.ts';
import { qoch } from '../turlar/tur.ts';
import type { Urinish } from '../urinish.ts';
import { chizSavolTahlili, filtrla, filtrTop, holatHtml, tahlilTuri, tahlilYoli, type NatijaFiltri } from './tahlil.ts';

interface NatijaSozlama {
  urinish: Urinish;
  test: ReadingTest;
  baho?: Baho | null;
  avto?: boolean;
  saqlanmagan?: boolean;
  filtr?: NatijaFiltri;
  qism?: number;
}

const ZAIF_CHEGARA = 0.65;
const MASHQLAR: Partial<Record<SavolTuriNomi, { href: string; nom: string }>> = {
  tfng: { href: '/uz/ielts/mashq/tfng/', nom: 'TFNG mashqini boshlash' },
  'matching-headings': { href: '/uz/ielts/qollanma/reading/sarlavhalar/', nom: 'Matching headings mashqini boshlash' },
};

const ulush = ({ togri, jami }: Stat): number => jami ? togri / jami : 0;
const filtrlar = ['hammasi', 'xato', 'javobsiz'] as const;
const chiziq = (s: Stat) => `<span class="rn-chiziq" aria-hidden="true"><span style="--ulush:${Math.round(ulush(s) * 100)}%"></span></span>`;

export function akademikBand(test: ReadingTest, baho: Baho | null): boolean {
  return baho?.jami === 40 && akademikReading(test);
}

export function natijaYozuvi(u: Urinish, test: ReadingTest, baho: Baho | null): Urinish {
  return {
    ...u,
    raw: baho?.raw ?? null,
    band: baho && akademikBand(test, baho) ? bandTop(baho.raw) : null,
    perTypeStats: baho?.perTypeStats ?? {},
  };
}

export function keyingiMashqlar(stat: Baho['perTypeStats']) {
  return (Object.entries(stat) as [SavolTuriNomi, Stat][])
    .filter(([type, s]) => s.jami > 0 && ulush(s) < ZAIF_CHEGARA && MASHQLAR[type])
    .sort((a, b) => ulush(a[1]) - ulush(b[1]))
    .slice(0, 2)
    .map(([type]) => ({ type, ...MASHQLAR[type]! }));
}

/** Incorrect answers first; if none, guide the learner to the first unanswered item. */
export function keyingiTahlil(qatorlar: SavolNatija[]): { qator: SavolNatija; filtr: 'xato' | 'javobsiz'; nom: string } | null {
  const xato = filtrla(qatorlar, 'xato')[0];
  if (xato) return { qator: xato, filtr: 'xato', nom: RN.xatolar };
  const javobsiz = filtrla(qatorlar, 'javobsiz')[0];
  return javobsiz ? { qator: javobsiz, filtr: 'javobsiz', nom: 'Javobsiz savollarni ko‘rib chiqish' } : null;
}

/** Inline review links use their own filter; table links retain the selected table filter. */
export function inlineTahlilTanla(data: Record<string, string | undefined>, filtr: NatijaFiltri) {
  return { filtr: data.rnTahlil ? filtrTop(data.rnTahlilFiltr ?? null) : filtr, raqam: Number(data.rnTahlil ?? data.rnSavol) };
}

function bandOynasi(): string {
  const rasmiy = BAND_JADVALI.filter((q) => q.rasmiyNuqta).toReversed()
    .map((q) => `${q.dan} → ${bandMatn(q.band, RN.bandPast)}`).join(', ');
  return `<dialog class="rt-dialog rn-band-dialog" aria-labelledby="rn-band-h">
    <div class="rn-dialog-ichi">
      <h2 id="rn-band-h">${RN.bandHisobi}</h2>
      <p><strong>${RN.rasmiyNuqta}:</strong> ${rasmiy}.</p>
      <p>Quyidagi oraliqlar Tayanch taxmini. Kerakli ball test variantiga qarab o‘zgarishi mumkin.</p>
      <p><a href="${qoch(BAND_ACADEMIC_MANBA_HAVOLA)}">${RN.bandManba}</a></p>
      <table class="rn-band-jadval"><caption class="ekranda-yoq">Academic Reading taxminiy band jadvali</caption>
        <thead><tr><th scope="col">To‘g‘ri javoblar</th><th scope="col">Band</th></tr></thead>
        <tbody>${BAND_JADVALI.map((q) => `<tr><td>${q.dan}–${q.gacha}</td><td>${bandMatn(q.band, RN.bandPast)}</td></tr>`).join('')}</tbody>
      </table>
      <form method="dialog"><button class="t-tugma t-tugma--ikkinchi" autofocus>${RN.yopish}</button></form>
    </div>
  </dialog>`;
}

export function chizNatija(ildiz: HTMLElement, s: NatijaSozlama): void {
  const { test, urinish } = s;
  const baho = s.baho === undefined ? readingBahosi(test, urinish.answers) : s.baho;
  if (!baho) {
    ildiz.innerHTML = `<p class="rn-bosh-xabar">${RN.kalitYoq}</p>${s.saqlanmagan ? `<p class="rn-xabar">${RN.saqlanmadi}</p>` : ''}`;
    return;
  }
  const natija = natijaYozuvi(urinish, test, baho);
  const vaqt = Date.parse(urinish.finishedAt) - Date.parse(urinish.startedAt);
  const sarflangan = vaqtMatn(Math.max(0, Number.isFinite(vaqt) ? vaqt : 0));
  const akademik = akademikBand(test, baho);
  const mashqlar = keyingiMashqlar(baho.perTypeStats);
  const xato = baho.jami - baho.raw - baho.javobsiz;
  const tahlilQadami = keyingiTahlil(baho.qatorlar);
  const tahlilHavola = tahlilQadami ? tahlilYoli(urinish.id, tahlilQadami.qator.number, tahlilQadami.filtr) : '';
  const mashqHavolalari = (primaryFirst: boolean, royxat = mashqlar) => royxat.map((m, i) =>
    `<a class="t-tugma ${primaryFirst && i === 0 ? 'ielts-tugma--urgu' : 't-tugma--ikkinchi'}" href="${qoch(yol(m.href))}">${qoch(m.nom)}</a>`,
  ).join('');
  const tahlilAmal = (primary: boolean) => tahlilQadami
    ? `<a href="${qoch(tahlilHavola)}" class="t-tugma ${primary ? 'ielts-tugma--urgu' : 't-tugma--ikkinchi'}" data-rn-tahlil="${tahlilQadami.qator.number}" data-rn-tahlil-filtr="${tahlilQadami.filtr}">${qoch(tahlilQadami.nom)}</a>` : '';

  ildiz.innerHTML = `
  <div class="rn-tarkib">
    ${s.avto ? `<p class="rn-xabar">${RN.vaqtTugadi}</p>` : ''}
    <div class="rn-yuqori">
      <section class="rn-karta rn-band" aria-label="${akademik ? 'Taxminiy band' : RN.javoblar}">
        ${akademik ? `<p class="rn-ustki">${RN.taxminiy} BAND</p>` : ''}
        <p class="rn-band-son">${akademik ? `<strong>${bandMatn(natija.band, RN.bandPast)}</strong>` : ''}<span>${baho.raw} / ${baho.jami} to‘g‘ri</span></p>
        ${akademik ? `<p class="rn-band-izoh">${RN.bandIzoh} <a href="#rn-band-h" aria-haspopup="dialog" data-rn-band>${RN.bandHisobi}</a></p>` : ''}
        ${kalitTekshirilgan(test) ? '' : `<p class="rn-review">${RN.kalitTekshirilmagan}</p>`}
      </section>
      <div class="rn-qismlar" role="group" aria-label="Matn qismlari">
        ${baho.passageStat.map((p, i) => `<button class="rn-karta rn-qism" type="button" aria-pressed="false" data-rn-qism="${i}">
          <span class="rn-ustki">Part ${i + 1}</span><strong>${p.togri} / ${p.jami}</strong>${chiziq(p)}
        </button>`).join('')}
      </div>
      <div class="rn-vaqt">
        <dl><div><dt>${RN.vaqt}</dt><dd>${sarflangan} <span>/ ${vaqtMatn(test.durationMinutes * 60_000)}</span></dd></div>
          <div><dt>${RN.xato}</dt><dd>${xato}</dd></div><div><dt>${RN.javobsiz}</dt><dd>${baho.javobsiz}</dd></div></dl>
        <p>${s.saqlanmagan ? RN.saqlanmadi : RN.saqlandi}</p>
      </div>
    </div>
    <div class="rn-orta${mashqlar.length || tahlilQadami ? '' : ' rn-yakka'}">
      <section class="rn-karta rn-stat" aria-labelledby="rn-tur-h">
        <h2 id="rn-tur-h">${RN.turStat}</h2>
        <ul class="rn-turlar">
        ${(Object.entries(baho.perTypeStats) as [SavolTuriNomi, Stat][]).filter(([, v]) => v.jami > 0).map(([type, v]) =>
          `<li><span class="nom" lang="en">${qoch(TUR_NOMI[type])}</span>${chiziq(v)}<span class="son">${v.togri} / ${v.jami}</span>
          ${ulush(v) < ZAIF_CHEGARA ? `<span class="rn-zaif"><span aria-hidden="true">✕</span> ${RN.zaif}</span>` : `<span class="rn-kuchli"><span aria-hidden="true">✓</span> ${RN.kuchli}</span>`}</li>`,
        ).join('')}
        </ul>
      </section>
      ${mashqlar.length || tahlilQadami ? `<section class="rn-karta rn-keyingi" aria-labelledby="rn-qadam-h"><h2 id="rn-qadam-h">${RN.qadam}</h2>
        ${mashqlar.length ? `<p>${mashqlar.map((m) => `<strong lang="en">${qoch(TUR_NOMI[m.type])}</strong>`).join(' va ')} bo‘yicha mashq qiling.</p>` : ''}
        <div class="rn-qadam-amal">${mashqHavolalari(true)}${tahlilAmal(mashqlar.length === 0)}</div>
        ${mashqlar.length > 1 ? `<div class="rn-qadam-qoshimcha">${mashqHavolalari(false, mashqlar.slice(1))}</div>` : ''}
      </section>` : ''}
    </div>
    <div lang="uz">
      <p>${qoch(ieltsPro.namuna)}</p>
      <a class="t-tugma t-tugma--ikkinchi" href="${qoch(yol(ieltsPro.obunaYoli))}">IELTS Pro tarifi</a>
      <a class="t-tugma t-tugma--ikkinchi" href="${qoch(yol(ieltsPro.tahlilYoli))}">IELTS Pro tahlili</a>
    </div>
    <section class="rn-jadval-oram" aria-labelledby="rn-jadval-h">
      <div class="rn-jadval-bosh"><h2 id="rn-jadval-h"></h2>
        <div class="rn-filtr" role="group" aria-label="${RN.filtr}">
          ${filtrlar.map((f) => `<button type="button" data-rn-filtr="${f}" aria-pressed="false">${RN[f]}</button>`).join('')}
        </div>
      </div>
      <table class="rn-jadval" aria-labelledby="rn-jadval-h">
        <thead><tr><th scope="col">#</th><th scope="col" class="rn-jadval-tur">${RN.tur}</th><th scope="col">${RN.javobingiz}</th><th scope="col">${RN.togriJavob}</th><th scope="col" class="rn-jadval-holat">${RN.nomi}</th><th scope="col"><span class="ekranda-yoq">${RN.tahlil}</span></th></tr></thead>
        <tbody></tbody>
      </table>
      <p class="rn-bosh-xabar" data-rn-bosh hidden>${RN.filtrBosh}</p>
      <p class="ekranda-yoq" role="status" data-rn-son></p>
    </section>
    ${mashqlar.length || tahlilQadami ? `<div class="rn-mobil-amal">${tahlilAmal(true)}${mashqHavolalari(!tahlilQadami, mashqlar.slice(0, 1))}</div>` : ''}
    ${akademik ? bandOynasi() : ''}
  </div>
  ${s.saqlanmagan ? '<div class="rn-tahlil-sahifa rn-inline" data-rn-inline hidden></div>' : ''}`;

  const title = ildiz.querySelector<HTMLElement>('#rn-jadval-h')!;
  const table = ildiz.querySelector<HTMLTableElement>('.rn-jadval')!;
  const tbody = table.tBodies[0];
  const empty = ildiz.querySelector<HTMLElement>('[data-rn-bosh]')!;
  const son = ildiz.querySelector<HTMLElement>('[data-rn-son]')!;
  const qismTugmalari = [...ildiz.querySelectorAll<HTMLButtonElement>('[data-rn-qism]')];
  const filtrTugmalari = [...ildiz.querySelectorAll<HTMLButtonElement>('[data-rn-filtr]')];
  let qism = s.qism !== undefined && Number.isSafeInteger(s.qism) && s.qism >= 0 && s.qism < baho.passageStat.length ? s.qism : 0;
  let filtr: NatijaFiltri = s.filtr ?? 'hammasi';

  function chizJadval(announce = false): void {
    const qismQatorlari = baho!.qatorlar.filter((q) => q.passageTartib === qism);
    const qatorlar = filtrla(qismQatorlari, filtr);
    title.textContent = `${RN.javoblar} · Part ${qism + 1}`;
    qismTugmalari.forEach((t, i) => t.setAttribute('aria-pressed', String(i === qism)));
    filtrTugmalari.forEach((t, i) => {
      const f = filtrlar[i];
      t.textContent = `${RN[f]} · ${filtrla(qismQatorlari, f).length}`;
      t.setAttribute('aria-pressed', String(f === filtr));
    });
    tbody.innerHTML = qatorlar.map((q) =>
      `<tr id="rn-q-${q.number}"><th scope="row">${q.number}</th><td class="rn-jadval-tur" lang="en">${qoch(tahlilTuri(q))}</td>
      <td>${q.sizning ? `<span lang="en">${qoch(q.sizning)}</span>` : '<span aria-label="Javobsiz">—</span>'}<span class="rn-jadval-mobil">${holatHtml(q)}</span></td>
      <td lang="en">${qoch(q.togriJavob)}</td><td class="rn-jadval-holat">${holatHtml(q)}</td>
      <td><a href="${qoch(tahlilYoli(urinish.id, q.number, filtr))}" aria-label="${RN.tahlil}, ${q.number}-savol" data-rn-savol="${q.number}">${RN.tahlil}</a></td></tr>`,
    ).join('');
    table.hidden = qatorlar.length === 0;
    empty.hidden = qatorlar.length > 0;
    if (announce) son.textContent = `${qatorlar.length} ta javob`;
  }

  chizJadval();
  qismTugmalari.forEach((button, i) => button.addEventListener('click', () => { qism = i; chizJadval(true); }));
  filtrTugmalari.forEach((button, i) => button.addEventListener('click', () => { filtr = filtrlar[i]; chizJadval(true); }));
  if (location.hash.startsWith('#rn-q-') && !s.saqlanmagan) {
    const qator = document.getElementById(location.hash.slice(1));
    requestAnimationFrame(() => qator?.querySelector<HTMLElement>('a')?.focus());
  }

  const bandHavola = ildiz.querySelector<HTMLElement>('[data-rn-band]');
  const dialog = ildiz.querySelector<HTMLDialogElement>('.rn-band-dialog');
  if (bandHavola && dialog) {
    bandHavola.addEventListener('click', (e) => { e.preventDefault(); dialog.showModal(); });
    dialog.addEventListener('close', () => bandHavola.focus());
  }

  const inline = ildiz.querySelector<HTMLElement>('[data-rn-inline]');
  if (inline) {
    const tarkib = ildiz.querySelector<HTMLElement>('.rn-tarkib')!;
    let qaytish: HTMLAnchorElement | null = null;
    let tahlilFiltri: NatijaFiltri = 'hammasi';
    const kor = (raqam: number | null) => {
      if (raqam === null) {
        inline.hidden = true;
        tarkib.hidden = false;
        qaytish?.focus();
        return;
      }
      inline.hidden = false;
      tarkib.hidden = true;
      chizSavolTahlili(inline, { id: urinish.id, test, baho, filtr: tahlilFiltri, raqam, ichida: kor });
      inline.querySelector<HTMLElement>('#rn-savol-h')?.focus();
    };
    tarkib.addEventListener('click', (e) => {
      const link = (e.target as HTMLElement).closest<HTMLAnchorElement>('[data-rn-savol], [data-rn-tahlil]');
      if (!link) return;
      e.preventDefault();
      qaytish = link;
      const tanlov = inlineTahlilTanla(link.dataset, filtr);
      tahlilFiltri = tanlov.filtr;
      kor(tanlov.raqam);
    });
  }
}
