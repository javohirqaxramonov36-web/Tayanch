import { RN } from '../../../../data/ielts/readingNatijaMatn.ts';
import { TUR_NOMI } from '../../../../data/ielts/readingMatn.ts';
import { telegram } from '../../../../data/telegram.ts';
import { yol } from '../../../yol.ts';
import type { Baho, SavolNatija } from '../ball.ts';
import type { Dalil, Passage, ReadingTest } from '../sxema.ts';
import { qoch } from '../turlar/tur.ts';
import { READING_YOL } from './yollar.ts';

export type NatijaFiltri = 'hammasi' | 'xato' | 'javobsiz';

export function filtrTop(x: string | null): NatijaFiltri {
  return x === 'xato' || x === 'javobsiz' ? x : 'hammasi';
}

export function javobHolati(q: SavolNatija): 'togri' | 'xato' | 'javobsiz' {
  if (q.togri) return 'togri';
  return q.berilgan ? 'xato' : 'javobsiz';
}

export function filtrla(qatorlar: SavolNatija[], filtr: NatijaFiltri): SavolNatija[] {
  return filtr === 'hammasi' ? qatorlar : qatorlar.filter((q) => javobHolati(q) === filtr);
}

export function holatHtml(q: SavolNatija): string {
  const holat = javobHolati(q);
  const belgi = { togri: '✓', xato: '×', javobsiz: '–' }[holat];
  return `<span class="rn-holat ${holat}"><span aria-hidden="true">${belgi}</span> ${RN[holat]}</span>`;
}

export function natijaYoli(id: string, filtr: NatijaFiltri = 'hammasi', q?: SavolNatija): string {
  const query = new URLSearchParams({ urinish: id });
  if (filtr !== 'hammasi') query.set('filtr', filtr);
  if (q) query.set('qism', String(q.passageTartib + 1));
  return `${yol(READING_YOL.natija)}?${query}${q ? `#rn-q-${q.number}` : ''}`;
}

export function tahlilYoli(id: string, raqam: number, filtr: NatijaFiltri): string {
  const query = new URLSearchParams({ urinish: id, savol: String(raqam), filtr });
  return `${yol(READING_YOL.tahlil)}?${query}`;
}

export function aniqDalil(passage: Passage, dalil: Dalil | null): { label: string; oldin: string; quote: string; keyin: string } | null {
  if (!dalil?.quote.trim()) return null;
  const paragraf = passage.paragraphs.find((p) => p.label === dalil.paragraph);
  const joy = paragraf?.text.indexOf(dalil.quote) ?? -1;
  if (!paragraf || joy === -1 || paragraf.text.indexOf(dalil.quote, joy + 1) !== -1) return null;
  return { label: paragraf.label, oldin: paragraf.text.slice(0, joy), quote: dalil.quote, keyin: paragraf.text.slice(joy + dalil.quote.length) };
}

function dalilMatni(dalil: NonNullable<ReturnType<typeof aniqDalil>>, passageMark = false): string {
  return `${qoch(dalil.oldin)}<mark${passageMark ? ' data-rn-mark tabindex="-1"' : ''}>${qoch(dalil.quote)}</mark>${qoch(dalil.keyin)}`;
}

/** The same labelled passage used in the exam and the read-only analysis. */
export function passageHtml(passage: Passage, dalil?: ReturnType<typeof aniqDalil>): string {
  return `<div class="rt-matn-ichi" lang="en"><h2>${qoch(passage.title)}</h2>${passage.paragraphs.map((p) =>
    `<p class="rt-par"><b class="rt-par-harf">${qoch(p.label)}</b><span>${p.label === dalil?.label ? dalilMatni(dalil, true) : qoch(p.text)}</span></p>`,
  ).join('')}</div>`;
}

export function xabarManzili(mock: string, raqam: number): { href: string; draft: string } {
  const draft = `${mock} · ${raqam}-savol`;
  const href = new URL(telegram.kanal);
  href.searchParams.set('text', draft);
  return { href: href.toString(), draft };
}

export interface TahlilSozlama {
  id: string;
  test: ReadingTest;
  baho: Baho;
  filtr: NatijaFiltri;
  raqam: number;
  /** A non-persisted attempt stays in its current page. */
  ichida?: (raqam: number | null) => void;
}

export function chizSavolTahlili(ildiz: HTMLElement, soz: TahlilSozlama): SavolNatija | null {
  const qatorlar = filtrla(soz.baho.qatorlar, soz.filtr);
  const index = qatorlar.findIndex((q) => q.number === soz.raqam);
  const q = qatorlar[index];
  const passage = q && soz.test.passages[q.passageTartib];
  if (!q || !passage) return null;
  const dalil = aniqDalil(passage, q.evidence);
  const xabar = xabarManzili(soz.test.title, q.number);
  const til = soz.test.explanationLang === 'uz' ? 'uz' : 'en';
  const javob = q.sizning ? `<strong lang="en">${qoch(q.sizning)}</strong>` : `<strong>${RN.javobsiz}</strong>`;
  const nav = (qo: SavolNatija | undefined, label: string, primary = false) => {
    const klass = `t-tugma ${primary ? 'ielts-tugma--urgu' : 't-tugma--ikkinchi'}`;
    const matn = soz.filtr === 'xato' ? label.replace('savol', 'xato') : label;
    return qo
      ? `<a class="${klass}" href="${qoch(tahlilYoli(soz.id, qo.number, soz.filtr))}" data-tahlil-savol="${qo.number}">${matn}</a>`
      : `<button type="button" class="${klass}" disabled>${matn}</button>`;
  };
  ildiz.innerHTML = `
    ${soz.ichida ? `<a class="rn-tahlil-ortga" href="${qoch(natijaYoli(soz.id, soz.filtr, q))}" data-tahlil-ortga>${RN.natijaga}</a>` : ''}
    <div class="rn-tahlil-panellar">
      <section class="rt-panel rn-passage" id="rn-passage" tabindex="0" aria-label="${RN.matn}">
        ${passageHtml(passage, dalil)}
        <a class="rn-passage-ortga" href="#rn-savol-h">Savolga qaytish</a>
      </section>
      <section class="rn-tafsilot" aria-labelledby="rn-savol-h">
        <div class="rn-karta rn-savol-karta">
          <h2 id="rn-savol-h" tabindex="-1"><span class="savol-raqam"><span class="ekranda-yoq">${RN.savol} </span>${q.number}</span><span lang="en">${qoch(q.prompt)}</span></h2>
          <dl class="rn-ikkijavob">
            <div class="${javobHolati(q)}"><dt>${RN.javobingiz}</dt><dd>${javob}${holatHtml(q)}</dd></div>
            <div class="togri"><dt>${RN.togriJavob}</dt><dd><strong lang="en">${qoch(q.togriJavob)}</strong></dd></div>
          </dl>
        </div>
        ${dalil ? `<section class="rn-dalil" aria-labelledby="rn-dalil-h">
          <h3 id="rn-dalil-h">${RN.dalil} · ${qoch(dalil.label)} paragraf</h3>
          <blockquote class="rn-karta" lang="en">${dalilMatni(dalil)}</blockquote>
        </section>` : ''}
        <a class="rn-toliq" href="#rn-passage">${RN.matnda}</a>
        ${q.explanation ? `<section class="rn-izoh-blok" aria-labelledby="rn-izoh-h">
          <h3 id="rn-izoh-h">${RN.izoh}</h3>
          ${q.izohTekshirilgan ? '' : `<p class="rn-review">${RN.izohTekshirilmagan}</p>`}
          <p lang="${til}">${qoch(q.explanation)}</p>
        </section>` : ''}
        <div class="rn-xabar-ber">
          <a href="${qoch(xabar.href)}">${RN.xabar}</a>
          <details><summary>${RN.nusxalash}</summary>
            <p lang="uz">${qoch(xabar.draft)}</p>
            <button type="button" class="t-tugma t-tugma--ikkinchi" data-xabar-nusxa>Nusxalash</button>
            <span role="status" data-xabar-holat></span>
          </details>
        </div>
      </section>
    </div>
    <nav class="rn-tahlil-nav" aria-label="Savollar tahlili">${nav(qatorlar[index - 1], RN.oldingi)}${nav(qatorlar[index + 1], RN.keyingi, true)}</nav>`;

  const panel = ildiz.querySelector<HTMLElement>('#rn-passage')!;
  const breakpoint = matchMedia('(min-width: 1024px)');
  const mark = panel.querySelector<HTMLElement>('[data-rn-mark]');
  const dalilga = () => {
    if (mark) mark.scrollIntoView({ block: 'center' });
    else panel.scrollTop = 0;
  };
  if (breakpoint.matches && mark) requestAnimationFrame(dalilga);
  ildiz.querySelector('.rn-toliq')?.addEventListener('click', (e) => {
    e.preventDefault();
    panel.setAttribute('data-ochilgan', '');
    if (breakpoint.matches) {
      (mark ?? panel).focus({ preventScroll: true });
      dalilga();
    } else {
      panel.scrollIntoView({ block: 'start' });
      (mark ?? panel).focus();
    }
  });
  ildiz.querySelector('.rn-passage-ortga')?.addEventListener('click', (e) => {
    e.preventDefault();
    panel.removeAttribute('data-ochilgan');
    ildiz.querySelector<HTMLElement>('#rn-savol-h')?.focus();
  });
  const nusxaHolat = ildiz.querySelector<HTMLElement>('[data-xabar-holat]')!;
  ildiz.querySelector('[data-xabar-nusxa]')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(xabar.draft);
      nusxaHolat.textContent = RN.nusxalandi;
    } catch {
      nusxaHolat.textContent = RN.nusxalashXato;
    }
  });
  if (soz.ichida) {
    ildiz.querySelector('[data-tahlil-ortga]')?.addEventListener('click', (e) => {
      e.preventDefault();
      soz.ichida!(null);
    });
    ildiz.querySelectorAll<HTMLAnchorElement>('[data-tahlil-savol]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        soz.ichida!(Number(link.dataset.tahlilSavol));
      });
    });
  }
  return q;
}

export function tahlilUstki(filtr: NatijaFiltri): string {
  return filtr === 'hammasi' ? RN.tahlil : `${RN.tahlil} · ${RN[filtr]}`;
}

export function tahlilTuri(q: SavolNatija): string {
  return q.type === 'tfng' ? 'TFNG' : TUR_NOMI[q.type];
}
