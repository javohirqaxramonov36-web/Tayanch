import {
  parvozX,
  izoh,
  KALIT,
  halqalar,
  oraliq,
  parametrlar,
  tikla,
  topshiriqlar,
  yangi,
  type Formula,
} from './model';
import { SINOV_KALITI, keyingiSinov, qayd, sinovniTikla, yechim, type Sinov } from './sinov';
import { sahna } from './sahna';

const ol = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s)!;
const choqqi = ol<HTMLButtonElement>('#choqqi');
const uchir = ol<HTMLButtonElement>('#uchir');
const qaytar = ol<HTMLButtonElement>('#tikla');
const canvas = ol<HTMLCanvasElement>('.koinot canvas');
const ekran = sahna(canvas, choqqi);
const slayder = parametrlar.map((p) => ol<HTMLInputElement>(`input[name="${p}"]`));
const qatorlar = [...document.querySelectorAll<HTMLElement>('.halqalar li')];
const sinovTugma = ol<HTMLButtonElement>('#sinov');
let sinov: Sinov | undefined;
let dars = yangi();
try {
  dars = tikla(localStorage.getItem(KALIT));
  sinov = sinovniTikla(localStorage.getItem(SINOV_KALITI));
} catch {
  /* Saqlash yopiq. */
}
const sinovHolati = (s: Sinov) => ({
  bosqich: topshiriqlar.length - 1,
  formula: s.formula,
  iz: s.yakun ? { ...s.formula } : undefined,
});
let holat = sinov?.faol ? sinovHolati(sinov) : dars;
const nishon = () => (sinov?.faol ? sinov.nishon : undefined);
let vaqt: number | null = null;
let ushlash: { id: number; x: number; y: number; h: number; k: number } | null = null;
const tugadi = () => !!holat.iz && halqalar(nishon() ?? holat.bosqich, holat.iz).every((n) => n.otdi);
const son = (n: number) => String(n).replace('-', '−');
// Natija har bir halqaning markazidan o‘tayotganda, faqat bir marta yangilanadi.
let keyingi = 0;
function chiz() {
  ekran.chiz(holat, vaqt, nishon());
  if (vaqt === null) return;
  const x = parvozX(holat.formula, vaqt);
  const natijalar = halqalar(nishon() ?? holat.bosqich, holat.formula);
  while (keyingi < natijalar.length && x >= natijalar[keyingi].x) {
    const n = natijalar[keyingi];
    const belgi = qatorlar[keyingi].querySelector('.xulosa')!;
    belgi.toggleAttribute('data-otdi', n.otdi);
    belgi.textContent = n.otdi ? 'Cleared' : masofa(n.farq);
    keyingi++;
  }
}
// Kichik ekranda tugma pastda qolishi mumkin. Imkon bo‘lsa ikkala qismni ham ko‘rsatamiz.
function sahnaniKorsat() {
  const lab = ol('.laboratoriya');
  const hudud = lab.getBoundingClientRect().height <= window.innerHeight ? lab : ol('.simulyator');
  hudud.scrollIntoView({ block: 'nearest', behavior: 'instant' });
}
const saqla = () => {
  try {
    if (!sinov?.faol) localStorage.setItem(KALIT, JSON.stringify(holat));
    if (sinov) localStorage.setItem(SINOV_KALITI, JSON.stringify(sinov));
  } catch {
    /* Mashq shu oynada davom etadi. */
  }
};
const masofa = (n: number) => (n === 0 ? 'On target' : Math.abs(n) + (n > 0 ? ' high' : ' low'));

function yangila() {
  const { formula, bosqich, iz } = holat;
  const topshiriq = topshiriqlar[bosqich];
  const oxirgi = bosqich === topshiriqlar.length - 1;
  const yutuq = tugadi();
  const bahs = sinov?.faol ? sinov : undefined;
  const natija = !!bahs && !!iz;
  const parvoz = vaqt !== null;
  ol('#nom').textContent = bahs ? 'One-shot challenge' : topshiriq.nom;
  ol('.bosqich div').hidden = !!bahs;
  ol('.maqsad').textContent = bahs
    ? 'One launch. Use the ring coordinates to find the equation.'
    : 'Fly through the center of all three rings in one launch.';
  ol('#qadam').textContent = bahs
    ? parvoz
      ? 'In flight'
      : !bahs.jami
        ? 'First flight'
        : `Solved ${bahs.yutuq} of ${bahs.jami}`
    : `Mission ${bosqich + 1} of ${topshiriqlar.length}`;
  document.querySelectorAll('.bosqich i').forEach((el, i) => el.classList.toggle('faol', i <= bosqich));
  qaytar.hidden = !!bahs;
  ol('.parametrlar').hidden = natija || (oxirgi && yutuq);
  ol('#yechim').hidden = !natija;
  if (bahs && natija) {
    const { tenglama, joy, egri, tepa } = yechim(bahs.nishon);
    ol('#aniq').textContent = tenglama;
    ol('#joy').textContent = joy;
    ol('#egri').textContent = egri;
    ol('#tepa').textContent = tepa;
  }
  parametrlar.forEach((p, i) => {
    const v = son(formula[p]);
    slayder[i].value = String(formula[p]);
    slayder[i].disabled = parvoz || yutuq || natija;
    ol(`[data-qiymat="${p}"]`).textContent = v;
    if (ol('#' + p).textContent !== v) ol('#' + p).textContent = v;
  });
  const tetik = halqalar(bahs?.nishon ?? bosqich, iz ?? formula);
  const hisobot = tetik.map(({ x, y, farq, otdi }, i) => {
    const qator = qatorlar[i];
    qator.querySelector('b')!.textContent = `(${x}, ${y})`;
    const belgi = qator.querySelector('.xulosa')!;
    belgi.toggleAttribute('data-otdi', !parvoz && otdi && (!!iz || !bosqich));
    belgi.textContent = parvoz
      ? 'In flight'
      : yutuq
        ? 'Cleared'
        : iz
          ? natija
            ? otdi
              ? 'Cleared'
              : masofa(farq)
            : 'Last · ' + masofa(farq)
          : bosqich === 0
            ? masofa(farq)
            : 'Target';
    return `Ring ${i + 1} ${masofa(farq).toLowerCase()}`;
  });
  let yordam = topshiriq.yordam;
  if (parvoz) yordam = 'In flight…';
  else if (bahs) {
    yordam = !natija
      ? 'Look for two rings at the same height. The peak lies halfway between them.'
      : yutuq
        ? 'Perfect flight! Your equation matches the target.'
        : `${tetik.filter((n) => n.otdi).length} of 3 rings cleared. Your path is dotted. The solid line shows the solution.`;
  } else if (yutuq)
    yordam = (oxirgi ? 'All missions complete! ' : 'All three rings cleared! ') + topshiriq.saboq;
  else if (iz) yordam = izoh(bosqich, iz);
  else if (!bosqich && tetik.every((n) => n.otdi))
    yordam = 'All three rings line up. Launch to test your equation.';
  else if (!bosqich && (formula.a !== -0.5 || formula.h !== 4))
    yordam = 'Keep the peak over x = 4. The side rings are 2 units below the middle one.';
  if (iz && !yutuq && !parvoz && parametrlar.some((p) => formula[p] !== iz[p])) {
    yordam =
      bosqich === 2
        ? 'The dotted line is your last flight. Launch to test the new equation.'
        : 'The dots mark your last flight. The white dashes show the new path.';
    if (!bosqich && halqalar(bosqich, formula).every((n) => n.otdi))
      yordam = 'All three rings line up now. Launch to test your new equation.';
  }
  const status = ol('#yordam');
  if (status.firstChild?.textContent !== yordam) {
    status.textContent = yordam;
    if (iz && !parvoz && !yutuq) {
      const matn = document.createElement('span');
      matn.className = 'faqat-ovoz';
      matn.textContent = ' ' + hisobot.join('. ');
      status.append(matn);
    }
  }
  sinovTugma.hidden = !bahs && !(oxirgi && yutuq);
  sinovTugma.disabled = parvoz;
  sinovTugma.textContent = bahs
    ? 'Back to missions'
    : sinov && !sinov.yakun
      ? 'Resume one-shot challenge'
      : 'One-shot challenge';
  qaytar.disabled = parvoz;
  uchir.disabled = false;
  uchir.setAttribute('aria-disabled', String(parvoz));
  ol('#uchir span').textContent = parvoz
    ? 'Flying…'
    : natija
      ? 'Next challenge'
      : yutuq
        ? oxirgi
          ? 'Fly again'
          : 'Next mission'
        : 'Launch';
  chiz();
}
function ozgartir(qiymat: Partial<Formula>) {
  if (vaqt !== null || tugadi() || (sinov?.faol && sinov.yakun)) return;
  for (const p of parametrlar) {
    const { min, max } = oraliq[p];
    holat.formula[p] = Math.min(max, Math.max(min, qiymat[p] ?? holat.formula[p]));
  }
  yangila();
  saqla();
}
slayder.forEach((el, i) => {
  el.addEventListener('input', () => ozgartir({ [parametrlar[i]]: el.valueAsNumber }));
});
choqqi.addEventListener('pointerdown', (e) => {
  if (!e.isPrimary || e.button !== 0) return;
  choqqi.setPointerCapture(e.pointerId);
  ushlash = { id: e.pointerId, x: e.clientX, y: e.clientY, h: holat.formula.h, k: holat.formula.k };
});
choqqi.addEventListener('pointermove', (e) => {
  if (!ushlash || ushlash.id !== e.pointerId) return;
  const farq = ekran.nisbiy(e.clientX - ushlash.x, e.clientY - ushlash.y);
  const h = ushlash.h + farq.h,
    k = ushlash.k + farq.k;
  if (h !== holat.formula.h || k !== holat.formula.k) ozgartir({ h, k });
});
choqqi.addEventListener('lostpointercapture', () => {
  ushlash = null;
});
choqqi.addEventListener('keydown', (e) => {
  const { h, k } = holat.formula;
  const qadam: Record<string, Partial<Formula>> = {
    ArrowUp: { k: k + 1 },
    ArrowDown: { k: k - 1 },
    ArrowRight: { h: h + 1 },
    ArrowLeft: { h: h - 1 },
  };
  if (qadam[e.key]) {
    e.preventDefault();
    ozgartir(qadam[e.key]);
  }
});
function almash(bosqich: number) {
  dars = holat = yangi(bosqich);
  boshla();
}
function sinovBoshla() {
  sinov = keyingiSinov(sinov);
  holat = sinovHolati(sinov);
  boshla();
}
sinovTugma.addEventListener('click', () => {
  if (vaqt !== null) return;
  if (!sinov?.faol) return sinovBoshla();
  sinov.faol = false;
  holat = dars;
  boshla();
});
function boshla() {
  yangila();
  saqla();
  (tugadi() ? sinovTugma : choqqi.hidden ? slayder[0] : choqqi).focus({ preventScroll: true });
  if (ol('.sarlavha').getBoundingClientRect().top < 0)
    ol('.sarlavha').scrollIntoView({ block: 'start', behavior: 'instant' });
}
qaytar.addEventListener('click', () => {
  if (!sinov?.faol) almash(holat.bosqich);
});
uchir.addEventListener('click', () => {
  if (vaqt !== null) return;
  ushlash = null;
  if (sinov?.faol) {
    if (sinov.yakun) return sinovBoshla();
    sinov = qayd(sinov);
    saqla();
  }
  if (tugadi()) return almash((holat.bosqich + 1) % topshiriqlar.length);
  // Astro yig‘ilgan CSSda 200ms qiymatini .2s ko‘rinishiga qisqartiradi.
  const birlik = getComputedStyle(canvas).getPropertyValue('--duration-base').trim();
  const qadam = parseFloat(birlik) * (birlik.endsWith('ms') ? 1 : 1000);
  const davom = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : qadam * 8;
  const bosh = performance.now();
  function parvoz(t: number) {
    if (t - bosh < davom) {
      vaqt = Math.max(0, (t - bosh) / davom);
      chiz();
      requestAnimationFrame(parvoz);
    } else {
      vaqt = null;
      holat.iz = { ...holat.formula };
      yangila();
      saqla();
    }
  }
  keyingi = 0;
  vaqt = 0;
  yangila();
  sahnaniKorsat();
  requestAnimationFrame(parvoz);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.repeat && e.target === uchir) {
    e.preventDefault();
    return;
  }
  if (e.key !== 'Enter' || e.repeat || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.target === document.body || e.target instanceof HTMLInputElement || e.target === choqqi) {
    e.preventDefault();
    uchir.focus({ preventScroll: true });
    uchir.click();
  }
});
const olcham = () => {
  ekran.olcham();
  chiz();
};
new ResizeObserver(olcham).observe(canvas);
document.fonts.ready.then(olcham);
ekran.olcham();
yangila();
