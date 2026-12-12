// Adapted from the local Tayanch exam player. Content is loaded as JSON.
import { BAND_JADVALI, LISTENING_JADVALI } from '../../../data/ielts/bandJadvali';
import { tozalaKorsatma, kalitlarniBelgila } from './korsatma';
import { belgilashlarniOqi, belgilashQosh, belgilashOlib, kesishadimi, kesishganniOlib } from './belgilash';
import { holatYoz } from '../../holat';
import { ieltsPro } from '../../../data/ielts/pro';
import { ieltsMockRuxsati, ieltsMockXabari, ieltsMockYakunla } from '../mockLimit';

export function pleyerniBoshla(app, D, katalog, base) {
  const partial = (sec) => D.partialSections.includes(sec);
  const review = (sec) => D.reviewSections.includes(sec);
  const media = (path) => base + path;
  const sections = ['listening', 'reading', 'writing'];
  const defaultTheme = () => document.documentElement.dataset.mavzu === 'qorongi' ? 't-bw' : '';

  // ---------- yordamchilar ----------
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function rich(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[^*])\*(?!\s)(.+?)\*/g, '$1<i>$2</i>'); }
  var store = {
    get: function (k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) { /* */ } }
  };
  function key(sec) {
    return 'tayanch:imtihon:' + (D[sec]?.attemptId || D.id) + ':' + sec;
  }
  var PROFIL = 'tayanch:imtihon:profil';
  var profil = store.get(PROFIL) || { size: '' };
  function saveProfil() { store.set(PROFIL, profil); applyProfil(); }
  function applyProfil() {
    var h = document.documentElement;
    h.classList.remove('t-bw', 't-yb', 's-2', 's-3');
    var theme = profil.theme ?? defaultTheme();
    if (['t-bw', 't-yb'].includes(theme)) h.classList.add(theme);
    if (['s-2', 's-3'].includes(profil.size)) h.classList.add(profil.size);
  }
  applyProfil();
  var ICON = {
    help: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M9.5 9.2a2.6 2.6 0 0 1 5 .9c0 1.7-2.5 2.2-2.5 3.9"/><circle cx="12" cy="17" r=".6" fill="currentColor"/></svg>',
    menu: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    left: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
    right: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    check: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    head: '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1"/><rect x="17" y="14" width="4" height="6" rx="1"/></svg>',
    alert: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M12 7v6"/><circle cx="12" cy="16.5" r=".6" fill="currentColor"/></svg>',
    pen: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 20l4-1 11-11-3-3L5 16l-1 4z"/></svg>'
  };
  var SEC = {
    listening: { name: 'Listening', full: 'IELTS Academic Listening' },
    reading: { name: 'Reading', full: 'IELTS Academic Reading' },
    writing: { name: 'Writing', full: 'IELTS Academic Writing' }
  };
  var ORDER = sections.filter(function (s) { return D[s]; });
  var TYPE_LABEL = { gap: 'Completion', choice: 'Multiple choice', multi: 'Multiple choice', tfng: 'True / False / Not Given', ynng: 'Yes / No / Not Given', match: 'Matching' };

  function band(sec, n) {
    const jadval = sec === 'listening' ? LISTENING_JADVALI : BAND_JADVALI;
    return jadval.find((qator) => n >= qator.dan)?.band?.toFixed(1) ?? '–';
  }
  // Natija qutisi: past ballda "–" o'rniga eng past band chegarasi, keyingi band uchun nechta to'g'ri javob kerakligi.
  function bandMatn(sec, n) {
    var b = band(sec, n);
    if (b !== '–') return b;
    var jadval = sec === 'listening' ? LISTENING_JADVALI : BAND_JADVALI;
    var eng = jadval.filter(function (q) { return q.band != null; }).pop();
    return eng ? '<' + eng.band.toFixed(1) : '–';
  }
  function keyingiBand(sec, n) {
    var jadval = sec === 'listening' ? LISTENING_JADVALI : BAND_JADVALI;
    var keyin = jadval.filter(function (q) { return q.band != null && q.dan > n; }).pop();
    return keyin ? { band: keyin.band.toFixed(1), kerak: keyin.dan - n } : null;
  }

  // ---------- bo'lim indeksi ----------
  function parts(sec) { return sec === 'listening' ? D.listening.parts : D.reading.passages; }
  function groupNums(g) {
    if (g.type === 'multi') return g.nums.slice();
    if (g.type === 'gap') {
      var out = [];
      (g.lines || []).forEach(function (l) { var m, re = /\[\[(\d+)\]\]/g; while ((m = re.exec(l))) out.push(+m[1]); });
      return out;
    }
    return g.items.map(function (it) { return it.n; });
  }
  var INDEX = {};
  function index(sec) {
    if (INDEX[sec]) return INDEX[sec];
    var list = [], byNum = {};
    parts(sec).forEach(function (p, pi) {
      p._nums = [];
      p.groups.forEach(function (g) {
        var nums = groupNums(g);
        if (g.type === 'multi') {
          var it = { key: nums.join('-'), nums: nums, part: pi, g: g };
          list.push(it); nums.forEach(function (n) { byNum[n] = it; p._nums.push(n); });
        } else {
          nums.forEach(function (n) { var it = { key: String(n), nums: [n], part: pi, g: g }; list.push(it); byNum[n] = it; p._nums.push(n); });
        }
      });
    });
    INDEX[sec] = { list: list, byNum: byNum };
    return INDEX[sec];
  }
  function allNums(sec) { var a = []; index(sec).list.forEach(function (it) { a = a.concat(it.nums); }); return a; }

  // ---------- holat ----------
  var S = null; // { sec, answers:{}, flags:{}, part, cur, startedAt, deadline, submittedAt, practice, words, pauseMs, pausedAt, rate, notes:[{id,p,s,e,q,t}] }
  var timerId = null;
  function load(sec) { return store.get(key(sec)); }
  function vaqtKaliti(sec, stamp) { return key(sec) + ':' + stamp; }
  function loadResult(sec, stamp) {
    var st = load(sec);
    if (!stamp || st && String(st.startedAt) === stamp) return st;
    return /^\d{10,14}$/.test(stamp) ? store.get(vaqtKaliti(sec, stamp)) : null;
  }
  function natijaSuffiksi(stamp) { return /^\d{10,14}$/.test(stamp || '') ? '/' + stamp : ''; }
  function toliq(sec) {
    return sec !== 'writing' && !partial(sec) && !review(sec) && !D.passagePractice && allNums(sec).length === 40;
  }
  function testKey(sec) { return 'mock:' + (D[sec]?.attemptId || D.id); }
  var yangiRuxsat = null;
  function save() { if (S && !S._check) store.set(key(S.sec), S); }
  function now() { return Date.now(); }

  // ---------- marshrut ----------
  function go(h) { if (location.hash === '#' + h) route(); else location.hash = h; }
  window.addEventListener('hashchange', route);
  function route() {
    stopTimer(); stopAudio(); closePop(); if (notesPanel) { notesPanel.remove(); notesPanel = null; }
    var h = location.hash.replace('#', '') || 'start';
    var m = h.split('/');
    if (m[0] === 'start' || !ORDER.includes(m[1])) return renderStart();
    if (m[0] === 'begin' && D[m[1]]) return renderBegin(m[1], m[2] === 'again');
    if (m[0] === 'test' && D[m[1]]) return void openSection(m[1]);
    if (m[0] === 'review' && D[m[1]]) return void openSection(m[1], true);
    if (m[0] === 'result' && D[m[1]]) return renderResult(m[1], m[2]);
    if (m[0] === 'check' && D[m[1]] && m[1] !== 'writing') return renderCheck(m[1], m[2]);
    renderStart();
  }

  // ---------- umumiy bo'laklar ----------
  function header(sec, extra) {
    var who = '<span>' + esc(extra || (SEC[sec] ? SEC[sec].full : 'IELTS Academic')) + '</span>';
    var right = '';
    if (sec === 'listening' && S && !S.submittedAt) right += '<label class="vol">Volume <input type="range" min="0" max="1" step="0.05" value="' + (Number.isFinite(profil.vol) ? profil.vol : 0.8) + '" data-act="vol" aria-label="Volume"></label>';
    if (sec === 'reading' && S && S.sec === 'reading' && !S.submittedAt && !S._check) right += '<button class="btn notesbtn" type="button" data-act="notes" aria-expanded="false">Notes <span data-ncount>' + ((S.notes || []).length) + '</span></button>';
    right += '<button class="ibtn" type="button" data-act="help" aria-label="Help">' + ICON.help + '</button>';
    right += '<button class="ibtn" type="button" data-act="menu" aria-label="Options">' + ICON.menu + '</button>';
    return '<header class="hdr"><div class="hdr-l"><span class="brand">Tayanch</span><span class="vbar"></span><div class="who">' + who + '</div></div>' +
      '<div class="timer-w"><div class="timer" id="timer" aria-live="off"></div>' + (S && S.practice && !S.submittedAt && S.sec === sec ? '<button class="btn pausebtn" type="button" data-pause aria-pressed="false">Pause</button>' : '') + '</div><div class="hdr-r">' + right + '</div></header>';
  }
  function bindHeader() {
    app.querySelectorAll('[data-act="help"]').forEach(function (b) { b.onclick = showHelp; });
    app.querySelectorAll('[data-act="menu"]').forEach(function (b) { b.onclick = showMenu; });
    app.querySelectorAll('[data-act="notes"]').forEach(function (b) { b.onclick = function () { if (notesPanel) closeNotes(); else openNotes(); }; });
    var v = app.querySelector('[data-act="vol"]');
    if (v) v.oninput = function () { profil.vol = +v.value; store.set(PROFIL, profil); if (audio) audio.volume = profil.vol; };
  }
  function dialog(html, onClose) {
    var d = document.createElement('dialog');
    d.innerHTML = html;
    d.querySelector('h2').id = 'mock-dialog-title';
    d.setAttribute('aria-labelledby', 'mock-dialog-title');
    document.body.appendChild(d);
    d.addEventListener('close', function () { d.remove(); if (onClose) onClose(d.returnValue); });
    d.showModal();
    return d;
  }
  function showHelp() {
    var d = dialog('<h2>Help</h2><ul><li>Select a question number at the bottom to go to it.</li><li>Use the arrows to move to the next or previous question.</li>' +
      '<li>Reading: select words in the text and choose <b>Highlight</b> or <b>Comment</b>. Open <b>Notes</b> to see all your comments.</li><li>Your answers are saved automatically on this computer.</li>' +
      '<li>When you finish, select <b>✓</b> to review and submit.</li></ul><div class="dfoot"><button class="btn pri" value="ok" formmethod="dialog" type="button" data-x>Close</button></div>');
    d.querySelector('[data-x]').onclick = function () { d.close(); };
  }
  function showMenu() {
    var th = [['', 'Black on white'], ['t-bw', 'White on black'], ['t-yb', 'Yellow on black']];
    var sz = [['', 'Regular'], ['s-2', 'Large'], ['s-3', 'Extra large']];
    function seg(list, cur, name) { return '<div class="seg">' + list.map(function (x) { return '<button type="button" data-' + name + '="' + x[0] + '" class="' + (cur === x[0] ? 'on' : '') + '">' + x[1] + '</button>'; }).join('') + '</div>'; }
    var d = dialog('<h2>Options</h2><div class="mgroup"><b>Colours</b>' + seg(th, profil.theme ?? defaultTheme(), 'th') + '</div><div class="mgroup"><b>Text size</b>' + seg(sz, profil.size || '', 'sz') + '</div>' +
      '<div class="dfoot"><button class="btn" type="button" data-home>Exit to mock start</button><button class="btn pri" type="button" data-x>Close</button></div>');
    d.querySelectorAll('[data-th]').forEach(function (b) { b.onclick = function () { profil.theme = b.dataset.th; saveProfil(); d.querySelectorAll('[data-th]').forEach(function (x) { x.classList.toggle('on', x === b); }); }; });
    d.querySelectorAll('[data-sz]').forEach(function (b) { b.onclick = function () { profil.size = b.dataset.sz; saveProfil(); d.querySelectorAll('[data-sz]').forEach(function (x) { x.classList.toggle('on', x === b); }); }; });
    d.querySelector('[data-x]').onclick = function () { d.close(); };
    d.querySelector('[data-home]').onclick = function () { d.close(); go('start'); };
  }

  // ---------- boshlash ekrani ----------
  function sectionMeta(sec) {
    if (sec === 'listening') return D.listening.parts.length + ' parts · ' + allNums('listening').length + ' questions · about ' + Math.round((D.listening.minutes || 30)) + ' minutes';
    if (sec === 'reading') return D.reading.passages.length + ' passage' + (D.reading.passages.length > 1 ? 's' : '') + ' · ' + allNums('reading').length + ' questions · ' + (D.reading.minutes || 60) + ' minutes';
    return D.writing.tasks.length + ' task' + (D.writing.tasks.length > 1 ? 's' : '') + ' · ' + (D.writing.minutes || 60) + ' minutes';
  }
  // "What is inside": har qism mavzusi va savol turlari soni (javob kalitisiz)
  function yassiMatn(h) { var d = document.createElement('div'); d.innerHTML = rich(h || ''); return (d.textContent || '').replace(/\s+/g, ' ').trim(); }
  function ichida(sec) {
    try {
      var qatorlar = [];
      if (sec === 'writing') {
        D.writing.tasks.forEach(function (t, i) { qatorlar.push('<li><b>Task ' + (i + 1) + '</b>' + (t.min ? ' · at least ' + t.min + ' words' : '') + '</li>'); });
      } else {
        var ix = index(sec);
        parts(sec).forEach(function (p, pi) {
          var nums = p._nums || [], turlar = {}, tartib = [];
          ix.list.forEach(function (it) {
            if (it.part !== pi) return;
            var l = it.g.label || TYPE_LABEL[it.g.type] || 'Other';
            if (!turlar[l]) { turlar[l] = 0; tartib.push(l); }
            turlar[l] += it.nums.length;
          });
          var nom = sec === 'reading' ? yassiMatn(p.title) : (p.title && !/^part\s*\d+$/i.test(p.title) ? yassiMatn(p.title) : '');
          var ab = nums.length ? ' · questions ' + Math.min.apply(null, nums) + '–' + Math.max.apply(null, nums) : '';
          qatorlar.push('<li><b>' + (sec === 'reading' ? 'Passage ' : 'Part ') + (pi + 1) + '</b>' + (nom ? ': ' + esc(nom) : '') + ab +
            (tartib.length ? '<span class="turlar">' + tartib.map(function (l) { return esc(l) + ' ' + turlar[l]; }).join(' · ') + '</span>' : '') + '</li>');
        });
      }
      return qatorlar.length ? '<details class="ichida"><summary>What is inside</summary><ul>' + qatorlar.join('') + '</ul></details>' : '';
    } catch (e) { return ''; }
  }
  function renderStart() {
    S = null;
    var rows = ORDER.map(function (sec) {
      var st = load(sec), status = '', acts = '';
      if (st && st.submittedAt) {
        status = sec === 'writing' ? ' · <b>Submitted</b>' : ' · <b>Result: ' + score(sec, st).correct + '/' + allNums(sec).length + '</b>';
        acts = '<a class="btn" href="#result/' + sec + '">View result</a><button class="btn" type="button" data-retake="' + sec + '">Retake</button>';
      } else if (st && st.startedAt) {
        status = ' · <b>In progress</b>';
        acts = '<a class="btn pri" href="#test/' + sec + '">Continue</a><button class="btn" type="button" data-retake="' + sec + '">Start again</button>';
      } else {
        acts = '<a class="btn pri" href="#begin/' + sec + '">Start</a>';
      }
      return '<div class="secrow"><div><h2>' + SEC[sec].name + '</h2><div class="meta">' + esc(sectionMeta(sec)) + (partial(sec) ? ' · Partial set' : sec !== 'writing' && !D.passagePractice && allNums(sec).length !== 40 ? ' · Nonstandard length' : '') + (review(sec) ? ' · Answer key under review' : '') + status + '</div>' + ichida(sec) + '</div><div class="act">' + acts + '</div></div>';
    }).join('');
    var missing = (D.missing || []).map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('');
    app.innerHTML = header('', D.title) +
      '<main class="page"><div class="wrap"><a href="' + esc(katalog) + '">Back to mock tests</a><h1 class="pt">' + esc(D.title) + '</h1>' +
      (D.subtitle ? '<p class="note">' + esc(D.subtitle) + '</p>' : '') +
      (ORDER.length > 1 ? '<div class="secrow"><div><h2>Combined practice</h2><div class="meta">' + ORDER.map(function (s) { return SEC[s].name; }).join(' → ') + ', one after another</div></div><div class="act"><button class="btn pri" type="button" data-full>Start combined practice</button></div></div>' : '') +
      rows +
      (missing ? '<div class="box" style="margin-top:18px"><h2>Not in this mock</h2><ul>' + missing + '</ul></div>' : '') +
      '<p class="note" style="margin-top:22px">Practice mock for self-study. Answers are saved only in this browser. The band is an estimate, not an official score.</p></div></main>';
    bindHeader();
    var full = app.querySelector('[data-full]');
    if (full) full.onclick = function () { store.set(key('flow'), { full: true }); go('begin/' + ORDER[0]); };
    app.querySelectorAll('[data-retake]').forEach(function (b) {
      b.onclick = function () {
        var sec = b.dataset.retake;
        var st = load(sec);
        var d = dialog('<h2>Start ' + SEC[sec].name + ' again?</h2><p>' +
          (st?.submittedAt ? 'Your previous result will stay in your history.' : 'A new attempt replaces your unfinished answers.') +
          '</p><div class="dfoot"><button class="btn" type="button" data-n>Cancel</button><button class="btn pri" type="button" data-y>Continue</button></div>');
        d.querySelector('[data-n]').onclick = function () { d.close(); };
        d.querySelector('[data-y]').onclick = function () { store.del(key('flow')); d.close(); go('begin/' + sec + '/again'); };
      };
    });
  }

  // ---------- bo'lim oldi (ko'rsatmalar) ----------
  function renderBegin(sec, again) {
    var st = load(sec);
    if (!again && st && st.startedAt && !st.submittedAt) return go('test/' + sec);
    var instr, info;
    if (sec === 'listening') {
      instr = ['Answer <b>all</b> the questions.', 'You can change your answers at any time during the test.', 'The recording plays <b>once</b>. You cannot pause or replay it.'];
      info = ['There are ' + allNums(sec).length + ' questions in this test, in ' + D.listening.parts.length + ' parts.', 'Each question carries one mark.', 'You will have 2 minutes to check your answers at the end.'];
    } else if (sec === 'reading') {
      instr = ['Answer <b>all</b> the questions.', 'You can change your answers at any time during the test.'];
      info = ['There are ' + allNums(sec).length + ' questions in this test.', 'Each question carries one mark.', 'There are ' + D.reading.passages.length + ' parts to the test.'];
    } else {
      instr = ['Answer <b>both</b> parts.', 'You can change your answers at any time during the test.'];
      info = ['There are two parts in this test.', 'Part 2 contributes twice as much as Part 1 to the writing score.', 'Copy, paste and spell check are turned off.'];
    }
    var mins = sec === 'reading' ? (D.reading.minutes || 60) + ' minutes' : sec === 'writing' ? (D.writing.minutes || 60) + ' minutes' : 'approximately ' + (D.listening.minutes || 30) + ' minutes';
    var sound = sec === 'listening' ? '<div class="sound">' + ICON.head + '<div><b>Check your sound</b><p>Put on your headphones and play the sample. Adjust the volume before you start.</p></div>' +
      '<div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><button class="btn" type="button" data-sample>Play sample</button><label class="vol">Volume <input type="range" min="0" max="1" step="0.05" value="' + (Number.isFinite(profil.vol) ? profil.vol : 0.8) + '" data-act="vol"></label></div></div>' +
      '' : '';
    var mode = '<fieldset class="mode"><legend>Mode</legend>' +
      '<label class="chk"><input type="radio" name="mode" value="exam" checked> <span><b>Exam</b>: timed like the real test. ' + (sec === 'listening' ? 'The recording plays once. ' : '') + 'The test ends when the time is up.</span></label>' +
      '<label class="chk"><input type="radio" name="mode" value="practice"> <span><b>Practice</b>: you can pause. When the time is up, you can keep working.' + (sec === 'listening' ? ' You can pause, replay and slow down the recording.' : '') + '</span></label></fieldset>';
    app.innerHTML = header(sec, D.title) + '<main class="page"><div class="wrap"><div style="display:flex;justify-content:space-between;align-items:baseline;gap:12px;flex-wrap:wrap"><h1 class="pt">IELTS ' + SEC[sec].name + '</h1><span class="note">Time: ' + mins + ' · ' + (sec === 'writing' ? '2 tasks' : allNums(sec).length + ' questions') + '</span></div>' +
      '<div class="box"><h2>Instructions to candidates</h2><ul>' + instr.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>' +
      '<div class="info"><h2>Information for candidates</h2><ul>' + info.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>' + sound + mode +
      '<div class="startfoot"><a href="#start">Back to the mock</a><button class="btn pri" type="button" data-go>Start test</button></div>' +
      '<div class="info" data-limit role="status" tabindex="-1" hidden></div></div></main>';
    bindHeader();
    var smp = app.querySelector('[data-sample]');
    if (smp) {
      var a = null;
      smp.onclick = function () {
        if (a) { a.pause(); a = null; smp.textContent = 'Play sample'; return; }
        a = new Audio(media(D.listening.audio)); a.volume = profil.vol != null ? profil.vol : 0.8;
        a.currentTime = 0; a.play().catch(function () { smp.textContent = 'Try sample again'; a = null; });
        smp.textContent = 'Stop sample';
        setTimeout(function () { if (a) { a.pause(); a = null; smp.textContent = 'Play sample'; } }, 8000);
      };
      app.querySelector('[data-act="vol"]').oninput = function (e) { profil.vol = +e.target.value; store.set(PROFIL, profil); if (a) a.volume = profil.vol; };
    }
    var tugma = app.querySelector('[data-go]'), holat = app.querySelector('[data-limit]');
    tugma.onclick = async function () {
      var m = app.querySelector('input[name="mode"]:checked'), practice = !!(m && m.value === 'practice');
      if (smp && smp.textContent === 'Stop sample') smp.click();
      tugma.disabled = true;
      holat.hidden = true;
      var old = load(sec);
      // Arxivga yozish muvaffaqiyatsiz bo'lsa, avvalgi javoblarni almashtirmaymiz.
      if (old?.submittedAt && !store.get(vaqtKaliti(sec, old.startedAt)) && !store.set(vaqtKaliti(sec, old.startedAt), old)) {
        return xotiraXabari();
      }
      var auth = null;
      if (toliq(sec)) {
        auth = await ieltsMockRuxsati(sec, testKey(sec), { replace: old?.serverAttemptId });
        if (!tugma.isConnected) return;
        if (auth.status !== 'authorized' && auth.status !== 'open') {
          ieltsMockXabari(holat, sec, auth, 'btn pri');
          holat.focus();
          tugma.disabled = false;
          return;
        }
      }
      startSection(sec, practice, auth?.status === 'authorized' ? auth : null, function (st) {
        if (!tugma.isConnected) return;
        if (!store.set(key(sec), st)) return xotiraXabari();
        yangiRuxsat = st.serverAttemptId ?? null;
        go('test/' + sec);
      });
    };
    function xotiraXabari() {
      holat.lang = 'uz';
      holat.textContent = 'Brauzerda joy yetarli emas. Urinishni saqlab bo‘lmadi.';
      holat.hidden = false;
      holat.focus();
      tugma.disabled = false;
    }
  }

  function startSection(sec, practice, auth, show) {
    var st = { sec: sec, answers: {}, flags: {}, part: 0, cur: null, startedAt: auth?.startedAt ?? now(), practice: !!practice, words: {}, pauseMs: 0, pausedAt: null, title: D.title, u: location.pathname };
    if (auth) st.serverAttemptId = auth.id;
    if (sec === 'listening') {
      // davomiylik audio metama'lumotidan aniqlanadi; topilmasa 40 daqiqa
      var a = new Audio(); a.preload = 'metadata'; a.src = media(D.listening.audio);
      var done = false;
      var fin = function (dur) {
        if (done) return; done = true;
        st.audioDur = dur || 0;
        st.deadline = st.startedAt + ((dur || 38 * 60) + 120) * 1000;
        show(st);
      };
      a.onloadedmetadata = function () { fin(isFinite(a.duration) ? a.duration : 0); };
      a.onerror = function () { fin(0); };
      setTimeout(function () { fin(0); }, 4000);
      return;
    }
    var mins = sec === 'reading' ? (D.reading.minutes || 60) : (D.writing.minutes || 60);
    st.deadline = st.startedAt + mins * 60000;
    show(st);
  }

  // ---------- taymer ----------
  function stopTimer() { if (timerId) { clearInterval(timerId); timerId = null; } }
  // pauzalarsiz o'tgan vaqt (ms)
  function faolVaqt(st, t) {
    t = t || now();
    return Math.max(0, t - st.startedAt - (st.pauseMs || 0) - (st.pausedAt ? t - st.pausedAt : 0));
  }
  function tick() {
    var el = document.getElementById('timer');
    if (!S || !el) return;
    if (S.practice) {
      if (S.pausedAt) { el.className = 'timer'; el.innerHTML = '<strong>Paused</strong>'; return; }
      var used = faolVaqt(S);
      if (!S.deadline) { el.className = 'timer'; el.innerHTML = '<strong>' + Math.floor(used / 60000) + '</strong> minutes'; return; }
      var lim = S.deadline - S.startedAt, rest = lim - used;
      if (rest <= 0) {
        el.className = 'timer low';
        el.innerHTML = 'Time is up · <strong>+' + Math.floor(-rest / 60000) + '</strong> min';
        if (!vaqtXabari) { vaqtXabari = true; showNotice('Time is up. Keep working or submit.'); }
        return;
      }
      var pm = Math.ceil(rest / 60000);
      el.className = 'timer' + (rest < 5 * 60000 ? ' low' : '');
      el.innerHTML = rest < 60000 ? '<strong>' + Math.ceil(rest / 1000) + '</strong> seconds left' : '<strong>' + pm + '</strong> minute' + (pm === 1 ? '' : 's') + ' left';
      return;
    }
    if (!S.deadline) {
      var up = Math.floor((now() - S.startedAt) / 60000);
      el.innerHTML = '<strong>' + up + '</strong> minutes';
      return;
    }
    var left = S.deadline - now();
    if (left <= 0) { el.innerHTML = '<strong>0</strong> minutes left'; stopTimer(); submit(true); return; }
    var mins = Math.ceil(left / 60000);
    el.className = 'timer' + (left < 5 * 60000 ? ' low' : '');
    el.innerHTML = left < 60000 ? '<strong>' + Math.ceil(left / 1000) + '</strong> seconds left' : '<strong>' + mins + '</strong> minute' + (mins === 1 ? '' : 's') + ' left';
  }
  var vaqtXabari = false;
  function startTimer() { stopTimer(); vaqtXabari = false; timerId = setInterval(tick, 1000); tick(); bindPause(); }

  // ---------- pauza (faqat Practice) ----------
  function bindPause() {
    var b = app.querySelector('[data-pause]');
    if (!b || !S || !S.practice) return;
    b.onclick = function () { if (S.pausedAt) resume(); else pause(); };
    if (S.pausedAt) showPause(false);
  }
  function pause() {
    if (!S || !S.practice || S.pausedAt || S.submittedAt) return;
    S.pausedAt = now();
    S.pauseAudio = !!(audio && !audio.paused && !audio.ended);
    if (audio) { S.audioPos = audio.currentTime; audio.pause(); }
    save(); closePop(); showPause(true);
  }
  function showPause(focus) {
    var b = app.querySelector('[data-pause]');
    if (b) { b.textContent = 'Resume'; b.setAttribute('aria-pressed', 'true'); }
    var main = app.querySelector('.exam-main');
    if (main && !main.querySelector('.pauseov')) {
      var ov = document.createElement('div');
      ov.className = 'pauseov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-labelledby', 'pause-h');
      ov.innerHTML = '<div><h2 id="pause-h">Paused</h2><p>The timer is stopped. Your answers are saved.</p><button class="btn pri" type="button" data-resume>Resume</button></div>';
      main.appendChild(ov);
      Array.prototype.forEach.call(main.children, function (c) { if (c !== ov) c.inert = true; });
      ov.querySelector('[data-resume]').onclick = resume;
      ov.addEventListener('keydown', function (e) { if (e.key === 'Tab') { e.preventDefault(); ov.querySelector('[data-resume]').focus(); } });
      if (focus !== false) ov.querySelector('[data-resume]').focus();
    }
    tick();
  }
  function resume() {
    if (!S || !S.pausedAt) return;
    S.pauseMs = (S.pauseMs || 0) + (now() - S.pausedAt);
    S.pausedAt = null; save();
    var main = app.querySelector('.exam-main'), ov = main && main.querySelector('.pauseov');
    if (ov) { ov.remove(); Array.prototype.forEach.call(main.children, function (c) { c.inert = false; }); }
    var b = app.querySelector('[data-pause]');
    if (b) { b.textContent = 'Pause'; b.setAttribute('aria-pressed', 'false'); b.focus(); }
    if (audio && S.pauseAudio && !audio.ended) audio.play().catch(function () { /* foydalanuvchi o'zi bosadi */ });
    S.pauseAudio = false;
    tick();
  }

  // ---------- audio ----------
  var audio = null;
  function stopAudio() { if (audio) { audio.pause(); audio.removeAttribute('src'); audio.load(); audio = null; } }
  function setupAudio() {
    var el = audio = new Audio(media(D.listening.audio));
    audio.volume = profil.vol != null ? profil.vol : 0.8;
    var status = app.querySelector('.who span');
    var startAt = S.practice ? (S.audioPos || 0) : Math.max(0, (now() - S.startedAt) / 1000);
    function setStatus(t) { if (status) status.textContent = 'IELTS Academic Listening · ' + t; }
    audio.addEventListener('ended', function () {
      if (audio !== el || !S) return;
      setStatus('Audio finished');
      showNotice(S.practice ? 'The recording has finished.' : 'The recording has finished. You have 2 minutes to check your answers.');
    });
    audio.addEventListener('error', function () {
      if (audio === el) showNotice('The recording could not load. Reload the page to try again.');
    });
    audio.addEventListener('playing', function () { setStatus('Audio is playing'); });
    audio.addEventListener('pause', function () { if (!el.ended) setStatus('Audio paused'); });
    if (S.practice) {
      audio.playbackRate = S.rate || 1;
      audio.addEventListener('timeupdate', function () { if (!S || audio !== el) return; S.audioPos = el.currentTime; if (Math.floor(el.currentTime) % 5 === 0) save(); });
      audioUI();
    }
    var begin = function () {
      if (el !== audio) return;
      if (S.practice && S.pausedAt) { if (startAt > 0) { try { el.currentTime = startAt; } catch (e) { /* */ } } return; }
      if (startAt > 0) { try { el.currentTime = startAt; } catch (e) { /* */ } }
      audio.play().then(function () { hideNotice(); }).catch(function () {
        showNotice('<button class="btn pri" type="button" data-play>' + (startAt > 1 ? 'Continue the recording' : 'Play the recording') + '</button>');
        var p = app.querySelector('[data-play]'); if (p) p.onclick = function () { el.play().then(hideNotice).catch(function () { showNotice('The recording could not play. Reload the page to try again.'); }); };
      });
    };
    if (!S.practice && S.audioDur && startAt >= S.audioDur) { setStatus('Audio finished'); return; }
    if (audio.readyState >= 1) begin(); else audio.addEventListener('loadedmetadata', begin, { once: true });
    // 3 soniyada boshlanmasa (brauzer avtomatik chalishni to'xtatsa), qo'lda boshlash tugmasi
    var a0 = audio;
    setTimeout(function () {
      if (audio !== a0 || !audio.paused || audio.ended || S.practice) return;
      showNotice('<button class="btn pri" type="button" data-play>' + (startAt > 1 ? 'Continue the recording' : 'Play the recording') + '</button>');
      var p = app.querySelector('[data-play]'); if (p) p.onclick = function () { el.play().then(hideNotice).catch(function () { showNotice('The recording could not play. Reload the page to try again.'); }); };
    }, 3000);
  }
  function vaqtMatn(x) { x = Math.max(0, Math.floor(x || 0)); return Math.floor(x / 60) + ':' + ('0' + (x % 60)).slice(-2); }
  // Practice Listening: ijro, surish, tezlik
  function audioUI() {
    if (!audio || !S || !S.practice) return;
    var old = app.querySelector('.aplay'); if (old) old.remove();
    var el = audio, rate = S.rate || 1;
    var w = document.createElement('div');
    w.className = 'aplay'; w.setAttribute('role', 'group'); w.setAttribute('aria-label', 'Recording controls');
    w.innerHTML = '<button class="btn" type="button" data-ap aria-label="Play">Play</button>' +
      '<button class="btn" type="button" data-back aria-label="Back 10 seconds">−10 s</button>' +
      '<input type="range" min="0" max="1" step="1" value="0" data-seek aria-label="Recording position">' +
      '<span class="atime" data-at>0:00 / 0:00</span>' +
      '<label class="arate">Speed <select data-rate>' + [0.75, 1, 1.25].map(function (v) { return '<option value="' + v + '"' + (v === rate ? ' selected' : '') + '>' + v + '×</option>'; }).join('') + '</select></label>';
    var b = app.querySelector('.banner'); if (b) b.parentNode.insertBefore(w, b.nextSibling);
    var ap = w.querySelector('[data-ap]'), sk = w.querySelector('[data-seek]'), at = w.querySelector('[data-at]'), surilmoqda = false;
    function yangila() {
      if (audio !== el) return;
      var d = isFinite(el.duration) ? el.duration : (S && S.audioDur) || 0;
      sk.max = Math.max(1, Math.floor(d));
      if (!surilmoqda) sk.value = Math.floor(el.currentTime);
      sk.setAttribute('aria-valuetext', vaqtMatn(el.currentTime) + ' of ' + vaqtMatn(d));
      at.textContent = vaqtMatn(el.currentTime) + ' / ' + vaqtMatn(d);
      var pl = !el.paused && !el.ended;
      ap.textContent = pl ? 'Pause' : 'Play'; ap.setAttribute('aria-label', pl ? 'Pause recording' : 'Play recording');
    }
    ['timeupdate', 'play', 'pause', 'ended', 'loadedmetadata'].forEach(function (ev) { el.addEventListener(ev, yangila); });
    ap.onclick = function () { if (el.paused || el.ended) el.play().then(hideNotice).catch(function () { showNotice('The recording could not play. Reload the page to try again.'); }); else el.pause(); };
    w.querySelector('[data-back]').onclick = function () { el.currentTime = Math.max(0, el.currentTime - 10); yangila(); };
    sk.oninput = function () { surilmoqda = true; at.textContent = vaqtMatn(+sk.value) + ' / ' + vaqtMatn(+sk.max); };
    sk.onchange = function () { surilmoqda = false; el.currentTime = +sk.value; S.audioPos = el.currentTime; save(); yangila(); };
    w.querySelector('[data-rate]').onchange = function (e) { S.rate = +e.target.value; el.playbackRate = S.rate; save(); };
    yangila();
  }
  function showNotice(html) { var n = app.querySelector('.notice'); if (!n) { n = document.createElement('div'); n.className = 'notice'; var b = app.querySelector('.banner'); if (b) b.parentNode.insertBefore(n, b.nextSibling); } n.innerHTML = html; }
  function hideNotice() { var n = app.querySelector('.notice'); if (n) n.remove(); }

  // ---------- bo'limni ochish ----------
  async function openSection(sec, forReview) {
    var st = load(sec);
    if (!st || !st.startedAt) return go('begin/' + sec);
    if (st.submittedAt) return go('result/' + sec);
    if (st.serverAttemptId && st.serverAttemptId !== yangiRuxsat && (S?._check || st.serverAttemptId !== S?.serverAttemptId)) {
      S = null;
      app.innerHTML = header(sec, D.title) + '<main class="page"><div class="wrap"><h1 class="pt">' + SEC[sec].name +
        '</h1><div class="info" data-limit role="status" tabindex="-1" lang="uz">Urinish tekshirilmoqda…</div>' +
        '<div class="startfoot"><a href="#start">Back to the mock</a><button class="btn" type="button" lang="uz" data-retry hidden>Qayta urinish</button></div></div></main>';
      bindHeader();
      var holat = app.querySelector('[data-limit]');
      var r = await ieltsMockRuxsati(sec, testKey(sec), { resume: st.serverAttemptId });
      if (!holat.isConnected) return;
      if (r.status !== 'authorized') {
        ieltsMockXabari(holat, sec, r.status === 'open' ? { status: 'unavailable' } : r, 'btn pri');
        var retry = app.querySelector('[data-retry]');
        retry.hidden = r.status !== 'error';
        retry.onclick = function () { void openSection(sec, forReview); };
        holat.focus();
        return;
      }
    }
    yangiRuxsat = null;
    S = st;
    if (forReview) return renderReview(sec);
    if (sec === 'writing') return renderWriting();
    renderQA();
  }

  function partIntro(sec, p, pi) {
    var nums = p._nums || []; index(sec);
    nums = parts(sec)[pi]._nums;
    var a = Math.min.apply(null, nums), b = Math.max.apply(null, nums);
    if (p.intro) return p.intro;
    return sec === 'listening' ? 'Listen and answer questions ' + a + '–' + b + '.' : 'Read the text and answer questions ' + a + '–' + b + '.';
  }

  // ---------- savollarni chizish ----------
  function optLetters(g) { return (g.options || []).map(function (o) { return o[0]; }); }
  function gapInput(n, g) {
    var v = S.answers[n] || '';
    var cur = S.cur === n ? ' cur' : '';
    if (g.options && g.options.length) {
      return '<span class="gapw' + cur + '" id="q-' + n + '" data-q="' + n + '"><span class="qn">' + n + '</span><select class="gsel" data-n="' + n + '" aria-label="Question ' + n + '"><option value=""></option>' +
        optLetters(g).map(function (l) { return '<option' + (v === l ? ' selected' : '') + '>' + esc(l) + '</option>'; }).join('') + '</select></span>';
    }
    return '<span class="gapw' + cur + '" id="q-' + n + '" data-q="' + n + '"><input class="gap" data-n="' + n + '" value="' + esc(v) + '" placeholder="' + n + '" aria-label="Question ' + n + '" autocomplete="off" autocapitalize="off" spellcheck="false"></span>';
  }
  function gapText(s, g) {
    return rich(s).replace(/\[\[(\d+)\]\]/g, function (_, n) { return gapInput(+n, g); });
  }
  function renderLines(g) {
    var out = '', lines = g.lines || [], i = 0;
    while (i < lines.length) {
      var l = lines[i];
      if (/^\|/.test(l)) {
        var rows = [];
        while (i < lines.length && /^\|/.test(lines[i])) { rows.push(lines[i]); i++; }
        out += '<div class="gtw"><table class="gt">' + rows.map(function (r, ri) {
          var cells = r.replace(/^\|/, '').replace(/\|$/, '').split('|');
          return '<tr>' + cells.map(function (c) { var tag = ri === 0 && g.tableHead !== false ? 'th' : 'td'; return '<' + tag + '>' + gapText(c.trim(), g) + '</' + tag + '>'; }).join('') + '</tr>';
        }).join('') + '</table></div>';
        continue;
      }
      if (/^## /.test(l)) out += '<div class="grp-h">' + gapText(l.slice(3), g) + '</div>';
      else if (/^### /.test(l)) out += '<div class="grp-h3">' + gapText(l.slice(4), g) + '</div>';
      else if (/^• /.test(l)) out += '<div class="gl b">' + gapText(l.slice(2), g) + '</div>';
      else if (/^- /.test(l)) out += '<div class="gl s">' + gapText(l.slice(2), g) + '</div>';
      else if (l.trim() === '↓') out += '<div class="gl arrow" aria-hidden="true">↓</div>';
      else if (/^\[\] /.test(l)) out += '<div class="gl box">' + gapText(l.slice(3), g) + '</div>';
      else if (l.indexOf(' :: ') > -1) { var kv = l.split(' :: '); out += '<div class="frow"><div>' + gapText(kv[0], g) + '</div><div>' + gapText(kv.slice(1).join(' :: '), g) + '</div></div>'; }
      else out += '<div class="gl">' + gapText(l, g) + '</div>';
      i++;
    }
    return out;
  }
  function optBox(g) {
    if (!g.options || !g.options.length || g.hideBox) return '';
    return '<div class="optbox">' + (g.optionsTitle ? '<div class="obt">' + rich(g.optionsTitle) + '</div>' : '') +
      g.options.map(function (o) { return '<div class="o"><b>' + esc(o[0]) + '</b><span>' + rich(o[1]) + '</span></div>'; }).join('') + '</div>';
  }
  function radioList(n, opts, multi) {
    var v = S.answers[n] || '';
    return '<div class="opts" role="' + (multi ? 'group' : 'radiogroup') + '" aria-label="Question ' + n + '">' + opts.map(function (o) {
      var on = v === o[0];
      return '<label class="opt' + (on ? ' on' : '') + '"><input type="radio" name="r' + n + '" data-n="' + n + '" value="' + esc(o[0]) + '"' + (on ? ' checked' : '') + '>' +
        (o[1] != null && o[1] !== o[0] ? '<span class="ol">' + esc(o[0]) + '</span><span>' + rich(o[1]) + '</span>' : '<span>' + esc(o[0]) + '</span>') + '</label>';
    }).join('') + '</div>';
  }
  var TF = { tfng: [['TRUE'], ['FALSE'], ['NOT GIVEN']], ynng: [['YES'], ['NO'], ['NOT GIVEN']] };
  function renderGroup(g) {
    var nums = groupNums(g), a = Math.min.apply(null, nums), b = Math.max.apply(null, nums);
    var t = g.title || ('Questions ' + (a === b ? a : a + '–' + b));
    var h = '<section class="grp"><div class="grp-t">' + rich(t) + '</div>' + (g.instr ? '<div class="grp-i">' + kalitlarniBelgila(rich(tozalaKorsatma(g.instr)).replace(/\n/g, '<br>')) + '</div>' : '');
    if (g.image) h += '<img src="' + esc(media(g.image)) + '" alt="' + esc(g.imageAlt || 'Diagram for questions ' + a + '–' + b) + '">';
    if (g.type === 'gap') {
      if (g.optionsFirst) h += optBox(g);
      if (g.heading) h += '<div class="grp-h">' + rich(g.heading) + '</div>';
      h += renderLines(g);
      if (!g.optionsFirst) h += optBox(g);
    } else if (g.type === 'choice') {
      h += g.items.map(function (it) { return '<div class="q' + (S.cur === it.n ? ' cur' : '') + '" id="q-' + it.n + '" data-q="' + it.n + '"><span class="qn">' + it.n + '</span><span class="qt">' + rich(it.q) + '</span>' + radioList(it.n, it.o) + '</div>'; }).join('');
    } else if (g.type === 'tfng' || g.type === 'ynng') {
      h += g.items.map(function (it) { return '<div class="q' + (S.cur === it.n ? ' cur' : '') + '" id="q-' + it.n + '" data-q="' + it.n + '"><span class="qn">' + it.n + '</span><span class="qt">' + rich(it.q) + '</span>' + radioList(it.n, TF[g.type]) + '</div>'; }).join('');
    } else if (g.type === 'match') {
      h += optBox(g);
      h += g.items.map(function (it) {
        var v = S.answers[it.n] || '';
        return '<div class="mrow q' + (S.cur === it.n ? ' cur' : '') + '" id="q-' + it.n + '" data-q="' + it.n + '"><span class="qn">' + it.n + '</span><span class="mt">' + rich(it.q) + '</span><select class="gsel" data-n="' + it.n + '" aria-label="Question ' + it.n + '"><option value=""></option>' +
          optLetters(g).map(function (l) { return '<option' + (v === l ? ' selected' : '') + '>' + esc(l) + '</option>'; }).join('') + '</select></div>';
      }).join('');
    } else if (g.type === 'multi') {
      var chosen = g.nums.map(function (n) { return S.answers[n]; }).filter(Boolean);
      h += '<div class="q' + (g.nums.indexOf(S.cur) > -1 ? ' cur' : '') + '" id="q-' + g.nums[0] + '" data-q="' + g.nums[0] + '"><span class="qn">' + g.nums.join('–') + '</span><span class="qt">' + rich(g.q) + '</span>' +
        '<div class="opts" role="group">' + g.o.map(function (o) {
          var on = chosen.indexOf(o[0]) > -1;
          return '<label class="opt' + (on ? ' on' : '') + '"><input type="checkbox" data-multi="' + g.nums.join(',') + '" value="' + esc(o[0]) + '"' + (on ? ' checked' : '') + '><span class="ol">' + esc(o[0]) + '</span><span>' + rich(o[1]) + '</span></label>';
        }).join('') + '</div><div class="ans-note">Choose ' + ['', 'ONE', 'TWO', 'THREE', 'FOUR'][g.nums.length] + ' letters.</div></div>';
      g.nums.slice(1).forEach(function (n) { h += '<span id="q-' + n + '"></span>'; });
    }
    return h + '</section>';
  }
  function renderPassage(p) {
    var h = '<div class="passage"><div class="ptitle">' + rich(p.title || '') + '</div>' + (p.subtitle ? '<p class="psub">' + rich(p.subtitle) + '</p>' : '');
    if (p.image) h += '<img src="' + esc(media(p.image)) + '" alt="' + esc(p.imageAlt || 'Figure') + '">';
    (p.paragraphs || []).forEach(function (x) {
      if (typeof x === 'string') x = { t: x };
      if (x.h) h += '<div class="ph">' + rich(x.h) + '</div>';
      if (x.t) h += '<p>' + (x.l ? '<span class="pl">' + esc(x.l) + '</span>' : '') + rich(x.t) + '</p>';
    });
    if (p.footnote) h += '<p class="fn">' + rich(p.footnote) + '</p>';
    return h + '</div>';
  }

  function bottomBar(sec) {
    var ps = parts(sec), ix = index(sec);
    var h = '<nav class="bar" aria-label="Questions"><div class="parts">';
    ps.forEach(function (p, pi) {
      var nums = p._nums, done = nums.filter(function (n) { return !!S.answers[n]; }).length;
      var label = sec === 'listening' ? (p.title || 'Part ' + (pi + 1)) : 'Part ' + (pi + 1);
      if (pi === S.part) {
        var seen = {};
        h += '<div class="pcur"><b>' + esc(label) + '</b>' + nums.map(function (n) {
          var it = ix.byNum[n]; if (seen[it.key]) return ''; seen[it.key] = 1;
          var ans = it.nums.every(function (k) { return !!S.answers[k]; });
          var cls = 'cell' + (ans ? ' ans' : '') + (it.nums.indexOf(S.cur) > -1 ? ' cur' : '') + (S.flags[it.key] ? ' flag' : '');
          return '<button type="button" class="' + cls + '" data-go="' + it.nums[0] + '" aria-label="Question ' + it.key + (ans ? ', answered' : '') + '">' + it.nums.join('–') + '</button>';
        }).join('') + '</div>';
      } else {
        h += '<button type="button" class="pother" data-part="' + pi + '"><b>' + esc(label) + '</b>' + done + ' of ' + nums.length + '</button>';
      }
    });
    return h + '</div><button type="button" class="submitbtn" data-review aria-label="Review and submit">' + ICON.check + '</button></nav>';
  }

  function renderQA() {
    var sec = S.sec, ps = parts(sec);
    if (S.part >= ps.length) S.part = 0;
    var p = ps[S.part];
    index(sec);
    if (S.cur == null || !index(sec).byNum[S.cur] || index(sec).byNum[S.cur].part !== S.part) S.cur = p._nums[0];
    var banner = '<div class="banner"><b>' + esc(sec === 'listening' ? (p.title || 'Part ' + (S.part + 1)) : 'Part ' + (S.part + 1)) + '</b><span>' + rich(partIntro(sec, p, S.part)) + '</span></div>';
    var qs = p.groups.map(renderGroup).join('');
    var body;
    if (sec === 'reading') {
      var lw = Number(profil.lw) || 50;
      body = '<div class="mtabs" role="group" aria-label="Reading panels"><button type="button" data-tab="p" class="on" aria-pressed="true">Passage</button><button type="button" data-tab="q" aria-pressed="false">Questions</button></div>' +
        '<div class="body split show-p" style="--lw:' + lw + '%"><div class="col left" id="pane-p" tabindex="0">' + renderPassage(p) + '</div>' +
        '<div class="divider" aria-hidden="true"><button type="button" tabindex="-1">↔</button></div><div class="col right" id="pane-q">' + qs + '<div style="height:60px"></div></div>' + arrows() + '</div>';
    } else {
      body = '<div class="body"><div class="single" id="pane-q"><div class="inner">' + qs + '<div style="height:60px"></div></div></div>' + arrows() + '</div>';
    }
    app.innerHTML = header(sec) + '<main class="exam-main"><h1 class="sr">' + SEC[sec].name + ' practice</h1>' + banner + body + bottomBar(sec) + '</main>';
    bindHeader(); bindQA(); startTimer();
    if (sec === 'listening' && !audio) setupAudio();
    else if (sec === 'listening' && audio && S.practice) audioUI();
  }
  function arrows() {
    var it = index(S.sec), pos = curPos();
    return '<div class="arrows"><button type="button" class="flagbtn' + (S.flags[curKey()] ? ' on' : '') + '" data-flag>' + (S.flags[curKey()] ? 'Marked for review' : 'Mark for review') + '</button>' +
      '<button type="button" class="prev" data-prev aria-label="Previous question"' + (pos <= 0 ? ' disabled' : '') + '>' + ICON.left + '</button>' +
      '<button type="button" class="next" data-next aria-label="Next question"' + (pos >= it.list.length - 1 ? ' disabled' : '') + '>' + ICON.right + '</button></div>';
  }
  function curKey() { var it = index(S.sec).byNum[S.cur]; return it ? it.key : ''; }
  function curPos() { var k = curKey(); var l = index(S.sec).list; for (var i = 0; i < l.length; i++) if (l[i].key === k) return i; return 0; }

  function refreshNav() {
    var bar = app.querySelector('.bar'); if (bar) { bar.outerHTML = bottomBar(S.sec); bindBar(); }
    var ar = app.querySelector('.arrows'); if (ar) { ar.outerHTML = arrows(); bindArrows(); }
    app.querySelectorAll('[data-q]').forEach(function (el) {
      var n = +el.dataset.q, it = index(S.sec).byNum[n];
      el.classList.toggle('cur', !!it && it.nums.indexOf(S.cur) > -1);
    });
  }
  function setCur(n, focus) {
    var it = index(S.sec).byNum[n]; if (!it) return;
    if (it.part !== S.part) { S.part = it.part; S.cur = n; save(); renderQA(); }
    else { S.cur = n; save(); refreshNav(); }
    var el = document.getElementById('q-' + it.nums[0]);
    if (el) {
      if (window.innerWidth < 768 && S.sec === 'reading') showTab('q');
      el.scrollIntoView({ block: 'center' });
      if (focus) { var f = el.querySelector('input:checked, input, select') || el; if (f.focus) f.focus({ preventScroll: true }); }
    }
  }
  function showTab(t) {
    var sp = app.querySelector('.split'); if (!sp) return;
    sp.classList.toggle('show-p', t === 'p'); sp.classList.toggle('show-q', t === 'q');
    app.querySelectorAll('[data-tab]').forEach(function (b) { b.classList.toggle('on', b.dataset.tab === t); b.setAttribute('aria-pressed', String(b.dataset.tab === t)); });
  }
  function bindBar() {
    app.querySelectorAll('[data-go]').forEach(function (b) { b.onclick = function () { setCur(+b.dataset.go, true); }; });
    app.querySelectorAll('[data-part]').forEach(function (b) { b.onclick = function () { var pi = +b.dataset.part; S.part = pi; S.cur = parts(S.sec)[pi]._nums[0]; save(); renderQA(); var pane = document.getElementById('pane-q'); if (pane) pane.scrollTop = 0; }; });
    var r = app.querySelector('[data-review]'); if (r) r.onclick = function () { save(); go('review/' + S.sec); };
    // tor ekranda joriy savol katakchasi pastki qatorda ko'rinib tursin
    var qator = app.querySelector('.bar .parts'), joriy = qator && (qator.querySelector('.cell.cur') || qator.querySelector('.pcur'));
    if (qator && joriy && qator.scrollWidth > qator.clientWidth) {
      var q = qator.getBoundingClientRect(), j = joriy.getBoundingClientRect();
      qator.scrollLeft += j.left - q.left - (q.width - j.width) / 2;
    }
  }
  function bindArrows() {
    var l = index(S.sec).list;
    var p = app.querySelector('[data-prev]'), n = app.querySelector('[data-next]'), f = app.querySelector('[data-flag]');
    if (p) p.onclick = function () { var i = curPos(); if (i > 0) setCur(l[i - 1].nums[0], true); };
    if (n) n.onclick = function () { var i = curPos(); if (i < l.length - 1) setCur(l[i + 1].nums[0], true); };
    if (f) f.onclick = function () { var k = curKey(); if (S.flags[k]) delete S.flags[k]; else S.flags[k] = 1; save(); refreshNav(); };
  }
  function bindQA() {
    bindBar(); bindArrows();
    var pane = app.querySelector('#pane-q');
    pane.addEventListener('input', function (e) {
      var t = e.target;
      if (t.matches('input.gap')) { setAns(+t.dataset.n, t.value); }
    });
    pane.addEventListener('change', function (e) {
      var t = e.target;
      if (t.matches('select.gsel')) setAns(+t.dataset.n, t.value);
      else if (t.type === 'radio') {
        setAns(+t.dataset.n, t.value);
        t.closest('.opts').querySelectorAll('label.opt').forEach(function (lb) { lb.classList.toggle('on', lb.querySelector('input').checked); });
      } else if (t.type === 'checkbox' && t.dataset.multi) {
        var nums = t.dataset.multi.split(',').map(Number);
        var box = t.closest('.opts'), checked = [].slice.call(box.querySelectorAll('input:checked')).map(function (x) { return x.value; });
        if (checked.length > nums.length) { t.checked = false; checked = checked.filter(function (v) { return v !== t.value; }); }
        checked.sort();
        nums.forEach(function (n, i) { S.answers[n] = checked[i] || ''; if (!S.answers[n]) delete S.answers[n]; });
        box.querySelectorAll('label.opt').forEach(function (lb) { lb.classList.toggle('on', lb.querySelector('input').checked); });
        S.cur = nums[0]; save(); refreshNav();
      }
    });
    pane.addEventListener('focusin', function (e) {
      var q = e.target.closest('[data-q]'); if (!q) return;
      var n = e.target.dataset && e.target.dataset.n ? +e.target.dataset.n : +q.dataset.q;
      if (S.cur !== n) { S.cur = n; save(); refreshNav(); }
    });
    pane.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && e.target.matches('input.gap')) { e.preventDefault(); var nx = app.querySelector('[data-next]'); if (nx && !nx.disabled) nx.click(); }
    });
    app.querySelectorAll('[data-tab]').forEach(function (b) { b.onclick = function () { showTab(b.dataset.tab); }; });
    var dv = app.querySelector('.divider');
    if (dv) {
      var sp = app.querySelector('.split');
      dv.addEventListener('pointerdown', function (e) {
        e.preventDefault(); dv.setPointerCapture(e.pointerId);
        var r = sp.getBoundingClientRect();
        var mv = function (ev) { var pct = Math.min(75, Math.max(25, (ev.clientX - r.left) / r.width * 100)); sp.style.setProperty('--lw', pct + '%'); profil.lw = Math.round(pct); };
        var up = function () { dv.removeEventListener('pointermove', mv); dv.removeEventListener('pointerup', up); store.set(PROFIL, profil); };
        dv.addEventListener('pointermove', mv); dv.addEventListener('pointerup', up);
      });
    }
    if (S.sec === 'reading') bindHighlight();
  }
  function setAns(n, v) {
    v = String(v || '');
    if (v.trim()) S.answers[n] = v; else delete S.answers[n];
    S.cur = n; save();
    var it = index(S.sec).byNum[n];
    var cell = app.querySelector('.cell[data-go="' + it.nums[0] + '"]');
    if (cell) cell.classList.toggle('ans', it.nums.every(function (k) { return !!S.answers[k]; }));
    else refreshNav();
    if (!cell || !cell.classList.contains('cur')) refreshNav();
  }

  // ---------- highlight (Reading) ----------
  var pop = null;
  function closePop() { if (pop) { pop.remove(); pop = null; } }
  // popup belgilangan joyni yopmasin: pastga, joy bo'lmasa tepaga; ekran chetidan chiqmasin
  function joyla(el, r) {
    document.body.appendChild(el);
    var w = el.offsetWidth, h = el.offsetHeight, vw = window.innerWidth, vh = window.innerHeight;
    var top = r.bottom + 8;
    if (top + h > vh - 8) top = Math.max(8, r.top - h - 8);
    el.style.left = Math.min(Math.max(8, r.left + r.width / 2 - w / 2), Math.max(8, vw - w - 8)) + 'px';
    el.style.top = top + 'px';
  }
  document.addEventListener('mousedown', function (e) { if (pop && !pop.contains(e.target)) closePop(); });
  function bindHighlight() {
    var pane = app.querySelector('#pane-p');
    pane.addEventListener('mouseup', function () { setTimeout(function () { offerHighlight(pane); }, 0); });
    pane.addEventListener('keyup', function (e) { if (e.shiftKey) offerHighlight(pane); });
    pane.addEventListener('click', function (e) {
      var c = e.target.closest('mark.cm');
      if (c) { var n = izohTop(c.dataset.cm); if (n) izohOyna(n, c); return; }
      var m = e.target.closest('mark.hl'); if (!m) return;
      if (!window.getSelection().isCollapsed) return; // tanlov bo'lsa popup offerHighlight dan
      closePop(); pop = document.createElement('div'); pop.className = 'hlpop';
      pop.innerHTML = '<button type="button">Clear highlight</button>';
      pop.firstChild.onclick = function () { S.hl = belgilashOlib(belgilashlarniOqi(S.hl), m.dataset.hl); save(); belgilashlarniChiz(pane.querySelector('.passage'), S.part); closePop(); };
      joyla(pop, m.getBoundingClientRect());
    });
    pane.addEventListener('keydown', function (e) {
      var c = e.target.closest && e.target.closest('mark.cm');
      if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); var n = izohTop(c.dataset.cm); if (n) izohOyna(n, c); }
    });
    belgilashlarniChiz(pane.querySelector('.passage'), S.part);
    izohlarniQoy(pane.querySelector('.passage'), S.part);
  }

  // ---------- belgilashlar (Reading): S.hl [{ id, p, s, e }], belgilash.ts ----------
  // Har o'zgarishda shu qismdagi mark.hl lar olinib, saqlangan oraliqlardan qayta chiziladi (izoh belgilari qoladi).
  function belgilashlarniChiz(root, pi) {
    if (!root || !S) return;
    root.querySelectorAll('mark.hl').forEach(function (m) { var p = m.parentNode; while (m.firstChild) p.insertBefore(m.firstChild, m); p.removeChild(m); });
    root.normalize();
    belgilashlarniOqi(S.hl).filter(function (b) { return b.p === pi; }).forEach(function (b) {
      oraliqniOra(root, b.s, b.e, function () { var m = document.createElement('mark'); m.className = 'hl'; m.dataset.hl = b.id; return m; });
    });
  }
  // tanlov passage'dan chiqib ketsa: boshi 0, oxiri matn uzunligi
  function tanlovOrni(root, rng) {
    var s = root.contains(rng.startContainer) ? ofset(root, rng.startContainer, rng.startOffset) : 0;
    var e = root.contains(rng.endContainer) ? ofset(root, rng.endContainer, rng.endOffset) : (root.textContent || '').length;
    return { s: s, e: e };
  }

  // ---------- izohlar (Reading) ----------
  // joy passage matnidagi belgi o'rni bilan saqlanadi: { id, p, s, e, q, t }
  function matnTugunlariP(root) { var a = [], w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); while (w.nextNode()) a.push(w.currentNode); return a; }
  function ofset(root, node, off) {
    try { var r = document.createRange(); r.setStart(root, 0); r.setEnd(node, off); return r.toString().length; } catch (e) { return -1; }
  }
  function oraliqniOra(root, s, e, yasa) {
    var t = 0;
    matnTugunlariP(root).forEach(function (tn) {
      var a = t, b = t + tn.length; t = b;
      if (b <= s || a >= e) return;
      var x = Math.max(s, a) - a, y = Math.min(e, b) - a;
      if (!tn.data.slice(x, y).trim()) return;
      var mid = tn.splitText(x); mid.splitText(y - x);
      var mk = yasa(); mid.parentNode.insertBefore(mk, mid); mk.appendChild(mid);
    });
  }
  function izohlarniQoy(root, pi) {
    if (!root || !S) return;
    (S.notes || []).filter(function (n) { return n.p === pi; }).forEach(function (n) { izohniQoy1(root, n); });
  }
  function izohTop(id) { return (S.notes || []).filter(function (n) { return n.id === id; })[0]; }
  function izohOlib(root, id) { root.querySelectorAll('mark.cm[data-cm="' + id + '"]').forEach(function (m) { var p = m.parentNode; while (m.firstChild) p.insertBefore(m.firstChild, m); p.removeChild(m); p.normalize(); }); }
  function izohSoni() { var c = app.querySelector('[data-ncount]'); if (c) c.textContent = (S.notes || []).length; if (notesPanel) chizNotes(); }
  function izohOyna(n, qaytish) {
    closePop();
    var yangi = !izohTop(n.id);
    var d = dialog('<h2>' + (yangi ? 'Add a comment' : 'Comment') + '</h2><p class="cmq">“' + esc(n.q.length > 140 ? n.q.slice(0, 140) + '…' : n.q) + '”</p>' +
      '<label class="cml" for="cm-t">Your note</label><textarea id="cm-t" class="cmt" rows="4" maxlength="1000">' + esc(n.t || '') + '</textarea>' +
      '<div class="dfoot">' + (yangi ? '' : '<button class="btn" type="button" data-del>Delete</button>') + '<button class="btn" type="button" data-x>Cancel</button><button class="btn pri" type="button" data-ok>Save</button></div>');
    var ta = d.querySelector('#cm-t');
    function yop() { d.close(); var m = qaytish && qaytish.isConnected ? qaytish : app.querySelector('mark.cm[data-cm="' + n.id + '"]'); if (m) m.focus(); }
    d.querySelector('[data-x]').onclick = yop;
    d.querySelector('[data-ok]').onclick = function () {
      var t = ta.value.trim();
      if (!t) { ta.focus(); return; }
      n.t = t;
      if (yangi) { S.notes = (S.notes || []).concat([n]); var root = app.querySelector('#pane-p .passage'); if (root && n.p === S.part) izohniQoy1(root, n); }
      else app.querySelectorAll('mark.cm[data-cm="' + n.id + '"][role]').forEach(function (m) { m.setAttribute('aria-label', 'Comment: ' + t); });
      save(); izohSoni(); qaytish = null; yop();
    };
    var dl = d.querySelector('[data-del]');
    if (dl) dl.onclick = function () {
      S.notes = (S.notes || []).filter(function (x) { return x.id !== n.id; });
      var root = app.querySelector('#pane-p .passage'); if (root) izohOlib(root, n.id);
      save(); izohSoni(); d.close();
      var pn = app.querySelector('#pane-p'); if (pn) pn.focus();
    };
    ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length);
  }
  function izohniQoy1(root, n) {
    var birinchi = true;
    oraliqniOra(root, n.s, n.e, function () {
      var m = document.createElement('mark'); m.className = 'cm'; m.dataset.cm = n.id;
      if (birinchi) { m.tabIndex = 0; m.setAttribute('role', 'button'); m.setAttribute('aria-label', 'Comment: ' + n.t); birinchi = false; }
      return m;
    });
  }
  // natija ko'rinishida: faqat o'qish
  function bindIzohKorish(pane) {
    if (!pane) return;
    function korsat(m) {
      var n = izohTop(m.dataset.cm); if (!n) return;
      closePop(); pop = document.createElement('div'); pop.className = 'hlpop cmpop'; pop.setAttribute('role', 'note');
      pop.innerHTML = '<p>' + esc(n.t) + '</p>';
      joyla(pop, m.getBoundingClientRect());
    }
    pane.addEventListener('click', function (e) { var m = e.target.closest('mark.cm'); if (m) korsat(m); });
    pane.addEventListener('keydown', function (e) { var m = e.target.closest && e.target.closest('mark.cm'); if (m && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); korsat(m); } });
  }

  // ---------- Notes paneli ----------
  var notesPanel = null, notesQaytish = null;
  function openNotes() {
    if (!S || S.sec !== 'reading') return;
    closePop(); notesQaytish = document.activeElement;
    notesPanel = document.createElement('aside');
    notesPanel.className = 'notesp'; notesPanel.setAttribute('role', 'dialog'); notesPanel.setAttribute('aria-labelledby', 'notes-h');
    document.body.appendChild(notesPanel);
    notesPanel.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.preventDefault(); closeNotes(); } });
    chizNotes();
    var b = app.querySelector('[data-act="notes"]'); if (b) b.setAttribute('aria-expanded', 'true');
    notesPanel.querySelector('[data-nclose]').focus();
  }
  function closeNotes() {
    if (!notesPanel) return;
    notesPanel.remove(); notesPanel = null;
    var b = app.querySelector('[data-act="notes"]'); if (b) b.setAttribute('aria-expanded', 'false');
    if (notesQaytish && notesQaytish.isConnected) notesQaytish.focus(); else if (b) b.focus();
  }
  function chizNotes() {
    var ns = (S && S.notes || []).slice().sort(function (a, b) { return a.p - b.p || a.s - b.s; });
    var h = '<div class="np-top"><h2 id="notes-h">Notes</h2><button class="btn" type="button" data-nclose>Close</button></div>';
    if (!ns.length) h += '<p class="np-bosh">No comments yet. Select words in the passage and choose <b>Comment</b>.</p>';
    var oldingi = -1;
    ns.forEach(function (n) {
      if (n.p !== oldingi) { if (oldingi > -1) h += '</ul>'; h += '<h3>Part ' + (n.p + 1) + '</h3><ul>'; oldingi = n.p; }
      h += '<li><button type="button" class="np-q" data-ngo="' + esc(n.id) + '">“' + esc(n.q.length > 80 ? n.q.slice(0, 80) + '…' : n.q) + '”</button><p>' + esc(n.t) + '</p>' +
        '<div class="np-act"><button class="btn" type="button" data-nedit="' + esc(n.id) + '">Edit</button><button class="btn" type="button" data-ndel="' + esc(n.id) + '">Delete</button></div></li>';
    });
    if (oldingi > -1) h += '</ul>';
    notesPanel.innerHTML = h;
    notesPanel.querySelector('[data-nclose]').onclick = closeNotes;
    notesPanel.querySelectorAll('[data-ngo]').forEach(function (b) { b.onclick = function () { izohgaBor(b.dataset.ngo); }; });
    notesPanel.querySelectorAll('[data-nedit]').forEach(function (b) { b.onclick = function () { var n = izohTop(b.dataset.nedit); if (n) { izohgaBor(n.id, true); izohOyna(n); } }; });
    notesPanel.querySelectorAll('[data-ndel]').forEach(function (b) {
      b.onclick = function () {
        var id = b.dataset.ndel; S.notes = S.notes.filter(function (x) { return x.id !== id; });
        var root = app.querySelector('#pane-p .passage'); if (root) izohOlib(root, id);
        save(); izohSoni(); var c = notesPanel && notesPanel.querySelector('[data-nclose]'); if (c) c.focus();
      };
    });
  }
  function izohgaBor(id, jim) {
    var n = izohTop(id); if (!n) return;
    if (n.p !== S.part) { S.part = n.p; S.cur = null; save(); var ochiq = !!notesPanel; renderQA(); if (ochiq) { notesPanel = null; document.querySelectorAll('.notesp').forEach(function (x) { x.remove(); }); openNotes(); } }
    var t = app.querySelector('[data-tab="p"]'); if (t && getComputedStyle(t.parentNode).display !== 'none') t.click();
    var m = app.querySelector('mark.cm[data-cm="' + n.id + '"]');
    if (m) { m.scrollIntoView({ block: 'center' }); if (!jim) { m.classList.add('on'); setTimeout(function () { m.classList.remove('on'); }, 1600); if (window.innerWidth < 768) closeNotes(); m.focus(); } }
  }
  function offerHighlight(pane) {
    var sel = window.getSelection();
    if (!sel || sel.isCollapsed || !sel.rangeCount) return;
    var rng = sel.getRangeAt(0);
    if (!pane.contains(rng.commonAncestorContainer)) return;
    closePop(); pop = document.createElement('div'); pop.className = 'hlpop';
    var root = pane.querySelector('.passage');
    var orin = root ? tanlovOrni(root, rng) : { s: -1, e: -1 };
    var bor = orin.s >= 0 && orin.e > orin.s && kesishadimi(belgilashlarniOqi(S.hl), S.part, orin.s, orin.e);
    pop.innerHTML = '<button type="button" data-hl>' + ICON.pen + ' Highlight</button>' + (bor ? '<button type="button" data-hlx>Clear highlight</button>' : '') + '<button type="button" data-cmb>Comment</button>';
    var r = rng.getBoundingClientRect();
    pop.querySelector('[data-cmb]').onclick = function () {
      var s0 = root ? ofset(root, rng.startContainer, rng.startOffset) : -1, e0 = root ? ofset(root, rng.endContainer, rng.endOffset) : -1;
      var q = rng.toString().replace(/\s+/g, ' ').trim();
      sel.removeAllRanges(); closePop();
      if (s0 < 0 || e0 <= s0 || !q) return;
      izohOyna({ id: 'n' + now().toString(36), p: S.part, s: s0, e: e0, q: q, t: '' });
    };
    joyla(pop, r);
    pop.querySelector('[data-hl]').onclick = function () {
      var matnBor = !!rng.toString().trim();
      sel.removeAllRanges(); closePop();
      if (!root || orin.s < 0 || orin.e <= orin.s || !matnBor) return;
      S.hl = belgilashQosh(belgilashlarniOqi(S.hl), { id: 'h' + now().toString(36) + Math.random().toString(36).slice(2, 5), p: S.part, s: orin.s, e: orin.e });
      save(); belgilashlarniChiz(root, S.part);
    };
    var hx = pop.querySelector('[data-hlx]');
    if (hx) hx.onclick = function () {
      sel.removeAllRanges(); closePop();
      S.hl = kesishganniOlib(belgilashlarniOqi(S.hl), S.part, orin.s, orin.e);
      save(); belgilashlarniChiz(root, S.part);
      pane.focus();
    };
  }

  // ---------- Writing ----------
  function words(t) { var m = String(t || '').trim().match(/\S+/g); return m ? m.length : 0; }
  function renderWriting() {
    var tasks = D.writing.tasks;
    if (S.part >= tasks.length) S.part = 0;
    var t = tasks[S.part], val = S.answers['w' + (S.part + 1)] || '';
    var prompt = '<div class="wprompt">' + (t.prompt || []).map(function (x, i) { return '<p class="' + (i >= (t.boldUntil != null ? t.boldUntil : t.prompt.length) ? 'n' : '') + '">' + rich(x) + '</p>'; }).join('') +
      (t.image ? '<img src="' + esc(media(t.image)) + '" alt="' + esc(t.imageAlt || 'Task ' + (S.part + 1) + ' visual') + '">' : '') + '</div>';
    var bar = '<nav class="bar"><div class="parts">' + tasks.map(function (_, i) {
      var w = words(S.answers['w' + (i + 1)]);
      return i === S.part ? '<div class="pcur"><b>Part ' + (i + 1) + '</b><button type="button" class="tabcell cur" aria-current="true">Task ' + (i + 1) + ' · <span id="wc-bar">' + w + '</span> words</button></div>'
        : '<button type="button" class="pother" data-task="' + i + '"><b>Part ' + (i + 1) + '</b>' + w + ' words</button>';
    }).join('') + '</div><button type="button" class="submitbtn" data-review aria-label="Review and submit">' + ICON.check + '</button></nav>';
    var lw = Number(profil.lw) || 50;
    app.innerHTML = header('writing') + '<main class="exam-main"><h1 class="sr">Writing practice</h1><div class="banner"><b>Part ' + (S.part + 1) + '</b><span>' + rich(t.intro || '') + '</span></div>' +
      '<div class="mtabs" role="group" aria-label="Writing panels"><button type="button" data-tab="p" class="on" aria-pressed="true">Task</button><button type="button" data-tab="q" aria-pressed="false">Answer</button></div>' +
      '<div class="body split show-p" style="--lw:' + lw + '%"><div class="col left" id="pane-p" tabindex="0">' + prompt + '</div><div class="divider" aria-hidden="true"><button type="button" tabindex="-1">↔</button></div>' +
      '<div class="col right" id="pane-q"><div class="wlab"><label for="essay">Type your answer here</label></div><textarea id="essay" class="essay" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off">' + esc(val) + '</textarea>' +
      '<div class="wfoot"><span>Copy, paste and spell check are turned off.</span><span>Words: <b id="wc">' + words(val) + '</b>' + (t.min ? ' (at least ' + t.min + ')' : '') + '</span></div><div style="height:56px"></div></div>' +
      '<div class="arrows"><button type="button" class="prev" data-wprev aria-label="Previous task"' + (S.part === 0 ? ' disabled' : '') + '>' + ICON.left + '</button><button type="button" class="next" data-wnext aria-label="Next task"' + (S.part >= tasks.length - 1 ? ' disabled' : '') + '>' + ICON.right + '</button></div></div>' + bar + '</main>';
    bindHeader(); startTimer();
    var ta = app.querySelector('#essay');
    ['paste', 'copy', 'cut', 'drop'].forEach(function (ev) { ta.addEventListener(ev, function (e) { e.preventDefault(); }); });
    ta.oninput = function () { S.answers['w' + (S.part + 1)] = ta.value; save(); var w = words(ta.value); app.querySelector('#wc').textContent = w; var wb = app.querySelector('#wc-bar'); if (wb) wb.textContent = w; };
    app.querySelectorAll('[data-task]').forEach(function (b) { b.onclick = function () { S.part = +b.dataset.task; save(); renderWriting(); }; });
    var pv = app.querySelector('[data-wprev]'), nx = app.querySelector('[data-wnext]');
    pv.onclick = function () { if (S.part > 0) { S.part--; save(); renderWriting(); } };
    nx.onclick = function () { if (S.part < tasks.length - 1) { S.part++; save(); renderWriting(); } };
    app.querySelector('[data-review]').onclick = function () { save(); go('review/writing'); };
    app.querySelectorAll('[data-tab]').forEach(function (b) { b.onclick = function () { showTab(b.dataset.tab); }; });
    var dv = app.querySelector('.divider'), sp = app.querySelector('.split');
    dv.addEventListener('pointerdown', function (e) {
      e.preventDefault(); dv.setPointerCapture(e.pointerId); var r = sp.getBoundingClientRect();
      var mv = function (ev) { var pct = Math.min(75, Math.max(25, (ev.clientX - r.left) / r.width * 100)); sp.style.setProperty('--lw', pct + '%'); profil.lw = Math.round(pct); };
      var up = function () { dv.removeEventListener('pointermove', mv); dv.removeEventListener('pointerup', up); store.set(PROFIL, profil); };
      dv.addEventListener('pointermove', mv); dv.addEventListener('pointerup', up);
    });
  }

  // ---------- Review va topshirish ----------
  function renderReview(sec) {
    var body;
    if (sec === 'writing') {
      var rows = D.writing.tasks.map(function (t, i) { var w = words(S.answers['w' + (i + 1)]); return '<div class="rhead"><span><b>Part ' + (i + 1) + '</b> · Task ' + (i + 1) + '</span><span>' + w + ' words' + (t.min && w < t.min ? ' · fewer than ' + t.min : '') + '</span></div>'; }).join('');
      body = '<div class="warn">' + ICON.alert + '<div><p><b>Check both tasks before you submit.</b></p><p>After you submit, you cannot change your answers.</p></div></div>' + rows;
    } else {
      var ix = index(sec), empty = 0, flagged = 0;
      var grid = parts(sec).map(function (p, pi) {
        var nums = p._nums, seen = {}, done = nums.filter(function (n) { return !!S.answers[n]; }).length;
        var a = Math.min.apply(null, nums), b = Math.max.apply(null, nums);
        var cells = nums.map(function (n) {
          var it = ix.byNum[n]; if (seen[it.key]) return ''; seen[it.key] = 1;
          var ans = it.nums.every(function (k) { return !!S.answers[k]; });
          if (!ans) empty += it.nums.filter(function (k) { return !S.answers[k]; }).length; if (S.flags[it.key]) flagged++;
          return '<button type="button" class="rcell' + (ans ? '' : ' no') + (S.flags[it.key] ? ' flag' : '') + '" data-back="' + it.nums[0] + '">' + it.nums.join('–') + '</button>';
        }).join('');
        return '<div class="rpart"><div class="rhead"><span><b>' + esc(sec === 'listening' ? (p.title || 'Part ' + (pi + 1)) : 'Part ' + (pi + 1)) + '</b> · Questions ' + a + '–' + b + '</span><span>' + done + ' of ' + nums.length + ' answered</span></div><div class="rgrid">' + cells + '</div></div>';
      }).join('');
      body = '<div class="warn">' + ICON.alert + '<div><p><b>' + empty + ' question' + (empty === 1 ? ' has' : 's have') + ' no answer and ' + flagged + ' ' + (flagged === 1 ? 'is' : 'are') + ' marked for review.</b></p><p>Select a number to go back to it. After you submit, you cannot change your answers.</p></div></div>' + grid +
        '<div class="legend"><span><i class="a"></i>Answered</span><span><i></i>No answer</span><span><i class="f"></i>Marked for review</span></div>';
    }
    app.innerHTML = header(sec) + '<main class="page"><div class="wrap"><h1 class="pt">Review your answers</h1>' + body +
      '<div class="rfoot"><button class="btn" type="button" data-back-test>Back to the test</button><button class="btn pri" type="button" data-submit>Submit answers</button></div></div></main>';
    bindHeader(); startTimer();
    app.querySelectorAll('[data-back]').forEach(function (b) { b.onclick = function () { var n = +b.dataset.back; S.cur = n; S.part = index(sec).byNum[n].part; save(); go('test/' + sec); }; });
    app.querySelector('[data-back-test]').onclick = function () { go('test/' + sec); };
    app.querySelector('[data-submit]').onclick = function () { submit(false); };
  }
  function submit(auto) {
    if (!S || S.submittedAt) return;
    if (S.pausedAt) { S.pauseMs = (S.pauseMs || 0) + (now() - S.pausedAt); S.pausedAt = null; }
    S.submittedAt = now(); save(); stopTimer(); stopAudio(); natijaYoz(S.sec, S);
    void ieltsMockYakunla(S.serverAttemptId);
    var flow = store.get(key('flow')), sec = S.sec;
    var next = flow && flow.full ? ORDER[ORDER.indexOf(sec) + 1] : null;
    if (next && !(load(next) && load(next).submittedAt)) {
      var d = dialog('<h2>' + SEC[sec].name + (auto ? ': time is up' : ' submitted') + '</h2><p>Next: <b>' + SEC[next].name + '</b> (' + esc(sectionMeta(next)) + ').</p><div class="dfoot"><button class="btn" type="button" data-r>See ' + SEC[sec].name + ' result</button><button class="btn pri" type="button" data-n>Continue to ' + SEC[next].name + '</button></div>');
      d.querySelector('[data-r]').onclick = function () { d.close(); go('result/' + sec); };
      d.querySelector('[data-n]').onclick = function () { d.close(); go('begin/' + next); };
      d.addEventListener('cancel', function () { go('result/' + sec); });
      return;
    }
    if (flow && flow.full) store.del(key('flow'));
    go('result/' + sec);
  }

  // ---------- baholash ----------
  function norm(s) { return String(s || '').toLowerCase().replace(/[‘’`´]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-').replace(/\s+/g, ' ').replace(/^[\s.,;:]+|[\s.,;:]+$/g, '').trim(); }
  function keyOf(sec, n) { var k = D[sec].answers[n]; return k == null ? [] : (Array.isArray(k) ? k : [k]); }
  function score(sec, st) {
    var ix = index(sec), res = {}, correct = 0, byType = {};
    ix.list.forEach(function (it) {
      var g = it.g, label = g.label || TYPE_LABEL[g.type] || 'Other';
      byType[label] = byType[label] || [0, 0];
      if (g.type === 'multi') {
        var keyset = keyOf(sec, it.nums[0]).map(function (x) { return String(x).toUpperCase(); });
        var user = it.nums.map(function (n) { return (st.answers[n] || '').toUpperCase(); }).filter(Boolean);
        var good = user.filter(function (u, i) { return keyset.indexOf(u) > -1 && user.indexOf(u) === i; });
        var rest = keyset.filter(function (k) { return good.indexOf(k) < 0; });
        it.nums.forEach(function (n, i) {
          var ok = i < good.length;
          res[n] = { user: ok ? good[i] : (user.filter(function (x) { return good.indexOf(x) < 0; })[i - good.length] || ''), ok: ok, key: ok ? good[i] : (rest[i - good.length] || keyset[i] || ''), label: label, key2: keyset.join(', ') };
          if (ok) correct++; byType[label][1]++; if (ok) byType[label][0]++;
        });
        return;
      }
      var n = it.nums[0], u = st.answers[n] || '', ks = keyOf(sec, n);
      var ok = !!u.trim() && ks.some(function (k) { return norm(k) === norm(u); });
      res[n] = { user: u, ok: ok, key: ks[0] || '', alt: ks.slice(1), label: label };
      if (ok) correct++; byType[label][1]++; if (ok) byType[label][0]++;
    });
    return { correct: correct, total: allNums(sec).length, res: res, byType: byType };
  }

  // ---------- natija ----------
  // ---------- passage ichida ko'rib chiqish (faqat o'qish) ----------
  // Javob joyi faqat ikki holatda ko'rsatiladi: izohda dalil jumlasi (explain.r) bor yoki to'ldirish
  // savolining javobi shu passage'da bitta joyda aniq uchraydi. Topilmasa tugma chiqmaydi.
  function yassi(s) { return String(s || '').toLowerCase().replace(/[‘’`´]/g, "'").replace(/[“”]/g, '"').replace(/[–—]/g, '-'); }
  function matnTugunlari(root) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), list = [], pos = 0, t;
    while ((t = w.nextNode())) { list.push({ node: t, from: pos }); pos += t.nodeValue.length; }
    return { list: list, text: yassi(list.map(function (x) { return x.node.nodeValue; }).join('')) };
  }
  function harfmi(c) { return !!c && /[\p{L}\p{N}]/u.test(c); }
  function topJoy(text, needle, chegara) {
    needle = yassi(needle).trim(); if (needle.length < 3) return null;
    var at = [], i = text.indexOf(needle);
    while (i > -1) {
      if (!chegara || (!harfmi(text[i - 1]) && !harfmi(text[i + needle.length]))) at.push(i);
      i = text.indexOf(needle, i + 1);
    }
    return at.length === 1 ? [at[0], at[0] + needle.length] : null;
  }
  function belgila(root, tt, oraliq, n) {
    var bor = false;
    tt.list.forEach(function (x) {
      var a = Math.max(oraliq[0], x.from), b = Math.min(oraliq[1], x.from + x.node.nodeValue.length);
      if (a >= b) return;
      var node = x.node, start = a - x.from, end = b - x.from;
      if (end < node.nodeValue.length) node.splitText(end);
      var mid = start > 0 ? node.splitText(start) : node;
      var m = document.createElement('mark'); m.className = 'loc'; m.dataset.loc = n;
      if (!bor) { m.id = 'loc-' + n; m.tabIndex = -1; bor = true; }
      mid.parentNode.insertBefore(m, mid); m.appendChild(mid);
    });
  }
  function joylarniTop(sec, pi, root, sc) {
    var topildi = {}, expl = D[sec].explain || {};
    parts(sec)[pi]._nums.forEach(function (n) {
      var e = expl[n], it = index(sec).byNum[n], oraliq = null, tt = matnTugunlari(root);
      if (e && e.r) oraliq = topJoy(tt.text, String(e.r).replace(/\*/g, ''), false);
      if (!oraliq && it && it.g.type === 'gap' && !(it.g.options && it.g.options.length)) {
        var ks = keyOf(sec, n);
        for (var i = 0; i < ks.length && !oraliq; i++) oraliq = topJoy(tt.text, ks[i], true);
      }
      if (oraliq) { belgila(root, tt, oraliq, n); topildi[n] = true; }
    });
    return topildi;
  }
  function renderCheck(sec, stamp) {
    var st = loadResult(sec, stamp);
    if (!st || !st.submittedAt) return go('result/' + sec + natijaSuffiksi(stamp));
    var sc = score(sec, st), ps = parts(sec);
    var pi = Math.min(Math.max(0, +(ckQism[sec] || 0)), ps.length - 1);
    S = { sec: sec, answers: st.answers || {}, flags: {}, part: pi, cur: null, _check: true, notes: st.notes || [], hl: st.hl || [] };
    index(sec);
    var p = ps[pi], f = app.dataset.ckFilter || 'all';
    var holat = function (n) { var r = sc.res[n]; return r.ok ? 'ok' : r.user ? 'wrong' : 'empty'; };
    var top = '<header class="hdr" style="grid-template-columns:1fr auto"><div class="hdr-l"><span class="brand">Tayanch</span><span class="vbar"></span><div class="who"><b>' + esc(SEC[sec].name + ' · ' + D.title + ' · Review') + '</b></div></div>' +
      '<div class="hdr-r" style="display:flex;gap:8px"><a class="btn" href="#result/' + sec + natijaSuffiksi(stamp) + '">Back to results</a></div></header>';
    var filt = '<div class="ckbar"><div class="filt" role="group" aria-label="Show questions">' + [['all', 'All'], ['wrong', 'Wrong'], ['empty', 'Not answered']].map(function (x) {
      return '<button type="button" data-ckf="' + x[0] + '" class="' + (f === x[0] ? 'on' : '') + '" aria-pressed="' + (f === x[0]) + '">' + x[1] + '</button>';
    }).join('') + '</div><p class="cklegend"><span class="lg-ok">Correct</span> <span class="lg-wrong">Wrong</span> <span class="lg-empty">Not answered</span></p></div>';
    var qs = p.groups.map(renderGroup).join('');
    var body;
    if (sec === 'reading') {
      var lw = Number(profil.lw) || 50;
      body = '<div class="mtabs" role="group" aria-label="Reading panels"><button type="button" data-tab="p" class="on" aria-pressed="true">Passage</button><button type="button" data-tab="q" aria-pressed="false">Questions</button></div>' +
        '<div class="body split show-p" style="--lw:' + lw + '%"><div class="col left" id="pane-p" tabindex="0">' + renderPassage(p) + '</div>' +
        '<div class="divider" aria-hidden="true"></div><div class="col right" id="pane-q">' + filt + qs + '</div></div>';
    } else {
      body = '<div class="body"><div class="single" id="pane-q"><div class="inner">' + filt + qs + '</div></div></div>';
    }
    var bar = '<nav class="bar" aria-label="Parts"><div class="parts">' + ps.map(function (pp, i) {
      var label = sec === 'listening' ? (pp.title || 'Part ' + (i + 1)) : 'Part ' + (i + 1);
      if (i !== pi) {
        var ok = pp._nums.filter(function (n) { return sc.res[n].ok; }).length;
        return '<button type="button" class="pother" data-ckpart="' + i + '"><b>' + esc(label) + '</b>' + ok + ' of ' + pp._nums.length + ' correct</button>';
      }
      return '<div class="pcur"><b>' + esc(label) + '</b>' + pp._nums.map(function (n) {
        return '<button type="button" class="cell ck-' + holat(n) + '" data-ckgo="' + n + '" aria-label="Question ' + n + ', ' + ({ ok: 'correct', wrong: 'wrong', empty: 'not answered' })[holat(n)] + '">' + n + '</button>';
      }).join('') + '</div>';
    }).join('') + '</div></nav>';
    app.innerHTML = top + '<main class="exam-main ck"><h1 class="sr">' + SEC[sec].name + ' review</h1>' +
      '<div class="banner"><b>' + esc(sec === 'listening' ? (p.title || 'Part ' + (pi + 1)) : 'Part ' + (pi + 1)) + '</b><span>' + sc.correct + ' of ' + sc.total + ' correct in this test. Answers cannot be changed here.</span></div>' + body + bar + '</main>';
    // savollarni faqat o'qish holatiga o'tkazish va natijani yozish
    app.querySelectorAll('#pane-q input, #pane-q select').forEach(function (el) { el.disabled = true; });
    if (sec === 'reading') { belgilashlarniChiz(app.querySelector('#pane-p .passage'), pi); izohlarniQoy(app.querySelector('#pane-p .passage'), pi); bindIzohKorish(app.querySelector('#pane-p')); }
    var joy = sec === 'reading' ? joylarniTop(sec, pi, app.querySelector('#pane-p .passage'), sc) : {};
    var expl = D[sec].explain || {}, qilingan = {};
    p._nums.forEach(function (n) {
      var it = index(sec).byNum[n], blok = document.getElementById('q-' + it.nums[0]);
      if (!blok || qilingan[n]) return;
      var h = holat(n), r = sc.res[n];
      blok.classList.add('ck-' + h); blok.dataset.ck = h;
      var izoh = document.createElement('span'); izoh.className = 'ckinfo i-' + h;
      var ichi = (blok.classList.contains('gapw') ? '<b class="ckn">' + n + '</b> ' : '') + '<span class="ck-t">' + ({ ok: 'Correct', wrong: 'Wrong', empty: 'Not answered' })[h] + '</span>';
      if (it.g.type === 'multi') {
        it.nums.forEach(function (k) { qilingan[k] = true; });
        if (it.nums.some(function (k) { return !sc.res[k].ok; })) ichi += ' · Answer: <b>' + esc(r.key2 || r.key) + '</b>';
      } else if (!r.ok) {
        ichi += ' · Answer: <b>' + esc(r.key) + '</b>' + (r.alt && r.alt.length ? ' <span class="note">(also: ' + r.alt.map(esc).join(', ') + ')</span>' : '');
      }
      if (joy[n]) ichi += ' <button type="button" class="why" data-loc="' + n + '">Show in passage</button>';
      if (expl[n] && expl[n].t) ichi += ' <button type="button" class="why" data-ckwhy="' + n + '" aria-expanded="false">Why?</button><span class="ckwhy" hidden>' + rich(expl[n].t) + '</span>';
      izoh.innerHTML = ichi;
      izoh.dataset.ck = h;
      if (blok.classList.contains('gapw')) {
        // Natija yozuvi jumlani bo'lmasin: jadval katagida katak ichida, boshqa qatorda qator ostida.
        var qator = blok.closest('td, th, .gl, .frow, .grp-h, .grp-h3') || blok;
        if (qator.matches('td, th')) qator.appendChild(izoh);
        else { var oxirgi = qator; while (oxirgi.nextElementSibling && oxirgi.nextElementSibling.classList.contains('ckinfo')) oxirgi = oxirgi.nextElementSibling; oxirgi.insertAdjacentElement('afterend', izoh); }
      } else if (blok.classList.contains('mrow')) blok.insertAdjacentElement('afterend', izoh);
      else blok.appendChild(izoh);
    });
    var filtrla = function (v) {
      app.dataset.ckFilter = v;
      app.querySelectorAll('[data-ckf]').forEach(function (b) { b.classList.toggle('on', b.dataset.ckf === v); b.setAttribute('aria-pressed', String(b.dataset.ckf === v)); });
      app.querySelectorAll('#pane-q [data-ck]').forEach(function (el) { el.classList.toggle('ck-xira', v !== 'all' && el.dataset.ck !== v); });
    };
    filtrla(f);
    app.querySelectorAll('[data-ckf]').forEach(function (b) { b.onclick = function () { filtrla(b.dataset.ckf); }; });
    app.querySelectorAll('[data-ckpart]').forEach(function (b) { b.onclick = function () { renderCheckAt(sec, +b.dataset.ckpart); }; });
    app.querySelectorAll('[data-ckgo]').forEach(function (b) {
      b.onclick = function () {
        var el = document.getElementById('q-' + b.dataset.ckgo); if (!el) return;
        if (window.innerWidth < 768 && sec === 'reading') showTab('q');
        el.scrollIntoView({ block: 'center' });
      };
    });
    app.querySelectorAll('[data-loc]').forEach(function (b) {
      b.onclick = function () {
        var m = document.getElementById('loc-' + b.dataset.loc); if (!m) return;
        if (window.innerWidth < 768) showTab('p');
        app.querySelectorAll('mark.loc.on').forEach(function (x) { x.classList.remove('on'); });
        app.querySelectorAll('mark.loc[data-loc="' + b.dataset.loc + '"]').forEach(function (x) { x.classList.add('on'); });
        m.scrollIntoView({ block: 'center' }); m.focus({ preventScroll: true });
      };
    });
    app.querySelectorAll('[data-ckwhy]').forEach(function (b) {
      b.onclick = function () { var w = b.nextElementSibling; w.hidden = !w.hidden; b.textContent = w.hidden ? 'Why?' : 'Hide'; b.setAttribute('aria-expanded', String(!w.hidden)); };
    });
    app.querySelectorAll('[data-tab]').forEach(function (b) { b.onclick = function () { showTab(b.dataset.tab); }; });
  }
  var ckQism = {};
  function renderCheckAt(sec, pi) { ckQism[sec] = pi; renderCheck(sec, location.hash.split('/')[2]); }
  // IELTS paneli uchun qisqa natija (tayanch:ielts-natijalar, eng ko'pi 100 ta; holat.ts orqali)
  function natijaYoz(sec, st) {
    try {
      if (!st || !st.submittedAt) return;
      var k = key(sec) + ':' + st.startedAt, sc = sec === 'writing' ? null : score(sec, st);
      var bandli = !!sc && sc.total === 40 && !partial(sec) && !review(sec);
      var bm = bandli ? bandMatn(sec, sc.correct) : null;
      var faol = Math.max(0, st.submittedAt - st.startedAt - (st.pauseMs || 0));
      var yozuv = { k: k, mid: D.id, title: D.title || st.title || D.id, u: location.pathname, sec: sec, c: sc ? sc.correct : null, t: sc ? sc.total : null,
        b: bm == null ? null : (bm.charAt(0) === '<' ? 0 : parseFloat(bm)), bm: bm, pr: !!st.practice, d: st.submittedAt, m: Math.max(1, Math.round(faol / 60000)) };
      if (yozuv.b !== null && !isFinite(yozuv.b)) { yozuv.b = null; yozuv.bm = null; }
      if (sc) {
        yozuv.vaqtMs = faol;
        yozuv.turlar = {};
        index(sec).list.forEach(function (savol) {
          var t = yozuv.turlar[savol.g.type] ||= { togri: 0, jami: 0 };
          savol.nums.forEach(function (n) {
            t.jami++;
            if (sc.res[n]?.ok) t.togri++;
          });
        });
      }
      var ro = store.get('tayanch:ielts-natijalar'); if (!Array.isArray(ro)) ro = [];
      ro = ro.filter(function (x) { return x && x.k !== k; }); ro.push(yozuv);
      ro.sort(function (a, b) { return a.d - b.d; });
      // Hisob bilan sinxron yoqilgan bo'lsa user_state ga ham ketadi (docs/sinxron-qoidalari.md)
      holatYoz('tayanch:ielts-natijalar', ro.slice(-100));
    } catch (e) { /* panel ixtiyoriy */ }
  }
  function renderResult(sec, stamp) {
    var st = loadResult(sec, stamp);
    if (!st || !st.submittedAt) return go(stamp ? 'start' : st && st.startedAt ? 'test/' + sec : 'begin/' + sec);
    S = null;
    void ieltsMockYakunla(st.serverAttemptId);
    natijaYoz(sec, st);
    var faolMs = faolVaqt(st, st.submittedAt), used = Math.max(1, Math.round(faolMs / 60000));
    var limMs = st.deadline ? st.deadline - st.startedAt : 0, ortiq = st.practice && limMs ? Math.round((faolMs - limMs) / 60000) : 0;
    var rejim = st.practice ? '<p class="modetag">Practice mode</p>' : '';
    var ortiqMatn = ortiq > 0 ? ' Over time by ' + ortiq + ' min.' : '';
    var pauzaMatn = st.practice && st.pauseMs >= 60000 ? ' Pauses not counted.' : '';
    var top = '<header class="hdr" style="grid-template-columns:1fr auto"><div class="hdr-l"><span class="brand">Tayanch</span><span class="vbar"></span><div class="who"><b>' + esc(SEC[sec].full + ' · ' + D.title + ' · Result') + '</b></div></div>' +
      '<div class="hdr-r" style="display:flex;gap:8px"><a class="btn" href="#start">Back to mock</a>' + (ORDER[ORDER.indexOf(sec) + 1] ? '<a class="btn pri" href="#begin/' + ORDER[ORDER.indexOf(sec) + 1] + '">Next: ' + SEC[ORDER[ORDER.indexOf(sec) + 1]].name + '</a>' : '') + '</div></header>';
    if (sec === 'writing') {
      var body = D.writing.tasks.map(function (t, i) {
        var txt = st.answers['w' + (i + 1)] || '', w = words(txt);
        return '<h2 style="font-size:18px;margin:18px 0 4px">Task ' + (i + 1) + ' · ' + w + ' words' + (t.min && w < t.min ? ' <span style="color:var(--wrong);font-size:14px">(fewer than ' + t.min + ')</span>' : '') + '</h2><div class="wres">' + (txt ? esc(txt) : '<i>No answer</i>') + '</div>';
      }).join('');
      app.innerHTML = top + '<main class="page"><div class="wrap"><h1 class="pt">Writing: your answers</h1>' + rejim + '<p class="note">Writing is not scored automatically. Time used: ' + used + ' min of ' + (D.writing.minutes || 60) + '.' + ortiqMatn + pauzaMatn + ' Save a copy to show your teacher.</p>' +
        '<button class="btn" type="button" data-dl>Download as .txt</button>' + body + '</div></main>';
      app.querySelector('[data-dl]').onclick = function () {
        var txt = D.writing.tasks.map(function (t, i) { var a = st.answers['w' + (i + 1)] || ''; return 'TASK ' + (i + 1) + ' (' + words(a) + ' words)\n\n' + (t.prompt || []).join('\n') + '\n\n---\n\n' + a; }).join('\n\n==========\n\n');
        var b = new Blob([txt], { type: 'text/plain' }), u = URL.createObjectURL(b), a = document.createElement('a');
        a.href = u; a.download = D.id + '-writing.txt'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 1000);
      };
      return;
    }
    var sc = score(sec, st), total = sc.total;
    var showBand = total === 40 && !partial(sec) && !review(sec);
    var types = Object.keys(sc.byType).map(function (k) { var v = sc.byType[k]; return { k: k, c: v[0], t: v[1], r: v[1] ? v[0] / v[1] : 1 }; });
    var weak = types.slice().sort(function (a, b) { return a.r - b.r; })[0];
    var left = rejim + '<div class="big"><div><small>Correct</small><strong>' + sc.correct + '<span>/' + total + '</span></strong></div>' + (showBand ? '<div><small>Estimated band</small><strong>' + bandMatn(sec, sc.correct) + '</strong></div>' : '') + '</div>' +
      (showBand && keyingiBand(sec, sc.correct) ? '<p class="maqsad">Next band ' + keyingiBand(sec, sc.correct).band + ': ' + keyingiBand(sec, sc.correct).kerak + ' more correct ' + (keyingiBand(sec, sc.correct).kerak === 1 ? 'answer' : 'answers') + '.</p>' : '') +
      '<a class="btn pri ckbtn" href="#check/' + sec + natijaSuffiksi(stamp) + '">' + (sec === 'reading' ? 'Review in passage' : 'Review question by question') + '</a>' +
      '<div lang="uz"><p class="note">' + esc(ieltsPro.namuna) + '</p>' +
      '<a class="btn" href="' + esc(media(ieltsPro.obunaYoli)) + '">IELTS Pro tarifi</a> ' +
      '<a class="btn" href="' + esc(media(ieltsPro.tahlilYoli)) + '">IELTS Pro tahlili</a></div>' +
      '<p class="note">' + (showBand ? 'Estimated practice band. ' : review(sec) ? 'This answer key is under review. The result is provisional. ' : (partial(sec) ? 'Partial practice set. ' : D.passagePractice ? 'Single passage practice. ' : 'Nonstandard test length. ')) + 'Time used: ' + used + ' min' + (st.deadline ? ' of ' + Math.round((st.deadline - st.startedAt) / 60000) : '') + '.' + ortiqMatn + pauzaMatn + '</p>' +
      '<b style="font-size:14px">By question type</b><div style="margin-top:8px">' + types.map(function (t) { return '<div class="tbar"><div class="tl"><span>' + esc(t.k) + '</span><span>' + t.c + ' / ' + t.t + '</span></div><div class="tr"><i style="width:' + Math.round(t.r * 100) + '%"></i></div></div>'; }).join('') + '</div>' +
      (weak && weak.r < 1 ? '<div class="nextbox"><b>Next step</b><br>' + esc(weak.k) + ' is your weakest type in this test. Practise it before the next mock.</div>' : '');
    var expl = D[sec].explain || {};
    var rows = allNums(sec).map(function (n) {
      var r = sc.res[n], e = expl[n];
      var ua = r.user ? (r.ok ? esc(r.user) : '<s>' + esc(r.user) + '</s><em>Wrong</em>') : '<em>No answer</em>';
      var kk = esc(r.key) + (r.alt && r.alt.length ? ' <span class="note" style="margin:0">(also: ' + r.alt.map(esc).join(', ') + ')</span>' : '') + (r.key2 && r.key2.indexOf(',') > -1 ? ' <span class="note" style="margin:0">(set: ' + esc(r.key2) + ')</span>' : '');
      return '<tr data-row="' + (r.ok ? 'ok' : r.user ? 'wrong' : 'empty') + '"><td>' + n + '</td><td>' + esc(r.label) + '</td><td class="' + (r.ok ? 'good' : 'bad') + '">' + ua + '</td><td><b>' + kk + '</b></td><td>' + (e ? '<button class="why" type="button" data-why="' + n + '">Why?</button>' : '') + '</td></tr>' +
        (e ? '<tr class="exp" data-exp="' + n + '" hidden><td></td><td colspan="4"><div class="ev">' + (e.r ? '<p><b>Evidence:</b> “' + rich(e.r) + '”</p>' : '') + (e.t ? '<p>' + rich(e.t) + '</p>' : '') + '</div></td></tr>' : '');
    }).join('');
    var wrong = allNums(sec).filter(function (n) { return sc.res[n].user && !sc.res[n].ok; }).length, empty = allNums(sec).filter(function (n) { return !sc.res[n].user; }).length;
    app.innerHTML = top + '<main class="page"><h1 class="sr">' + SEC[sec].name + ' results</h1><div class="res"><aside class="res-l">' + left + '</aside><section class="res-r"><div class="rv-top"><h2>Question review</h2><div class="filt" role="group" aria-label="Filter">' +
      '<button type="button" class="on" data-f="all">All ' + total + '</button><button type="button" data-f="wrong">Wrong ' + wrong + '</button><button type="button" data-f="empty">Not answered ' + empty + '</button></div></div>' +
      '<div class="result-scroll"><table class="rv"><thead><tr><th>No.</th><th>Type</th><th>Your answer</th><th>Correct answer</th><th><span class="sr">Explanation</span></th></tr></thead><tbody>' + rows + '</tbody></table></div></section></div></main>';
    app.querySelectorAll('[data-why]').forEach(function (b) { b.onclick = function () { var r = app.querySelector('[data-exp="' + b.dataset.why + '"]'); r.hidden = !r.hidden; b.textContent = r.hidden ? 'Why?' : 'Hide'; }; });
    app.querySelectorAll('[data-f]').forEach(function (b) {
      b.onclick = function () {
        app.querySelectorAll('[data-f]').forEach(function (x) { x.classList.toggle('on', x === b); });
        var f = b.dataset.f;
        app.querySelectorAll('tr[data-row]').forEach(function (tr) { tr.hidden = !(f === 'all' || tr.dataset.row === f); var ex = tr.nextElementSibling; if (ex && ex.classList.contains('exp') && tr.hidden) ex.hidden = true; });
      };
    });
  }

  window.addEventListener('beforeunload', function () { if (S && S.sec === 'listening' && audio && S.practice) { S.audioPos = audio.currentTime; save(); } });
  route();
}
