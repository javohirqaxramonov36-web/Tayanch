// Mikro-harakatlar (2026-11-29, 21st.dev g'oyalari asosida, o'zimiz yozgan).
// DESIGN.md "Harakat": faqat transform va opacity, 150–200ms, DS tokenlari. Reduced motion'da
// tokenlar 0ms bo'ladi va global.css hamma animatsiyani o'chiradi: holat darhol almashadi.
// JS ishlamasa hech narsa o'zgarmaydi: sahifalar o'z statik ko'rinishida qoladi.

/** CSS'da hisoblangan transition davomiyligi 0 bo'lsa (reduced motion), transitionend kelmaydi. */
function davomiylikYoq(el: Element): boolean {
  const s = getComputedStyle(el);
  return s.transitionDuration.split(',').every((d) => parseFloat(d) === 0);
}

/* ---------------------------------------------------------------------------
   1. Silliq akkordeon. Foydalanuvchi <details> ni ochganda `data-ochildi` qo'yiladi va
   CSS ichki matnni opacity + kichik siljish bilan ko'rsatadi. Sahifa yuklanganda ochiq
   turgan <details> animatsiya qilinmaydi. Balandlik animatsiya qilinmaydi.
   --------------------------------------------------------------------------- */
export function akkordeonKuzat(): void {
  document.addEventListener('toggle', (e) => {
    const d = e.target;
    if (!(d instanceof HTMLDetailsElement)) return;
    if (d.open) d.dataset.ochildi = '';
    else delete d.dataset.ochildi;
  }, true);
}

/* ---------------------------------------------------------------------------
   2. Siljiydigan segment. `data-siljish` qo'yilgan guruhda tanlangan tugma
   (aria-selected="true" yoki aria-pressed="true") ostiga bitta "pill" chiziladi va u
   translate + scale bilan yangi tugmaga suriladi. Sahifa JS'i aria holatini o'zgartirsa
   bas: MutationObserver kuzatadi, sahifa kodiga tegilmaydi. Guruhga `data-siljish="tayyor"`
   faqat JS ishlaganda qo'yiladi; sahifa CSS'i shu holatda tanlangan tugma fonini olib tashlaydi.
   --------------------------------------------------------------------------- */
const TANLANGAN = '[aria-selected="true"], [aria-pressed="true"]';

export function segmentSiljish(guruh: HTMLElement): void {
  if (guruh.dataset.siljish === 'tayyor') return;
  const pill = document.createElement('span');
  pill.className = 'segment-pill';
  pill.setAttribute('aria-hidden', 'true');
  guruh.prepend(pill);
  guruh.dataset.siljish = 'tayyor';

  let oxirgi: HTMLElement | null = null;
  let kutish: (() => void) | null = null;

  const tanlangan = () => [...guruh.children].find((c): c is HTMLElement => c instanceof HTMLElement && c.matches(TANLANGAN)) ?? null;

  function qoy(b: HTMLElement) {
    pill.classList.add('segment-pill--sakra');
    pill.style.width = `${b.offsetWidth}px`;
    pill.style.height = `${b.offsetHeight}px`;
    pill.style.transform = `translate(${b.offsetLeft}px, ${b.offsetTop}px)`;
    pill.hidden = false;
    void pill.offsetWidth;
    pill.classList.remove('segment-pill--sakra');
  }

  function sur(b: HTMLElement) {
    if (kutish) { pill.removeEventListener('transitionend', kutish); kutish = null; }
    if (!oxirgi || davomiylikYoq(pill) || b.offsetWidth === 0) { qoy(b); oxirgi = b; return; }
    const w = parseFloat(pill.style.width) || b.offsetWidth;
    const h = parseFloat(pill.style.height) || b.offsetHeight;
    pill.style.transform = `translate(${b.offsetLeft}px, ${b.offsetTop}px) scale(${b.offsetWidth / w}, ${b.offsetHeight / h})`;
    // transitionend fon tabda yoki to'xtatilgan animatsiyada kelmasligi mumkin: zaxira taymer
    let taymer = 0;
    const yakun = () => {
      if (kutish !== yakun) return;
      kutish = null;
      clearTimeout(taymer);
      pill.removeEventListener('transitionend', yakun);
      qoy(b);
    };
    kutish = yakun;
    pill.addEventListener('transitionend', yakun, { once: true });
    taymer = window.setTimeout(yakun, (parseFloat(getComputedStyle(pill).transitionDuration) || 0) * 1000 + 80);
    oxirgi = b;
  }

  function yangila(animatsiya: boolean) {
    const b = tanlangan();
    if (!b) { pill.hidden = true; oxirgi = null; return; }
    if (animatsiya && b !== oxirgi) sur(b);
    else { qoy(b); oxirgi = b; }
  }

  yangila(false);
  new MutationObserver(() => yangila(true)).observe(guruh, {
    subtree: true, attributes: true, attributeFilter: ['aria-selected', 'aria-pressed'],
  });
  new ResizeObserver(() => yangila(false)).observe(guruh);
  document.fonts?.ready.then(() => yangila(false));
}

/* ---------------------------------------------------------------------------
   3. Raqam aylanishi. `raqamQoy(el, matn)` el ichiga yangi matnni yozadi: har raqam
   0–9 lentasi bo'lib, oldingi raqamdan yangisiga translateY bilan aylanadi. Ekran
   o'quvchi faqat yashirin matnni o'qiydi (aria-live bo'lsa o'zgarish e'lon qilinadi).
   Element hali ekranda ko'rinmagan bo'lsa, aylanish u ko'ringanda bir marta bo'ladi.
   --------------------------------------------------------------------------- */
const kutayotgan = new WeakMap<HTMLElement, () => void>();
let kuzatuvchi: IntersectionObserver | null = null;

function korinishKuzat(el: HTMLElement, ish: () => void) {
  if (!('IntersectionObserver' in window)) { ish(); return; }
  kuzatuvchi ??= new IntersectionObserver((yozuvlar) => {
    for (const y of yozuvlar) {
      if (!y.isIntersecting) continue;
      const t = y.target as HTMLElement;
      kuzatuvchi!.unobserve(t);
      const f = kutayotgan.get(t);
      kutayotgan.delete(t);
      f?.();
    }
  });
  kutayotgan.set(el, ish);
  kuzatuvchi.observe(el);
}

function korinadimi(el: HTMLElement): boolean {
  const r = el.getBoundingClientRect();
  return r.bottom > 0 && r.top < innerHeight && r.width > 0;
}

// Raqamning o'zigagina tegishli navbat: boshqa elementlar kuzatuvi saqlanadi.
const raqamKadrlari = new WeakMap<HTMLElement, number>();
function raqamNavbatiniBekor(el: HTMLElement): void {
  kutayotgan.delete(el);
  kuzatuvchi?.unobserve(el);
  const kadr = raqamKadrlari.get(el);
  if (kadr !== undefined) {
    cancelAnimationFrame(kadr);
    raqamKadrlari.delete(el);
  }
}

export function raqamQoy(el: HTMLElement, matn: string): void {
  // CSS animatsiyani o'chirsa, JS ham raqam lentasi va ko'rinishni kutishni yaratmasin.
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    raqamNavbatiniBekor(el);
    el.dataset.raqam = matn;
    if (el.childElementCount || el.textContent !== matn) el.textContent = matn;
    return;
  }
  const oldingi = el.dataset.raqam ?? '';
  if (oldingi === matn && el.querySelector('.raqam-korinish')) return;
  el.dataset.raqam = matn;
  raqamNavbatiniBekor(el);
  // Harfli matn ("below 2.5") oddiy qoladi: qatorga sinishi kerak, aylanish faqat son uchun
  if (/\p{L}/u.test(matn) || !/\d/.test(matn)) { el.textContent = matn; return; }

  const sr = document.createElement('span');
  sr.className = 'ekranda-yoq';
  sr.textContent = matn;
  const korinish = document.createElement('span');
  korinish.className = 'raqam-korinish';
  korinish.setAttribute('aria-hidden', 'true');

  // Oldingi raqamlar o'ngdan hisoblab mos keladi (12 → 123 da birlik birlikka)
  const eskiRaqamlar = [...oldingi].reverse();
  const lentalar: [HTMLElement, number][] = [];
  [...matn].forEach((belgi, i) => {
    if (!/\d/.test(belgi)) {
      const s = document.createElement('span');
      s.className = 'raqam-belgi';
      s.textContent = belgi;
      korinish.append(s);
      return;
    }
    const ust = document.createElement('span');
    ust.className = 'raqam-ust';
    const lenta = document.createElement('span');
    lenta.className = 'raqam-lenta';
    for (let d = 0; d <= 9; d++) {
      const c = document.createElement('span');
      c.textContent = String(d);
      lenta.append(c);
    }
    const eski = eskiRaqamlar[matn.length - 1 - i];
    const boshi = eski && /\d/.test(eski) ? Number(eski) : 0;
    lenta.style.transform = `translateY(-${boshi * 10}%)`;
    lenta.style.setProperty('--raqam-i', String(i));
    ust.append(lenta);
    korinish.append(ust);
    lentalar.push([lenta, Number(belgi)]);
  });

  el.replaceChildren(sr, korinish);
  const aylantir = () => {
    void korinish.offsetWidth;
    for (const [lenta, d] of lentalar) lenta.style.transform = `translateY(-${d * 10}%)`;
  };
  if (korinadimi(el)) {
    const kadr = requestAnimationFrame(() => {
      if (raqamKadrlari.get(el) !== kadr) return;
      raqamKadrlari.delete(el);
      aylantir();
    });
    raqamKadrlari.set(el, kadr);
  } else korinishKuzat(el, aylantir);
}

/* ---------------------------------------------------------------------------
   4. Radial progress (halqa). Belgilash: .halqa[role=progressbar] ichida svg .halqa-yoy
   (pathLength=100) va [data-halqa-son]. halqaQoy() yoy uzunligini darhol qo'yadi (chizish
   animatsiyasi yo'q), raqamni raqamQoy bilan aylantiradi. Birinchi marta ko'ringanda yoy
   rotate + opacity bilan joyiga tushadi (.halqa--kutish olib tashlanadi).
   --------------------------------------------------------------------------- */
export function halqaQoy(el: HTMLElement, son: number, jami: number, matn?: string): void {
  const ulush = jami > 0 ? Math.min(1, Math.max(0, son / jami)) : 0;
  el.querySelector('.halqa-yoy')?.setAttribute('stroke-dasharray', `${(ulush * 100).toFixed(2)} 100`);
  el.setAttribute('aria-valuenow', String(son));
  el.setAttribute('aria-valuemax', String(jami));
  if (matn) el.setAttribute('aria-valuetext', matn);
  const sonEl = el.querySelector<HTMLElement>('[data-halqa-son]');
  if (sonEl) raqamQoy(sonEl, String(son));
  if (el.classList.contains('halqa--kutish') && !el.dataset.halqaKuzat) {
    el.dataset.halqaKuzat = '';
    const ochil = () => requestAnimationFrame(() => el.classList.remove('halqa--kutish'));
    if (korinadimi(el)) ochil();
    else korinishKuzat(el, ochil);
  }
}

/** Hamma sahifada bir marta: BoshQism orqali ulanadi. */
export function mikroHarakatniBoshla(): void {
  akkordeonKuzat();
  const ishga = () => document.querySelectorAll<HTMLElement>('[data-siljish]').forEach(segmentSiljish);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ishga, { once: true });
  else ishga();
}
