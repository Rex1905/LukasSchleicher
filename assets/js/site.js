/* ==================================================================
   site.js: baut die Seite aus content.js auf.
   Normalerweise musst du hier nichts aendern.
   ================================================================== */
(function () {
  'use strict';

  var data = window.CV;
  if (!data) { return; }

  var STORE = 'cv-lang';
  var LANGS = ['de', 'en'];
  var lang  = pickLang();
  var filter = 'all';

  /* ---------- Hilfsfunktionen ---------- */

  function pickLang() {
    var saved;
    try { saved = localStorage.getItem(STORE); } catch (e) { saved = null; }
    if (LANGS.indexOf(saved) > -1) { return saved; }
    var nav = (navigator.language || 'de').slice(0, 2).toLowerCase();
    return nav === 'de' ? 'de' : 'en';
  }

  // Liest ein zweisprachiges Feld. Faellt auf die andere Sprache zurueck,
  // damit eine halb gepflegte Seite nie leer wirkt.
  function t(field) {
    if (field == null) { return ''; }
    if (typeof field === 'string') { return field.trim(); }
    var own = (field[lang] || '').trim();
    if (own) { return own; }
    var other = lang === 'de' ? 'en' : 'de';
    return (field[other] || '').trim();
  }

  function ui(key) {
    return t((data.ui && data.ui[key]) || '');
  }

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls)  { node.className = cls; }
    if (text) { node.textContent = text; }
    return node;
  }

  // Wandelt *Wort* in ein <em>. Baut echte Knoten statt innerHTML,
  // damit Inhalte aus content.js nie als Markup gedeutet werden.
  function emphasise(text) {
    var frag = document.createDocumentFragment();
    text.split('*').forEach(function (part, index) {
      if (!part) { return; }
      frag.appendChild(index % 2 ? el('em', null, part) : document.createTextNode(part));
    });
    return frag;
  }

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  /* ---------- Feste Oberflaechentexte ---------- */

  function renderUi() {
    $$('[data-ui]').forEach(function (node) {
      var value = ui(node.getAttribute('data-ui'));
      if (value) { node.textContent = value; }
    });
    $$('[data-ui-label]').forEach(function (node) {
      var value = ui(node.getAttribute('data-ui-label'));
      if (value) { node.setAttribute('aria-label', value); }
    });
  }

  /* ---------- Kopfbereich, Navigation, Fusszeile ---------- */

  function renderShell() {
    var site = data.site || {};
    var name = site.name || '';

    var parts = name.split(' ');
    $('.bar__name span').textContent = parts.slice(0, -1).join(' ');
    $('.bar__name em').textContent   = parts[parts.length - 1];
    $('.masthead__name').textContent = name;

    var role = $('.masthead__role');
    var roleText = t(site.role);
    role.textContent = roleText;
    role.hidden = !roleText;

    document.title = name;
    var desc = $('meta[name="description"]');
    if (desc && roleText) { desc.setAttribute('content', name + '. ' + roleText); }

    var quote = $('.quote__text');
    var quoteText = t(site.quote);
    quote.textContent = '';
    if (quoteText) { quote.appendChild(emphasise(quoteText)); }
    $('.quote').hidden = !quoteText;

    var portrait = $('.portrait');
    var img = $('.portrait__img');
    var pic = site.portrait || {};
    if (pic.src) {
      img.src = pic.src;
      img.alt = t(pic.alt);
      portrait.hidden = false;
    } else {
      img.removeAttribute('src');
      portrait.hidden = true;
    }

    var facts = $('.facts');
    facts.textContent = '';
    (site.facts || []).forEach(function (fact) {
      var lead = t(fact.lead);
      if (!lead) { return; }
      // dt und dd gehören in ein gemeinsames div, sonst zählt das
      // Grid sie als zwei getrennte Spalten.
      var item = el('div', 'facts__item');
      item.appendChild(el('dt', 'facts__lead', lead));
      item.appendChild(el('dd', 'facts__detail', t(fact.detail)));
      facts.appendChild(item);
    });

    var list = $('.foot__links');
    list.textContent = '';
    (site.links || []).forEach(function (link) {
      if (!link.href || link.href.indexOf('PLATZHALTER') > -1) { return; }
      var li = el('li');
      var a  = el('a', null, t(link.label));
      a.href = link.href;
      if (link.href.indexOf('http') === 0) {
        a.rel = 'me noopener';
        a.target = '_blank';
      }
      li.appendChild(a);
      list.appendChild(li);
    });

    $('.foot__legal').textContent =
      '\u00A9 ' + new Date().getFullYear() + ' ' + name;
  }

  /* ---------- Werdegang ---------- */

  function renderTimeline() {
    var root = $('.timeline');
    root.textContent = '';

    // Je Gruppe eine eigene Liste: so beginnt und endet die Schiene
    // pro Gruppe, ohne Sonderregeln im Stylesheet.
    var listen = {};
    function listeFuer(gruppe) {
      if (listen[gruppe]) { return listen[gruppe]; }
      var titel = ui(gruppe === 'work' ? 'groupWork' : 'groupEducation');
      if (titel) { root.appendChild(el('h3', 'timeline__group', titel)); }
      var ol = el('ol', 'timeline__list');
      root.appendChild(ol);
      listen[gruppe] = ol;
      return ol;
    }

    (data.timeline || []).forEach(function (item) {
      // current: true markiert eine laufende Station, die trotzdem ein
      // geplantes Enddatum hat (z.B. ein Studium mit Abschlusstermin).
      var current = ('current' in item) ? !!item.current : !item.to;

      var li = el('li', 'timeline__item' + (current ? ' timeline__item--current' : ''));
      li.setAttribute('data-reveal', '');

      var period = el('div', 'timeline__period');
      var end = item.to || (current ? ui('present') : '');
      period.appendChild(el('span', null, item.from || ''));
      if (item.from && end) {
        period.appendChild(el('span', null, '\u2013' + end));
      }
      li.appendChild(period);

      var body = el('div', 'timeline__body');

      body.appendChild(el('h4', 'timeline__role', t(item.role)));

      var orgText = [t(item.org), t(item.place)].filter(Boolean).join(', ');
      if (orgText) { body.appendChild(el('p', 'timeline__org', orgText)); }

      var text = t(item.text);
      if (text) { body.appendChild(el('p', 'timeline__text', text)); }

      var points = (item.points || []).map(t).filter(Boolean);
      if (points.length) {
        var ul = el('ul', 'timeline__points');
        points.forEach(function (point) { ul.appendChild(el('li', null, point)); });
        body.appendChild(ul);
      }

      li.appendChild(body);
      listeFuer(item.group || 'education').appendChild(li);
    });
  }

  /* ---------- Projekte ---------- */

  function renderProjects() {
    var root = $('.projects');
    root.textContent = '';

    var items = (data.projects || []).filter(function (project) {
      return filter === 'all' || project.kind === filter;
    });

    if (!items.length) {
      root.appendChild(el('p', 'projects__empty', ui('empty')));
      return;
    }

    items.forEach(function (project) {
      var card = el('article', 'project');

      if (project.year) { card.appendChild(el('p', 'project__year', project.year)); }
      card.appendChild(el('h3', 'project__title', t(project.title)));

      var context = t(project.context);
      if (context) { card.appendChild(el('p', 'project__context', context)); }

      var text = t(project.text);
      if (text) { card.appendChild(el('p', 'project__text', text)); }

      var contribution = t(project.contribution);
      var outcome      = t(project.outcome);
      if (contribution || outcome) {
        var dl = el('dl', 'project__detail');
        if (contribution) {
          dl.appendChild(el('dt', null, ui('contribution')));
          dl.appendChild(el('dd', null, contribution));
        }
        if (outcome) {
          dl.appendChild(el('dt', null, ui('outcome')));
          dl.appendChild(el('dd', null, outcome));
        }
        card.appendChild(dl);
      }

      var tags = (project.tags || []).map(t).filter(Boolean);
      if (tags.length) {
        var ul = el('ul', 'project__tags');
        tags.forEach(function (tag) { ul.appendChild(el('li', null, tag)); });
        card.appendChild(ul);
      }

      if (project.href) {
        var foot = el('div', 'project__foot');
        var a = el('a', 'project__link', t(project.linkLabel) || ui('projectLink'));
        a.href = project.href;
        if (project.href.indexOf('http') === 0) {
          a.rel = 'noopener';
          a.target = '_blank';
        }
        foot.appendChild(a);
        card.appendChild(foot);
      }

      root.appendChild(card);
    });
  }

  /* ---------- Engagement ---------- */

  function renderEngagement() {
    var root = $('.roles');
    if (!root) { return; }
    root.textContent = '';

    var items = data.engagement || [];
    $('#engagement').hidden = !items.length;

    items.forEach(function (item) {
      var li = el('li', 'role');
      li.setAttribute('data-reveal', '');

      li.appendChild(el('p', 'role__period', t(item.period)));
      li.appendChild(el('h3', 'role__org', t(item.org)));

      var note = t(item.note);
      if (note) { li.appendChild(el('p', 'role__note', note)); }

      var role = t(item.role);
      if (role) { li.appendChild(el('p', 'role__task', role)); }

      var text = t(item.text);
      if (text) { li.appendChild(el('p', 'role__text', text)); }

      root.appendChild(li);
    });
  }

  /* ---------- Fallstudie ---------- */

  function renderCase() {
    var section = $('#case');
    if (!section) { return; }

    var cs = data.caseStudy || {};
    var title = t(cs.title);
    section.hidden = !title;
    if (!title) { return; }

    $('#case-title').textContent = title;
    $('.case__context').textContent = t(cs.context);
    $('.case__number').textContent = cs.figure || '';
    $('.case__caption').textContent = t(cs.caption);
    $('.case__figure').hidden = !cs.figure;

    var list = $('.case__steps');
    list.textContent = '';
    (cs.steps || []).forEach(function (step) {
      var head = t(step.head);
      if (!head) { return; }
      var li = el('li', 'case__step');
      li.setAttribute('data-reveal', '');
      li.appendChild(el('h3', 'case__head', head));
      li.appendChild(el('p', 'case__text', t(step.text)));
      list.appendChild(li);
    });
  }

  /* ---------- Abschlussband ---------- */

  function renderLooking() {
    var section = $('#looking');
    if (!section) { return; }

    var block = (data.site && data.site.looking) || {};
    var lead  = t(block.lead);
    section.hidden = !lead;
    if (!lead) { return; }

    $('.looking__lead').textContent = lead;

    var cta = $('.looking__cta a');
    cta.textContent = ui('lookingCta');
    var mail = (data.site.links || []).filter(function (l) {
      return l.href && l.href.indexOf('mailto:') === 0;
    })[0];
    if (mail) { cta.href = mail.href; }

    // Downloads neben dem Handlungsaufruf. Ohne Einträge bleibt es leer.
    var files = $('.looking__files');
    files.textContent = '';
    (data.site.downloads || []).forEach(function (datei) {
      var label = t(datei.label);
      if (!label || !datei.href) { return; }
      var a = el('a', 'button button--leise', label);
      a.href = datei.href;
      a.setAttribute('download', '');
      files.appendChild(a);
    });

    var list = $('.looking__points');
    list.textContent = '';
    (block.points || []).map(t).filter(Boolean).forEach(function (point) {
      list.appendChild(el('li', null, point));
    });
  }

  /* ---------- Eintritts-Sequenz ---------- */

  var observer = null;

  function revealAll() {
    $$('[data-reveal]').forEach(function (item) { item.classList.add('is-in'); });
  }

  // Beobachtet alles mit data-reveal: Timeline-Einträge und das Porträt.
  function observeReveals() {
    var items = $$('[data-reveal]');

    var reduced = window.matchMedia &&
                  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced || !('IntersectionObserver' in window)) {
      revealAll();
      return;
    }

    try {
      if (observer) { observer.disconnect(); }

      observer = new IntersectionObserver(function (entries) {
        entries.filter(function (entry) { return entry.isIntersecting; })
          .forEach(function (entry, index) {
            entry.target.style.transitionDelay = (index * 90) + 'ms';
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          });
      }, { rootMargin: '0px 0px -10% 0px', threshold: 0.2 });

      items.forEach(function (item) { observer.observe(item); });
    } catch (e) {
      // Lieber ohne Animation als mit unsichtbarem Lebenslauf.
      revealAll();
    }
  }

  /* ---------- Steuerung ---------- */

  function setPressed(buttons, active, attr) {
    buttons.forEach(function (button) {
      button.setAttribute('aria-pressed',
        button.getAttribute(attr) === active ? 'true' : 'false');
    });
  }

  function paint() {
    document.documentElement.lang = lang;
    renderUi();
    renderShell();
    renderTimeline();
    renderProjects();
    renderCase();
    renderEngagement();
    renderLooking();
    observeReveals();
    setPressed($$('[data-lang]'), lang, 'data-lang');
    setPressed($$('[data-filter]'), filter, 'data-filter');
  }

  document.addEventListener('click', function (event) {
    var langBtn = event.target.closest('[data-lang]');
    if (langBtn) {
      lang = langBtn.getAttribute('data-lang');
      try { localStorage.setItem(STORE, lang); } catch (e) { /* egal */ }
      paint();
      return;
    }

    var filterBtn = event.target.closest('[data-filter]');
    if (filterBtn) {
      filter = filterBtn.getAttribute('data-filter');
      renderProjects();
      setPressed($$('[data-filter]'), filter, 'data-filter');
    }
  });

  paint();

  // Letzte Absicherung: sollte die Eintritts-Sequenz aus irgendeinem Grund
  // nicht ausloesen, wird der Inhalt nach kurzer Zeit trotzdem sichtbar.
  window.setTimeout(function () {
    if (!document.querySelector('[data-reveal].is-in')) { revealAll(); }
  }, 2500);
})();
