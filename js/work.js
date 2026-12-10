/* ==========================================================================
   work.js — Work index (projects.html) + Case study (project.html)
   Renders from window.PROJECTS. Relies on window.Core (js/core.js) when
   present, but degrades gracefully without it, GSAP or Lenis.
   ========================================================================== */
(function () {
  'use strict';

  var body = document.body;
  var PAGE = body ? body.getAttribute('data-page') : '';
  var EASE = 'expo.out';
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasGsap = typeof window.gsap !== 'undefined';
  if (hasGsap && window.ScrollTrigger) { try { gsap.registerPlugin(ScrollTrigger); } catch (e) { /* noop */ } }

  /* ---------- helpers ---------- */
  function esc(v) {
    return String(v == null ? '' : v)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  // Only allow http(s), mailto, tel and relative URLs.
  function safeUrl(u) {
    var s = String(u == null ? '' : u).trim();
    if (!s) return '#';
    if (/^(https?:|mailto:|tel:)/i.test(s)) return s;
    if (/^[a-z][a-z0-9+.-]*:/i.test(s)) return '#';
    return s;
  }
  function isExternal(u) { return /^https?:/i.test(u); }
  function isLight(hex) {
    var m = /^#?([0-9a-f]{6})$/i.exec(String(hex || '').trim());
    if (!m) return false;
    var v = parseInt(m[1], 16);
    var r = (v >> 16) & 255, g = (v >> 8) & 255, b = v & 255;
    return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 > 0.6;
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function arr(v) { return Array.isArray(v) ? v : []; }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function getProjects() {
    var list = arr(window.PROJECTS).filter(function (p) { return p && p.slug && p.name; });
    return list.slice().sort(function (a, b) {
      var ao = typeof a.order === 'number' ? a.order : 999;
      var bo = typeof b.order === 'number' ? b.order : 999;
      return ao - bo;
    });
  }

  function coreInit(root) {
    if (window.Core) {
      try { if (typeof Core.initReveals === 'function') Core.initReveals(root); } catch (e) { console.warn(e); }
      try { if (typeof Core.refresh === 'function') Core.refresh(); } catch (e) { console.warn(e); }
    } else if (window.ScrollTrigger) {
      ScrollTrigger.refresh();
    }
  }
  function refresh() {
    if (window.Core && typeof Core.refresh === 'function') { try { Core.refresh(); } catch (e) { /* noop */ } }
    else if (window.ScrollTrigger) ScrollTrigger.refresh();
  }
  // Refresh layout-dependent triggers once images inside root finish loading.
  function refreshOnImages(root) {
    var t;
    $$('img', root).forEach(function (img) {
      if (img.complete) return;
      img.addEventListener('load', function () { clearTimeout(t); t = setTimeout(refresh, 120); }, { once: true });
    });
  }

  var MOBILE_PLATFORMS = /^(android|ios|iphone|ipad|mobile|play store|app store|flutter)$/i;
  // 'phone' | 'browser' | 'both'
  function deviceFor(p) {
    var plats = arr(p.platforms);
    var cats = arr(p.categories);
    var mobileish = plats.filter(function (x) { return MOBILE_PLATFORMS.test(String(x).trim()); }).length;
    if (plats.length && mobileish === plats.length) return 'phone';
    if (mobileish > 0 || (cats.indexOf('mobile') > -1 && cats.indexOf('web') > -1)) return 'both';
    if (!plats.length && cats.indexOf('mobile') > -1 && cats.indexOf('web') === -1) return 'phone';
    return 'browser';
  }

  function statusHtml(p) {
    var s = String(p.status || 'concept').toLowerCase().replace(/[^a-z0-9-]/g, '') || 'concept';
    var label = p.statusLabel || (s.charAt(0).toUpperCase() + s.slice(1));
    return '<span class="status status--' + s + '">' + esc(label) + '</span>';
  }

  /* ---------- Typographic cover (shared) ---------- */
  function deviceSvg(kind) {
    var phone =
      '<svg class="tcover__phone" viewBox="0 0 120 240" fill="none" stroke="currentColor" stroke-width="1" vector-effect="non-scaling-stroke" aria-hidden="true" focusable="false">' +
        '<rect x="0.5" y="0.5" width="119" height="239" rx="18" vector-effect="non-scaling-stroke"/>' +
        '<rect x="44" y="9" width="32" height="7" rx="3.5" vector-effect="non-scaling-stroke"/>' +
        '<line x1="14" y1="44" x2="78" y2="44" vector-effect="non-scaling-stroke"/>' +
        '<line x1="14" y1="54" x2="58" y2="54" vector-effect="non-scaling-stroke"/>' +
        '<rect x="14" y="70" width="92" height="64" rx="6" vector-effect="non-scaling-stroke"/>' +
        '<line x1="14" y1="150" x2="106" y2="150" vector-effect="non-scaling-stroke"/>' +
        '<line x1="14" y1="166" x2="106" y2="166" vector-effect="non-scaling-stroke"/>' +
        '<line x1="14" y1="182" x2="80" y2="182" vector-effect="non-scaling-stroke"/>' +
        '<line x1="44" y1="226" x2="76" y2="226" vector-effect="non-scaling-stroke"/>' +
      '</svg>';
    var browser =
      '<svg class="tcover__browser" viewBox="0 0 320 210" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true" focusable="false">' +
        '<rect x="0.5" y="0.5" width="319" height="209" rx="6" vector-effect="non-scaling-stroke"/>' +
        '<line x1="0.5" y1="22" x2="319.5" y2="22" vector-effect="non-scaling-stroke"/>' +
        '<circle cx="13" cy="11.5" r="3.5" vector-effect="non-scaling-stroke"/>' +
        '<circle cx="25" cy="11.5" r="3.5" vector-effect="non-scaling-stroke"/>' +
        '<circle cx="37" cy="11.5" r="3.5" vector-effect="non-scaling-stroke"/>' +
        '<rect x="96" y="6" width="128" height="11" rx="5.5" vector-effect="non-scaling-stroke"/>' +
        '<line x1="22" y1="50" x2="150" y2="50" vector-effect="non-scaling-stroke"/>' +
        '<line x1="22" y1="62" x2="110" y2="62" vector-effect="non-scaling-stroke"/>' +
        '<rect x="22" y="84" width="128" height="100" rx="3" vector-effect="non-scaling-stroke"/>' +
        '<rect x="170" y="84" width="128" height="46" rx="3" vector-effect="non-scaling-stroke"/>' +
        '<rect x="170" y="138" width="128" height="46" rx="3" vector-effect="non-scaling-stroke"/>' +
      '</svg>';
    if (kind === 'phone') return '<div class="tcover__device tcover__device--phone">' + phone + '</div>';
    if (kind === 'both') return '<div class="tcover__device tcover__device--both">' + browser + phone + '</div>';
    return '<div class="tcover__device tcover__device--browser">' + browser + '</div>';
  }

  function tcoverHtml(p, idx, extraClass) {
    var name = String(p.name || '');
    var len = name.length;
    var size = len > 18 ? ' tcover--xlong' : (len > 10 ? ' tcover--long' : '');
    var plats = arr(p.platforms).join(' · ');
    return '' +
      '<div class="tcover' + size + (extraClass ? ' ' + extraClass : '') + '" style="--c:' + esc(p.color || '#1A1A1A') + ';--t:' + esc(p.textOnColor || '#F2EFE9') + '" aria-hidden="true">' +
        '<div class="tcover__row mono"><span>(' + pad(idx) + ')</span><span>' + esc(p.kind || '') + '</span></div>' +
        deviceSvg(deviceFor(p)) +
        '<div class="tcover__name">' + esc(name) + '</div>' +
        '<div class="tcover__row tcover__row--bottom mono"><span>' + esc(plats) + '</span><span>' + esc(p.year || '') + '</span></div>' +
      '</div>';
  }

  function img(src, alt, cls, attrs) {
    return '<img class="' + (cls || '') + '" src="' + esc(src) + '" alt="' + esc(alt) + '" loading="lazy" decoding="async" width="1600" height="1000"' + (attrs || '') + '>';
  }

  /* ======================================================================
     WORK INDEX
     ====================================================================== */
  var VIEW_KEY = 'sk-work-view';
  var FILTERS = [
    { key: 'all', label: 'All' },
    { key: 'mobile', label: 'Mobile' },
    { key: 'web', label: 'Web' },
    { key: 'automation', label: 'Automation' },
    { key: 'ai', label: 'AI' }
  ];

  function initWork() {
    var projects = getProjects();
    var gridEl = $('#work-grid');
    var listEl = $('#work-list');
    var filtersEl = $('#work-filters');
    var countEl = $('#work-count');
    var emptyEl = $('#work-empty');
    if (!gridEl || !listEl) return;

    if (countEl) countEl.textContent = '(' + pad(projects.length) + ')';

    // Filters with counts
    if (filtersEl) {
      filtersEl.innerHTML = FILTERS.map(function (f, i) {
        var n = f.key === 'all' ? projects.length : projects.filter(function (p) { return arr(p.categories).indexOf(f.key) > -1; }).length;
        return '<button type="button" class="work-filter' + (i === 0 ? ' is-active' : '') + '" data-filter="' + f.key + '" aria-pressed="' + (i === 0) + '">' +
          '<span class="work-filter__dot" aria-hidden="true"></span>' + esc(f.label) + '<sup>' + pad(n) + '</sup></button>';
      }).join('');
    }

    // Grid cards
    gridEl.innerHTML = projects.map(function (p, i) {
      var idx = i + 1;
      var cover = p.cover
        ? '<div class="wcard__img">' + img(p.cover, p.name + ' — cover', '', '') + '</div>'
        : tcoverHtml(p, idx);
      return '' +
        '<article class="wcard" data-cats="' + esc(arr(p.categories).join(' ')) + '">' +
          '<a class="wcard__link" href="project.html?p=' + encodeURIComponent(p.slug) + '" data-cursor="view">' +
            '<div class="wcard__media" style="--c:' + esc(p.color || '#1A1A1A') + '">' + cover + '</div>' +
            '<div class="wcard__meta">' +
              '<span class="wcard__idx mono">(' + pad(idx) + ')</span>' +
              '<div class="wcard__text">' +
                '<h2 class="wcard__name">' + (p.logo ? '<img class="wcard__logo" src="' + esc(p.logo) + '" alt="" width="28" height="28">' : '') + esc(p.name) + '</h2>' +
                (p.tagline ? '<p class="wcard__tagline">' + esc(p.tagline) + '</p>' : '') +
              '</div>' +
              '<div class="wcard__info mono">' +
                '<span>' + esc(p.kind || '') + '</span><span aria-hidden="true">·</span><span>' + esc(p.year || '') + '</span>' +
                statusHtml(p) +
              '</div>' +
            '</div>' +
          '</a>' +
        '</article>';
    }).join('');

    // List rows
    listEl.innerHTML =
      '<div class="wlist__head mono" aria-hidden="true"><span>No.</span><span>Project</span><span>Type</span><span>Status</span><span>Year</span><span></span></div>' +
      projects.map(function (p, i) {
        return '' +
          '<a class="wrow" href="project.html?p=' + encodeURIComponent(p.slug) + '" data-cats="' + esc(arr(p.categories).join(' ')) + '" data-cursor="view" style="--c:' + esc(p.color || '#1A1A1A') + ';--t:' + esc(p.textOnColor || '#F2EFE9') + '">' +
            '<span class="wrow__idx mono">' + pad(i + 1) + '</span>' +
            '<span class="wrow__name">' + esc(p.name) + '</span>' +
            '<span class="wrow__kind mono">' + esc(p.kind || '') + (p.client ? ' — ' + esc(p.client) : '') + '</span>' +
            '<span class="wrow__status">' + statusHtml(p) + '</span>' +
            '<span class="wrow__year mono">' + esc(p.year || '') + '</span>' +
            '<span class="wrow__arrow" aria-hidden="true">→</span>' +
          '</a>';
      }).join('');

    var cards = $$('.wcard', gridEl);
    var rows = $$('.wrow', listEl);
    var current = 'all';

    function layout() {
      var vis = cards.filter(function (c) { return !c.hidden; });
      vis.forEach(function (c, i) {
        c.classList.remove('wcard--a', 'wcard--b', 'wcard--c', 'wcard--d');
        c.classList.add('wcard--' + 'abcd'.charAt(i % 4));
      });
      var visRows = rows.filter(function (r) { return !r.hidden; });
      var n = current === 'all' ? projects.length : visRows.length;
      if (emptyEl) emptyEl.hidden = n > 0;
      if (countEl) countEl.textContent = '(' + pad(n) + ')';
    }

    function matches(el, f) {
      if (f === 'all') return true;
      return (' ' + (el.getAttribute('data-cats') || '') + ' ').indexOf(' ' + f + ' ') > -1;
    }

    function activeItems() { return gridEl.hidden ? rows : cards; }

    // ---- View toggle
    var viewBtns = $$('[data-view-btn]');
    function setView(v, animate) {
      v = v === 'list' ? 'list' : 'grid';
      gridEl.hidden = v !== 'grid';
      listEl.hidden = v !== 'list';
      viewBtns.forEach(function (b) {
        var on = b.getAttribute('data-view-btn') === v;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      try { localStorage.setItem(VIEW_KEY, v); } catch (e) { /* noop */ }
      if (animate && hasGsap && !reduced) {
        var vis = activeItems().filter(function (el) { return !el.hidden; }).slice(0, 8);
        gsap.fromTo(vis, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: EASE, stagger: 0.05, clearProps: 'transform,opacity,visibility' });
      }
      refresh();
    }
    var saved = 'grid';
    try { saved = localStorage.getItem(VIEW_KEY) || 'grid'; } catch (e) { /* noop */ }
    setView(saved, false);
    viewBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        var v = b.getAttribute('data-view-btn');
        if (b.classList.contains('is-active')) return;
        setView(v, true);
      });
    });

    // ---- Filtering
    var busy = false;
    function applyFilter(f) {
      if (busy || f === current) return;
      current = f;
      $$('.work-filter', filtersEl).forEach(function (b) {
        var on = b.getAttribute('data-filter') === f;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      var items = activeItems();
      var outgoing = items.filter(function (el) { return !el.hidden; });

      function swap() {
        cards.forEach(function (c) { c.hidden = !matches(c, f); });
        rows.forEach(function (r) { r.hidden = !matches(r, f); });
        layout();
        refresh();
      }

      if (!hasGsap || reduced) { swap(); return; }
      busy = true;
      gsap.to(outgoing, {
        autoAlpha: 0, scale: 0.96, y: 12, duration: 0.35, ease: 'power2.in', stagger: 0.025,
        onComplete: function () {
          swap();
          var incoming = activeItems().filter(function (el) { return !el.hidden; });
          gsap.set(items, { clearProps: 'transform,opacity,visibility' });
          gsap.fromTo(incoming, { autoAlpha: 0, y: 48, scale: 0.98 }, {
            autoAlpha: 1, y: 0, scale: 1, duration: 0.9, ease: EASE, stagger: 0.07,
            clearProps: 'transform,opacity,visibility',
            onComplete: function () { busy = false; refresh(); }
          });
          incoming.forEach(function (el) { el.classList.add('is-in'); });
        }
      });
    }
    if (filtersEl) {
      filtersEl.addEventListener('click', function (e) {
        var b = e.target.closest('[data-filter]');
        if (b) applyFilter(b.getAttribute('data-filter'));
      });
    }

    layout();

    // ---- Entrance: cards rise as they scroll into view
    if (hasGsap && window.ScrollTrigger && !reduced) {
      var batch = cards.concat(rows);
      gsap.set(batch, { autoAlpha: 0, y: 60 });
      ScrollTrigger.batch(batch, {
        start: 'top 92%',
        once: true,
        onEnter: function (els) {
          els = els.filter(function (el) { return !el.classList.contains('is-in'); });
          els.forEach(function (el) { el.classList.add('is-in'); });
          gsap.to(els, { autoAlpha: 1, y: 0, duration: 1, ease: EASE, stagger: 0.08, clearProps: 'transform,opacity,visibility' });
        }
      });
      // Anything already-in from a filter animation must not be re-hidden.
    }

    var root = $('#main') || document.body;
    coreInit(root);
    refreshOnImages(gridEl);
  }

  /* ======================================================================
     CASE STUDY
     ====================================================================== */
  function sectionLabel(idx, title, meta) {
    return '<div class="section-label"><span class="idx">(' + esc(idx) + ')</span><span>' + esc(title) + '</span><span class="meta">' + esc(meta || '') + '</span></div>';
  }

  function setMeta(name, content, attr) {
    var el = document.querySelector('meta[' + (attr || 'name') + '="' + name + '"]');
    if (el) el.setAttribute('content', content);
  }

  function renderNotFound(root, projects, slug) {
    document.title = 'Project not found — Sujal Khedekar';
    setMeta('description', 'This project could not be found. Browse the full index of work by Sujal Khedekar.');
    body.classList.add('is-not-found');
    var suggestions = projects.slice(0, 4).map(function (p) {
      return '<li><a class="link-line" href="project.html?p=' + encodeURIComponent(p.slug) + '">' + esc(p.name) + '</a></li>';
    }).join('');
    root.innerHTML = '' +
      '<section class="case-404">' +
        '<div class="container">' +
          '<div class="section-label"><span class="idx">(404)</span><span>Work / Not found</span><span class="meta">' + esc(slug ? '?p=' + slug : 'No project specified') + '</span></div>' +
          '<h1 class="case-404__title display" data-split>Project <em>not found.</em></h1>' +
          '<div class="case-404__body">' +
            '<p class="lead" data-reveal>The page you were looking for has moved, been renamed, or never existed. The full index of work is one click away.</p>' +
            '<div class="case-404__actions" data-reveal><a class="btn" href="projects.html" data-magnetic>← Back to all work</a></div>' +
            (suggestions ? '<div class="case-404__more" data-reveal><p class="mono muted">Or start with</p><ul>' + suggestions + '</ul></div>' : '') +
          '</div>' +
        '</div>' +
      '</section>';
    coreInit(root);
  }

  function renderCase(root, projects, p) {
    var i = projects.indexOf(p);
    var idx = i + 1;
    var next = projects[(i + 1) % projects.length];
    var nextIdx = ((i + 1) % projects.length) + 1;
    var c = esc(p.color || '#1A1A1A');
    var t = esc(p.textOnColor || '#F2EFE9');
    var secN = 0;
    function n() { secN += 1; return pad(secN); }

    document.title = p.name + ' — Sujal Khedekar';
    var desc = p.tagline ? (p.name + ' — ' + String(p.tagline).replace(/[.!?]+\s*$/, '') + '. ' + (p.summary || '')) : (p.summary || p.name);
    desc = desc.replace(/\s+/g, ' ').trim().slice(0, 300);
    setMeta('description', desc);
    setMeta('og:title', p.name + ' — Sujal Khedekar', 'property');
    setMeta('og:description', desc, 'property');
    setMeta('twitter:title', p.name + ' — Sujal Khedekar');
    setMeta('twitter:description', desc);
    if (p.cover) setMeta('og:image', p.cover, 'property');

    var html = '';

    /* 1. Hero */
    var metaItems = [
      ['Role', p.role],
      ['Client', p.client || (p.kind === 'Own product' ? 'Own product' : p.kind)],
      ['Platform', arr(p.platforms).join(', ')],
      ['Year', p.year],
      ['Status', null]
    ];
    var links = arr(p.links).filter(function (l) { return l && l.url; });
    html += '' +
      '<section class="case-hero case-hero--photo" style="--c:#0E0E0E;--t:#F2EFE9" data-case-hero>' +
        '<div class="container">' +
          '<div class="case-hero__top' + (p.cover ? ' case-hero__top--shot' : '') + '"><div class="case-hero__text">' +
          '<nav class="case-hero__crumb mono" aria-label="Breadcrumb"><a class="link-line" href="projects.html">Work</a><span aria-hidden="true">/</span><span>' + pad(idx) + '</span><span class="case-hero__kind">' + esc(p.kind || '') + '</span></nav>' +
          (p.logo ? '<img class="case-hero__logo" src="' + esc(p.logo) + '" alt="' + esc(p.name) + ' logo" width="72" height="72" data-reveal>' : '') + '<h1 class="case-hero__title" data-split>' + esc(p.name) + '</h1>' +
          '<div class="case-hero__sub">' +
            (p.tagline ? '<p class="case-hero__tagline" data-reveal>' + esc(p.tagline) + '</p>' : '<span></span>') +
            '<div class="case-hero__status" data-reveal>' + statusHtml(p) + '</div>' +
          '</div>' +
          '</div>' +
          (p.cover ? '<figure class="case-hero__shot" data-reveal><img src="' + esc(p.cover) + '" alt="' + esc(p.name) + ' — preview" fetchpriority="high" decoding="async"></figure>' : '') +
          '</div>' +
          '<dl class="case-meta" data-reveal-stagger>' +
            metaItems.map(function (m) {
              var val = m[0] === 'Status' ? statusHtml(p) : esc(m[1] || '—');
              return '<div class="case-meta__item"><dt class="mono">' + esc(m[0]) + '</dt><dd>' + val + '</dd></div>';
            }).join('') +
          '</dl>' +
          (links.length ? '<div class="case-hero__links" data-reveal>' + links.map(function (l) {
            var u = safeUrl(l.url);
            var ext = isExternal(u);
            return '<a class="btn case-btn" href="' + esc(u) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + ' data-magnetic>' + esc(l.label || 'Visit') + (ext ? ' ↗' : '') + '</a>';
          }).join('') + '</div>' : '') +
        '</div>' +
      '</section>';

    /* 2. Cover */
    if (p.cover && false) {
      html += '<figure class="case-cover" style="--c:' + c + '"' + (isLight(p.color) ? ' data-cursor-theme="light"' : '') + '><div class="case-cover__frame"><div class="case-cover__inner">' +
        img(p.cover, p.name + ' — project cover', 'case-cover__img', ' fetchpriority="high"') +
        '</div></div></figure>';
    } else if (!p.cover) {
      html += '<figure class="case-cover case-cover--type" style="--c:' + c + '"' + (isLight(p.color) ? ' data-cursor-theme="light"' : '') + '><div class="case-cover__frame">' + tcoverHtml(p, idx, 'tcover--hero') + '</div></figure>';
    }

    /* 3. Metrics */
    var metrics = arr(p.metrics).filter(function (m) { return m && m.value != null; });
    if (metrics.length) {
      html += '<section class="case-metrics"><div class="container"><ul class="case-metrics__list" data-reveal-stagger>' +
        metrics.map(function (m) {
          var num = Number(m.value);
          var isNum = isFinite(num) && String(m.value).trim() !== '';
          var val = isNum
            ? '<span class="case-metric__value" data-count="' + esc(num) + '"' + (m.suffix ? ' data-suffix="' + esc(m.suffix) + '"' : '') + (m.decimals ? ' data-decimals="' + esc(m.decimals) + '"' : '') + '>' + esc(num) + esc(m.suffix || '') + '</span>'
            : '<span class="case-metric__value">' + esc(m.value) + esc(m.suffix || '') + '</span>';
          return '<li class="case-metric">' + val + '<span class="case-metric__label mono">' + esc(m.label || '') + '</span></li>';
        }).join('') +
      '</ul></div></section>';
    }

    /* 4. Overview */
    var ovBlocks = [];
    if (p.problem) ovBlocks.push(['The problem', p.problem]);
    if (p.solution) ovBlocks.push(['The solution', p.solution]);
    if (p.summary || ovBlocks.length) {
      html += '<section class="case-section case-overview"><div class="container case-overview__grid">' +
        '<div class="case-overview__aside"><div class="case-sticky">' + sectionLabel(n(), 'Overview', p.year) + '</div></div>' +
        '<div class="case-overview__main">' +
          (p.summary ? '<p class="case-overview__summary" data-reveal>' + esc(p.summary) + '</p>' : '') +
          ovBlocks.map(function (b, k) {
            return '<div class="case-block" data-reveal><h2 class="case-block__title mono"><span>' + String.fromCharCode(65 + k) + '.</span> ' + esc(b[0]) + '</h2><p>' + esc(b[1]) + '</p></div>';
          }).join('') +
        '</div>' +
      '</div></section>';
    }

    /* 5. Features */
    var features = arr(p.features).filter(Boolean);
    if (features.length) {
      html += '<section class="case-section case-features"><div class="container">' +
        sectionLabel(n(), 'Features', pad(features.length) + ' highlights') +
        '<h2 class="case-section__title h2" data-split>What it <em>does.</em></h2>' +
        '<ol class="features" data-reveal-stagger>' +
          features.map(function (f, k) {
            return '<li class="feature"><span class="feature__n mono">' + pad(k + 1) + '</span><h3 class="feature__title">' + esc(f.title || '') + '</h3>' + (f.text ? '<p class="feature__text">' + esc(f.text) + '</p>' : '') + '</li>';
          }).join('') +
        '</ol>' +
      '</div></section>';
    }

    /* 6. Process */
    var steps = arr(p.process).filter(Boolean);
    if (steps.length) {
      html += '<section class="case-section case-process"><div class="container">' +
        sectionLabel(n(), 'Process', pad(steps.length) + ' steps') +
        '<h2 class="case-section__title h2" data-split>How it <em>came together.</em></h2>' +
        '<div class="process" style="--steps:' + steps.length + '" data-process>' +
          '<div class="process__line" aria-hidden="true"><span class="process__fill"></span></div>' +
          '<ol class="process__steps">' +
            steps.map(function (s, k) {
              return '<li class="process__step"><span class="process__node" aria-hidden="true"></span><span class="process__n mono">Step ' + pad(k + 1) + '</span><h3 class="process__title">' + esc(s.step || '') + '</h3>' + (s.text ? '<p class="process__text">' + esc(s.text) + '</p>' : '') + '</li>';
            }).join('') +
          '</ol>' +
        '</div>' +
      '</div></section>';
    }

    /* 7. Stack */
    var stack = arr(p.stack).filter(Boolean);
    if (stack.length) {
      html += '<section class="case-section case-section--tight case-stack"><div class="container case-stack__grid">' +
        '<div>' + sectionLabel(n(), 'Stack', pad(stack.length) + ' tools') + '</div>' +
        '<div class="case-stack__rail" data-marquee data-speed="34">' + (function () {
          var seen = {};
          return stack.filter(function (s) { var ic = window.techIcon ? window.techIcon(s) : null; if (!ic) return true; if (seen[ic]) return false; seen[ic] = 1; return true; });
        })().map(function (s) {
          var ic = window.techIcon ? window.techIcon(s) : null;
          return '<span class="chip' + (ic ? ' chip--logo' : '') + '" title="' + esc(s) + '">' + (ic ? '<span class="chip__logo"><img src="' + esc(ic) + '" alt="' + esc(s) + '" width="40" height="40" loading="lazy"></span>'
            : '<span class="chip__logo chip__logo--mono" aria-hidden="true">' + esc(String(s).charAt(0)) + '</span>') +
            '<span class="chip__name">' + esc(s) + '</span></span>';
        }).join('') + '</div>' +
      '</div></section>';
    }

    /* 8. Gallery */
    var gallery = arr(p.gallery).filter(function (g) { return typeof g === 'string' && g; });
    if (gallery.length) {
      var items = gallery.map(function (src, k) {
        var pos = k % 3; // 0 = large, 1/2 = pair
        return '<li class="gallery__item gallery__item--' + (pos === 0 ? 'lg' : 'sm') + '">' +
          '<button type="button" class="gallery__btn" data-lightbox="' + k + '" data-cursor="view" aria-label="Open image ' + (k + 1) + ' of ' + gallery.length + ' full screen">' +
            img(src, p.name + ' — screenshot ' + (k + 1) + ' of ' + gallery.length, 'gallery__img') +
          '</button>' +
          '<span class="gallery__cap mono">Fig. ' + pad(k + 1) + '</span>' +
        '</li>';
      }).join('');
      html += '<section class="case-section case-gallery"><div class="container">' +
        sectionLabel(n(), 'Gallery', pad(gallery.length) + ' images') +
        '<ul class="gallery" data-reveal-stagger>' + items + '</ul>' +
      '</div></section>';
    }

    /* 9. Testimonial */
    var tm = p.testimonial;
    if (tm && tm.quote) {
      html += '<section class="case-section section--paper case-quote"><div class="container">' +
        sectionLabel(n(), 'In their words', tm.role || '') +
        '<figure class="quote">' +
          '<blockquote class="quote__text"><p data-split>“' + esc(tm.quote) + '”</p></blockquote>' +
          '<figcaption class="quote__by" data-reveal><span class="quote__name">' + esc(tm.name || '') + '</span>' + (tm.role ? '<span class="mono">' + esc(tm.role) + '</span>' : '') + '</figcaption>' +
        '</figure>' +
      '</div></section>';
    }

    /* 10. Outcome */
    if (p.outcome) {
      html += '<section class="case-section case-outcome"><div class="container">' +
        sectionLabel(n(), 'Outcome', p.statusLabel || '') +
        '<p class="case-outcome__text" data-reveal>' + esc(p.outcome) + '</p>' +
        (links.length ? '<div class="case-outcome__links" data-reveal>' + links.map(function (l) {
          var u = safeUrl(l.url); var ext = isExternal(u);
          return '<a class="link-line mono" href="' + esc(u) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + esc(l.label || 'Visit') + (ext ? ' ↗' : '') + '</a>';
        }).join('') + '</div>' : '') +
      '</div></section>';
    }

    /* 11. Next project */
    if (next && next !== p) {
      html += '<a class="case-next" href="project.html?p=' + encodeURIComponent(next.slug) + '" style="--c:#0E0E0E;--t:#F2EFE9" data-cursor="view" aria-label="Next project: ' + esc(next.name) + '">' +
        '<span class="case-next__fill" aria-hidden="true"><img class="case-next__img" src="' + esc(next.cover || 'images/bg_1.jpg') + '" alt="" loading="lazy" decoding="async"></span>' +
        '<span class="container case-next__inner">' +
          '<span class="case-next__row mono"><span>Next project</span><span>(' + pad(nextIdx) + ') — ' + esc(next.kind || '') + '</span></span>' +
          '<span class="case-next__name"><span class="case-next__pre">Next — </span><em>' + esc(next.name) + '</em></span>' +
          '<span class="case-next__row case-next__row--bottom mono"><span>' + esc(next.tagline || '') + '</span><span class="case-next__arrow" aria-hidden="true">→</span></span>' +
        '</span>' +
      '</a>';
    }

    root.innerHTML = html;
    root.style.setProperty('--case-c', p.color || '#1A1A1A');
    root.style.setProperty('--case-t', p.textOnColor || '#F2EFE9');

    initNavOnHero($('[data-case-hero]', root), p);
    initProcess(root);
    if (gallery.length) initLightbox(root, gallery, p);
    // Portrait (phone) screenshots: switch the gallery to a row of phone frames
    $$('.gallery__img', root).forEach(function (im) {
      function check() {
        if (im.naturalHeight > im.naturalWidth * 1.15) {
          var g = im.closest('.gallery'); if (g && !g.classList.contains('gallery--phones')) { g.classList.add('gallery--phones'); if (window.Core) Core.refresh(); }
        }
      }
      if (im.complete && im.naturalWidth) check(); else im.addEventListener('load', check);
    });
    coreInit(root);
    refreshOnImages(root);
  }

  /* ---------- Nav colour adapts while over the coloured hero ---------- */
  function initNavOnHero(hero, p) {
    var nav = $('.nav');
    if (!hero || !nav) return;
    document.documentElement.style.setProperty('--hero-c', p.color || '#1A1A1A');
    document.documentElement.style.setProperty('--hero-t', p.textOnColor || '#F2EFE9');
    var ticking = false;
    function update() {
      ticking = false;
      var navH = nav.offsetHeight || 72;
      var over = hero.getBoundingClientRect().bottom > navH * 0.5;
      body.classList.toggle('nav-on-hero', over);
    }
    function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    if (window.Core && Core.lenis && typeof Core.lenis.on === 'function') { try { Core.lenis.on('scroll', onScroll); } catch (e) { /* noop */ } }
    update();
  }

  /* ---------- Process line draws with scroll ---------- */
  function initProcess(root) {
    var proc = $('[data-process]', root);
    if (!proc) return;
    var fill = $('.process__fill', proc);
    var nodes = $$('.process__step', proc);
    if (!hasGsap || !window.ScrollTrigger || reduced) {
      proc.classList.add('is-drawn');
      return;
    }
    var mm = gsap.matchMedia();
    function build(vertical) {
      var prop = vertical ? 'scaleY' : 'scaleX';
      var from = {}; from[prop] = 0;
      var to = { ease: 'none', scrollTrigger: { trigger: proc, start: vertical ? 'top 70%' : 'top 75%', end: vertical ? 'bottom 60%' : 'bottom 55%', scrub: 0.6,
        onUpdate: function (self) {
          var prog = self.progress;
          nodes.forEach(function (nd, k) {
            var at = nodes.length > 1 ? k / (nodes.length - 1) : 0;
            nd.classList.toggle('is-reached', prog > 0.001 && prog >= at - 0.02);
          });
        } } };
      to[prop] = 1;
      var tw = gsap.fromTo(fill, from, to);
      return function () { tw.scrollTrigger && tw.scrollTrigger.kill(); tw.kill(); gsap.set(fill, { clearProps: 'transform' }); };
    }
    mm.add('(min-width: 900px)', function () { return build(false); });
    mm.add('(max-width: 899.98px)', function () { return build(true); });
  }

  /* ---------- Lightbox ---------- */
  function initLightbox(root, gallery, p) {
    var lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', p.name + ' gallery');
    lb.hidden = true;
    lb.innerHTML = '' +
      '<div class="lightbox__bar mono"><span class="lightbox__count" aria-live="polite"></span><span class="lightbox__title">' + esc(p.name) + '</span>' +
        '<button type="button" class="lightbox__close" data-lb-close aria-label="Close gallery">Close <span aria-hidden="true">✕</span></button></div>' +
      '<div class="lightbox__stage" data-lb-stage><img class="lightbox__img" alt="" decoding="async"></div>' +
      (gallery.length > 1
        ? '<button type="button" class="lightbox__nav lightbox__nav--prev" data-lb-prev aria-label="Previous image"><span aria-hidden="true">←</span></button>' +
          '<button type="button" class="lightbox__nav lightbox__nav--next" data-lb-next aria-label="Next image"><span aria-hidden="true">→</span></button>'
        : '');
    document.body.appendChild(lb);

    var imgEl = $('.lightbox__img', lb);
    var countEl = $('.lightbox__count', lb);
    var cur = 0;
    var lastFocus = null;

    function show(k) {
      cur = (k + gallery.length) % gallery.length;
      imgEl.src = gallery[cur];
      imgEl.alt = p.name + ' — screenshot ' + (cur + 1) + ' of ' + gallery.length;
      countEl.textContent = pad(cur + 1) + ' / ' + pad(gallery.length);
      if (hasGsap && !reduced && !lb.hidden) gsap.fromTo(imgEl, { autoAlpha: 0, scale: 0.985 }, { autoAlpha: 1, scale: 1, duration: 0.6, ease: EASE });
    }
    function open(k) {
      lastFocus = document.activeElement;
      lb.hidden = false;
      show(k);
      document.documentElement.classList.add('lb-open');
      if (window.Core && Core.lenis && Core.lenis.stop) { try { Core.lenis.stop(); } catch (e) { /* noop */ } }
      if (hasGsap && !reduced) {
        gsap.fromTo(lb, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: 'power2.out' });
        gsap.fromTo(imgEl, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: EASE });
      }
      var closeBtn = $('[data-lb-close]', lb);
      closeBtn && closeBtn.focus();
      document.addEventListener('keydown', onKey, true);
    }
    function close() {
      if (lb.hidden) return;
      document.removeEventListener('keydown', onKey, true);
      function done() {
        lb.hidden = true;
        document.documentElement.classList.remove('lb-open');
        if (window.Core && Core.lenis && Core.lenis.start) { try { Core.lenis.start(); } catch (e) { /* noop */ } }
        if (lastFocus && lastFocus.focus) lastFocus.focus();
      }
      if (hasGsap && !reduced) gsap.to(lb, { opacity: 0, duration: 0.3, ease: 'power2.in', onComplete: function () { gsap.set(lb, { clearProps: 'opacity' }); done(); } });
      else done();
    }
    function onKey(e) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); return; }
      if (e.key === 'ArrowRight') { e.preventDefault(); show(cur + 1); return; }
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(cur - 1); return; }
      if (e.key === 'Tab') {
        var f = $$('button', lb).filter(function (b) { return b.offsetParent !== null; });
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (!lb.contains(document.activeElement)) { e.preventDefault(); first.focus(); return; }
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }
    lb.addEventListener('click', function (e) {
      if (e.target.closest('[data-lb-close]')) { close(); return; }
      if (e.target.closest('[data-lb-prev]')) { show(cur - 1); return; }
      if (e.target.closest('[data-lb-next]')) { show(cur + 1); return; }
      if (e.target === imgEl) return;
      if (e.target.closest('.lightbox__bar')) return;
      close(); // backdrop / click-outside
    });
    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-lightbox]');
      if (!b) return;
      e.preventDefault();
      open(parseInt(b.getAttribute('data-lightbox'), 10) || 0);
    });
  }

  function initProject() {
    var root = $('#case');
    if (!root) return;
    var projects = getProjects();
    var slug = '';
    try { slug = (new URLSearchParams(window.location.search).get('p') || '').trim(); } catch (e) { slug = ''; }
    var p = null;
    for (var k = 0; k < projects.length; k++) if (projects[k].slug === slug) { p = projects[k]; break; }
    if (!p) { renderNotFound(root, projects, slug); return; }
    renderCase(root, projects, p);
  }

  /* ---------- boot ---------- */
  function boot() {
    try {
      if (PAGE === 'work') initWork();
      else if (PAGE === 'project') initProject();
    } catch (err) {
      console.error('[work.js]', err);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  window.addEventListener('load', function () { refresh(); });
})();
