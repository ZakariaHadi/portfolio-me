/* ============================================================
   ZAKARIA HADI — PORTFOLIO
   JSON-driven rendering · i18n (FR/EN) · theme · flip engine
   ============================================================ */
(function () {
  'use strict';

  /* section accent per spread (distinct hues) */
  const ACCENTS = {
    about:      'var(--accent)',
    education:  'var(--sage)',
    experience: 'var(--dusty-blue-deep)',
    skills:     'var(--violet)'
  };

  /* ---------- DOM refs ---------- */
  const book    = document.getElementById('book');
  const pageL   = document.getElementById('pageLeft');
  const pageR   = document.getElementById('pageRight');
  const flipper = document.getElementById('flipper');
  const faceF   = flipper.querySelector('.face.front .face-inner');
  const faceB   = flipper.querySelector('.face.back .face-inner');
  const cover   = document.getElementById('cover');
  const quicknav = document.getElementById('quicknav');

  const progFill = document.getElementById('progFill');
  const progNum  = document.getElementById('progNum');
  const btnPrev  = document.getElementById('turnPrev');
  const btnNext  = document.getElementById('turnNext');

  /* ---------- state ---------- */
  let DATA = {};                 // { fr:{...}, en:{...} }
  let lang = 'fr';
  let content = null;            // active language content
  let spreads = [];
  let navButtons = [];
  let current = -1;              // -1 = cover (closed)
  let busy = false;

  try {
    const l = localStorage.getItem('zhLang');
    if (l === 'fr' || l === 'en') lang = l;
  } catch (e) {}

  /* ============================================================
     CONTENT RENDERERS — structured data -> page HTML
     ============================================================ */
  const esc = (s) => String(s == null ? '' : s);

  function metaValue(person, type) {
    if (type === 'email')    return '<a href="mailto:' + person.email + '">' + person.email + '</a>';
    if (type === 'phone')    return '<a href="tel:' + person.phone.replace(/\s+/g, '') + '">' + person.phone + '</a>';
    if (type === 'location') return person.location;
    if (type === 'links')    return person.links.map(l => '<a href="' + l.url + '" target="_blank" rel="noopener">' + l.display + '</a>').join(' &middot; ');
    return '';
  }

  function renderAbout(s, person) {
    const L = s.left, R = s.right;
    const meta = L.meta.map(m => '<li><span class="k">' + esc(m.k) + '</span><span class="v">' + metaValue(person, m.type) + '</span></li>').join('');
    const left =
      '<div class="eyebrow">' + esc(L.eyebrow) + '</div>' +
      '<div style="display:flex; gap:18px; align-items:center; margin:16px 0 16px;">' +
        '<div class="img-slot" style="width:86px; height:86px; border-radius:var(--r-md); flex:none;"><span>photo</span></div>' +
        '<div>' +
          '<h2 class="page-title" style="margin:0;">' + esc(person.first) + ' <em>' + esc(person.last) + '</em></h2>' +
          '<div class="t-label" style="margin-top:6px;">' + esc(person.role) + '</div>' +
        '</div>' +
      '</div>' +
      '<p class="t-small" style="margin:0 0 4px; color:var(--ink-soft);">' + esc(L.intro) + '</p>' +
      '<div class="rule-ornament section-divider"><span class="diamond"></span></div>' +
      '<ul class="meta-list">' + meta + '</ul>';

    const stats = R.stats.map(t => '<div class="stat"><div class="num">' + esc(t.num) + '</div><div class="lab">' + esc(t.lab) + '</div></div>').join('');
    const chips = R.strengths.map(c => '<span class="chip">' + esc(c) + '</span>').join('');
    const right =
      '<div class="eyebrow">' + esc(R.eyebrow) + '</div>' +
      '<h3 class="page-title" style="font-size:var(--fs-h3);">' + esc(R.title) + '</h3>' +
      '<p class="drop-cap t-body" style="margin-top:6px;">' + esc(R.note) + '</p>' +
      '<div class="rule-ornament section-divider"><span class="diamond"></span></div>' +
      '<div class="stat-row" style="margin-bottom:16px;">' + stats + '</div>' +
      '<div class="t-caps" style="margin-bottom:9px;">' + esc(R.strengthsLabel) + '</div>' +
      '<div class="chips">' + chips + '</div>' +
      '<p class="t-small" style="font-style:italic; color:var(--ink-soft); margin-top:14px; border-left:2px solid var(--border-strong); padding-left:14px;">&ldquo;' + esc(R.quote) + '&rdquo;</p>';
    return { left, right };
  }

  function renderEducation(s) {
    const L = s.left, R = s.right;
    const entriesL = L.entries.map(e => '<div class="entry"><span class="yr">' + esc(e.yr) + '</span><div class="deg">' + esc(e.deg) + '</div><div class="school">' + esc(e.school) + '</div></div>').join('');
    const tags = L.tags.map(t => '<span class="tag">' + esc(t) + '</span>').join('');
    const left =
      '<div class="eyebrow">' + esc(L.eyebrow) + '</div>' +
      '<h2 class="page-title">' + esc(L.title) + '</h2>' +
      '<p class="t-small" style="color:var(--ink-soft); margin:6px 0 10px;">' + esc(L.intro) + '</p>' +
      entriesL +
      '<div class="rule-ornament section-divider"><span class="diamond"></span></div>' +
      '<div class="t-caps" style="margin-bottom:9px;">' + esc(L.tagsLabel) + '</div>' +
      '<div class="tag-cloud">' + tags + '</div>';

    const entriesR = R.entries.map(e => '<div class="entry"><span class="yr">' + esc(e.yr) + '</span><div class="deg">' + esc(e.deg) + '</div><div class="school">' + esc(e.school) + '</div></div>').join('');
    const metaR = R.meta.map(m => '<li><span class="k">' + esc(m.k) + '</span><span class="v">' + esc(m.v) + '</span></li>').join('');
    const right =
      '<div class="eyebrow">' + esc(R.eyebrow) + '</div>' +
      '<h3 class="page-title" style="font-size:var(--fs-h3);">' + esc(R.title) + '</h3>' +
      '<p class="t-small" style="color:var(--ink-soft); margin:6px 0 6px;">' + esc(R.intro) + '</p>' +
      entriesR +
      '<div class="rule-ornament section-divider"><span class="diamond"></span></div>' +
      '<div class="t-caps" style="margin-bottom:9px;">' + esc(R.metaLabel) + '</div>' +
      '<ul class="meta-list">' + metaR + '</ul>';
    return { left, right };
  }

  function renderExperience(s) {
    const L = s.left, R = s.right;
    const tl = L.timeline.map(t => '<li><span class="yr">' + esc(t.yr) + '</span><div class="role">' + esc(t.role) + '</div><div class="org">' + esc(t.org) + '</div></li>').join('');
    const left =
      '<div class="eyebrow">' + esc(L.eyebrow) + '</div>' +
      '<h2 class="page-title">' + esc(L.title) + '</h2>' +
      '<ul class="timeline" style="margin-top:18px;">' + tl + '</ul>';

    const bullets = R.bullets.map(b => '<li><span class="k" style="min-width:16px; color:var(--section);">&#9656;</span><span class="v">' + esc(b) + '</span></li>').join('');
    const stats = R.stats.map(t => '<div class="stat"><div class="num">' + esc(t.num) + '</div><div class="lab">' + esc(t.lab) + '</div></div>').join('');
    const right =
      '<div class="eyebrow">' + esc(R.eyebrow) + '</div>' +
      '<h3 class="page-title" style="font-size:var(--fs-h3);">' + esc(R.title) + '</h3>' +
      '<p class="t-small" style="color:var(--ink-soft); margin:6px 0 10px;">' + esc(R.intro) + '</p>' +
      '<ul class="meta-list" style="gap:12px;">' + bullets + '</ul>' +
      '<div class="rule-ornament section-divider"><span class="diamond"></span></div>' +
      '<div class="stat-row">' + stats + '</div>';
    return { left, right };
  }

  function renderSkills(s) {
    const L = s.left, R = s.right;
    const skills = L.skills.map(k =>
      '<div class="skill"><div class="top"><span class="name">' + esc(k.name) + '</span><span class="lvl">' + esc(k.lvl) + '</span></div>' +
      '<div class="track"><div class="fill" style="width:' + k.pct + '%"></div></div></div>').join('');
    const left =
      '<div class="eyebrow">' + esc(L.eyebrow) + '</div>' +
      '<h2 class="page-title">' + esc(L.title) + '</h2>' +
      '<p class="t-small" style="color:var(--ink-soft); margin:6px 0 16px;">' + esc(L.intro) + '</p>' +
      '<div class="skill-grid">' + skills + '</div>' +
      '<p class="t-small" style="color:var(--ink-soft); margin-top:16px;">' + esc(L.note) + '</p>';

    const groups = R.groups.map((g, i) =>
      '<div class="t-caps" style="margin:' + (i === 0 ? '0' : '16px') + ' 0 9px;">' + esc(g.label) + '</div>' +
      '<div class="tag-cloud">' + g.tags.map(t => '<span class="tag">' + esc(t) + '</span>').join('') + '</div>').join('');
    const right =
      '<div class="eyebrow">' + esc(R.eyebrow) + '</div>' +
      '<h3 class="page-title" style="font-size:var(--fs-h3); margin-bottom:14px;">' + esc(R.title) + '</h3>' +
      groups +
      '<div class="rule-ornament section-divider"><span class="diamond"></span></div>' +
      '<p class="t-small" style="font-style:italic; color:var(--ink-soft);">' + esc(R.note) + '</p>';
    return { left, right };
  }

  const RENDERERS = {
    about: renderAbout, education: renderEducation,
    experience: renderExperience, skills: renderSkills
  };

  function buildSpreads(c) {
    const order = ['about', 'education', 'experience', 'skills'];
    return order.map((key, i) => {
      const sd = c.spreads[key];
      const html = key === 'about' ? RENDERERS[key](sd, c.person) : RENDERERS[key](sd);
      return {
        key,
        title: sd.title,
        left: html.left,
        right: html.right,
        folioL: String(i * 2 + 1).padStart(2, '0') + ' — ' + sd.title,
        folioR: String(i * 2 + 2).padStart(2, '0') + ' — ' + sd.title
      };
    });
  }

  /* ============================================================
     AFTERWORD
     ============================================================ */
  function renderAfterword(c) {
    const a = c.afterword;
    const f0 = a.featured[0], f1 = a.featured[1];
    const certItems = a.certs.items.map(it =>
      '<li><span class="yr">' + esc(it.yr) + '</span><span class="nm">' + esc(it.nm) + '</span><span class="by">' + esc(it.by) + '</span></li>').join('');
    const interests = a.interests.items.map(x => '<span>' + esc(x) + '</span>').join('');
    const featCard = (f, span) =>
      '<article class="aw-card is-feature ' + span + '">' +
        '<div class="aw-cover img-slot"><span>capture 16:9</span></div>' +
        '<div class="aw-body">' +
          '<span class="aw-tag" style="--section:' + ACCENTS[f.section] + ';">' + esc(f.tag) + '</span>' +
          '<h3>' + esc(f.title) + '</h3>' +
          '<p>' + esc(f.desc) + '</p>' +
          '<div class="aw-meta">' + f.meta.map(m => '<span>' + esc(m) + '</span>').join('') + '</div>' +
        '</div>' +
      '</article>';

    document.getElementById('afterword').innerHTML =
      '<header class="aw-head">' +
        '<div class="aw-kicker">' + esc(a.kicker) + '</div>' +
        '<h2>' + esc(a.title) + ' <em>' + esc(a.titleEm) + '</em></h2>' +
        '<p class="aw-lede">' + esc(a.lede) + '</p>' +
        '<div class="aw-orn rule-ornament"><span class="diamond"></span></div>' +
      '</header>' +
      '<div class="aw-grid">' +
        featCard(f0, 'span-7') +
        '<article class="aw-card span-5"><div class="aw-body" style="padding-top:30px;">' +
          '<span class="aw-tag" style="--section:var(--accent);">' + esc(a.certs.tag) + '</span>' +
          '<h3>' + esc(a.certs.title) + '</h3>' +
          '<ul class="aw-list" style="margin-top:6px;">' + certItems + '</ul>' +
        '</div></article>' +
        featCard(f1, 'span-5') +
        '<article class="aw-card span-7"><div class="aw-body" style="padding:36px 36px 32px;">' +
          '<span class="aw-tag" style="--section:var(--violet);">' + esc(a.testimonial.tag) + '</span>' +
          '<p class="aw-quote">&ldquo;' + esc(a.testimonial.quote) + '&rdquo;</p>' +
          '<div class="aw-quote-by">' + esc(a.testimonial.by) + '</div>' +
        '</div></article>' +
        '<article class="aw-card span-6"><div class="aw-body" style="padding-top:30px;">' +
          '<span class="aw-tag" style="--section:var(--sage);">' + esc(a.interests.tag) + '</span>' +
          '<h3>' + esc(a.interests.title) + '</h3>' +
          '<p>' + esc(a.interests.desc) + '</p>' +
          '<div class="aw-interests">' + interests + '</div>' +
        '</div></article>' +
        '<article class="aw-card is-contact span-6"><div class="aw-body">' +
          '<span class="aw-tag">' + esc(a.contact.tag) + '</span>' +
          '<h3>' + esc(a.contact.title) + '</h3>' +
          '<p>' + esc(a.contact.desc) + '</p>' +
          '<div class="aw-acts">' +
            '<a class="aw-btn primary" href="mailto:' + c.person.email + '">' + esc(a.contact.primary) + ' &nbsp;&rarr;</a>' +
            '<a class="aw-btn ghost" href="#">' + esc(a.contact.ghost) + '</a>' +
          '</div>' +
        '</div></article>' +
      '</div>' +
      '<div class="aw-foot"><span class="diamond"></span><p>' + esc(a.foot) + '</p></div>';
  }

  /* ============================================================
     CHROME / STATIC TEXT
     ============================================================ */
  function applyChromeText(c) {
    const p = c.person, ui = c.ui;
    document.getElementById('brandEmblem').textContent = p.initials;
    document.getElementById('brandName').textContent = p.first + ' ' + p.last;
    document.getElementById('coverEmblem').textContent = p.initials;
    document.getElementById('coverName').innerHTML = esc(p.first) + '<br>' + esc(p.last);
    document.getElementById('coverTitle').textContent = c.cover.role;
    document.getElementById('coverFoot').textContent = c.cover.kicker;
    document.getElementById('coverOpenLabel').textContent = c.cover.open;
    document.getElementById('dsLinkLabel').textContent = ui.designSystem;
    document.getElementById('scrollPromptLabel').textContent = ui.scrollClose;
    document.getElementById('hint').innerHTML = esc(ui.turnHintBefore) + ' <kbd>&larr;</kbd> <kbd>&rarr;</kbd>';
    document.getElementById('langLabel').textContent = ui.langOther;
    // theme label reflects the action (switch to the OTHER theme)
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.getElementById('themeLabel').textContent = isDark ? ui.themeToLight : ui.themeToDark;
    cover.setAttribute('aria-label', c.cover.open);
  }

  function buildNav(c) {
    quicknav.innerHTML = c.nav.map(n =>
      '<button data-target="' + n.key + '"><span class="dot"></span><span class="qlabel">' + esc(n.label) + '</span></button>'
    ).join('');
    navButtons = Array.from(quicknav.querySelectorAll('button'));
    navButtons.forEach(b => b.addEventListener('click', () => {
      const t = b.dataset.target;
      if (t === 'cover') { closeBook(); return; }
      const idx = spreads.findIndex(s => s.key === t);
      if (idx === current) return;
      if (current < 0) { openBook(idx); return; }
      flipTo(idx);
    }));
  }

  /* ============================================================
     RENDERING into pages
     ============================================================ */
  /* fit flowing content to the fixed page height by scaling down when it
     would overflow — guarantees nothing is ever clipped at any viewport. */
  function fitFlow(scope) {
    const inner = scope.querySelector('.page-inner');
    const flow  = scope.querySelector('.page-flow');
    if (!inner || !flow) return;
    flow.style.transform = 'none';
    const cs = getComputedStyle(inner);
    const avail = inner.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    const natural = flow.scrollHeight;
    if (avail > 0 && natural > avail + 1) {
      const s = Math.max(0.5, avail / natural);
      flow.style.transform = 'scale(' + s + ')';
    }
  }
  function fitAll() { if (pageL) fitFlow(pageL); if (pageR) fitFlow(pageR); }

  function fill(host, html, folio) {
    host.innerHTML = '<div class="page-inner"><div class="page-flow">' + html + '</div><div class="page-folio">' + (folio || '') + '</div></div>';
    fitFlow(host);
  }
  function renderFull(i) {
    const s = spreads[i];
    book.style.setProperty('--section', ACCENTS[s.key]);
    fill(pageL, s.left, s.folioL);
    fill(pageR, s.right, s.folioR);
    pageL.querySelector('.page-inner').style.setProperty('--section', ACCENTS[s.key]);
    pageR.querySelector('.page-inner').style.setProperty('--section', ACCENTS[s.key]);
  }
  function faceFill(faceInner, html, folio) {
    faceInner.innerHTML = '<div class="page-inner"><div class="page-flow">' + html + '</div><div class="page-folio">' + (folio || '') + '</div></div>';
    fitFlow(faceInner);
  }

  /* ---------- chrome sync ---------- */
  function syncChrome() {
    const activeKey = current < 0 ? 'cover' : spreads[current].key;
    navButtons.forEach(b => b.classList.toggle('active', b.dataset.target === activeKey));
    const pos = current < 0 ? 0 : current + 1;
    const total = spreads.length;
    progFill.style.width = (pos / total * 100) + '%';
    progNum.textContent = current < 0 ? (content.ui.coverWord) :
      String(pos).padStart(2, '0') + ' / ' + String(total).padStart(2, '0');
    btnPrev.disabled = current < 0;
    btnNext.disabled = current >= spreads.length - 1;
    try { localStorage.setItem('zhBookPos', String(current)); } catch (e) {}
    updatePromptOpacity();
  }

  function updatePromptOpacity() {
    const el = document.getElementById('scrollPrompt');
    if (!el) return;
    const y = window.scrollY || window.pageYOffset || 0;
    const onLast = current === spreads.length - 1;
    const faded = document.body.classList.contains('past-book');
    const show = onLast && y < window.innerHeight * 0.15 && !faded;
    el.classList.toggle('show', show);
    const prevT = el.style.transition;
    el.style.transition = 'none';
    el.style.opacity = show ? '1' : '0';
    void el.offsetWidth;
    el.style.transition = prevT;
  }

  /* ---------- open / close cover ---------- */
  const FLIP_MS = 880;
  let settleTimer = null;
  function settle(toState) {
    clearTimeout(settleTimer);
    settleTimer = setTimeout(() => {
      const applyNoTransition = (el, props) => {
        const prevT = el.style.transition;
        el.style.transition = 'none';
        for (const k in props) el.style[k] = props[k];
        void el.offsetWidth;
        el.style.transition = prevT;
      };
      if (toState === 'open' && current >= 0) {
        applyNoTransition(book, { transform: 'translateX(0px)' });
        applyNoTransition(cover, { transform: 'rotateY(-178deg)', opacity: '0' });
      } else if (toState === 'closed' && current < 0) {
        const w = book.getBoundingClientRect().width;
        applyNoTransition(book, { transform: 'translateX(' + (-w / 4) + 'px)' });
        applyNoTransition(cover, { transform: 'rotateY(0deg)', opacity: '1' });
      }
    }, FLIP_MS);
  }
  function clearInline() {
    book.style.transform = '';
    cover.style.transform = '';
    cover.style.opacity = '';
  }
  function openBook(toIndex) {
    if (current >= 0) return;
    current = toIndex == null ? 0 : toIndex;
    renderFull(current);
    clearInline();
    void book.offsetWidth;
    book.classList.remove('closed');
    book.classList.add('open');
    settle('open');
    syncChrome();
  }
  function closeBook() {
    if (current < 0) return;
    current = -1;
    clearInline();
    void book.offsetWidth;
    book.classList.remove('open');
    book.classList.add('closed');
    settle('closed');
    syncChrome();
  }

  /* ---------- core flip ---------- */
  function flipTo(toIndex) {
    if (busy || toIndex === current) return;
    if (toIndex < 0) { closeBook(); return; }
    if (current < 0) { openBook(toIndex); return; }
    if (toIndex >= spreads.length) return;

    busy = true;
    const from = current;
    const fwd  = toIndex > from;
    const cur  = spreads[from];
    const to   = spreads[toIndex];

    flipper.classList.remove('animating', 'lift');
    flipper.style.display = 'block';

    if (fwd) {
      faceFill(faceF, cur.right, cur.folioR);
      faceFill(faceB, to.left,  to.folioL);
      fill(pageR, to.right, to.folioR);
      pageR.querySelector('.page-inner').style.setProperty('--section', ACCENTS[to.key]);
      faceB.querySelector('.page-inner').style.setProperty('--section', ACCENTS[to.key]);
      faceF.querySelector('.page-inner').style.setProperty('--section', ACCENTS[cur.key]);
      flipper.style.transform = 'rotateY(0deg)';
      void flipper.offsetWidth;
      flipper.classList.add('animating', 'lift');
      flipper.style.transform = 'rotateY(-180deg)';
    } else {
      faceFill(faceF, to.right, to.folioR);
      faceFill(faceB, cur.left, cur.folioL);
      fill(pageL, to.left, to.folioL);
      pageL.querySelector('.page-inner').style.setProperty('--section', ACCENTS[to.key]);
      faceF.querySelector('.page-inner').style.setProperty('--section', ACCENTS[to.key]);
      faceB.querySelector('.page-inner').style.setProperty('--section', ACCENTS[cur.key]);
      flipper.style.transform = 'rotateY(-180deg)';
      void flipper.offsetWidth;
      flipper.classList.add('animating', 'lift');
      flipper.style.transform = 'rotateY(0deg)';
    }

    const done = () => {
      flipper.removeEventListener('transitionend', done);
      current = toIndex;
      renderFull(current);
      flipper.classList.remove('animating', 'lift');
      flipper.style.display = 'none';
      busy = false;
      syncChrome();
    };
    flipper.addEventListener('transitionend', done);
    setTimeout(() => { if (busy) done(); }, 1200);
  }

  function next() { if (current < 0) openBook(0); else if (current < spreads.length - 1) flipTo(current + 1); }
  function prev() { if (current === 0) closeBook(); else if (current > 0) flipTo(current - 1); }

  /* ============================================================
     APPLY CONTENT (initial + on language switch)
     ============================================================ */
  function applyContent(c) {
    content = c;
    document.documentElement.setAttribute('lang', c.lang);
    spreads = buildSpreads(c);
    applyChromeText(c);
    buildNav(c);
    renderAfterword(c);
    if (window.buildMobile) window.buildMobile(c, spreads, ACCENTS);   // mobile.js
    if (current >= 0) {
      // re-render current spread without animation
      clearInline();
      flipper.style.display = 'none';
      renderFull(current);
    }
    syncChrome();
  }

  /* ============================================================
     TOGGLES — theme + language
     ============================================================ */
  function setTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem('zhTheme', t); } catch (e) {}
    if (content) {
      document.getElementById('themeLabel').textContent =
        t === 'dark' ? content.ui.themeToLight : content.ui.themeToDark;
    }
  }
  document.getElementById('themeToggle').addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    setTheme(cur === 'dark' ? 'light' : 'dark');
  });

  function setLang(l) {
    if (!DATA[l]) return;
    lang = l;
    try { localStorage.setItem('zhLang', l); } catch (e) {}
    applyContent(DATA[l]);
  }
  document.getElementById('langToggle').addEventListener('click', () => {
    setLang(lang === 'fr' ? 'en' : 'fr');
  });

  /* ---------- wire controls ---------- */
  btnNext.addEventListener('click', next);
  btnPrev.addEventListener('click', prev);
  document.getElementById('coverOpen').addEventListener('click', (e) => { e.stopPropagation(); openBook(0); });
  cover.addEventListener('click', () => { if (current < 0) openBook(0); });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); next(); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); prev(); }
    else if (e.key === 'Home') { closeBook(); }
    else if (e.key === 'End') { flipTo(spreads.length - 1); }
  });

  const stage = document.querySelector('.stage');
  let tsx = 0, tsy = 0;
  stage.addEventListener('touchstart', (e) => { tsx = e.touches[0].clientX; tsy = e.touches[0].clientY; }, { passive: true });
  stage.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - tsx;
    const dy = e.changedTouches[0].clientY - tsy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { if (dx < 0) next(); else prev(); }
  }, { passive: true });

  /* ============================================================
     SCROLL behavior
     ============================================================ */
  const scrollPrompt = document.getElementById('scrollPrompt');
  let closedByScroll = false, lastReopenIdx = -1, lastY = -1, appliedPastBook = null;

  function updateScrollState() {
    const y = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
    if (y === lastY) return;
    lastY = y;
    const vh = window.innerHeight;
    const past = y > vh * 0.55;
    if (past !== appliedPastBook) { appliedPastBook = past; document.body.classList.toggle('past-book', past); }
    if (y > vh * 0.30 && current >= 0) { lastReopenIdx = current; closedByScroll = true; closeBook(); }
    if (closedByScroll && y < vh * 0.10 && current < 0 && lastReopenIdx >= 0) { closedByScroll = false; openBook(lastReopenIdx); }
    updatePromptOpacity();
  }

  const chromeEls = [
    document.querySelector('.progress'), document.querySelector('.hint'),
    document.querySelector('.quicknav'), document.querySelector('.brand-mark'),
    ...document.querySelectorAll('.turn')
  ].filter(Boolean);
  let chromeTimer = null;
  function settleChrome(faded) {
    clearTimeout(chromeTimer);
    chromeTimer = setTimeout(() => {
      chromeEls.forEach(el => {
        const target = el.classList.contains('brand-mark') ? (faded ? '0.6' : '') : (faded ? '0' : '');
        const prevT = el.style.transition;
        el.style.transition = 'none';
        el.style.opacity = target;
        el.style.pointerEvents = faded ? 'none' : '';
        void el.offsetWidth;
        el.style.transition = prevT;
      });
      if (scrollPrompt) updatePromptOpacity();
    }, 500);
  }
  function updateAll() {
    updateScrollState();
    const f = document.body.classList.contains('past-book');
    if (f !== updateAll._lastF) { updateAll._lastF = f; settleChrome(f); }
  }
  window.addEventListener('scroll', updateAll, { passive: true });
  setInterval(updateAll, 250);
  window.addEventListener('resize', () => { if (current >= 0) fitAll(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (current >= 0) fitAll(); });
  ['click', 'keydown', 'touchend'].forEach(ev =>
    window.addEventListener(ev, () => { lastY = -1; updateAll(); }, { passive: true }));

  /* ============================================================
     BOOT — load content (FR + EN) then render
     ============================================================ */
  function boot() {
    applyContent(DATA[lang]);
    book.classList.add('closed');
    let start = -1;
    try {
      const saved = parseInt(localStorage.getItem('zhBookPos'), 10);
      if (!isNaN(saved) && saved >= 0 && saved < spreads.length) start = saved;
    } catch (e) {}
    if (start >= 0) openBook(start); else syncChrome();
  }

  function loadContent() {
    // 1) preferred: content embedded via <script src="content/fr.js|en.js">
    //    (works locally AND after export — no fetch / CORS issues)
    if (window.ZH_CONTENT && window.ZH_CONTENT.fr && window.ZH_CONTENT.en) {
      return Promise.resolve({ fr: window.ZH_CONTENT.fr, en: window.ZH_CONTENT.en });
    }
    // 2) fallback: legacy JSON files (only works when served over http/https)
    return Promise.all([
      fetch('content/fr.json').then(r => r.json()),
      fetch('content/en.json').then(r => r.json())
    ]).then(([fr, en]) => ({ fr, en }));
  }

  loadContent().then((data) => {
    DATA = data;
    boot();
  }).catch((err) => {
    console.error('Content load failed:', err);
    document.getElementById('afterword').innerHTML =
      '<p style="text-align:center; color:var(--ink-soft); font-family:var(--font-mono);">Contenu indisponible — vérifiez content/fr.js &amp; content/en.js.</p>';
  });
})();
