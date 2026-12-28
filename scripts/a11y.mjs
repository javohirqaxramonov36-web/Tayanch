// Tayanch: avtomatik a11y tekshiruvi (axe-core, WCAG 2.0/2.1/2.2 A va AA).
// `npm run build` dan keyin: `npm run a11y`.
//  - dist/ ni o'zi kichik statik server bilan ochadi (astro preview kerak emas);
//  - sahifalar: standart holatda sitemap.xml dagilar, `--hammasi` bilan dist/ dagi hamma index.html;
//  - har sahifa 390 va 1280 px, yorug' va qorong'i mavzuda (`tayanch:mavzu`) tekshiriladi;
//  - `--yol=/uz/sat/` faqat shu prefiks bilan boshlanadigan sahifalarni oladi;
//  - axe'dan keyin o'z kontrast tekshiruvi (scripts/kontrast-brauzer.js) ham ishlaydi;
//  - xato bo'lsa chiqish kodi 1, natija `a11y-natija.json` ga yoziladi (repoga qo'shilmaydi).
// Brauzer: `playwright` paketi (CI'da `npx playwright install --with-deps chromium`).
import { createServer } from 'node:http';
import { readFile, readdir, stat, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { availableParallelism } from 'node:os';
import { auditVariants } from './a11y-variants.mjs';
import { PUBLIC_SEARCH_EXPECTED_CHECKS, publicSearchBrowserRegression } from './public-search-browser-regression.mjs';
import { LIBRARY_CHECKS_PER_ROUTE, LIBRARY_REGRESSION_ROUTES, libraryBrowserRegression } from './library-browser-regression.mjs';
import { PORTFOLIO_EXPECTED_CHECKS, portfolioBrowserRegression } from './portfolio-browser-regression.mjs';
import { EYUF_EXPECTED_CHECKS, EYUF_REGRESSION_ROUTES, eyufBrowserRegression } from './eyuf-browser-regression.mjs';
import { REDUCED_MOTION_ROUTE, REDUCED_MOTION_EXPECTED_CHECKS, reducedMotionBrowserRegression } from './reduced-motion-browser-regression.mjs';
import { INTAKE_EXPECTED_CHECKS, INTAKE_REGRESSION_ROUTES, intakeBrowserRegression } from './intake-browser-regression.mjs';
import { SAT_SAMPLE_SAVE_ROUTE, SAT_SAMPLE_SAVE_EXPECTED_CHECKS, satSampleSaveBrowserRegression } from './sat-sample-save-browser-regression.mjs';
import { GUIDANCE_EXPECTED_CHECKS, GUIDANCE_REGRESSION_ROUTES, guidanceBrowserRegression } from './guidance-browser-regression.mjs';
import { OFFICIAL_TEST_ROUTE, OFFICIAL_TEST_EXPECTED_CHECKS, officialTestBrowserRegression } from './official-test-browser-regression.mjs';
import { ADMISSION_FOCUS_ROUTE, ADMISSION_FOCUS_EXPECTED_CHECKS, admissionFocusBrowserRegression } from './admission-focus-browser-regression.mjs';
import { PLANNER_STORAGE_ROUTE, PLANNER_STORAGE_EXPECTED_CHECKS, plannerStorageBrowserRegression } from './planner-storage-browser-regression.mjs';
import { SAT_RESET_ROUTE, SAT_RESET_EXPECTED_CHECKS, satResetBrowserRegression } from './sat-reset-browser-regression.mjs';
import { RAVON_ARCHIVE_ROUTE, RAVON_ARCHIVE_EXPECTED_CHECKS, ravonArchiveBrowserRegression } from './ravon-archive-browser-regression.mjs';
import { extname, join, normalize, resolve } from 'node:path';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const axeManba = await readFile(require.resolve('axe-core/axe.min.js'), 'utf8');
// O'z kontrast tekshiruvimiz: axe gradient ustidagi matnni "incomplete" qoldiradi (scripts/kontrast-brauzer.js).
const kontrastManba = await readFile(new URL('./kontrast-brauzer.js', import.meta.url), 'utf8');

const DIST = resolve('dist');
const args = process.argv.slice(2);
const hammasi = args.includes('--hammasi');
const prefiks = args.find((a) => a.startsWith('--yol='))?.slice(6) ?? '';
// Parallel only independent theme/viewport variants; one existing page per context.
const parallel = args.includes('--ketma-ket') || availableParallelism() < 2 ? 1 : 2;
const KENGLIKLAR = [390, 1280];
const MAVZULAR = ['yorug', 'qorongi'];
const TEGLAR = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

const TURLAR = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp',
  '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.woff': 'font/woff', '.xml': 'application/xml', '.txt': 'text/plain',
};

const server = createServer(async (req, res) => {
  try {
    let p = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (p.endsWith('/')) p += 'index.html';
    const fayl = join(DIST, p);
    if (!fayl.startsWith(DIST)) throw new Error('tashqarida');
    const s = await stat(fayl);
    if (!s.isFile()) throw new Error('fayl emas');
    res.writeHead(200, { 'content-type': TURLAR[extname(fayl)] ?? 'application/octet-stream' });
    res.end(await readFile(fayl));
  } catch {
    res.writeHead(404, { 'content-type': 'text/html' });
    res.end(await readFile(join(DIST, '404.html')).catch(() => ''));
  }
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const ASOS = `http://127.0.0.1:${server.address().port}`;

async function hammaSahifalar(dir = DIST, yol = '/') {
  const natija = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (e.isDirectory() && e.name !== '_astro') natija.push(...(await hammaSahifalar(join(dir, e.name), `${yol}${e.name}/`)));
    else if (e.name === 'index.html') natija.push(yol);
  }
  return natija;
}

async function sitemapSahifalar() {
  const xml = await readFile(join(DIST, 'sitemap.xml'), 'utf8');
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
}

const yollar = (hammasi ? await hammaSahifalar() : await sitemapSahifalar())
  .filter((y) => y.startsWith(prefiks))
  .sort();
if (!yollar.length) {
  console.error('a11y: sahifa topilmadi (avval `npm run build`).');
  process.exit(2);
}


// Check current section semantics on representative actual built pages during
// the existing static browser visits (no new contexts, navigation or workflow).
const NAV_CURRENT_PROBES = new Map([
  ['/uz/', { href: '/uz/', value: 'page' }],
  ['/uz/sat/', { href: '/uz/sat/', value: 'page' }],
  ['/uz/sat/vosita/natijalar/', { href: '/uz/sat/', value: 'location' }],
  ['/uz/ielts/mashq/reading/', { href: '/uz/ielts/', value: 'location' }],
  ['/uz/top-admission/grantlar/', { href: '/uz/top-admission/', value: 'location' }],
  ['/uz/eyuf/iq/', { href: '/uz/eyuf/', value: 'location' }],
  ['/uz/tariflar/', { href: '/uz/tariflar/', value: 'page' }],
  ['/uz/deadline/', { href: null, value: null }],
]);
const navCurrentRequired = [...NAV_CURRENT_PROBES.keys()].filter(route =>
  (hammasi && route.startsWith(prefiks)) || yollar.includes(route));

const brauzer = await chromium.launch();
let xatolar = [];
let tekshirildi = 0;
let publicSearchDynamic = { expected: 0, passed: 0, reports: [] };
let libraryDynamic = { expected: 0, passed: 0, reports: [] };
let portfolioDynamic = { expected: 0, passed: 0, reports: [] };
let eyufDynamic = { expected: 0, passed: 0, reports: [] };
let reducedMotionDynamic = { expected: 0, passed: 0, reports: [] };
let intakeDynamic = { expected: 0, passed: 0, reports: [] };
let satSampleSaveDynamic = { expected: 0, passed: 0, reports: [] };
let guidanceDynamic = { expected: 0, passed: 0, reports: [] };
let officialTestDynamic = { expected: 0, passed: 0, reports: [] };
let admissionFocusDynamic = { expected: 0, passed: 0, reports: [] };
let plannerStorageDynamic = { expected: 0, passed: 0, reports: [] };
let satResetDynamic = { expected: 0, passed: 0, reports: [] };
let ravonArchiveDynamic = { expected: 0, passed: 0, reports: [] };
let navCurrentSemantic = { expected: 0, passed: 0, routes: navCurrentRequired };
const variants = MAVZULAR.flatMap(mavzu => KENGLIKLAR.map(kenglik => ({ mavzu, kenglik })));
try {
  const reports = await auditVariants(variants, async ({ mavzu, kenglik }) => {
      const xatolar = [];
      let tekshirildi = 0;
      let navCurrentPassed = 0;
      const ctx = await brauzer.newContext({
        viewport: { width: kenglik, height: 900 },
        colorScheme: mavzu === 'qorongi' ? 'dark' : 'light',
        reducedMotion: 'reduce',
      });
      try {
      await ctx.addInitScript((m) => { try { localStorage.setItem('tayanch:mavzu', m); } catch {} }, mavzu);
      // Tashqi so'rovlar (Supabase va h.k.) tekshiruvga ta'sir qilmasin: faqat lokal server.
      await ctx.route((url) => !url.href.startsWith(ASOS), (r) => r.abort());
      const sahifa = await ctx.newPage();
      for (const yol of yollar) {
        // Yo'naltiruvchi sahifalar (meta refresh, eski manzillar) o'tkazib yuboriladi: ular nishon sahifada tekshiriladi.
        const yonaltirish = await fetch(ASOS + yol).then((r) => r.text()).then((h) => /http-equiv=["']?refresh/i.test(h));
        if (yonaltirish) continue;
        await sahifa.goto(ASOS + yol, { waitUntil: 'load' });
        await sahifa.evaluate(() => document.fonts.ready);
        await sahifa.addScriptTag({ content: axeManba });
        const r = await sahifa.evaluate(async (teglar) => {
          // eslint-disable-next-line no-undef
          const n = await axe.run(document, { runOnly: { type: 'tag', values: teglar }, resultTypes: ['violations'] });
          return n.violations.map((v) => ({
            id: v.id, impact: v.impact, yordam: v.help,
            joylar: v.nodes.slice(0, 5).map((n) => n.target.join(' ')),
            soni: v.nodes.length,
          }));
        }, TEGLAR);
        await sahifa.addScriptTag({ content: kontrastManba });
        const k = await sahifa.evaluate(() => window.sahifaKontrasti(document));
        if (k.xatolar.length) {
          r.push({
            id: 'tayanch-kontrast', impact: 'serious', yordam: 'Matn kontrasti 4.5:1 (katta matn 3:1) dan past',
            joylar: k.xatolar.slice(0, 5).map((x) => `${x.teg} "${x.matn}" ${x.nisbat}:1`), soni: k.xatolar.length,
          });
        }
        const expectedNav = NAV_CURRENT_PROBES.get(yol);
        if (expectedNav) {
          const failures = await sahifa.evaluate(({ expectedNav, mobile }) => {
            const fail = [];
            const wantCurrent = expectedNav.href === null ? [] : [[expectedNav.href, expectedNav.value]];
            const wantActive = expectedNav.href === null ? [] : [expectedNav.href];
            for (const [navSelector, linkSelector, visible] of [
              ['nav[data-bc]', 'a.bc-chip', mobile],
              ['nav[data-qm]', 'a.qm-tab', !mobile],
            ]) {
              const groups = document.querySelectorAll(navSelector);
              if (groups.length !== 1) { fail.push(navSelector + ': expected exactly one nav'); continue; }
              const nav = groups[0];
              if (Boolean(nav.getClientRects().length) !== visible) fail.push(navSelector + ': unexpected visible state');
              const active = [...nav.querySelectorAll(linkSelector + '.faol')].map(a => new URL(a.href).pathname);
              const current = [...nav.querySelectorAll(linkSelector + '[aria-current]')].map(a => [new URL(a.href).pathname, a.getAttribute('aria-current')]);
              if (JSON.stringify(active) !== JSON.stringify(wantActive)) fail.push(navSelector + ': visual active link mismatch');
              if (JSON.stringify(current) !== JSON.stringify(wantCurrent)) fail.push(navSelector + ': semantic current link mismatch');
            }
            return fail;
          }, { expectedNav, mobile: kenglik < 768 });
          if (failures.length) r.push({ id: 'tayanch-nav-current', impact: 'serious',
            yordam: 'Current section semantics: ' + failures.join('; '), joylar: [], soni: failures.length });
          else navCurrentPassed++;
        }
        tekshirildi++;
        for (const v of r) xatolar.push({ yol, kenglik, mavzu, ...v });
      }
      return { tekshirildi, xatolar, navCurrentPassed };
      } finally {
        await ctx.close();
      }
  }, parallel);
  // Same theme, width, route and rule ordering as the serial audit.
  tekshirildi = reports.reduce((n, r) => n + r.tekshirildi, 0);
  xatolar = reports.flatMap(r => r.xatolar);
  navCurrentSemantic.expected = navCurrentRequired.length * variants.length;
  navCurrentSemantic.passed = reports.reduce((n, report) => n + report.navCurrentPassed, 0);
  for (const route of navCurrentRequired) {
    if (!yollar.includes(route)) xatolar.push({ yol: route, kenglik: 0, mavzu: 'yorug', id: 'tayanch-nav-current', impact: 'serious',
      yordam: 'Required current-navigation probe route missing from dist audit', joylar: [], soni: 1 });
  }
  if (navCurrentSemantic.passed !== navCurrentSemantic.expected && !xatolar.some(v => v.id === 'tayanch-nav-current')) {
    xatolar.push({ yol: navCurrentRequired[0], kenglik: 0, mavzu: 'yorug', id: 'tayanch-nav-current', impact: 'serious',
      yordam: 'Unexpected current-navigation probe count', joylar: [], soni: 1 });
  }

  // Keep the full existing static axe/contrast audit and its counts unchanged.
  // The full --hammasi run and explicit search route audits also require the dynamic fixture.
  const searchRoute = '/uz/qidiruv/';
  if ((hammasi && searchRoute.startsWith(prefiks)) || yollar.includes(searchRoute)) {
    publicSearchDynamic.expected=PUBLIC_SEARCH_EXPECTED_CHECKS;
    const dynamicFailure = (message, width = 0, step = 'setup') => {
      xatolar.push({ yol: searchRoute, kenglik: width, mavzu: 'yorug',
        id: 'tayanch-public-search-regression', impact: 'serious', yordam: 'Synthetic public search: ' + step + ': ' + message, joylar: [], soni: 1 });
    };
    try {
      if (!yollar.includes(searchRoute)) throw new Error('Required search route missing from dist audit');
      publicSearchDynamic = await publicSearchBrowserRegression(brauzer, ASOS, axeManba, TEGLAR);
      for (const report of publicSearchDynamic.reports) {
        if (report.failed) dynamicFailure(report.message, report.width, report.failed);
      }
      if (publicSearchDynamic.passed !== publicSearchDynamic.expected && !publicSearchDynamic.reports.some(report => report.failed)) {
        dynamicFailure('Unexpected dynamic check count');
      }
    } catch (error) {
      dynamicFailure(error instanceof Error ? error.message : String(error));
    }
  }
  // Library fixtures run independently of static coverage and public-search counts.
  const selectedLibraryRoutes = LIBRARY_REGRESSION_ROUTES.filter(route =>
    (hammasi && route.startsWith(prefiks)) || yollar.includes(route));
  if (selectedLibraryRoutes.length) {
    libraryDynamic.expected = selectedLibraryRoutes.length * LIBRARY_CHECKS_PER_ROUTE;
    const libraryFailure = (message, route = selectedLibraryRoutes[0], width = 0, step = 'setup') => {
      xatolar.push({ yol: route, kenglik: width, mavzu: 'yorug',
        id: 'tayanch-library-regression', impact: 'serious', yordam: 'Synthetic library: ' + step + ': ' + message, joylar: [], soni: 1 });
    };
    try {
      for (const route of selectedLibraryRoutes) {
        if (!yollar.includes(route)) throw Error('Required library route missing from dist audit: ' + route);
      }
      const result = await libraryBrowserRegression(brauzer, ASOS, axeManba, TEGLAR, selectedLibraryRoutes);
      if (result.expected !== libraryDynamic.expected) throw Error('Unexpected library fixture expected count');
      libraryDynamic = result;
      for (const report of result.reports) {
        if (report.failed) libraryFailure(report.message, '/uz/' + report.route + '/kutubxona/', report.width, report.failed);
      }
      if (result.passed !== result.expected && !result.reports.some(report => report.failed)) {
        libraryFailure('Unexpected dynamic check count');
      }
    } catch (error) {
      libraryFailure(error instanceof Error ? error.message : String(error));
    }
  }

  // Portfolio fixtures are separate from both static and existing dynamic counts.
  const portfolioRoute = '/uz/loyiha-portfeli/';
  if ((hammasi && portfolioRoute.startsWith(prefiks)) || yollar.includes(portfolioRoute)) {
    portfolioDynamic.expected = PORTFOLIO_EXPECTED_CHECKS;
    const portfolioFailure = (message, width = 0, step = 'setup') => {
      xatolar.push({ yol: portfolioRoute, kenglik: width, mavzu: 'yorug',
        id: 'tayanch-portfolio-regression', impact: 'serious', yordam: 'Synthetic portfolio: ' + step + ': ' + message, joylar: [], soni: 1 });
    };
    try {
      if (!yollar.includes(portfolioRoute)) throw Error('Required portfolio route missing from dist audit');
      const result = await portfolioBrowserRegression(brauzer, ASOS, axeManba, TEGLAR);
      if (result.expected !== PORTFOLIO_EXPECTED_CHECKS || PORTFOLIO_EXPECTED_CHECKS !== 15) throw Error('Unexpected portfolio fixture expected count');
      if (!Array.isArray(result.reports)) throw Error('Missing portfolio fixture reports');
      portfolioDynamic = result;
      const expectedWidths = [320, 390, 1280];
      const expectedCases = ['native-validity', 'field-errors', 'valid-save-reload', 'quota-failure', 'observed-storage-conflict'];
      if (JSON.stringify(result.reports.map(report => report.width)) !== JSON.stringify(expectedWidths)) portfolioFailure('Missing or unexpected dynamic viewport reports');
      for (const report of result.reports) {
        if (!Array.isArray(report.failures)) { portfolioFailure('Missing case failure reports', report.width); continue; }
        for (const failure of report.failures) portfolioFailure(failure.message, report.width, failure.case);
        if (report.fatal !== false) portfolioFailure('Uncertain setup or cleanup', report.width);
        if (JSON.stringify(report.passed) !== JSON.stringify(expectedCases)) portfolioFailure('Unexpected dynamic case count or order', report.width);
        if (report.blockedMutation !== 0 || report.blockedWebSockets !== 0 || report.microphoneCalls !== 0) portfolioFailure('Unexpected mutation, WebSocket or microphone attempt', report.width);
      }
      if (result.passed !== PORTFOLIO_EXPECTED_CHECKS) portfolioFailure('Unexpected dynamic check count');
    } catch (error) {
      portfolioFailure(error instanceof Error ? error.message : String(error));
    }
  }

  // Separately-counted EYUF controls, full run 3 routes × 2 widths.
  // An explicit route prefix uses only its matching required routes, never a silent skip.
  const selectedEyufRoutes = EYUF_REGRESSION_ROUTES.filter(route => route.startsWith(prefiks));
  if (selectedEyufRoutes.length) {
    eyufDynamic.expected = selectedEyufRoutes.length * 2;
    const eyufFailure = (message, route = selectedEyufRoutes[0], width = 0) => {
      xatolar.push({ yol: route, kenglik: width, mavzu: 'yorug',
        id: 'tayanch-eyuf-regression', impact: 'serious', yordam: 'Synthetic EYUF: ' + message, joylar: [], soni: 1 });
    };
    try {
      if (EYUF_EXPECTED_CHECKS !== 6 || EYUF_REGRESSION_ROUTES.length !== 3) throw Error('Unexpected EYUF fixture configuration');
      for (const route of selectedEyufRoutes) {
        if (!yollar.includes(route)) throw Error('Required EYUF route missing from dist audit: ' + route);
      }
      const result = await eyufBrowserRegression(brauzer, ASOS, axeManba, TEGLAR, selectedEyufRoutes);
      if (result.expected !== eyufDynamic.expected) throw Error('Unexpected EYUF fixture expected count');
      if (!Array.isArray(result.reports)) throw Error('Missing EYUF fixture reports');
      eyufDynamic = result;
      const expectedOrder = [390, 1280].flatMap(width => selectedEyufRoutes.map(route => [width, route]));
      if (JSON.stringify(result.reports.map(report => [report.width, report.route])) !== JSON.stringify(expectedOrder)) eyufFailure('Missing or unexpected route/viewport reports');
      for (const report of result.reports) {
        if (report.passed !== true || report.fatal !== false || report.failed !== null || report.trainerUnavailable !== false) eyufFailure('Scenario failed or unavailable (no question content logged)', report.route, report.width);
        if (report.blockedMutation !== 0 || report.blockedWebSockets !== 0 || report.blockedMedia !== 0 || report.microphoneCalls !== 0 || report.mediaPlayCalls !== 0 || report.deniedStorage !== 0 || report.errors !== 0) eyufFailure('Unexpected mutation, WebSocket, media, microphone, storage or runtime attempt', report.route, report.width);
        const validWrites = report.route === '/uz/eyuf/iq/' ? Number.isInteger(report.permittedWrites) && report.permittedWrites > 0 : report.permittedWrites === 0;
        if (!validWrites) eyufFailure('Unexpected count of synthetic unscored IQ writes', report.route, report.width);
      }
      if (result.passed !== result.expected) eyufFailure('Unexpected dynamic check count');
    } catch (error) {
      eyufFailure(error instanceof Error ? error.message : String(error));
    }
  }

  // Separately counted reduced-motion checks; preserve all previous audits.
  if ((hammasi && REDUCED_MOTION_ROUTE.startsWith(prefiks)) || yollar.includes(REDUCED_MOTION_ROUTE)) {
    reducedMotionDynamic.expected = REDUCED_MOTION_EXPECTED_CHECKS;
    const reducedMotionFailure = (message, width = 0, step = 'setup') => {
      xatolar.push({ yol: REDUCED_MOTION_ROUTE, kenglik: width, mavzu: 'yorug',
        id: 'tayanch-reduced-motion-regression', impact: 'serious', yordam: 'Synthetic reduced motion: ' + step + ': ' + message, joylar: [], soni: 1 });
    };
    try {
      if (REDUCED_MOTION_EXPECTED_CHECKS !== 9) throw Error('Unexpected reduced-motion fixture configuration');
      if (!yollar.includes(REDUCED_MOTION_ROUTE)) throw Error('Required reduced-motion route missing from dist audit');
      const result = await reducedMotionBrowserRegression(brauzer, ASOS);
      if (result.expected !== REDUCED_MOTION_EXPECTED_CHECKS) throw Error('Unexpected reduced-motion fixture expected count');
      if (!Array.isArray(result.reports)) throw Error('Missing reduced-motion fixture reports');
      reducedMotionDynamic = result;
      const expectedCases = ['reduced-initial-and-updated', 'normal-motion-and-filter', 'pending-observer-preference-switch'];
      if (JSON.stringify(result.reports.map(report => report.width)) !== JSON.stringify([320, 390, 1280])) reducedMotionFailure('Missing or unexpected dynamic viewport reports');
      for (const report of result.reports) {
        if (report.failed) reducedMotionFailure(report.message, report.width, report.failed);
        if (JSON.stringify(report.passed) !== JSON.stringify(expectedCases)) reducedMotionFailure('Unexpected dynamic case count or order', report.width);
      }
      if (result.passed !== REDUCED_MOTION_EXPECTED_CHECKS) reducedMotionFailure('Unexpected dynamic check count');
    } catch (error) {
      reducedMotionFailure(error instanceof Error ? error.message : String(error));
    }
  }
  // Multi-intake detail regression, independent of static/navigation/dynamic gates.
  const selectedIntakes=INTAKE_REGRESSION_ROUTES.filter(route=>
    (hammasi&&route.startsWith(prefiks))||yollar.includes(route));
  if(selectedIntakes.length){
    intakeDynamic.expected=selectedIntakes.length*3;
    const intakeFailure=(message,route=selectedIntakes[0],width=0)=>{
      xatolar.push({yol:route,kenglik:width,mavzu:'yorug',id:'tayanch-intake-regression',impact:'serious',yordam:'Intake detail: '+message,joylar:[],soni:1});
    };
    try{
      if(INTAKE_EXPECTED_CHECKS!==18||INTAKE_REGRESSION_ROUTES.length!==6)throw Error('Unexpected intake regression configuration');
      for(const route of selectedIntakes)if(!yollar.includes(route))throw Error('Required intake route missing from dist audit: '+route);
      const result=await intakeBrowserRegression(brauzer,ASOS,axeManba,TEGLAR,selectedIntakes);
      if(result.expected!==intakeDynamic.expected||!Array.isArray(result.reports))throw Error('Unexpected intake report shape');
      intakeDynamic=result;
      const order=[320,390,1280].flatMap(width=>selectedIntakes.map(route=>[width,route]));
      if(JSON.stringify(result.reports.map(r=>[r.width,r.route]))!==JSON.stringify(order))intakeFailure('Missing or unexpected intake reports');
      for(const r of result.reports)if(r.passed!==true||r.fatal!==false||r.failed!==null||r.blockedMutation!==0||r.blockedWebSockets!==0||r.errors!==0)intakeFailure(r.failed||'Intake scenario failed or unsafe',r.route,r.width);
      if(result.passed!==result.expected)intakeFailure('Unexpected intake check count');
    }catch(error){intakeFailure(error instanceof Error?error.message:String(error));}
  }
  // Separately counted SAT sample save feedback, without changing earlier audit gates.
  if ((hammasi && SAT_SAMPLE_SAVE_ROUTE.startsWith(prefiks)) || yollar.includes(SAT_SAMPLE_SAVE_ROUTE)) {
    satSampleSaveDynamic.expected = SAT_SAMPLE_SAVE_EXPECTED_CHECKS;
    const satSaveFailure = (message, width = 0, step = 'setup') => {
      xatolar.push({ yol: SAT_SAMPLE_SAVE_ROUTE, kenglik: width, mavzu: 'yorug',
        id: 'tayanch-sat-sample-save-regression', impact: 'serious', yordam: 'Synthetic SAT sample save: ' + step + ': ' + message, joylar: [], soni: 1 });
    };
    try {
      if (SAT_SAMPLE_SAVE_EXPECTED_CHECKS !== 18) throw Error('Unexpected SAT sample fixture configuration');
      if (!yollar.includes(SAT_SAMPLE_SAVE_ROUTE)) throw Error('Required SAT sample route missing from dist audit');
      const result = await satSampleSaveBrowserRegression(brauzer, ASOS + '/', axeManba, TEGLAR);
      if (result.expected !== SAT_SAMPLE_SAVE_EXPECTED_CHECKS || !Array.isArray(result.reports)) throw Error('Unexpected SAT sample report shape');
      satSampleSaveDynamic = result;
      const expectedCases = ['normal-and-skip', 'quota', 'read-denied', 'empty-corrupt', 'malformed-corrupt', 'mixed-and-reset'];
      if (JSON.stringify(result.reports.map(report => report.width)) !== JSON.stringify([320, 390, 1280])) satSaveFailure('Missing or unexpected dynamic viewport reports');
      for (const report of result.reports) {
        if (!Array.isArray(report.failures)) { satSaveFailure('Missing case failure reports', report.width); continue; }
        for (const failure of report.failures) satSaveFailure(failure.message, report.width, failure.case);
        if (report.fatal !== false) satSaveFailure('Uncertain fixture setup or cleanup', report.width);
        if (JSON.stringify(report.passed) !== JSON.stringify(expectedCases)) satSaveFailure('Unexpected dynamic case count or order', report.width);
        if (report.blockedMutation !== 0 || report.blockedWebSockets !== 0 || report.blockedMedia !== 0 || report.pageErrors !== 0) satSaveFailure('Unexpected mutation, WebSocket, media or uncaught page error', report.width);
      }
      if (result.passed !== SAT_SAMPLE_SAVE_EXPECTED_CHECKS) satSaveFailure('Unexpected dynamic check count');
    } catch (error) {
      satSaveFailure(error instanceof Error ? error.message : String(error));
    }
  }
  // Native guidance and fresh onboarding, independent of earlier browser gates.
  const selectedGuidance=GUIDANCE_REGRESSION_ROUTES.filter(route=>
    (hammasi&&route.startsWith(prefiks))||yollar.includes(route));
  if(selectedGuidance.length){
    guidanceDynamic.expected=selectedGuidance.length*2;
    const guidanceFailure=(message,route=selectedGuidance[0],width=0)=>{
      xatolar.push({yol:route,kenglik:width,mavzu:'yorug',id:'tayanch-guidance-regression',impact:'serious',yordam:'Guidance: '+message,joylar:[],soni:1});
    };
    try{
      if(GUIDANCE_EXPECTED_CHECKS!==78||GUIDANCE_REGRESSION_ROUTES.length!==39)throw Error('Unexpected guidance regression configuration');
      for(const route of selectedGuidance)if(!yollar.includes(route))throw Error('Required guidance route missing from dist audit: '+route);
      const result=await guidanceBrowserRegression(brauzer,ASOS,selectedGuidance);
      if(result.expected!==guidanceDynamic.expected||!Array.isArray(result.reports))throw Error('Unexpected guidance report shape');
      guidanceDynamic=result;
      const order=[390,1280].flatMap(width=>selectedGuidance.map(route=>[width,route]));
      if(JSON.stringify(result.reports.map(r=>[r.width,r.route]))!==JSON.stringify(order))guidanceFailure('Missing or unexpected guidance reports');
      for(const r of result.reports)if(r.passed!==true||r.fatal!==false||r.failed!==null||r.blockedMutation!==0||r.blockedWebSockets!==0||r.blockedMedia!==0||r.errors!==0||(r.route==='/uz/ielts/vosita/reja/'&&(r.blockedExternal!==0||r.plannerWrites!==0))||(r.route==='/uz/ielts/qollanma/speaking/'&&(r.blockedExternal!==0||r.speakingWrites!==0||r.recordingAttempts!==0))||(r.route==='/uz/top-admission/davlatlar/'&&(r.blockedExternal!==0||r.countryWrites!==0))||(r.route==='/uz/top-admission/universitetlar/'&&(r.blockedExternal!==0||r.matcherWrites!==0))||(r.route==='/uz/sat/qollanma/math/statistika/'&&(r.blockedExternal!==0||r.statisticsWrites!==0))||(r.route==='/uz/loyiha-portfeli/balka/'&&(r.blockedExternal!==0||r.beamWrites!==0))||(r.route==='/uz/sat/qollanma/math/grafik/'&&(r.blockedExternal!==0||r.graphWrites!==0))||(r.route==='/uz/sat/qollanma/math/birlik-aylana/'&&(r.blockedExternal!==0||r.circleWrites!==0))||(r.route==='/uz/top-admission/qollanma/ariza-zinapoyasi/'&&(r.blockedExternal!==0||r.ladderWrites!==0))||(r.route==='/uz/top-admission/vosita/topshirish-yoli/'&&(r.blockedExternal!==0||r.flipWrites!==0))||(['/uz/top-admission/imtihonlar/','/uz/top-admission/imtihonlar/kfupm-math/','/uz/top-admission/imtihonlar/kfupm-math/mock/','/uz/top-admission/imtihonlar/debrecen-math-physics/','/uz/top-admission/imtihonlar/debrecen-math-physics/mock/','/uz/top-admission/imtihonlar/bme-math-physics/','/uz/top-admission/imtihonlar/bme-math-physics/mock/','/uz/top-admission/imtihonlar/turkiye-quantitative/','/uz/top-admission/imtihonlar/turkiye-quantitative/mock/','/uz/top-admission/imtihonlar/csca-math-physics/','/uz/top-admission/imtihonlar/csca-math-physics/mock/','/uz/top-admission/imtihonlar/mext-natural-a/','/uz/top-admission/imtihonlar/mext-natural-a/mock/','/uz/top-admission/imtihonlar/mbzuai-screening/','/uz/top-admission/imtihonlar/mbzuai-screening/mock/','/uz/top-admission/imtihonlar/esat-math-physics/','/uz/top-admission/imtihonlar/esat-math-physics/mock/'].includes(r.route)&&(r.blockedExternal!==0||r.examWrites!==0)))guidanceFailure(r.failed||'Guidance scenario failed or unsafe',r.route,r.width);
      if(result.passed!==result.expected)guidanceFailure('Unexpected guidance check count');
    }catch(error){guidanceFailure(error instanceof Error?error.message:String(error));}
  }
  // Ravon archive focus: three isolated fictional database scenarios at each width.
  const ravonArchiveRoute='/uz/ravon-nutq/';
  if ((hammasi && ravonArchiveRoute.startsWith(prefiks)) || yollar.includes(ravonArchiveRoute)) {
    ravonArchiveDynamic.expected=2;
    const ravonArchiveFailure=(message,width=0)=>{
      xatolar.push({yol:ravonArchiveRoute,kenglik:width,mavzu:'yorug',id:'tayanch-ravon-archive-regression',impact:'serious',yordam:'Synthetic Ravon archive focus: '+message,joylar:[],soni:1});
    };
    try {
      if(RAVON_ARCHIVE_ROUTE!==ravonArchiveRoute||RAVON_ARCHIVE_EXPECTED_CHECKS!==2)throw Error('Unexpected Ravon archive configuration');
      if(!yollar.includes(ravonArchiveRoute))throw Error('Required Ravon route missing from dist audit');
      const result=await ravonArchiveBrowserRegression(brauzer,ASOS);
      if(result.expected!==2||!Array.isArray(result.reports))throw Error('Unexpected Ravon archive report shape');
      ravonArchiveDynamic=result;
      const order=[390,1280].map(width=>[width,ravonArchiveRoute]);
      if(JSON.stringify(result.reports.map(r=>[r.width,r.route]))!==JSON.stringify(order))ravonArchiveFailure('Missing or unexpected Ravon archive reports');
      for(const r of result.reports)if(r.passed!==true||r.fatal!==false||r.failed!==null||r.blockedMutation!==0||r.blockedExternal!==0||r.blockedWebSockets!==0||r.blockedMedia!==0||r.errors!==0||r.cases!==3||r.deletes!==5||r.opens!==13||r.injectedReadErrors!==1||r.releases!==1||r.denied!==0||r.storageWrites!==0||r.mic!==0||r.record!==0||r.play!==0||r.speak!==0)ravonArchiveFailure(r.failed||'Ravon archive scenario failed or unsafe',r.width);
      if(result.passed!==2)ravonArchiveFailure('Unexpected Ravon archive check count');
    }catch(error){ravonArchiveFailure(error instanceof Error?error.message:String(error));}
  }
  // SAT review reset: three fictional local storage cases at each width.
  const satResetRoute='/uz/sat/vosita/takrorlash/';
  if ((hammasi && satResetRoute.startsWith(prefiks)) || yollar.includes(satResetRoute)) {
    satResetDynamic.expected=2;
    const satResetFailure=(message,width=0)=>{
      xatolar.push({yol:satResetRoute,kenglik:width,mavzu:'yorug',id:'tayanch-sat-reset-regression',impact:'serious',yordam:'Synthetic SAT reset status: '+message,joylar:[],soni:1});
    };
    try {
      if(SAT_RESET_ROUTE!==satResetRoute||SAT_RESET_EXPECTED_CHECKS!==2)throw Error('Unexpected SAT reset configuration');
      if(!yollar.includes(satResetRoute))throw Error('Required SAT review route missing from dist audit');
      const result=await satResetBrowserRegression(brauzer,ASOS);
      if(result.expected!==2||!Array.isArray(result.reports))throw Error('Unexpected SAT reset report shape');
      satResetDynamic=result;
      const order=[390,1280].map(width=>[width,satResetRoute]);
      if(JSON.stringify(result.reports.map(r=>[r.width,r.route]))!==JSON.stringify(order))satResetFailure('Missing or unexpected SAT reset reports');
      for(const r of result.reports)if(r.passed!==true||r.fatal!==false||r.failed!==null||r.blockedMutation!==0||r.blockedExternal!==0||r.blockedWebSockets!==0||r.blockedMedia!==0||r.errors!==0||r.cases!==3||!Number.isInteger(r.probePairs)||r.probePairs<0||r.probePairs>3||r.writes!==2||r.removes!==2||r.metadata!==4||r.failRemoves!==1||r.failReads!==1||r.denied!==0||r.mic!==0||r.media!==0)satResetFailure(r.failed||'SAT reset scenario failed or unsafe',r.width);
      if(result.passed!==2) satResetFailure('Unexpected SAT reset check count');
    }catch(error){satResetFailure(error instanceof Error?error.message:String(error));}
  }
  // Planner storage lifecycle; the prefinalization guidance test still forbids all planner writes.
  const plannerStorageRoute='/uz/ielts/vosita/reja/';
  if ((hammasi && plannerStorageRoute.startsWith(prefiks)) || yollar.includes(plannerStorageRoute)) {
    plannerStorageDynamic.expected=2;
    const plannerStorageFailure=(message,width=0)=>{
      xatolar.push({yol:plannerStorageRoute,kenglik:width,mavzu:'yorug',id:'tayanch-planner-storage-regression',impact:'serious',yordam:'Synthetic planner status: '+message,joylar:[],soni:1});
    };
    try {
      if(PLANNER_STORAGE_ROUTE!==plannerStorageRoute||PLANNER_STORAGE_EXPECTED_CHECKS!==2)throw Error('Unexpected planner storage configuration');
      if(!yollar.includes(plannerStorageRoute))throw Error('Required IELTS planner route missing from dist audit');
      const result=await plannerStorageBrowserRegression(brauzer,ASOS);
      if(result.expected!==2||!Array.isArray(result.reports))throw Error('Unexpected planner storage report shape');
      plannerStorageDynamic=result;
      const order=[390,1280].map(width=>[width,plannerStorageRoute]);
      if(JSON.stringify(result.reports.map(r=>[r.width,r.route]))!==JSON.stringify(order))plannerStorageFailure('Missing or unexpected planner storage reports');
      for(const r of result.reports)if(r.passed!==true||r.fatal!==false||r.failed!==null||r.blockedMutation!==0||r.blockedExternal!==0||r.blockedWebSockets!==0||r.blockedMedia!==0||r.errors!==0||r.writes!==2||r.removes!==1||r.failWrites!==2||r.failRemoves!==1||r.reloadWrites!==0||r.denied!==0||r.mic!==0||r.media!==0)plannerStorageFailure(r.failed||'Planner storage scenario failed or unsafe',r.width);
      if(result.passed!==2)plannerStorageFailure('Unexpected planner storage check count');
    }catch(error){plannerStorageFailure(error instanceof Error?error.message:String(error));}
  }
  // Admission checklist focus: only isolated fictional records, never actual applicant data.
  const admissionFocusRoute='/uz/top-admission/admission-tracker/';
  if ((hammasi && admissionFocusRoute.startsWith(prefiks)) || yollar.includes(admissionFocusRoute)) {
    admissionFocusDynamic.expected=2;
    const admissionFocusFailure=(message,width=0)=>{
      xatolar.push({yol:admissionFocusRoute,kenglik:width,mavzu:'yorug',id:'tayanch-admission-focus-regression',impact:'serious',yordam:'Synthetic admission checklist: '+message,joylar:[],soni:1});
    };
    try {
      if(ADMISSION_FOCUS_ROUTE!==admissionFocusRoute||ADMISSION_FOCUS_EXPECTED_CHECKS!==2)throw Error('Unexpected admission focus configuration');
      if(!yollar.includes(admissionFocusRoute))throw Error('Required admission tracker route missing from dist audit');
      const result=await admissionFocusBrowserRegression(brauzer,ASOS);
      if(result.expected!==2||!Array.isArray(result.reports))throw Error('Unexpected admission focus report shape');
      admissionFocusDynamic=result;
      const order=[390,1280].map(width=>[width,admissionFocusRoute]);
      if(JSON.stringify(result.reports.map(r=>[r.width,r.route]))!==JSON.stringify(order))admissionFocusFailure('Missing or unexpected admission focus reports');
      for(const r of result.reports)if(r.passed!==true||r.fatal!==false||r.failed!==null||r.blockedMutation!==0||r.blockedExternal!==0||r.blockedWebSockets!==0||r.blockedMedia!==0||r.errors!==0||r.writes!==4||r.metadata!==4||r.injectedFailures!==1||r.denied!==0||r.mic!==0||r.media!==0||r.reloadWrites!==0)admissionFocusFailure(r.failed||'Admission focus scenario failed or unsafe',r.width);
      if(result.passed!==2)admissionFocusFailure('Unexpected admission focus check count');
    }catch(error){admissionFocusFailure(error instanceof Error?error.message:String(error));}
  }
  // Separate synthetic official-test tracker counts; never access real student records.
  const officialTrackerRoute = '/uz/sat/vosita/rasmiy-testlar/';
  if ((hammasi && officialTrackerRoute.startsWith(prefiks)) || yollar.includes(officialTrackerRoute)) {
    officialTestDynamic.expected = 2;
    const officialTestFailure = (message, width = 0) => {
      xatolar.push({ yol: officialTrackerRoute, kenglik: width, mavzu: 'yorug',
        id: 'tayanch-official-test-regression', impact: 'serious', yordam: 'Synthetic official-test tracker: ' + message, joylar: [], soni: 1 });
    };
    try {
      if (OFFICIAL_TEST_ROUTE !== officialTrackerRoute || OFFICIAL_TEST_EXPECTED_CHECKS !== 2) throw Error('Unexpected official-test fixture configuration');
      if (!yollar.includes(officialTrackerRoute)) throw Error('Required official-test route missing from dist audit');
      const result = await officialTestBrowserRegression(brauzer, ASOS);
      if (result.expected !== 2 || !Array.isArray(result.reports)) throw Error('Unexpected official-test report shape');
      officialTestDynamic = result;
      const order = [390, 1280].map(width => [width, officialTrackerRoute]);
      if (JSON.stringify(result.reports.map(r => [r.width, r.route])) !== JSON.stringify(order)) officialTestFailure('Missing or unexpected official-test reports');
      for (const r of result.reports) {
        if (r.passed !== true || r.fatal !== false || r.failed !== null || r.blockedMutation !== 0 || r.blockedWebSockets !== 0 || r.blockedMedia !== 0 || r.errors !== 0 || r.permittedWrites !== 2 || r.reloadWrites !== 0 || r.deniedWrites !== 0 || r.microphoneCalls !== 0 || r.mediaPlayCalls !== 0) officialTestFailure('Official-test scenario failed or unsafe', r.width);
      }
      if (result.passed !== 2) officialTestFailure('Unexpected official-test check count');
    } catch (error) {
      officialTestFailure(error instanceof Error ? error.message : String(error));
    }
  }
} finally {
  await brauzer.close();
  server.close();
}

await writeFile('a11y-natija.json', JSON.stringify({ tekshirildi, sahifalar: yollar.length, publicSearchDynamic, libraryDynamic, portfolioDynamic, eyufDynamic, reducedMotionDynamic, navCurrentSemantic, intakeDynamic, satSampleSaveDynamic, guidanceDynamic, officialTestDynamic, admissionFocusDynamic, plannerStorageDynamic, satResetDynamic, ravonArchiveDynamic, xatolar }, null, 2));
const guruh = new Map();
for (const x of xatolar) {
  const k = `${x.id} (${x.impact})`;
  guruh.set(k, (guruh.get(k) ?? new Set()).add(x.yol));
}
console.log(`a11y: ${yollar.length} sahifa × ${KENGLIKLAR.length} kenglik × ${MAVZULAR.length} mavzu = ${tekshirildi} tekshiruv.`);
if (publicSearchDynamic.expected) console.log(`public search synthetic dynamic: ${publicSearchDynamic.passed}/${publicSearchDynamic.expected} checks.`);
if (libraryDynamic.expected) console.log(`library synthetic dynamic: ${libraryDynamic.passed}/${libraryDynamic.expected} checks.`);
if (portfolioDynamic.expected) console.log(`portfolio synthetic dynamic: ${portfolioDynamic.passed}/${portfolioDynamic.expected} checks.`);
if (eyufDynamic.expected) console.log(`EYUF synthetic dynamic: ${eyufDynamic.passed}/${eyufDynamic.expected} checks.`);
if (reducedMotionDynamic.expected) console.log(`reduced motion synthetic dynamic: ${reducedMotionDynamic.passed}/${reducedMotionDynamic.expected} checks.`);
if (navCurrentSemantic.expected) console.log(`current navigation semantic: ${navCurrentSemantic.passed}/${navCurrentSemantic.expected} checks.`);
if (intakeDynamic.expected) console.log(`intake detail: ${intakeDynamic.passed}/${intakeDynamic.expected} checks.`);
if (satSampleSaveDynamic.expected) console.log(`SAT sample save synthetic dynamic: ${satSampleSaveDynamic.passed}/${satSampleSaveDynamic.expected} checks.`);
if (guidanceDynamic.expected) console.log(`guidance native/onboarding: ${guidanceDynamic.passed}/${guidanceDynamic.expected} checks.`);
if (officialTestDynamic.expected) console.log(`official-test tracker synthetic dynamic: ${officialTestDynamic.passed}/${officialTestDynamic.expected} checks.`);
if (admissionFocusDynamic.expected) console.log(`admission checklist focus synthetic dynamic: ${admissionFocusDynamic.passed}/${admissionFocusDynamic.expected} checks.`);
if (plannerStorageDynamic.expected) console.log(`planner storage synthetic dynamic: ${plannerStorageDynamic.passed}/${plannerStorageDynamic.expected} checks.`);
if (satResetDynamic.expected) console.log(`SAT reset synthetic dynamic: ${satResetDynamic.passed}/${satResetDynamic.expected} checks.`);
if (ravonArchiveDynamic.expected) console.log(`Ravon archive synthetic dynamic: ${ravonArchiveDynamic.passed}/${ravonArchiveDynamic.expected} checks.`);
if (!xatolar.length) {
  console.log('a11y: xato yo\'q.');
} else {
  console.log(`a11y: ${xatolar.length} ta xato holati (batafsil: a11y-natija.json).`);
  for (const [k, s] of guruh) console.log(`  ${k}: ${s.size} sahifa, masalan ${[...s].slice(0, 3).join(', ')}`);
  process.exitCode = 1;
}
