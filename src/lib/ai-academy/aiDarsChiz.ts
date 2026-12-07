// AI Academy darsi: brauzerdagi boshqaruv (AiDars.astro chaqiradi). 1-qadam (tanishtiruv) server HTML'ida,
// qolgan qadamlar shu yerda JSON'dan chiziladi: keyin pullik dars RPC javobi ham shu kod bilan chiziladi (3-bosqich).
// Matn faqat textContent bilan qo'yiladi (innerHTML yo'q). Xatti-harakat: tasdiqlangan 1-bosqich spetsifikatsiyasi
// (docs/ai-academy-reja.md, docs/interaktiv-dars-standarti.md 10-bo'lim).
import { darsId, tanishtiruvmi, type AiDars, type AiDarsYoki, type Qadam, type TanlovQadam, type PromptMashqQadam, type LoyihaQadam } from './darsSxema.ts';
import { pullikDarsniYukla } from './aiDarsApi.ts';
import { promptniTekshir, hammasiBajarildi, sozSoni, STANDART_MIN_SOZ } from './promptTekshir.ts';
import {
  PROGRESS_KALIT, progressniTozala, qadamniBajar, xatoniQayd, joyniYoz, darsniTugat, jamiXp, qadamXp, XP, type AiProgress,
} from './progress.ts';
import { seriyaUzunligi, toshkentKun } from './seriya.ts';
import { holatOqi, holatYoz } from '../holat.ts';
import { kirganFoydalanuvchi } from '../hisobHolat.ts';
import { hisobniUla } from '../holatHisob.ts';
import { hisobYoli } from '../hisobYol.ts';

type Darvoza = 'yoq' | 'kirish' | 'obuna';

const AI_HAVOLALAR = [
  ['ChatGPT', 'https://chatgpt.com/'],
  ['Claude', 'https://claude.ai/new'],
  ['Gemini', 'https://gemini.google.com/app'],
] as const;

function el<K extends keyof HTMLElementTagNameMap>(teg: K, sinf?: string, matn?: string): HTMLElementTagNameMap[K] {
  const e = document.createElement(teg);
  if (sinf) e.className = sinf;
  if (matn !== undefined) e.textContent = matn;
  return e;
}

export function aiDarsniBoshla(ildiz: HTMLElement) {
  const manba = ildiz.querySelector<HTMLScriptElement>('script[data-ai-dars]');
  if (!manba) return;
  const sahifaDars = JSON.parse(manba.textContent ?? '{}') as AiDarsYoki;
  // Pullik darsda sahifada faqat tanishtiruv: to'liq dars serverdan kelgach almashtiriladi
  let dars = sahifaDars as AiDars;
  const id = darsId(dars);
  let n = tanishtiruvmi(sahifaDars) ? sahifaDars.qadamSoni : sahifaDars.qadamlar.length;

  const $ = <T extends HTMLElement>(s: string) => ildiz.querySelector(s) as T;
  const qadamlarJoy = $<HTMLElement>('[data-qadamlar]');
  const nav = $<HTMLElement>('[data-nav]');
  const orqaga = $<HTMLButtonElement>('[data-orqaga]');
  const keyingi = $<HTMLButtonElement>('[data-keyingi]');
  const shart = $<HTMLElement>('[data-shart]');
  const xulosa = $<HTMLElement>('[data-xulosa]');
  const darvoza = $<HTMLElement>('[data-darvoza]');
  const kirishHavola = $<HTMLAnchorElement>('[data-kirish-havola]');
  const korsatkich = $<HTMLProgressElement>('[data-korsatkich]');
  const korsatkichMatn = $<HTMLElement>('[data-korsatkich-matn]');
  const xpMatn = $<HTMLElement>('[data-xp]');
  const seriyaMatn = $<HTMLElement>('[data-seriya]');
  const elon = $<HTMLElement>('[data-elon]');
  const saqlashXato = $<HTMLElement>('[data-saqlash-xato]');

  // Dev'da sinov uchun: ?mock=kirgan | kirmagan | obunasiz (prod build'da e'tiborsiz)
  const mock = import.meta.env.DEV ? new URLSearchParams(location.search).get('mock') : null;
  const kirgan = mock === 'kirgan' || mock === 'obunasiz' ? true : mock === 'kirmagan' ? false : kirganFoydalanuvchi() !== null;
  // 1-bosqichda pullik dars yo'q; obuna tekshiruvi 3-bosqichda RPC (ai_dars_ol) bilan keladi
  // Pullik darsda obunani server tekshiradi (ai_dars_ol); bepul darsda ?mock=obunasiz faqat darvozani ko'rish uchun
  const holat: Darvoza = !kirgan ? 'kirish' : (dars.bepul && mock === 'obunasiz') ? 'obuna' : 'yoq';

  const oqi = (): AiProgress => progressniTozala(holatOqi(PROGRESS_KALIT, null));
  const yoz = (p: AiProgress) => {
    const ok = holatYoz(PROGRESS_KALIT, p);
    saqlashXato.hidden = ok;
  };
  const ozgartir = (f: (p: AiProgress) => AiProgress) => { const p = f(oqi()); yoz(p); return p; };

  function statChiz(p = oqi()) {
    xpMatn.textContent = String(jamiXp(p));
    const s = seriyaUzunligi(p.kunlar, toshkentKun());
    seriyaMatn.textContent = `${s} kun`;
  }
  const ayt = (m: string) => { elon.textContent = ''; window.setTimeout(() => { elon.textContent = m; }, 50); };

  // ---------- qadamlarni chizish ----------
  const bolimlar: HTMLElement[] = [$<HTMLElement>('[data-qadam="0"]')];
  let tayyor: boolean[] = [];
  function tayyorniHisobla() {
    const bajarilganlar = new Set(oqi().darslar[id]?.bajarilgan ?? []);
    tayyor = dars.qadamlar.map((q) => q.tur === 'matn' || q.tur === 'misol' || bajarilganlar.has(q.id));
  }

  function qadamQobiq(q: Qadam, i: number) {
    const s = el('section', 'ai-qadam');
    s.dataset.qadam = String(i);
    s.hidden = true;
    s.setAttribute('aria-labelledby', `qadam-${q.id}`);
    s.append(el('p', 'qadam-raqam', `Qadam ${i + 1} / ${n}`));
    const h = el('h2', 'qadam-sarlavha', q.sarlavha);
    h.id = `qadam-${q.id}`;
    h.tabIndex = -1;
    s.append(h);
    return s;
  }

  function tanlovChiz(s: HTMLElement, q: TanlovQadam, i: number) {
    const savol = el('p', 'tanlov-savol', q.savol);
    savol.id = `savol-${q.id}`;
    const guruh = el('div', 'tanlov-variantlar');
    guruh.setAttribute('role', 'group');
    guruh.setAttribute('aria-labelledby', savol.id);
    const natija = el('p', 'tanlov-natija');
    natija.setAttribute('role', 'status');
    const izoh = el('p', 'tanlov-izoh', q.izoh);
    izoh.hidden = true;
    const tugmalar = q.variantlar.map((v, j) => {
      const b = el('button', 'variant', v);
      b.type = 'button';
      b.addEventListener('click', () => {
        if (j === q.togri) {
          tugmalar.forEach((t) => { t.disabled = true; });
          b.classList.add('togri');
          natija.textContent = "To'g'ri.";
          izoh.hidden = false;
          tayyor[i] = true;
          navChiz();
        } else {
          b.disabled = true;
          b.classList.add('xato');
          natija.textContent = "Noto'g'ri. Yana urinib ko'ring.";
          ozgartir((p) => xatoniQayd(p, id, q.id, Date.now()));
        }
      });
      guruh.append(b);
      return b;
    });
    if (tayyor[i]) {
      tugmalar.forEach((t, j) => { t.disabled = true; if (j === q.togri) t.classList.add('togri'); });
      izoh.hidden = false;
    }
    s.append(savol, guruh, natija, izoh);
  }

  function royxatChiz(bandlar: string[], sarlavha: string, nom: string, ozgardi: (belgilangan: number) => void, oldin: boolean) {
    const fs = el('fieldset', 'tekshiruv');
    fs.append(el('legend', undefined, sarlavha));
    const qutilar = bandlar.map((b, j) => {
      const l = el('label', 'tekshiruv-band');
      const c = el('input');
      c.type = 'checkbox';
      c.name = `${nom}-${j}`;
      c.checked = oldin;
      c.addEventListener('change', () => ozgardi(qutilar.filter((x) => x.checked).length));
      l.append(c, el('span', undefined, b));
      fs.append(l);
      return c;
    });
    return fs;
  }

  function promptChiz(s: HTMLElement, q: PromptMashqQadam, i: number) {
    s.append(el('p', 'topshiriq', q.topshiriq));
    const maydonId = `prompt-${q.id}`;
    const yorliq = el('label', 'maydon-yorliq', 'Promptingiz');
    yorliq.htmlFor = maydonId;
    const maydon = el('textarea', 'prompt-maydon');
    maydon.id = maydonId;
    maydon.rows = 6;
    maydon.spellcheck = false;
    const sozlar = el('p', 'soz-soni');
    sozlar.id = `${maydonId}-soz`;
    maydon.setAttribute('aria-describedby', sozlar.id);
    if (q.qolip) {
      const qb = el('div', 'qolip');
      qb.append(el('p', 'qolip-yorliq', 'Qolip'), el('p', 'qolip-matn', q.qolip));
      const tq = el('button', 't-tugma t-tugma--ikkinchi', 'Qolipdan boshlash');
      tq.type = 'button';
      tq.addEventListener('click', () => { maydon.value = q.qolip!; maydon.focus(); tekshir(); });
      qb.append(tq);
      s.append(qb);
    }
    s.append(yorliq, maydon, sozlar);

    const qoidaH = el('h3', 'kichik-sarlavha', 'Avtomatik tekshiruv (taxminiy)');
    const qoidalar = el('ul', 'qoidalar');
    qoidalar.setAttribute('aria-live', 'polite');
    s.append(qoidaH, qoidalar);

    const amallar = el('div', 'amallar');
    const nusxa = el('button', 't-tugma', 'Nusxa olish');
    nusxa.type = 'button';
    const nusxaHolat = el('p', 'nusxa-holat');
    nusxaHolat.setAttribute('role', 'status');
    nusxa.addEventListener('click', async () => {
      if (!maydon.value.trim()) { nusxaHolat.textContent = 'Avval prompt yozing.'; return; }
      try {
        await navigator.clipboard.writeText(maydon.value);
        nusxaHolat.textContent = "Nusxa olindi. Endi AI'ga qo'ying.";
      } catch {
        maydon.select();
        nusxaHolat.textContent = "Nusxa olinmadi. Matn belgilandi: o'zingiz nusxalang.";
      }
    });
    amallar.append(nusxa);
    for (const [nom, url] of AI_HAVOLALAR) {
      const a = el('a', 'ai-havola', nom);
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.setAttribute('aria-label', `${nom}, yangi oynada ochiladi`);
      amallar.append(a);
    }
    s.append(amallar, nusxaHolat);

    let belgilangan = tayyor[i] ? q.tekshiruv.length : 0;
    let qoidaOk = false;
    s.append(royxatChiz(q.tekshiruv, 'AI javobini tekshiring', `t-${q.id}`, (k) => { belgilangan = k; yangila(); }, tayyor[i]));

    const oldinBajarilgan = tayyor[i];
    function yangila() {
      tayyor[i] = oldinBajarilgan || (qoidaOk && belgilangan > 0);
      navChiz();
    }
    function tekshir() {
      const min = q.minSoz ?? STANDART_MIN_SOZ;
      const r = promptniTekshir(maydon.value, q.qoidalar, min);
      sozlar.textContent = `So'zlar: ${sozSoni(maydon.value)}${q.qoidalar.includes('uzunlik') ? ` (kamida ${min})` : ''}`;
      qoidalar.replaceChildren(...r.map((x) => {
        const li = el('li', x.bajarildi ? 'bor' : 'yoq');
        li.append(el('span', 'qoida-belgi'), el('strong', undefined, `${x.nomi}:`), el('span', undefined, x.bajarildi ? 'bor' : `yo'q. ${x.maslahat}`));
        return li;
      }));
      qoidaOk = hammasiBajarildi(r);
      yangila();
    }
    let taymer: number | undefined;
    maydon.addEventListener('input', () => { window.clearTimeout(taymer); taymer = window.setTimeout(tekshir, 400); });
    tekshir();
  }

  function loyihaChiz(s: HTMLElement, q: LoyihaQadam, i: number) {
    s.append(el('p', 'topshiriq', q.topshiriq));
    const nat = el('p', 'natija');
    nat.append(el('strong', undefined, 'Natija: '), document.createTextNode(q.natija));
    s.append(nat);
    s.append(royxatChiz(q.tekshiruv, 'Bajarilganini belgilang', `l-${q.id}`, (k) => {
      tayyor[i] = k === q.tekshiruv.length;
      navChiz();
    }, tayyor[i]));
  }

  function qadamChiz(q: Qadam, i: number): HTMLElement {
    const s = qadamQobiq(q, i);
    switch (q.tur) {
      case 'matn': q.matn.forEach((m) => s.append(el('p', undefined, m))); break;
      case 'misol': {
        const blok = (yorliq: string, matn: string, sinf: string) => {
          const b = el('div', `misol ${sinf}`);
          b.append(el('p', 'misol-yorliq', yorliq), el('p', 'misol-matn', matn));
          return b;
        };
        s.append(blok('Zaif prompt', q.yomon, 'misol--zaif'), blok('Kuchli prompt', q.yaxshi, 'misol--kuchli'), el('p', 'misol-nega', q.nega));
        break;
      }
      case 'tanlov': tanlovChiz(s, q, i); break;
      case 'prompt-mashq': promptChiz(s, q, i); break;
      case 'loyiha': loyihaChiz(s, q, i); break;
    }
    return s;
  }

  // ---------- navigatsiya ----------
  let joriy = 0;
  let xulosada = false;

  const SHART: Record<Qadam['tur'], string> = {
    matn: '', misol: '',
    tanlov: "Davom etish uchun to'g'ri javobni toping.",
    'prompt-mashq': "Davom etish uchun: belgilangan hamma qoida bajarilsin va AI javobini kamida bitta band bo'yicha tekshiring.",
    loyiha: 'Davom etish uchun hamma bandni belgilang.',
  };

  function navChiz() {
    orqaga.disabled = joriy === 0 && !xulosada;
    keyingi.textContent = joriy === n - 1 ? 'Darsni tugatish' : 'Keyingi';
    keyingi.disabled = !tayyor[joriy];
    shart.textContent = tayyor[joriy] ? '' : SHART[dars.qadamlar[joriy].tur];
    shart.hidden = tayyor[joriy];
    korsatkich.max = n;
    korsatkich.value = xulosada ? n : joriy + 1;
    korsatkichMatn.textContent = xulosada ? `${n} / ${n}` : `${joriy + 1} / ${n}`;
  }

  function korsat(i: number, fokus = true) {
    xulosada = false;
    xulosa.hidden = true;
    nav.hidden = false;
    joriy = i;
    bolimlar.forEach((b, j) => { b.hidden = j !== i; });
    navChiz();
    if (fokus) {
      bolimlar[i].scrollIntoView({ block: 'start' });
      bolimlar[i].querySelector<HTMLElement>('h2')?.focus({ preventScroll: true });
    }
  }

  function xulosaniKorsat() {
    xulosada = true;
    bolimlar.forEach((b) => { b.hidden = true; });
    xulosa.hidden = false;
    navChiz();
    keyingi.disabled = true;
    nav.hidden = false;
    keyingi.hidden = true;
    xulosa.scrollIntoView({ block: 'start' });
    xulosa.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true });
  }

  orqaga.addEventListener('click', () => {
    keyingi.hidden = false;
    if (xulosada) korsat(n - 1);
    else if (joriy > 0) { korsat(joriy - 1); ozgartir((p) => joyniYoz(p, id, joriy, Date.now())); }
  });

  keyingi.addEventListener('click', () => {
    if (!tayyor[joriy]) return;
    const q = dars.qadamlar[joriy];
    const kun = toshkentKun();
    const t = Date.now();
    const oldin = oqi().darslar[id];
    const yangimi = !oldin?.bajarilgan.includes(q.id);
    const bonus = yangimi ? qadamXp(q.tur, !oldin?.xato.includes(q.id)) : 0;
    let p = ozgartir((x) => qadamniBajar(x, id, q, kun, t));
    if (joriy === n - 1) {
      const tugaganmi = p.darslar[id]?.tugadi;
      p = ozgartir((x) => darsniTugat(x, id, kun, t));
      const jami = bonus + (tugaganmi ? 0 : XP.dars);
      statChiz(p);
      xulosaniKorsat();
      if (jami) ayt(`Dars tugadi. +${jami} XP`);
    } else {
      korsat(joriy + 1);
      ozgartir((x) => joyniYoz(x, id, joriy, t));
      statChiz();
      if (bonus) ayt(`+${bonus} XP`);
    }
  });

  // ---------- boshlash ----------
  const yuklash = $<HTMLElement>('[data-yuklash]');
  const yuklashMatn = $<HTMLElement>('[data-yuklash-matn]');
  const qayta = $<HTMLButtonElement>('[data-qayta]');
  const xulosaRoyxat = $<HTMLUListElement>('[data-xulosa-royxat]');

  function darvozaniOch(h: Exclude<Darvoza, 'yoq'>) {
    darvoza.hidden = false;
    darvoza.dataset.holat = h;
    nav.hidden = true;
    kirishHavola.href = `${hisobYoli('kirish')}?keyin=${encodeURIComponent(location.pathname)}`;
  }

  statChiz();
  if (holat !== 'yoq') { darvozaniOch(holat); return; }
  darvoza.hidden = true;
  ildiz.dataset.kirgan = '';
  void hisobniUla().catch(() => { /* hisob ishlamasa progress brauzerda qoladi */ });

  if (!tanishtiruvmi(sahifaDars)) { ishgaTushir(); return; }
  const tanishtiruv = sahifaDars;

  async function yukla() {
    yuklash.hidden = false;
    qayta.hidden = true;
    yuklashMatn.textContent = 'Dars yuklanmoqda…';
    const r = await pullikDarsniYukla(tanishtiruv, mock);
    if (r.holat === 'ok') {
      yuklash.hidden = true;
      yuklashMatn.textContent = '';
      dars = r.dars;
      n = dars.qadamlar.length;
      xulosaRoyxat.replaceChildren(...dars.xulosa.map((x) => el('li', undefined, x)));
      ishgaTushir();
    } else if (r.holat === 'xato') {
      yuklashMatn.textContent = "Dars yuklanmadi. Internetni tekshirib, qayta urinib ko'ring.";
      qayta.hidden = false;
    } else {
      yuklash.hidden = true;
      darvozaniOch(r.holat);
    }
  }
  qayta.addEventListener('click', () => { void yukla(); });
  void yukla();

  // Qadamlarni chizish va boshlash (bepul darsda darhol, pullik darsda server javobidan keyin)
  function ishgaTushir() {
    tayyorniHisobla();
    dars.qadamlar.slice(1).forEach((q, j) => {
      const s = qadamChiz(q, j + 1);
      qadamlarJoy.append(s);
      bolimlar.push(s);
    });
    bolimlar[0].querySelector('.qadam-raqam')!.textContent = `Qadam 1 / ${n}`;
    korsat(Math.min(oqi().darslar[id]?.qadam ?? 0, n - 1), false);

    // Hisob sinxroni (user_state): boshqa qurilmadagi progress kelsa, foydalanuvchi hali harakat qilmagan bo'lsa joyiga o'tadi
    let harakat = false;
    ildiz.addEventListener('click', () => { harakat = true; }, { once: true, capture: true });
    addEventListener('tayanch:holat-yangilandi', (e) => {
      const k = (e as CustomEvent<{ kalitlar: string[] }>).detail?.kalitlar ?? [];
      if (!k.includes(PROGRESS_KALIT)) return;
      statChiz();
      if (!harakat) korsat(Math.min(oqi().darslar[id]?.qadam ?? 0, n - 1), false);
    });
  }
}
