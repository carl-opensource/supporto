/* CarlHost: guida supporto / support guide. Navigazione a domande (hash #/id/id/...), come la guida vendita:
   procedure, risposte modello in inglese e italiano, priorità e ricerca.
   Contenuti: assets/guide.js (italiano, fonte principale) e assets/guide.en.js (solo i testi in inglese,
   uniti per id). Numeri reali (solo aggregati) in assets/stats.js, generato da tools/whmcs_stats.py.
   La lingua del sito si cambia con il pulsante in alto (localStorage "siteLang"); quella delle risposte
   modello con il selettore EN/IT nel riquadro (localStorage "replyLang"). */
(function () {
  'use strict';
  var IT = window.GUIDE, EN = window.GUIDE_EN || {};
  var S = window.STATS || null;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var stage = $('#stage'), trail = $('#trail'), bar = $('#bottom-bar');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var store = { get: function (k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }, set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } } };

  /* ---------- site language ---------- */
  var site = store.get('siteLang') || ((navigator.language || '').slice(0, 2).toLowerCase() === 'it' ? 'it' : 'en');
  if (site !== 'it' && site !== 'en') site = 'it';
  // English texts override the Italian guide by key; arrays of objects (options, next) by position.
  function merge(base, over) {
    if (over === undefined || over === null) return base;
    if (Array.isArray(base) && Array.isArray(over)) {
      return base.map(function (b, i) { return b && typeof b === 'object' && !Array.isArray(b) ? merge(b, over[i]) : (over[i] !== undefined ? over[i] : b); });
    }
    if (base && typeof base === 'object' && typeof over === 'object' && !Array.isArray(base)) {
      var out = {}, k;
      for (k in base) out[k] = base[k];
      for (k in over) out[k] = merge(base[k], over[k]);
      return out;
    }
    return over;
  }
  var P, N;
  function setGuide() { P = site === 'en' ? merge(IT, EN) : IT; N = P.nodes; }
  setGuide();

  var T = {
    it: {
      skip: 'Vai al contenuto', brandSub: 'Guida supporto', brandAria: 'CarlHost, guida supporto: ricomincia',
      how: 'Come rispondere', howAria: 'Come si scrive una buona risposta', search: 'Cerca', searchAria: 'Cerca un caso',
      prio: 'Priorità e regole', prioAria: 'Apri priorità e regole', restart: 'Ricomincia', restartAria: 'Ricomincia da capo',
      trail: 'Percorso', back: 'Indietro', home: 'Da capo', close: 'Chiudi', searchTitle: 'Cerca un caso',
      searchPh: 'Es. rimborso, PayPal, LES, offline, DDoS…', searchEmpty: 'Nessun caso trovato. Prova con un\'altra parola.',
      langAria: 'Switch to English', title: 'Guida supporto', start: 'Inizio',
      statTotal: 'ticket analizzati', statMedian: 'prima risposta (mediana)', statP90: '9 ticket su 10 entro', statTop: 'caso più frequente',
      statNote: function (a, b) { return 'Ticket WHMCS reali dal ' + a + ' al ' + b + '. Il numero su ogni caso dice quanti ticket ne parlavano.'; },
      countTitle: 'Ticket reali di questo tipo', rules: 'Regole d\'oro',
      scWrite: '<b>Come si scrive una buona risposta</b>: struttura, tono e risposte da evitare',
      scClose: 'Reparti, priorità e <b>quando chiudere</b> un ticket',
      prioWord: 'Priorità', firstIn: 'prima risposta entro', dept: 'reparto', replies: 'Risposte modello', replyLang: 'Lingua delle risposte',
      copyTitle: 'Tocca per copiare (con la firma)', todo: 'Cosa fare', avoid: 'Da evitare', real: 'Dai ticket reali', lesson: 'Lezione:', next: 'E adesso?',
      copied: 'Risposta copiata: completa le parti evidenziate',
      prioHead: 'Priorità', prioNote: 'Decidila tu dal contenuto del ticket, non da quella scelta dal cliente. Il tempo è per la prima risposta.',
      prioFoot: 'Fanno fede i Termini e lo SLA pubblicati su carlhost.com. In caso di dubbio chiedi al titolare.',
    },
    en: {
      skip: 'Skip to content', brandSub: 'Support guide', brandAria: 'CarlHost support guide: start over',
      how: 'How to reply', howAria: 'How to write a good reply', search: 'Search', searchAria: 'Search a case',
      prio: 'Priorities and rules', prioAria: 'Open priorities and rules', restart: 'Start over', restartAria: 'Start over',
      trail: 'Path', back: 'Back', home: 'Start', close: 'Close', searchTitle: 'Search a case',
      searchPh: 'E.g. refund, PayPal, LES, offline, DDoS…', searchEmpty: 'No case found. Try another word.',
      langAria: 'Passa all\'italiano', title: 'Support guide', start: 'Start',
      statTotal: 'tickets analysed', statMedian: 'first reply (median)', statP90: '9 tickets in 10 within', statTop: 'most frequent case',
      statNote: function (a, b) { return 'Real WHMCS tickets from ' + a + ' to ' + b + '. The number on each case is how many tickets were about it.'; },
      countTitle: 'Real tickets of this kind', rules: 'Golden rules',
      scWrite: '<b>How to write a good reply</b>: structure, tone and replies to avoid',
      scClose: 'Departments, priorities and <b>when to close</b> a ticket',
      prioWord: 'Priority', firstIn: 'first reply within', dept: 'department', replies: 'Reply templates', replyLang: 'Reply language',
      copyTitle: 'Tap to copy (with signature)', todo: 'What to do', avoid: 'Avoid', real: 'From real tickets', lesson: 'Lesson:', next: 'What next?',
      copied: 'Reply copied: fill in the highlighted parts',
      prioHead: 'Priorities', prioNote: 'Decide it from the ticket content, not from the one chosen by the customer. The time is for the first reply.',
      prioFoot: 'The Terms and SLA published on carlhost.com prevail. When in doubt ask the owner.',
    },
  };
  var t = function (k) { return T[site][k]; };

  function applyStatic() {
    document.documentElement.lang = site;
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });
    $$('[data-i18n-ph]').forEach(function (el) { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'))); });
    var lb = $('#lang-btn');
    if (lb) { $('.lang-code', lb).textContent = site === 'it' ? 'EN' : 'IT'; lb.setAttribute('aria-label', t('langAria')); }
  }

  /* ---------- icons ---------- */
  var I = {
    check: '<path d="M20 6 9 17l-5-5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    question: '<circle cx="12" cy="12" r="9"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3"/><path d="M12 17h.01"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    euro: '<path d="M18 6.5A7 7 0 1 0 18 17.5"/><path d="M4 10h10M4 14h10"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    shield: '<path d="M12 3 4.5 6v6c0 4.4 3.2 8 7.5 9 4.3-1 7.5-4.6 7.5-9V6z"/><path d="m9 12 2 2 4-4"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>',
    card: '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6.5 15h4"/>',
    server: '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18z"/>',
    arrow: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
    say: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8 11h8M8 14h5"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    power: '<path d="M12 3v8"/><path d="M6.4 6.4a8 8 0 1 0 11.2 0"/>',
    gift: '<rect x="3.5" y="9" width="17" height="11" rx="2"/><path d="M3.5 13h17M12 9v11"/><path d="M12 9S10.5 4 8 4.5 7 9 12 9zM12 9s1.5-5 4-4.5S17 9 12 9z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    flag: '<path d="M5 21V4"/><path d="M5 4h11l-2 4 2 4H5"/>',
    alert: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>',
    coin: '<circle cx="12" cy="12" r="9"/><path d="M9 9.5h4.5a1.75 1.75 0 0 1 0 3.5H9h5a1.75 1.75 0 0 1 0 3.5H9M9 9.5V16.5M11 8v1.5M11 16.5V18"/>',
    bank: '<path d="M3 10 12 4l9 6"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/>',
  };
  var icon = function (n) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (I[n] || I.arrow) + '</svg>'; };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  // "[nome]" in a sentence is a placeholder to fill in: highlight it.
  var fill = function (s) { return esc(s).replace(/\[([^\]]+)\]/g, '<mark>$1</mark>'); };
  var prioOf = function (id) { return (P.priorities || []).filter(function (p) { return p.id === id; })[0]; };

  /* ---------- reply language (customers write in English ~95% of the time) ---------- */
  var lang = store.get('replyLang') === 'it' ? 'it' : 'en';
  var withSig = function (s) { return s + '\n\n' + (P.signature ? P.signature[lang] : ''); };

  /* ---------- routing ---------- */
  var path = [];
  var parse = function () {
    var ids = decodeURIComponent(location.hash.replace(/^#\/?/, '')).split('/').filter(Boolean);
    var ok = [];
    for (var i = 0; i < ids.length; i++) { if (N[ids[i]] && ids[i] !== P.start) ok.push(ids[i]); else break; }
    return ok;
  };
  var hashFor = function (p) { return '#/' + p.join('/'); };
  var current = function () { return path.length ? path[path.length - 1] : P.start; };
  var go = function (id) { location.hash = hashFor(path.concat(id)); };
  var back = function () { if (path.length) location.hash = path.length > 1 ? hashFor(path.slice(0, -1)) : '#/'; };

  /* ---------- views ---------- */
  function statsStrip(k) {
    if (!S) return '';
    var cell = function (big, small) { return '<div class="stat"><b>' + esc(big) + '</b><span>' + esc(small) + '</span></div>'; };
    var top = Object.keys(S.categories || {}).filter(function (c) { return N[c]; })[0];
    return '<div class="stats" style="--i:' + k + '">' +
      cell(S.total, t('statTotal')) +
      cell(S.firstReplyMedianMin != null ? S.firstReplyMedianMin + ' min' : '–', t('statMedian')) +
      cell(S.firstReplyP90Hours != null ? S.firstReplyP90Hours + ' h' : '–', t('statP90')) +
      cell(top ? N[top].title : '–', t('statTop')) +
      '<p class="stats-note">' + esc(t('statNote')(S.from, S.to)) + '</p></div>';
  }

  function question(n) {
    var many = n.options.length > 4;
    var home = current() === P.start;
    var cats = S && S.categories ? S.categories : {};
    var opts = n.options.map(function (o, i) {
      var count = o.cat && cats[o.cat] ? '<span class="opt-count" title="' + esc(t('countTitle')) + '">' + cats[o.cat] + '</span>' : '';
      return '<button type="button" class="opt ' + (o.tone || 'neutral') + '" data-to="' + esc(o.to) + '" style="--i:' + (i + 2) + '">' +
        '<span class="opt-ico">' + icon(o.icon) + '</span>' +
        '<span class="opt-txt"><b>' + esc(o.label) + '</b>' + (o.hint ? '<small>' + esc(o.hint) + '</small>' : '') + '</span>' +
        count + '<span class="opt-go">' + icon('arrow') + '</span>' + (i < 9 ? '<span class="opt-key">' + (i + 1) + '</span>' : '') + '</button>';
    }).join('');
    var k = n.options.length + 2;
    var rules = home && P.rules ? '<details class="rules" style="--i:' + k + '"><summary>' + icon('star') + ' ' + esc(t('rules')) + ' <span class="chev">' + icon('chev') + '</span></summary><ol>' +
      P.rules.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') + '</ol></details>' : '';
    return '<div class="stagger">' +
      '<div style="--i:0"><span class="kicker">' + esc(n.kicker || '') + '</span><h1 class="q-title">' + esc(n.title) + '</h1>' + (n.text ? '<p class="q-text">' + esc(n.text) + '</p>' : '') + '</div>' +
      '<div class="options' + (many ? ' many' : '') + ' stagger">' + opts + '</div>' +
      (home && N.scrivere ? '<a class="shortcut hot" href="#/scrivere" style="--i:' + k + '">' + icon('say') + '<span>' + t('scWrite') + '</span>' + icon('arrow') + '</a>' : '') +
      (home && N.chiudere ? '<a class="shortcut" href="#/chiudere" style="--i:' + k + '">' + icon('list') + '<span>' + t('scClose') + '</span>' + icon('arrow') + '</a>' : '') +
      (home ? statsStrip(k) : '') + rules + '</div>';
  }

  function tips(n) {
    var k = 2;
    var pr = n.prio ? prioOf(n.prio) : null;
    var badge = pr ? '<span class="prio p-' + esc(pr.id) + '">' + esc(t('prioWord')) + ' <b>' + esc(pr.label) + '</b> · ' + esc(t('firstIn')) + ' ' + esc(pr.first) + (n.dept ? ' · ' + esc(t('dept')) + ' ' + esc(n.dept) : '') + '</span>' : '';
    var say = n.say && n.say.length ? '<section class="block say" style="--i:' + (k++) + '"><div class="say-top"><div class="block-h"><span class="dot">' + icon('say') + '</span>' + esc(t('replies')) + '</div>' +
      '<div class="lang" role="group" aria-label="' + esc(t('replyLang')) + '"><button type="button" data-lang="en" aria-pressed="' + (lang === 'en') + '">EN</button><button type="button" data-lang="it" aria-pressed="' + (lang === 'it') + '">IT</button></div></div><div class="quotes">' +
      n.say.map(function (s) { var txt = s[lang] || s.en; return '<button type="button" class="quote" data-copy="' + esc(withSig(txt)) + '" title="' + esc(t('copyTitle')) + '">' + fill(txt) + '<span class="copy">' + icon('copy') + '</span></button>'; }).join('') + '</div></section>' : '';
    var steps = n.steps && n.steps.length ? '<section class="block steps" style="--i:' + (k++) + '"><div class="block-h"><span class="dot">' + icon('list') + '</span>' + esc(t('todo')) + '</div><ol class="steps-list">' +
      n.steps.map(function (s) { return '<li><span>' + fill(s) + '</span></li>'; }).join('') + '</ol></section>' : '';
    var avoid = n.avoid && n.avoid.length ? '<section class="block avoid" style="--i:' + (k++) + '"><div class="block-h"><span class="dot">' + icon('x') + '</span>' + esc(t('avoid')) + '</div><ul class="list">' +
      n.avoid.map(function (s) { return '<li>' + icon('x') + '<span>' + fill(s) + '</span></li>'; }).join('') + '</ul></section>' : '';
    var kase = n.case ? '<section class="block case" style="--i:' + (k++) + '"><div class="block-h"><span class="dot">' + icon('book') + '</span>' + esc(t('real')) + '</div><p>' + esc(n.case.fact) + '</p>' + (n.case.lesson ? '<p class="lesson"><b>' + esc(t('lesson')) + '</b> ' + esc(n.case.lesson) + '</p>' : '') + '</section>' : '';
    var next = n.next && n.next.length ? '<div class="next" style="--i:' + (k++) + '"><h3>' + esc(t('next')) + '</h3><div class="next-row">' +
      n.next.map(function (x, i) { return '<a class="nbtn' + (i === 0 ? ' primary' : '') + '" href="' + (x.to === P.start ? '#/' : hashFor(path.concat(x.to))) + '" data-key="' + (i + 1) + '">' + esc(x.label) + icon('arrow') + '</a>'; }).join('') + '</div></div>' : '';
    return '<div class="stagger">' +
      '<div class="tips-head" style="--i:0"><span class="kicker">' + esc(n.kicker || '') + '</span><h1 class="q-title">' + esc(n.title) + '</h1>' + (n.text ? '<p class="q-text">' + esc(n.text) + '</p>' : '') + badge + '</div>' +
      '<div class="tips-grid stagger"><div class="col">' + steps + say + '</div><div class="col">' + avoid + kase + '</div></div>' +
      next + '</div>';
  }

  function crumbs() {
    var html = '<a class="crumb' + (path.length ? '' : ' here') + '" href="#/">' + esc(t('start')) + '</a>';
    path.forEach(function (id, i) {
      var prev = N[i ? path[i - 1] : P.start];
      var opt = (prev.options || prev.next || []).filter(function (o) { return o.to === id; })[0];
      var label = opt ? opt.label : (N[id].kicker || N[id].title);
      html += '<span class="crumb-sep" aria-hidden="true">›</span><a class="crumb' + (i === path.length - 1 ? ' here" aria-current="step' : '') + '" href="' + hashFor(path.slice(0, i + 1)) + '">' + esc(label) + '</a>';
    });
    trail.innerHTML = html;
    trail.scrollLeft = trail.scrollWidth; // keep the current step in view (only the trail scrolls, never the page)
  }

  var busy = null;
  function render(dir) {
    var n = N[current()];
    document.title = (current() === P.start ? t('title') : n.title.replace(/["“”]/g, '')) + ' · CarlHost';
    var html = n.type === 'question' ? question(n) : tips(n);
    var old = $('.view', stage);
    var put = function () {
      var v = document.createElement('div');
      v.className = 'view' + (dir ? ' in-' + dir : '');
      v.innerHTML = html;
      stage.innerHTML = '';
      stage.appendChild(v);
      crumbs();
      bar.classList.toggle('hide', !path.length);
      $('[data-back]', bar).disabled = !path.length;
      if (dir) { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); stage.focus({ preventScroll: true }); }
    };
    clearTimeout(busy);
    if (old && dir && !reduce) { old.classList.add('out-' + dir); busy = setTimeout(put, 170); } else put();
  }

  function sync() {
    var next = parse();
    var dir = next.length > path.length ? 'fwd' : next.length < path.length ? 'back' : (next.join('/') === path.join('/') ? null : 'fwd');
    path = next;
    render(dir);
  }

  /* ---------- events ---------- */
  stage.addEventListener('click', function (e) {
    var o = e.target.closest('.opt');
    if (o) { go(o.getAttribute('data-to')); return; }
    var l = e.target.closest('[data-lang]');
    if (l) {
      lang = l.getAttribute('data-lang'); store.set('replyLang', lang);
      var y = window.scrollY; render(null); window.scrollTo(0, y);
      return;
    }
    var q = e.target.closest('.quote');
    if (q) copy(q.getAttribute('data-copy'), q);
  });
  $('[data-back]', bar).addEventListener('click', back);

  $('#lang-btn').addEventListener('click', function () {
    site = site === 'it' ? 'en' : 'it';
    store.set('siteLang', site);
    setGuide(); applyStatic(); buildPrio(); buildIndex();
    var y = window.scrollY; render(null); window.scrollTo(0, y);
  });

  function toast(msg) {
    var el = $('#toast'); el.textContent = msg; el.classList.add('on');
    clearTimeout(toast.t); toast.t = setTimeout(function () { el.classList.remove('on'); }, 1600);
  }
  function copy(text, el) {
    var done = function () { el.classList.add('copied'); toast(t('copied')); setTimeout(function () { el.classList.remove('copied'); }, 1200); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, function () {});
    else { var ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (err) { /* ignore */ } ta.remove(); }
  }

  /* ---------- sheets: priorities and search ---------- */
  var openSheet = null, lastFocus = null;
  function open(name) {
    var s = $('#sheet-' + name); if (!s) return;
    if (openSheet) close();
    lastFocus = document.activeElement; s.hidden = false; openSheet = s;
    document.body.style.overflow = 'hidden';
    if (name === 'search') { var inp = $('#search-input'); inp.value = ''; search(''); inp.focus(); }
    else { var b = $('[data-close].tbtn', s); if (b) b.focus(); }
  }
  function close() {
    if (!openSheet) return;
    openSheet.hidden = true; openSheet = null; document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $$('[data-open]').forEach(function (b) { b.addEventListener('click', function () { open(b.getAttribute('data-open')); }); });
  $$('.sheet').forEach(function (s) { s.addEventListener('click', function (e) { if (e.target.closest('[data-close]')) close(); }); });

  // Priorities, rules and policy
  function buildPrio() {
    var html = '<div class="p-group"><h3>' + esc(t('prioHead')) + '</h3><p>' + esc(t('prioNote')) + '</p><table class="p-table"><tbody>' +
      (P.priorities || []).map(function (p) { return '<tr><td><span class="prio p-' + esc(p.id) + '">' + esc(p.label) + '</span></td><td>' + esc(p.when) + '</td><td>' + esc(p.first) + '</td></tr>'; }).join('') + '</tbody></table></div>';
    html += '<div class="p-group"><h3>' + esc(t('rules')) + '</h3><ul class="facts">' + (P.rules || []).map(function (r) { return '<li>' + icon('check') + '<span>' + esc(r) + '</span></li>'; }).join('') + '</ul></div>';
    html += (P.policy || []).map(function (g) {
      return '<div class="p-group"><h3>' + esc(g.h) + '</h3><ul class="facts">' + g.items.map(function (f) { return '<li>' + icon('check') + '<span>' + esc(f) + '</span></li>'; }).join('') + '</ul></div>';
    }).join('');
    html += '<p class="p-note">' + esc(t('prioFoot')) + '</p>';
    $('#prio-body').innerHTML = html;
  }

  // Search across every case (title, kicker, texts, steps, replies in both languages)
  function norm(s) { return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
  var index = [];
  function buildIndex() {
    index = Object.keys(N).filter(function (id) { return id !== P.start; }).map(function (id) {
      var n = N[id];
      var txt = [n.title, n.kicker, n.text, n.dept].concat(n.steps || [], n.avoid || [], (n.say || []).map(function (s) { return s.en + ' ' + s.it; }),
        (n.options || []).map(function (o) { return o.label + ' ' + (o.hint || ''); })).join(' ');
      return { id: id, n: n, key: norm(txt), title: norm(n.title + ' ' + (n.kicker || '')) };
    });
  }
  var results = [], sel = 0;
  function search(q) {
    var words = norm(q).split(/\s+/).filter(Boolean);
    results = index.filter(function (x) { return words.every(function (w) { return x.key.indexOf(w) >= 0; }); })
      .sort(function (a, b) { var s = function (x) { return words.filter(function (w) { return x.title.indexOf(w) >= 0; }).length; }; return s(b) - s(a); })
      .slice(0, 12);
    if (!words.length) results = index.filter(function (x) { return x.n.type === 'tips'; }).slice(0, 12);
    sel = 0;
    var ul = $('#search-results');
    ul.innerHTML = results.length ? results.map(function (x, i) { return '<li><a href="#/' + x.id + '" class="' + (i === 0 ? 'on' : '') + '" role="option"><small>' + esc(x.n.kicker || '') + '</small><b>' + esc(x.n.title) + '</b></a></li>'; }).join('')
      : '<li class="search-empty">' + esc(t('searchEmpty')) + '</li>';
  }
  $('#search-input').addEventListener('input', function (e) { search(e.target.value); });
  $('#search-input').addEventListener('keydown', function (e) {
    var links = $$('#search-results a');
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault(); if (!links.length) return;
      sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length;
      links.forEach(function (a, i) { a.classList.toggle('on', i === sel); }); var box = links[sel].closest('.sheet-body'), r = links[sel].getBoundingClientRect(), rb = box.getBoundingClientRect(); if (r.bottom > rb.bottom) box.scrollTop += r.bottom - rb.bottom; else if (r.top < rb.top) box.scrollTop -= rb.top - r.top;
    } else if (e.key === 'Enter' && links[sel]) { e.preventDefault(); location.hash = links[sel].getAttribute('href'); close(); }
  });
  $('#search-results').addEventListener('click', function (e) { if (e.target.closest('a')) close(); });

  /* ---------- keyboard ---------- */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && openSheet) { e.preventDefault(); close(); return; }
    if (openSheet || e.metaKey || e.ctrlKey || e.altKey) return;
    var tag = (e.target.tagName || '').toLowerCase();
    if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
    if (e.key === '/') { e.preventDefault(); open('search'); return; }
    if (e.key === 'Backspace' && path.length) { e.preventDefault(); back(); return; }
    if (/^[1-9]$/.test(e.key)) {
      var i = Number(e.key) - 1;
      var opt = $$('.view .opt', stage)[i];
      if (opt) { go(opt.getAttribute('data-to')); return; }
      var nb = $$('.view .nbtn', stage)[i];
      if (nb) location.hash = nb.getAttribute('href');
    }
  });

  applyStatic();
  buildPrio();
  buildIndex();
  window.addEventListener('hashchange', sync);
  path = parse();
  render(null);
})();
