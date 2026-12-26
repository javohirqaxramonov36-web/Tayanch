// Test screen controller: starts or restores an attempt, renders passages and questions,
// keeps the timer, the number panel, the single-tab lock and submits the attempt.
// State lives in memory; the repository (ombor.ts) is persistence only, so the test keeps
// working when localStorage is full or disabled.
import { IM } from '../../../../data/ielts/readingImtihonMatn.ts';
import { RM } from '../../../../data/ielts/readingMatn.ts';
import { ornatKeyingiQadam } from '../../../navigator/keyingiQadam.ts';
import { brauzerOmbori } from '../../../navigator/ombor.ts';
import { yol } from '../../../yol.ts';
import { ieltsMockRuxsati, ieltsMockXabari, ieltsMockYakunla } from '../../mockLimit.ts';
import { urinishOmbori } from '../ombor.ts';
import { QULF_KALIT, QULF_YURAK_MS, qulfBoshat, qulfEgasi, qulfOl } from '../qulf.ts';
import { savolKaliti, savolRaqamlari, type Guruh, type ReadingTest, type Savol } from '../sxema.ts';
import { elonDaqiqa, qolganMs, vaqtMatn } from '../taymer.ts';
import { savolTuri } from '../turlar/registr.ts';
import { qoch } from '../turlar/tur.ts';
import { avtoYakunKerak, TAVSIYA_MUDDAT_KUN, tavsiyaTanla, yakunla, yangiId, yangiUrinish, type FaolUrinish } from '../urinish.ts';
import { chizNatija } from './natija.ts';
import { passageHtml } from './tahlil.ts';
import { READING_YOL, yuklaTest } from './yollar.ts';

interface Joy {
  savol: Savol;
  guruh: Guruh;
  /** index of the passage the question belongs to */
  passage: number;
}

const KAM_VAQT_MS = 5 * 60_000;

export function ishgaTushirTest(): void {
  const topilgan = document.getElementById('rt');
  if (!topilgan) return;
  const ildiz = topilgan;
  const el = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;

  const holatEl = el('rt-holat');
  const xotiraOgoh = el('rt-ogoh-xotira');
  const tabOgoh = el('rt-ogoh-tab');
  const tabOgohMatn = el('rt-ogoh-tab-matn');
  const shuTabTugma = el<HTMLButtonElement>('rt-shu-tab');
  const natijaHavola = el<HTMLAnchorElement>('rt-natija-havola');
  const ish = el('rt-ish');
  const natijaOram = el('rt-natija');
  const elon = el('rt-elon');
  const vaqtOram = el('rt-vaqt-oram');
  const vaqtEl = el('rt-vaqt');
  const yakunTugma = el<HTMLButtonElement>('rt-yakunla');
  const hisob = el('rt-hisob');
  const aa = el<HTMLButtonElement>('rt-aa');
  const ogohMatn = el('rt-vaqt-ogoh');
  const part = el('rt-part');
  const partNomi = el('rt-part-nomi');
  const oldingi = el<HTMLButtonElement>('rt-oldingi');
  const keyingi = el<HTMLButtonElement>('rt-keyingi');
  const bayroq = el<HTMLButtonElement>('rt-belgila');
  const navDialog = el<HTMLDialogElement>('rt-nav-dialog');
  const javobsizga = el<HTMLButtonElement>('rt-yakun-javobsizga');
  const baribir = el<HTMLButtonElement>('rt-yakun-ha');
  const tablar = el('rt-tablar');
  const tabMatn = el<HTMLButtonElement>('rt-tab-matn');
  const tabSavol = el<HTMLButtonElement>('rt-tab-savollar');
  const matnPanel = el('rt-matn');
  const savolPanel = el('rt-savollar');
  const navTugma = el<HTMLButtonElement>('rt-nav-tugma');
  const navSon = el('rt-nav-son');
  const navIchi = el('rt-nav-ichi');
  const yakunDialog = el<HTMLDialogElement>('rt-yakun');

  const ombor = brauzerOmbori();
  const repo = urinishOmbori(ombor);
  // One id per page load: a reloaded or duplicated tab is a different tab.
  const tabId = yangiId();
  const telefon = window.matchMedia('(max-width: 1023px)');
  const kamHarakat = window.matchMedia('(prefers-reduced-motion: reduce)');

  let test: ReadingTest;
  let faol: FaolUrinish;
  const joylar = new Map<string, Joy>();
  const raqamKalit = new Map<number, string>();
  let passage = 0;
  let joriy = 1;
  let raqamlar: number[] = [];
  let javobsizlar: number[] = [];
  let belgilanganlar: number[] = [];
  const skroll = new Map<HTMLElement, number>();
  let tab: 'matn' | 'savollar' = 'matn';
  /** another tab owns the attempt: this one is read-only */
  let passiv = false;
  let tugadi = false;
  /** false when the attempt never reached localStorage: cross-tab checks would be meaningless */
  let saqlanadi = true;
  let oldingiMs: number | null = null;
  let soat: number | undefined;
  let oxirgiYurak = 0;

  // ---------- Messages ----------

  function holatXabar(matn: string, turi: 'yoq' | 'boshlash' | 'qayta' = 'yoq'): void {
    const qayta = turi === 'qayta'
      ? `<button type="button" class="t-tugma ielts-tugma--urgu" data-qayta>${IM.qaytaUrin}</button>`
      : '';
    const katalog = turi === 'yoq' ? '' : `<a class="t-tugma ${turi === 'qayta' ? 't-tugma--ikkinchi' : 'ielts-tugma--urgu'}" href="${qoch(yol(READING_YOL.boshlash))}">${IM.boshlashSahifasi}</a>`;
    holatEl.innerHTML = `<p>${qoch(matn)}</p>${qayta}${katalog}`;
    holatEl.hidden = false;
    ish.hidden = true;
    holatEl.querySelector('[data-qayta]')?.addEventListener('click', () => location.reload());
  }

  function ruxsatXabari(r: Parameters<typeof ieltsMockXabari>[2]): void {
    ieltsMockXabari(holatEl, 'reading', r, 't-tugma ielts-tugma--urgu');
    const katalog = document.createElement('a');
    katalog.className = 't-tugma t-tugma--ikkinchi';
    katalog.href = yol(READING_YOL.boshlash);
    katalog.textContent = IM.boshlashSahifasi;
    holatEl.append(katalog);
    if (r.status === 'error') {
      const qayta = document.createElement('button');
      qayta.type = 'button';
      qayta.className = 't-tugma t-tugma--ikkinchi';
      qayta.lang = 'uz';
      qayta.textContent = 'Qayta urinish';
      qayta.addEventListener('click', () => location.reload());
      holatEl.append(qayta);
    }
    ish.hidden = true;
  }

  /** Screen-reader announcement. Cleared first so the same text can be announced twice. */
  function elonQil(matn: string): void {
    elon.textContent = '';
    window.setTimeout(() => {
      elon.textContent = matn;
    }, 50);
  }

  function xotiraOgohlantir(): void {
    if (!xotiraOgoh.hidden) return;
    xotiraOgoh.innerHTML = `<p>${qoch(IM.xotiraYoq)}</p>`;
    xotiraOgoh.hidden = false;
  }

  function tabXabar(matn: string | null, amal: 'ol' | 'natija' | 'yoq' = 'yoq'): void {
    tabOgoh.hidden = matn === null;
    tabOgohMatn.textContent = matn ?? '';
    shuTabTugma.hidden = amal !== 'ol';
    natijaHavola.hidden = amal !== 'natija';
  }

  // ---------- Persistence and the single-tab lock ----------

  function saqla(): void {
    if (!repo.saqlaFaol(faol)) {
      saqlanadi = false;
      xotiraOgohlantir();
    }
  }

  function qulf(): 'bosh' | 'meniki' | 'boshqa' {
    return qulfEgasi(ombor.oqi(QULF_KALIT), tabId, Date.now());
  }

  function passivQil(): void {
    if (passiv || tugadi) return;
    passiv = true;
    if (yakunDialog.open) yakunDialog.close();
    if (navDialog.open) navDialog.close();
    ish.toggleAttribute('inert', true);
    yakunTugma.disabled = true;
    tabXabar(`${IM.boshqaTab} ${IM.faqatOqish}`, 'ol');
  }

  /** The attempt was submitted in another tab: nothing more can be done here. */
  function boshqaTabdaYakun(): void {
    if (tugadi) return;
    tugadi = true;
    window.clearInterval(soat);
    if (yakunDialog.open) yakunDialog.close();
    if (navDialog.open) navDialog.close();
    ish.toggleAttribute('inert', true);
    yakunTugma.hidden = true;
    hisob.hidden = true;
    aa.hidden = true;
    const bor = repo.topUrinish(faol.id) !== null;
    natijaHavola.href = bor ? `${yol(READING_YOL.natija)}?urinish=${encodeURIComponent(faol.id)}` : yol(READING_YOL.boshlash);
    natijaHavola.textContent = bor ? IM.natijagaOt : IM.boshlashSahifasi;
    tabXabar(IM.boshqaTabdaYakun, 'natija');
  }

  /** Heartbeat and cross-tab check: runs every two seconds and on storage / visibility events. */
  function tekshirHolat(): void {
    if (tugadi || !saqlanadi) return;
    const saqlangan = repo.faol();
    if (!saqlangan || saqlangan.id !== faol.id) {
      boshqaTabdaYakun();
      return;
    }
    if (passiv) return;
    if (qulf() === 'boshqa') passivQil();
    else qulfOl(ombor, tabId, Date.now());
  }

  /** True when this tab may change the attempt. */
  function yozishMumkin(): boolean {
    if (tugadi || passiv) return false;
    if (saqlanadi && qulf() === 'boshqa') {
      passivQil();
      return false;
    }
    return true;
  }

  /** "Continue in this tab": reload the attempt from storage and take the lock. */
  function shuTabdaDavom(): void {
    const saqlangan = repo.faol();
    if (!saqlangan || saqlangan.id !== faol.id) {
      boshqaTabdaYakun();
      return;
    }
    faol = saqlangan;
    qulfOl(ombor, tabId, Date.now());
    passiv = false;
    ish.removeAttribute('inert');
    yakunTugma.disabled = false;
    tabXabar(null);
    joriyniTikla();
    chizPassage();
    savolgaOt(joriy);
  }

  // ---------- Rendering ----------

  function savolHtml(s: Savol, g: Guruh): string {
    const kalit = savolKaliti(s);
    const yorliq = savolRaqamlari(s).join('–');
    const matnId = `s-${kalit}-matn`;
    return `<div class="savol" id="savol-${qoch(kalit)}">
<div class="savol-bosh"><span class="savol-raqam" aria-hidden="true">${qoch(yorliq)}</span>
<p class="savol-matn" id="${qoch(matnId)}" lang="en"><span class="ekranda-yoq">${qoch(RM.savolNomi(yorliq))} </span>${qoch(s.prompt)}</p>
<span class="rt-savol-belgi" data-savol-belgi hidden>${IM.belgilangan}</span></div>
${savolTuri(g.type).render({ savol: s, guruh: g, javob: faol.answers[kalit], matnId, til: 'en' })}
</div>`;
  }

  function chizPassage(): void {
    const p = test.passages[passage];
    const partRaqamlar = p.groups.flatMap((g) => g.questions.flatMap(savolRaqamlari));
    const oraliq = partRaqamlar.length > 1 ? `${partRaqamlar[0]}–${partRaqamlar.at(-1)}` : String(partRaqamlar[0]);
    partNomi.textContent = `Part ${passage + 1}`;
    part.textContent = `Read the passage and answer questions ${oraliq}.`;
    el('if-ustki').textContent = `Reading · Part ${passage + 1}`;
    tabSavol.textContent = `${IM.tabSavollar} ${oraliq}`;
    matnPanel.innerHTML = passageHtml(p);
    skroll.clear();
    matnPanel.scrollTop = 0;

    const guruhlar = p.groups
      .map((g) => {
        const raqamlar = g.questions.flatMap(savolRaqamlari);
        const oraliq = raqamlar.length > 1 ? `${raqamlar[0]}–${raqamlar[raqamlar.length - 1]}` : String(raqamlar[0]);
        const sarlavhalar =
          g.type === 'matching-headings' && g.headings
            ? `<ul class="rt-sarlavhalar" lang="en" aria-label="${qoch(RM.sarlavhalarRoyxati)}">${g.headings
                .map((h) => `<li><b>${qoch(h.id)}</b><span>${qoch(h.text)}</span></li>`)
                .join('')}</ul>`
            : '';
        return `<section class="rt-guruh"><h3 lang="en">${qoch(RM.guruhNomi(oraliq, raqamlar.length > 1))}</h3><p class="rt-korsatma" lang="en">${qoch(g.instructions)}</p>${sarlavhalar}${g.questions
          .map((s) => savolHtml(s, g))
          .join('')}</section>`;
      })
      .join('');
    savolPanel.innerHTML = `<div class="rt-savol-ichi">${guruhlar}</div>`;
    savolPanel.scrollTop = 0;
    yangilaNav();
  }

  function quriNav(): void {
    const guruhlar = test.passages
      .map((p, i) => {
        const raqamlar = p.groups.flatMap((g) => g.questions.flatMap(savolRaqamlari));
        return `<div class="rt-nav-guruh" data-nav-passage="${i}">
          <span id="rt-nav-p${i}">Part ${i + 1}</span>
          <button type="button" class="rt-nav-part-button" data-part-raqam="${raqamlar[0]}">Part ${i + 1} <span></span></button>
          <ol aria-labelledby="rt-nav-p${i}">${raqamlar
          .map((n) => `<li><button type="button" class="rt-raqam" data-raqam="${n}">${n}</button></li>`)
          .join('')}</ol></div>`;
      })
      .join('');
    navIchi.innerHTML = guruhlar;
  }

  /** Updates controls in place so the focused option or navigator button stays mounted. */
  function yangilaNav(): void {
    javobsizlar = [];
    belgilanganlar = [];
    for (const [kalit, joy] of joylar) {
      const berilgan = savolTuri(joy.guruh.type).berilgan(joy.savol, faol.answers[kalit]);
      const belgili = faol.flags.includes(kalit);
      const blok = document.getElementById(`savol-${kalit}`);
      const joyRaqamlari = savolRaqamlari(joy.savol);
      blok?.classList.toggle('joriy', joyRaqamlari.includes(joriy));
      const belgi = blok?.querySelector<HTMLElement>('[data-savol-belgi]');
      if (belgi) belgi.hidden = !belgili;
      joyRaqamlari.forEach((n, i) => {
        const bor = berilgan[i] === true;
        if (!bor) javobsizlar.push(n);
        if (belgili) belgilanganlar.push(n);
        const tugma = navIchi.querySelector<HTMLElement>(`[data-raqam="${n}"]`);
        if (!tugma) return;
        tugma.classList.toggle('berilgan', bor);
        tugma.classList.toggle('belgi', belgili);
        if (n === joriy) tugma.setAttribute('aria-current', 'step');
        else tugma.removeAttribute('aria-current');
        const holatlar = [n === joriy ? IM.joriy : '', bor ? IM.javobBerilgan : IM.javobsiz, belgili ? IM.belgilangan : ''];
        tugma.setAttribute('aria-label', [IM.savol(n), ...holatlar.filter(Boolean)].join(', '));
      });
    }
    hisob.textContent = `${IM.javobBerilgan}: ${raqamlar.length - javobsizlar.length} / ${raqamlar.length}`;
    navSon.textContent = `${IM.savol(joriy)} / ${raqamlar.length}`;
    navIchi.querySelectorAll<HTMLElement>('[data-nav-passage]').forEach((g) => {
      g.classList.toggle('joriy', Number(g.dataset.navPassage) === passage);
      const tugmalar = g.querySelectorAll('[data-raqam]');
      const qismHisobi = g.querySelector('.rt-nav-part-button span');
      if (qismHisobi) qismHisobi.textContent = `${g.querySelectorAll('.rt-raqam.berilgan').length} of ${tugmalar.length}`;
    });
    if (!telefon.matches) {
      const tugma = navIchi.querySelector<HTMLElement>('[aria-current="step"]');
      tugma?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
    oldingi.disabled = joriy === raqamlar[0];
    keyingi.disabled = joriy === raqamlar.at(-1);
    const belgili = faol.flags.includes(raqamKalit.get(joriy) ?? '');
    bayroq.setAttribute('aria-pressed', String(belgili));
    bayroq.setAttribute('aria-label', belgili ? IM.belginiOl : IM.belgi);
    el('rt-belgi-matn').textContent = belgili ? IM.belginiOl : IM.belgi;
  }

  /** Phone: one panel at a time behind Passage / Questions tabs. Desktop: both panels. */
  function yangilaKorinish(): void {
    const tel = telefon.matches;
    const juftlar: [HTMLButtonElement, HTMLElement, 'matn' | 'savollar', string][] = [
      [tabMatn, matnPanel, 'matn', IM.tabMatn],
      [tabSavol, savolPanel, 'savollar', IM.tabSavollar],
    ];
    for (const [tugma, panel, nom, yorliq] of juftlar) {
      const tanlangan = tab === nom;
      tugma.setAttribute('aria-selected', String(tanlangan));
      tugma.tabIndex = tanlangan ? 0 : -1;
      const yashirin = tel && !tanlangan;
      if (!panel.hidden && yashirin) skroll.set(panel, panel.scrollTop);
      const tikla = panel.hidden && !yashirin;
      panel.hidden = yashirin;
      panel.tabIndex = yashirin ? -1 : 0;
      if (tikla) panel.scrollTop = skroll.get(panel) ?? 0;
      if (tel) {
        panel.setAttribute('role', 'tabpanel');
        panel.setAttribute('aria-labelledby', tugma.id);
        panel.removeAttribute('aria-label');
      } else {
        panel.setAttribute('role', 'region');
        panel.setAttribute('aria-label', yorliq);
        panel.removeAttribute('aria-labelledby');
      }
    }
  }

  function navJoyla(): void {
    if (navDialog.open) navDialog.close();
    const joy = el(telefon.matches ? 'rt-nav-dialog-joy' : 'rt-nav-joy');
    if (navIchi.parentElement !== joy) joy.append(navIchi);
    if (telefon.matches) navTugma.after(bayroq);
    else oldingi.before(bayroq);
  }

  function joriyniTikla(): void {
    const saqlangan = faol.currentQuestion;
    joriy = saqlangan !== undefined && raqamKalit.has(saqlangan) ? saqlangan : raqamlar[0];
    passage = joylar.get(raqamKalit.get(joriy)!)!.passage;
  }

  function joriyQoy(n: number): void {
    if (n === joriy) return;
    joriy = n;
    if (yozishMumkin()) {
      faol.currentQuestion = n;
      saqla();
    }
    yangilaNav();
  }

  // ---------- Answers and flags ----------

  function javobQoy(kalit: string, xom: unknown): void {
    const joy = joylar.get(kalit);
    if (!joy || !yozishMumkin()) return;
    if (avtoYakunKerak(faol, Date.now())) {
      yakun(true);
      return;
    }
    const javob = savolTuri(joy.guruh.type).normalize(xom, joy.savol, joy.guruh);
    if (javob === undefined) delete faol.answers[kalit];
    else faol.answers[kalit] = javob;
    saqla();
    yangilaNav();
  }

  function belgiAlmashtir(): void {
    const kalit = raqamKalit.get(joriy);
    if (!kalit || !yozishMumkin()) return;
    if (avtoYakunKerak(faol, Date.now())) {
      yakun(true);
      return;
    }
    const bor = faol.flags.includes(kalit);
    faol.flags = bor ? faol.flags.filter((k) => k !== kalit) : [...faol.flags, kalit];
    saqla();
    yangilaNav();
  }

  function savolgaOt(n: number, fokus = true): void {
    const kalit = raqamKalit.get(n);
    const joy = kalit ? joylar.get(kalit) : undefined;
    if (!kalit || !joy) return;
    joriyQoy(n);
    if (joy.passage !== passage) {
      passage = joy.passage;
      chizPassage();
    }
    if (fokus && telefon.matches) tab = 'savollar';
    if (navDialog.open) navDialog.close();
    yangilaKorinish();
    const blok = document.getElementById(`savol-${kalit}`);
    if (!blok || savolPanel.hidden) return;
    savolPanel.scrollTo({ top: blok.offsetTop - (parseFloat(getComputedStyle(blok).scrollMarginTop) || 0), behavior: !fokus || kamHarakat.matches ? 'auto' : 'smooth' });
    if (!fokus) return;
    const nazorat = blok.querySelector<HTMLElement>('input[data-savol]:checked') ?? blok.querySelector<HTMLElement>('[data-savol]');
    nazorat?.focus({ preventScroll: true });
  }

  // ---------- Timer ----------

  function tik(): void {
    if (tugadi) return;
    const hozir = Date.now();
    const qoldi = qolganMs(faol.deadline, hozir);
    const matn = vaqtMatn(qoldi);
    if (vaqtEl.textContent !== matn) vaqtEl.textContent = matn;
    const kam = qoldi > 0 && qoldi < KAM_VAQT_MS;
    vaqtOram.classList.toggle('kam', kam);
    ogohMatn.hidden = !kam;
    if (yakunDialog.open) el('rt-yakun-vaqt').textContent = matn;
    const daqiqa = elonDaqiqa(oldingiMs, qoldi);
    if (daqiqa !== null) elonQil(IM.vaqtElon(daqiqa));
    oldingiMs = qoldi;

    if (hozir - oxirgiYurak >= QULF_YURAK_MS) {
      oxirgiYurak = hozir;
      tekshirHolat();
    }
    if (qoldi > 0 || tugadi) return;
    if (!passiv) {
      yakun(true);
    } else if (qulf() !== 'boshqa') {
      // The tab that owned the attempt is gone: submit what it saved.
      const saqlangan = repo.faol();
      if (saqlangan && saqlangan.id === faol.id) {
        faol = saqlangan;
        passiv = false;
        yakun(true);
      }
    }
  }

  // ---------- Finish ----------

  function yakunSora(): void {
    if (tugadi || passiv) return;
    const jami = raqamlar.length;
    el('rt-yakun-berilgan').textContent = `${jami - javobsizlar.length} / ${jami}`;
    el('rt-yakun-vaqt').textContent = vaqtMatn(qolganMs(faol.deadline, Date.now()));
    el('rt-yakun-javobsiz').textContent = String(javobsizlar.length);
    el('rt-yakun-belgi').textContent = String(belgilanganlar.length);
    const royxatMatni = (nom: string, sonlar: number[]) => {
      const bosh = sonlar.slice(0, 5).join(', ');
      return sonlar.length ? `${nom}: ${bosh}${sonlar.length > 5 ? ` and ${sonlar.length - 5} more` : ''}.` : '';
    };
    el('rt-yakun-royxat').textContent = royxatMatni('Unanswered questions', javobsizlar);
    el('rt-yakun-belgilar').textContent = royxatMatni(IM.belgilangan, belgilanganlar);
    javobsizga.hidden = javobsizlar.length === 0;
    baribir.textContent = javobsizlar.length ? IM.baribir : IM.topshirish;
    baribir.classList.toggle('ielts-tugma--urgu', !javobsizlar.length);
    baribir.classList.toggle('t-tugma--ikkinchi', javobsizlar.length > 0);
    yakunDialog.showModal();
    (javobsizlar.length ? javobsizga : baribir).focus();
  }

  function yakun(avto: boolean): void {
    if (tugadi) return;
    tugadi = true;
    window.clearInterval(soat);
    if (yakunDialog.open) yakunDialog.close();
    if (navDialog.open) navDialog.close();
    if (avto) elonQil(IM.vaqtTugadi);

    const hozir = Date.now();
    const { urinish, baho } = yakunla(faol, test, hozir);
    const saqlandi = repo.qoshUrinish(urinish);
    repo.tozalaFaol();
    void ieltsMockYakunla(urinish.serverAttemptId);
    qulfBoshat(ombor, tabId, hozir);

    // Update the Navigator recommendation once a result can be scored.
    if (baho) {
      const tavsiya = tavsiyaTanla(urinish.perTypeStats);
      ornatKeyingiQadam(
        {
          manba: 'ielts-reading',
          sarlavha: tavsiya.sarlavha,
          izoh: tavsiya.izoh,
          manzil: tavsiya.manzil,
          tugaydi: new Date(hozir + TAVSIYA_MUDDAT_KUN * 86_400_000).toISOString(),
        },
        ombor,
      );
    }

    if (saqlandi) {
      location.replace(`${yol(READING_YOL.natija)}?urinish=${encodeURIComponent(urinish.id)}&yakun=1${avto ? '&avto=1' : ''}`);
      return;
    }
    // Nothing was persisted: show the result on this page, it cannot be opened anywhere else.
    holatEl.hidden = true;
    ish.hidden = true;
    vaqtOram.hidden = true;
    aa.hidden = true;
    hisob.hidden = true;
    yakunTugma.hidden = true;
    xotiraOgoh.hidden = true;
    tabXabar(null);
    natijaOram.hidden = false;
    chizNatija(el('rt-natija-ichi'), { urinish, test, baho, avto, saqlanmagan: true });
    el('rt-natija-h').focus();
  }

  // ---------- Events ----------

  function bogla(): void {
    savolPanel.addEventListener('change', (e) => {
      const t = e.target;
      if (t instanceof HTMLSelectElement) {
        if (t.dataset.savol) javobQoy(t.dataset.savol, t.value);
        return;
      }
      if (!(t instanceof HTMLInputElement) || !t.dataset.savol) return;
      const kalit = t.dataset.savol;
      if (t.type === 'checkbox') {
        const guruh = t.closest<HTMLElement>('.variantlar');
        if (!guruh) return;
        const tanlangan = [...guruh.querySelectorAll<HTMLInputElement>('input:checked')];
        const izoh = document.getElementById(`s-${kalit}-matn-izoh`);
        const ortiqcha = tanlangan.length > Number(guruh.dataset.chegara ?? '2');
        if (izoh) {
          izoh.textContent = ortiqcha ? IM.ikkitadanKop : RM.ikkitaTanla;
          izoh.classList.toggle('ogoh', ortiqcha);
        }
        if (ortiqcha) {
          // A third option is refused instead of silently replacing an earlier choice.
          t.checked = false;
          elonQil(IM.ikkitadanKop);
          return;
        }
        javobQoy(kalit, tanlangan.map((i) => i.value));
      } else {
        javobQoy(kalit, t.value);
      }
    });

    // Persist each text input immediately, including deletion and partial answers.
    savolPanel.addEventListener('input', (e) => {
      const t = e.target;
      if (!(t instanceof HTMLInputElement) || t.type !== 'text' || !t.dataset.savol) return;
      javobQoy(t.dataset.savol, t.value);
    });

    savolPanel.addEventListener('focusin', (event) => {
      const blok = (event.target as HTMLElement).closest<HTMLElement>('.savol');
      if (!blok) return;
      const kalit = blok.id.slice('savol-'.length);
      if (raqamKalit.get(joriy) !== kalit) joriyQoy(Number(kalit));
    });

    navIchi.addEventListener('click', (e) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>('[data-raqam], [data-part-raqam]');
      if (t) savolgaOt(Number(t.dataset.raqam ?? t.dataset.partRaqam));
    });
    navTugma.addEventListener('click', () => {
      if (!navDialog.open) navDialog.showModal();
      navIchi.querySelector<HTMLElement>('[aria-current="step"]')?.focus();
    });
    el('rt-nav-yop').addEventListener('click', () => navDialog.close());
    oldingi.addEventListener('click', () => savolgaOt(raqamlar[raqamlar.indexOf(joriy) - 1]));
    keyingi.addEventListener('click', () => savolgaOt(raqamlar[raqamlar.indexOf(joriy) + 1]));
    bayroq.addEventListener('click', belgiAlmashtir);
    aa.addEventListener('click', () => {
      aa.setAttribute('aria-pressed', String(ildiz.toggleAttribute('data-katta-matn')));
    });

    // Tabs: click, arrows, Home and End (selection follows focus).
    const tabTanla = (nom: 'matn' | 'savollar', fokus: boolean) => {
      tab = nom;
      yangilaKorinish();
      if (fokus) (nom === 'matn' ? tabMatn : tabSavol).focus();
    };
    tabMatn.addEventListener('click', () => tabTanla('matn', false));
    tabSavol.addEventListener('click', () => tabTanla('savollar', false));
    tablar.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') tabTanla(tab === 'matn' ? 'savollar' : 'matn', true);
      else if (e.key === 'Home') tabTanla('matn', true);
      else if (e.key === 'End') tabTanla('savollar', true);
      else return;
      e.preventDefault();
    });
    telefon.addEventListener('change', () => {
      yangilaKorinish();
      navJoyla();
    });

    yakunTugma.addEventListener('click', yakunSora);
    baribir.addEventListener('click', () => yakun(false));
    javobsizga.addEventListener('click', () => {
      yakunDialog.close();
      savolgaOt(javobsizlar[0]);
    });
    shuTabTugma.addEventListener('click', shuTabdaDavom);

    window.addEventListener('storage', () => tekshirHolat());
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') tik();
    });
    window.addEventListener('pagehide', () => {
      // Release the lock so a reload of this tab is not mistaken for a second tab.
      if (!tugadi && !passiv && saqlanadi) qulfBoshat(ombor, tabId, Date.now());
    });
    window.addEventListener('pageshow', (e) => {
      if (e.persisted) tekshirHolat();
    });
    window.addEventListener('beforeunload', (e) => {
      // Only when leaving would lose the attempt (nothing is persisted).
      if (!tugadi && !saqlanadi) e.preventDefault();
    });
  }

  // ---------- Start ----------

  async function boshla(): Promise<void> {
    let idlar: string[] = [];
    try {
      const xom: unknown = JSON.parse(ildiz.dataset.testlar ?? '[]');
      if (Array.isArray(xom)) idlar = xom.filter((x): x is string => typeof x === 'string');
    } catch {
      idlar = [];
    }
    const parametrlar = new URLSearchParams(location.search);
    const boshlashSoralgan = parametrlar.has('boshla');
    const soralganTest = parametrlar.get('test');

    let f = repo.faol();
    let t: ReadingTest | null = null;
    let yangiFaol: FaolUrinish | null = null;
    if (!f) {
      if (!boshlashSoralgan) return holatXabar(IM.faolYoq, 'boshlash');
      if (idlar.length === 0) return holatXabar(IM.testYoq, 'boshlash');
      if (soralganTest !== null && !idlar.includes(soralganTest)) {
        return holatXabar(IM.mockYoq, 'boshlash');
      }
      const tanlangan = soralganTest ?? idlar[0];
      const yuklangan = tanlangan ? await yuklaTest(tanlangan) : 'yoq';
      if (typeof yuklangan === 'string') return holatXabar(IM.yuklashXato, 'qayta');
      t = yuklangan;
      // Another tab may have started an attempt while this one was loading.
      f = repo.faol();
      if (!f) {
        const toliq = t.passages.flatMap((p) => p.groups.flatMap((g) => g.questions.flatMap(savolRaqamlari))).length === 40;
        if (toliq) {
          const avvalgi = repo.urinishlar().filter((u) => u.testId === tanlangan && u.serverAttemptId).at(-1);
          const r = await ieltsMockRuxsati('reading', `reading:${t.testId}`, { replace: avvalgi?.serverAttemptId });
          if (r.status !== 'authorized' && r.status !== 'open') return ruxsatXabari(r);
          f = repo.faol();
          if (!f) {
            f = yangiUrinish(t, r.status === 'authorized' ? r.startedAt : Date.now());
            if (r.status === 'authorized') f.serverAttemptId = r.id;
            yangiFaol = f;
            saqlanadi = repo.saqlaFaol(f);
          }
        } else {
          f = yangiUrinish(t, Date.now());
          saqlanadi = repo.saqlaFaol(f);
        }
      }
    }
    if (!t || t.testId !== f.testId) {
      const yuklangan = await yuklaTest(f.testId);
      if (yuklangan === 'xato') return holatXabar(IM.yuklashXato, 'qayta');
      if (yuklangan === 'yoq') {
        repo.tozalaFaol();
        return holatXabar(IM.faolTestYoq, 'boshlash');
      }
      t = yuklangan;
    }
    if (f.serverAttemptId && saqlanadi && repo.topUrinish(f.id)) {
      repo.tozalaFaol();
      return holatXabar(IM.faolYoq, 'boshlash');
    }
    if (f.serverAttemptId && f !== yangiFaol) {
      const r = await ieltsMockRuxsati('reading', `reading:${f.testId}`, { resume: f.serverAttemptId });
      if (r.status !== 'authorized') return ruxsatXabari(r.status === 'open' ? { status: 'unavailable' } : r);
    }
    // Drop "?boshla=1" so a reload or the back button cannot be read as "start again".
    history.replaceState(null, '', location.pathname);

    test = t;
    faol = { ...f, flags: f.flags.filter((k): k is string => typeof k === 'string') };
    test.passages.forEach((p, i) => {
      for (const g of p.groups) {
        for (const s of g.questions) {
          const kalit = savolKaliti(s);
          joylar.set(kalit, { savol: s, guruh: g, passage: i });
          savolRaqamlari(s).forEach((n) => raqamKalit.set(n, kalit));
        }
      }
    });

    if (!saqlanadi || !repo.doimiy) {
      saqlanadi = false;
      xotiraOgohlantir();
    }
    if (saqlanadi) {
      if (qulf() === 'boshqa') passiv = true;
      else qulfOl(ombor, tabId, Date.now());
    }
    bogla();
    if (avtoYakunKerak(faol, Date.now()) && !passiv) {
      // Time ran out while the page was closed: submit with the saved answers.
      yakun(true);
      return;
    }

    raqamlar = [...raqamKalit.keys()].sort((a, b) => a - b);
    joriyniTikla();
    if (faol.currentQuestion !== undefined) tab = 'savollar';
    el('if-nomi').textContent = test.title;
    el('rt-namuna').hidden = Boolean(test.source) || test.reviewed === true;
    quriNav();
    chizPassage();
    navJoyla();
    yangilaKorinish();
    holatEl.hidden = true;
    ish.hidden = false;
    vaqtOram.hidden = false;
    hisob.hidden = false;
    aa.hidden = false;
    yakunTugma.hidden = false;
    if (faol.currentQuestion !== undefined) savolgaOt(joriy, false);
    if (passiv) {
      passiv = false;
      passivQil();
    }
    oxirgiYurak = Date.now();
    soat = window.setInterval(tik, 250);
    tik();
  }

  void boshla();
}
