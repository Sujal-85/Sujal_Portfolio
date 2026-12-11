/* ==========================================================================
   core.js — shared behaviour for "The Studio Ledger" portfolio
   Vanilla JS. Expects (optional, guarded) globals loaded via CDN before it:
     gsap 3.12, ScrollTrigger, Lenis 1.x

   Pages SHOULD put this inline in <head> (before any CSS paints) so that
   reveal initial states and the page-transition cover apply on first paint:

     <script>
       document.documentElement.classList.add('js');
       try { if (sessionStorage.getItem('pt')) document.documentElement.classList.add('pt-in'); } catch (e) {}
     </script>

   Public API:
     window.Core = {
       lenis,                 // Lenis instance or null (reduced motion / missing lib)
       refresh(),             // ScrollTrigger.refresh()
       initReveals(root),     // init split/reveal/count/parallax/magnetic/marquee/clock inside root
       scrollTo(target, opts),// smooth scroll helper (selector | element | number)
       ready,                 // true once 'core:ready' has fired
       onReady(cb),           // run cb now if ready, else on 'core:ready'
       reducedMotion          // boolean
     }
   Events: document 'core:ready' (also dispatched on window).
   ========================================================================== */
(function () {
  'use strict';

  var html = document.documentElement;
  html.classList.add('js');

  var win = window;
  var Core = (win.Core = win.Core || {});

  /* ---------- environment ---------- */
  function mq(q) { return win.matchMedia ? win.matchMedia(q).matches : false; }
  var reduced = mq('(prefers-reduced-motion: reduce)');
  var noHover = mq('(hover: none)');
  var hasGsap = typeof win.gsap !== 'undefined';
  var hasST = hasGsap && typeof win.ScrollTrigger !== 'undefined';
  var hasLenis = typeof win.Lenis === 'function';
  var gsap = win.gsap;
  var ST = win.ScrollTrigger;

  if (hasST) gsap.registerPlugin(ST);
  if (!hasGsap) html.classList.add('no-gsap');
  if (reduced) html.classList.add('reduced-motion');

  var EASE = 'expo.out';

  function ss(op, key, val) {
    try {
      if (op === 'get') return win.sessionStorage.getItem(key);
      if (op === 'set') win.sessionStorage.setItem(key, val);
      if (op === 'del') win.sessionStorage.removeItem(key);
    } catch (e) { /* storage blocked */ }
    return null;
  }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function within(root, sel) {
    root = root || document;
    var list = $$(sel, root);
    if (root.nodeType === 1 && root.matches && root.matches(sel)) list.unshift(root);
    return list;
  }
  function debounce(fn, ms) {
    var t;
    return function () { clearTimeout(t); t = setTimeout(fn, ms); };
  }
  function navHeight() {
    var n = document.querySelector('.nav');
    return n ? n.offsetHeight : 0;
  }
  function markInit(el, key) {
    var v = el.getAttribute('data-inited') || '';
    if ((' ' + v + ' ').indexOf(' ' + key + ' ') > -1) return false;
    el.setAttribute('data-inited', (v ? v + ' ' : '') + key);
    return true;
  }

  /* ---------- page-transition arrival flag (as early as possible) ---------- */
  var arrivingFromTransition = !!ss('get', 'pt');
  if (arrivingFromTransition) {
    ss('del', 'pt');
    if (!reduced && hasGsap) html.classList.add('pt-in');
    else html.classList.remove('pt-in');
  }

  /* ======================================================================
     Lenis smooth scroll
     ====================================================================== */
  var lenis = null;
  if (!reduced && hasLenis) {
    try {
      lenis = new win.Lenis({
        duration: 0.9,
        easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.5
      });
      if (hasST) lenis.on('scroll', ST.update);
      if (hasGsap) {
        gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
        gsap.ticker.lagSmoothing(0);
      } else {
        var rafLoop = function (t) { lenis.raf(t); win.requestAnimationFrame(rafLoop); };
        win.requestAnimationFrame(rafLoop);
      }
    } catch (e) { lenis = null; }
  }
  Core.lenis = lenis;
  Core.reducedMotion = reduced;

  function scrollY() { return lenis ? lenis.scroll : (win.pageYOffset || html.scrollTop || 0); }

  function scrollTo(target, opts) {
    opts = opts || {};
    var offset = opts.offset != null ? opts.offset : -(navHeight() - 1);
    if (typeof target === 'string') {
      try { target = document.querySelector(target); } catch (e) { target = null; }
    }
    if (target == null) return;
    if (lenis) {
      lenis.scrollTo(target, { offset: offset, immediate: !!opts.immediate, duration: opts.duration || 1.4, force: true });
      return;
    }
    var y = typeof target === 'number' ? target : target.getBoundingClientRect().top + scrollY() + offset;
    win.scrollTo({ top: y, behavior: opts.immediate || reduced ? 'auto' : 'smooth' });
  }
  Core.scrollTo = scrollTo;

  function stopScroll() {
    if (lenis) lenis.stop();
    else document.body.style.overflow = 'hidden';
  }
  function startScroll() {
    if (lenis) lenis.start();
    else document.body.style.overflow = '';
  }

  Core.refresh = function () { if (hasST) ST.refresh(); };

  /* ======================================================================
     Ready handling (intro / transition-in / fonts)
     ====================================================================== */
  var pendingRoots = [];
  Core.ready = false;
  Core.onReady = function (cb) {
    if (Core.ready) cb();
    else document.addEventListener('core:ready', function h() { document.removeEventListener('core:ready', h); cb(); });
  };
  function fireReady() {
    if (Core.ready) return;
    Core.ready = true;
    initReveals(document);
    pendingRoots.forEach(function (r) { initReveals(r); });
    pendingRoots = [];
    var ev;
    try { ev = new CustomEvent('core:ready'); } catch (e) { ev = document.createEvent('Event'); ev.initEvent('core:ready', false, false); }
    document.dispatchEvent(ev);
    try { win.dispatchEvent(new CustomEvent('core:ready')); } catch (e) { /* old browsers */ }
  }

  function fontsReady() {
    return new Promise(function (resolve) {
      var done = false;
      function fin() { if (!done) { done = true; resolve(); } }
      setTimeout(fin, 2500);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(fin, fin);
      else fin();
    });
  }

  /* ======================================================================
     Split text  [data-split]
     ====================================================================== */
  function tokenize(el) {
    var out = [];
    (function walk(node, chain) {
      Array.prototype.forEach.call(node.childNodes, function (child) {
        if (child.nodeType === 3) {
          child.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) out.push({ space: true, chain: chain });
            else out.push({ text: part, chain: chain });
          });
        } else if (child.nodeType === 1) {
          if (child.tagName === 'BR') out.push({ br: true, chain: chain });
          else walk(child, chain.concat(child));
        }
      });
    })(el, []);
    return out;
  }

  // Rebuild tokens into container, re-creating the inline element chain (em, a, span...)
  function build(container, tokens, wrapWords) {
    var stack = [];
    var words = [];
    tokens.forEach(function (t) {
      var i = 0;
      while (i < stack.length && i < t.chain.length && stack[i].orig === t.chain[i]) i++;
      stack.length = i;
      for (var j = i; j < t.chain.length; j++) {
        var c = t.chain[j].cloneNode(false);
        c.removeAttribute('id');
        (j === 0 ? container : stack[j - 1].clone).appendChild(c);
        stack.push({ orig: t.chain[j], clone: c });
      }
      var parent = stack.length ? stack[stack.length - 1].clone : container;
      if (t.br) { parent.appendChild(document.createElement('br')); return; }
      if (t.space) { parent.appendChild(document.createTextNode(' ')); return; }
      if (wrapWords) {
        var s = document.createElement('span');
        s.textContent = t.text;
        parent.appendChild(s);
        words.push(s);
      } else {
        parent.appendChild(document.createTextNode(t.text));
      }
    });
    return words;
  }

  function splitLines(el) {
    if (el._splitOrig == null) el._splitOrig = el.innerHTML;
    else el.innerHTML = el._splitOrig;

    var tokens = tokenize(el);
    el.innerHTML = '';
    var words = build(el, tokens, true);

    // measure line membership
    var lines = [];
    var current = [];
    var lastTop = null;
    var wi = 0;
    tokens.forEach(function (t) {
      if (t.br) { if (current.length) lines.push(current); current = []; lastTop = null; return; }
      if (t.space) { current.push(t); return; }
      var r = words[wi++].getBoundingClientRect();
      var top = Math.round(r.top);
      if (lastTop !== null && top > lastTop + 3) {
        while (current.length && current[current.length - 1].space) current.pop();
        lines.push(current);
        current = [];
      }
      if (!current.length && t.space) return;
      current.push(t);
      lastTop = top;
    });
    while (current.length && current[current.length - 1].space) current.pop();
    if (current.length) lines.push(current);

    el.innerHTML = '';
    var lineEls = [];
    lines.forEach(function (lt) {
      while (lt.length && lt[0].space) lt.shift();
      var mask = document.createElement('span');
      mask.className = 'line-mask';
      var line = document.createElement('span');
      line.className = 'line';
      build(line, lt, false);
      mask.appendChild(line);
      el.appendChild(mask);
      lineEls.push(line);
    });
    if (!el.hasAttribute('aria-label') && el.tagName !== 'P') el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    el.classList.add('is-split');
    return lineEls;
  }

  var splitEls = [];

  function animateSplit(el) {
    var lines = $$('.line', el);
    if (el.classList.contains('is-revealed')) {
      if (hasGsap) gsap.set(lines, { clearProps: 'transform' });
      return;
    }
    if (!hasGsap) { ioReveal(el); return; }
    gsap.set(lines, { yPercent: 110 });
    var delay = parseFloat(el.getAttribute('data-delay')) || 0;
    var cfg = {
      yPercent: 0,
      duration: 0.55,
      ease: EASE,
      stagger: 0.04,
      delay: delay,
      onComplete: function () { el.classList.add('is-revealed'); gsap.set(lines, { clearProps: 'transform' }); }
    };
    if (el._splitTween) { el._splitTween.scrollTrigger && el._splitTween.scrollTrigger.kill(); el._splitTween.kill(); }
    if (hasST) cfg.scrollTrigger = { trigger: el, start: 'top bottom', once: true };
    el._splitTween = gsap.to(lines, cfg);
  }

  function initSplit(el) {
    if (reduced) { el.classList.add('is-split', 'is-revealed'); return; }
    splitLines(el);
    splitEls.push(el);
    animateSplit(el);
  }

  var lastWidth = win.innerWidth;
  win.addEventListener('resize', debounce(function () {
    if (win.innerWidth === lastWidth) return;
    lastWidth = win.innerWidth;
    splitEls = splitEls.filter(function (el) { return document.contains(el); });
    splitEls.forEach(function (el) { splitLines(el); animateSplit(el); });
    if (hasST) ST.refresh();
    marquees.forEach(function (m) { m.measure(); });
  }, 250));

  /* ======================================================================
     IntersectionObserver fallback (no GSAP)
     ====================================================================== */
  var io = null;
  function ioReveal(el) {
    if (!('IntersectionObserver' in win)) { el.classList.add('is-revealed'); return; }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('is-revealed'); io.unobserve(en.target); }
        });
      }, { rootMargin: '0px 0px -15% 0px' });
    }
    io.observe(el);
  }

  /* ======================================================================
     [data-reveal] / [data-reveal-stagger]
     ====================================================================== */
  function initReveal(el) {
    if (reduced) { el.classList.add('is-revealed'); return; }
    if (!hasGsap) { ioReveal(el); return; }
    var delay = parseFloat(el.getAttribute('data-reveal')) || parseFloat(el.getAttribute('data-delay')) || 0;
    var cfg = {
      opacity: 1, y: 0, duration: 0.6, ease: EASE, delay: delay,
      onComplete: function () { el.classList.add('is-revealed'); gsap.set(el, { clearProps: 'opacity,transform' }); }
    };
    if (hasST) cfg.scrollTrigger = { trigger: el, start: 'top 96%', once: true };
    gsap.fromTo(el, { opacity: 0, y: 24 }, cfg);
  }

  function initStagger(el) {
    var kids = Array.prototype.slice.call(el.children);
    if (reduced || !kids.length) { el.classList.add('is-revealed'); return; }
    var stagger = Math.min(parseFloat(el.getAttribute('data-reveal-stagger')) || 0.05, 0.05);
    if (!hasGsap) {
      kids.forEach(function (k, i) { k.style.transitionDelay = (i * stagger) + 's'; });
      ioReveal(el);
      return;
    }
    var cfg = {
      opacity: 1, y: 0, duration: 0.6, ease: EASE, stagger: stagger,
      onComplete: function () { el.classList.add('is-revealed'); gsap.set(kids, { clearProps: 'opacity,transform' }); }
    };
    if (hasST) cfg.scrollTrigger = { trigger: el, start: 'top 96%', once: true };
    gsap.fromTo(kids, { opacity: 0, y: 24 }, cfg);
  }

  /* ======================================================================
     [data-count]  (data-suffix, data-prefix, data-decimals)
     ====================================================================== */
  function fmtCount(el, v) {
    var dec = parseInt(el.getAttribute('data-decimals'), 10) || 0;
    return (el.getAttribute('data-prefix') || '') + v.toFixed(dec) + (el.getAttribute('data-suffix') || '');
  }
  function initCount(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    if (isNaN(target)) return;
    if (reduced || !hasGsap) { el.textContent = fmtCount(el, target); return; }
    var obj = { v: 0 };
    el.textContent = fmtCount(el, 0);
    var cfg = {
      v: target, duration: 2, ease: 'power3.out',
      onUpdate: function () { el.textContent = fmtCount(el, obj.v); },
      onComplete: function () { el.textContent = fmtCount(el, target); }
    };
    if (hasST) cfg.scrollTrigger = { trigger: el, start: 'top 90%', once: true };
    gsap.to(obj, cfg);
  }

  /* ======================================================================
     [data-parallax="0.15"]  — total travel = value * 100 % of element height.
     Tip: put the element in an overflow:hidden frame and scale it ~1.2.
     ====================================================================== */
  function initParallax(el) {
    if (reduced || !hasST) return;
    var p = parseFloat(el.getAttribute('data-parallax'));
    if (isNaN(p)) p = 0.15;
    var amt = p * 50;
    gsap.fromTo(el, { yPercent: -amt }, {
      yPercent: amt, ease: 'none',
      scrollTrigger: { trigger: el.parentElement || el, start: 'top bottom', end: 'bottom top', scrub: true }
    });
  }

  /* ======================================================================
     [data-magnetic]  (optional value = strength, default 0.35; max 12px)
     ====================================================================== */
  function initMagnetic(el) {
    if (reduced || noHover || !hasGsap) return;
    var strength = parseFloat(el.getAttribute('data-magnetic')) || 0.35;
    var MAX = 12;
    var xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' });
    var yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' });
    el.addEventListener('pointermove', function (e) {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      var r = el.getBoundingClientRect();
      var dx = (e.clientX - (r.left + r.width / 2)) * strength;
      var dy = (e.clientY - (r.top + r.height / 2)) * strength;
      xTo(Math.max(-MAX, Math.min(MAX, dx)));
      yTo(Math.max(-MAX, Math.min(MAX, dy)));
    });
    el.addEventListener('pointerleave', function () {
      gsap.to(el, { x: 0, y: 0, duration: 1.1, ease: 'elastic.out(1, 0.35)', overwrite: true });
      // re-create quickTo setters (overwrite killed them)
      xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' });
      yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' });
    });
  }

  /* ======================================================================
     [data-marquee]  (optional data-speed px/s, default 70; data-direction -1|1)
     Children of the element become one group; groups are cloned to fill.
     ====================================================================== */
  var marquees = [];
  var scrollDir = 1;
  var smoothVel = 0;

  function initMarquee(el) {
    var track = document.createElement('div');
    track.className = 'marquee__track';
    var group = document.createElement('div');
    group.className = 'marquee__group';
    while (el.firstChild) group.appendChild(el.firstChild);
    track.appendChild(group);
    el.appendChild(track);

    var m = {
      el: el, track: track, group: group, w: 0, x: 0, visible: true,
      speed: parseFloat(el.getAttribute('data-speed')) || 70,
      dir: parseFloat(el.getAttribute('data-direction')) || 1,
      measure: function () {
        $$('.marquee__group[aria-hidden]', track).forEach(function (n) { n.remove(); });
        m.w = group.getBoundingClientRect().width;
        if (!m.w || reduced) return;
        var need = Math.ceil(el.getBoundingClientRect().width / m.w) + 1;
        for (var i = 0; i < need; i++) {
          var c = group.cloneNode(true);
          c.setAttribute('aria-hidden', 'true');
          $$('a,button,[tabindex]', c).forEach(function (n) { n.setAttribute('tabindex', '-1'); });
          track.appendChild(c);
        }
      }
    };
    m.measure();
    if ('IntersectionObserver' in win) {
      new IntersectionObserver(function (en) { m.visible = en[0].isIntersecting; }).observe(el);
    }
    marquees.push(m);
    if (marquees.length === 1 && !reduced) startMarqueeLoop();
  }

  function startMarqueeLoop() {
    var last = performance.now();
    function tick(now) {
      var dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      var v = lenis ? Math.abs(lenis.velocity || 0) : 0;
      smoothVel += (v - smoothVel) * 0.1;
      var boost = 1 + Math.min(smoothVel * 0.35, 8);
      marquees.forEach(function (m) {
        if (!m.visible || !m.w) return;
        m.x -= m.speed * boost * dt * m.dir * scrollDir;
        if (m.x <= -m.w) m.x += m.w;
        if (m.x > 0) m.x -= m.w;
        m.track.style.transform = 'translate3d(' + m.x.toFixed(2) + 'px,0,0)';
      });
      win.requestAnimationFrame(tick);
    }
    win.requestAnimationFrame(tick);
  }

  /* ======================================================================
     [data-clock]  — "HH:MM IST" (Asia/Kolkata)
     ====================================================================== */
  var clocks = [];
  var clockFmt = null;
  try {
    clockFmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false });
  } catch (e) { clockFmt = null; }
  function istTime() {
    if (clockFmt) return clockFmt.format(new Date()) + ' IST';
    var d = new Date(Date.now() + (330 + new Date().getTimezoneOffset()) * 60000);
    return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2) + ' IST';
  }
  function tickClocks() {
    var t = istTime();
    clocks = clocks.filter(function (c) { return document.contains(c); });
    clocks.forEach(function (c) { if (c.textContent !== t) c.textContent = t; });
  }
  function initClock(el) { clocks.push(el); el.textContent = istTime(); }
  setInterval(tickClocks, 30000);

  /* ======================================================================
     initReveals(root)
     ====================================================================== */
  function initReveals(root) {
    root = root || document;
    // clocks & marquee & magnetic don't need to wait for ready
    within(root, '[data-clock]').forEach(function (el) { if (markInit(el, 'clock')) initClock(el); });
    within(root, '[data-marquee]').forEach(function (el) { if (markInit(el, 'marquee')) initMarquee(el); });
    within(root, '[data-magnetic]').forEach(function (el) { if (markInit(el, 'magnetic')) initMagnetic(el); });

    if (!Core.ready) { if (root !== document && pendingRoots.indexOf(root) < 0) pendingRoots.push(root); return; }

    within(root, '[data-split]').forEach(function (el) { if (markInit(el, 'split')) initSplit(el); });
    within(root, '[data-reveal]').forEach(function (el) { if (markInit(el, 'reveal')) initReveal(el); });
    within(root, '[data-reveal-stagger]').forEach(function (el) { if (markInit(el, 'stagger')) initStagger(el); });
    within(root, '[data-count]').forEach(function (el) { if (markInit(el, 'count')) initCount(el); });
    within(root, '[data-parallax]').forEach(function (el) { if (markInit(el, 'parallax')) initParallax(el); });
    if (hasST) ST.refresh();
  }
  Core.initReveals = initReveals;

  /* ======================================================================
     Custom cursor
     ====================================================================== */
  (function cursor() {
    var c = document.querySelector('.cursor');
    if (!c || noHover) return;
    var dot = c.querySelector('.cursor__dot');
    var ring = c.querySelector('.cursor__ring');
    html.classList.add('has-cursor');
    c.classList.add('is-hidden');
    var mx = -100, my = -100, rx = -100, ry = -100, dx = -100, dy = -100;
    var started = false;
    var ringLerp = reduced ? 1 : 0.16;
    var dotLerp = reduced ? 1 : 0.6;

    document.addEventListener('pointermove', function (e) {
      if (e.pointerType && e.pointerType !== 'mouse') return;
      mx = e.clientX; my = e.clientY;
      if (!started) { started = true; rx = dx = mx; ry = dy = my; }
      c.classList.remove('is-hidden');
    }, { passive: true });
    document.addEventListener('pointerover', function (e) {
      var t = e.target && e.target.closest ? e.target : null;
      if (!t) return;
      c.classList.toggle('cursor--view', !!t.closest('[data-cursor="view"]'));
      c.classList.toggle('cursor--hover', !t.closest('[data-cursor="view"]') && !!t.closest('a,button,[data-cursor="hover"],input,textarea,select,label'));
      c.classList.toggle('cursor--light', !!t.closest('.section--paper,.menu,.intro,[data-cursor-theme="light"]'));
    });
    document.addEventListener('pointerdown', function () { c.classList.add('cursor--down'); });
    document.addEventListener('pointerup', function () { c.classList.remove('cursor--down'); });
    document.documentElement.addEventListener('mouseleave', function () { c.classList.add('is-hidden'); });
    document.documentElement.addEventListener('mouseenter', function () { if (started) c.classList.remove('is-hidden'); });

    function loop() {
      dx += (mx - dx) * dotLerp; dy += (my - dy) * dotLerp;
      rx += (mx - rx) * ringLerp; ry += (my - ry) * ringLerp;
      if (dot) dot.style.transform = 'translate3d(' + dx.toFixed(2) + 'px,' + dy.toFixed(2) + 'px,0)';
      if (ring) ring.style.transform = 'translate3d(' + rx.toFixed(2) + 'px,' + ry.toFixed(2) + 'px,0)';
      win.requestAnimationFrame(loop);
    }
    win.requestAnimationFrame(loop);
  })();

  /* ======================================================================
     Nav: scrolled / hide on down / show on up; burger + menu
     ====================================================================== */
  var nav = document.querySelector('.nav');
  var menu = document.querySelector('.menu');
  var burger = document.querySelector('.nav__burger');
  var menuOpen = false;
  var lastY = scrollY();

  function onScroll() {
    var y = scrollY();
    var d = y - lastY;
    if (Math.abs(d) > 0.5) scrollDir = d > 0 ? 1 : -1;
    if (nav && !menuOpen) {
      nav.classList.toggle('nav--scrolled', y > 40);
      if (d > 4 && y > 160) nav.classList.add('nav--hidden');
      else if (d < -4 || y <= 160) nav.classList.remove('nav--hidden');
    }
    lastY = y;
  }
  if (nav) nav.addEventListener('focusin', function () { nav.classList.remove('nav--hidden'); });
  if (lenis) lenis.on('scroll', onScroll);
  else win.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function setMenu(open) {
    if (!menu || open === menuOpen) return;
    menuOpen = open;
    menu.classList.toggle('menu--open', open);
    html.classList.toggle('menu-open', open);
    menu.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (burger) {
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
    if (open) {
      if (nav) nav.classList.remove('nav--hidden');
      stopScroll();
      var first = menu.querySelector('a,button');
      if (first) setTimeout(function () { try { first.focus({ preventScroll: true }); } catch (e) { first.focus(); } }, 350);
    } else {
      startScroll();
      if (burger && menu.contains(document.activeElement)) burger.focus();
    }
  }
  Core.openMenu = function () { setMenu(true); };
  Core.closeMenu = function () { setMenu(false); };

  if (menu) {
    if (!menu.id) menu.id = 'site-menu';
    menu.setAttribute('aria-hidden', 'true');
    if (lenis) menu.setAttribute('data-lenis-prevent', '');
  }
  if (burger) {
    burger.setAttribute('aria-expanded', 'false');
    if (menu) burger.setAttribute('aria-controls', menu.id);
    if (!burger.getAttribute('aria-label')) burger.setAttribute('aria-label', 'Open menu');
    burger.addEventListener('click', function () { setMenu(!menuOpen); });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menuOpen) setMenu(false);
    // trap focus inside menu (burger counts as inside)
    if (e.key === 'Tab' && menuOpen && menu) {
      var f = $$('a,button', menu);
      if (burger) f.unshift(burger);
      if (!f.length) return;
      var i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  });

  /* ======================================================================
     Link handling: anchors (smooth scroll) + page transitions
     ====================================================================== */
  var panel = document.querySelector('.transition');
  var leaving = false;

  function samePage(url) {
    return url.protocol === location.protocol && url.host === location.host &&
      url.pathname.replace(/index\.html$/, '') === location.pathname.replace(/index\.html$/, '') &&
      url.search === location.search;
  }

  function navigate(href) {
    if (leaving) return;
    if (reduced || !panel || !hasGsap) { location.href = href; return; }
    leaving = true;
    ss('set', 'pt', '1');
    stopScroll();
    panel.classList.add('is-active');
    gsap.fromTo(panel, { clipPath: 'inset(100% 0% 0% 0%)' }, {
      clipPath: 'inset(0% 0% 0% 0%)', duration: 0.75, ease: 'power4.inOut',
      onComplete: function () { location.href = href; }
    });
    // safety: navigate even if the tween stalls (background tab)
    setTimeout(function () { location.href = href; }, 1400);
  }
  Core.navigate = navigate;

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var raw = a.getAttribute('href');
    if (!raw || raw.indexOf('mailto:') === 0 || raw.indexOf('tel:') === 0 || raw.indexOf('javascript:') === 0) return;
    var inMenu = menu && menu.contains(a);

    var url;
    try { url = new URL(a.href, location.href); } catch (err) { return; }

    // same-page anchor
    if (url.hash && samePage(url)) {
      var id = decodeURIComponent(url.hash.slice(1));
      var target = id ? document.getElementById(id) : null;
      if (url.hash === '#' || url.hash === '#top') target = 0;
      if (target == null) return;
      e.preventDefault();
      if (inMenu) setMenu(false);
      setTimeout(function () { scrollTo(target === 0 ? 0 : target, { offset: target === 0 ? 0 : undefined }); }, inMenu ? 450 : 0);
      if (history.replaceState && url.hash !== '#') history.replaceState(null, '', url.hash);
      return;
    }

    if (a.target && a.target !== '_self') { if (inMenu) setMenu(false); return; }
    if (a.hasAttribute('download') || a.hasAttribute('data-no-transition')) return;
    if (url.protocol !== location.protocol || url.host !== location.host) return;
    if (/\.pdf$/i.test(url.pathname)) return;
    if (!/(\.html?$|\/$)/i.test(url.pathname)) return;

    e.preventDefault();
    if (inMenu) { menu.classList.remove('menu--open'); menuOpen = false; html.classList.remove('menu-open'); }
    navigate(url.href);
  });

  /* ======================================================================
     Boot sequence: transition-in / intro / ready
     ====================================================================== */
  function hashOnLoad() {
    if (!location.hash || location.hash.length < 2) return;
    var t = null;
    try { t = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch (e) { t = null; }
    if (!t) return;
    // wait a frame so splits/layout settle, then jump
    win.requestAnimationFrame(function () { scrollTo(t, { immediate: true }); if (hasST) ST.refresh(); });
  }

  function transitionIn(cb) {
    if (!panel || !html.classList.contains('pt-in') || !hasGsap) {
      html.classList.remove('pt-in');
      cb();
      return;
    }
    gsap.fromTo(panel, { clipPath: 'inset(0% 0% 0% 0%)' }, {
      clipPath: 'inset(0% 0% 100% 0%)', duration: 0.9, delay: 0.1, ease: 'power4.inOut',
      onComplete: function () {
        html.classList.remove('pt-in');
        gsap.set(panel, { clearProps: 'clipPath' });
      }
    });
    setTimeout(cb, 450);
  }

  function runIntro(cb) {
    var intro = document.querySelector('.intro');
    if (!intro) { cb(); return; }
    if (reduced || !hasGsap || ss('get', 'introSeen') || arrivingFromTransition) {
      intro.parentNode.removeChild(intro);
      cb();
      return;
    }
    stopScroll();
    win.scrollTo(0, 0);
    var counter = intro.querySelector('[data-intro-counter], .intro__counter');
    var bar = intro.querySelector('.intro__bar');
    var obj = { v: 0 };
    var tl = gsap.timeline();
    tl.to(obj, {
      v: 100, duration: 2.1, ease: 'power2.inOut',
      onUpdate: function () { if (counter) counter.textContent = Math.round(obj.v); }
    }, 0);
    if (bar) tl.to(bar, { scaleX: 1, duration: 2.1, ease: 'power2.inOut' }, 0);
    tl.add(function () {}, '+=0.15');
    var finished = false;
    var fonts = fontsReady();
    tl.eventCallback('onComplete', function () {
      fonts.then(function () {
        if (finished) return;
        finished = true;
        ss('set', 'introSeen', '1');
        gsap.to(intro, {
          clipPath: 'inset(0% 0% 100% 0%)', duration: 1.1, ease: 'power4.inOut',
          onComplete: function () {
            if (intro.parentNode) intro.parentNode.removeChild(intro);
            startScroll();
          }
        });
        setTimeout(cb, 550);
      });
    });
  }

  /* ======================================================================
     Extras: giant footer wordmark + floating "Let's talk" pill
     ====================================================================== */
  function initExtras() {
    var footer = document.querySelector('.footer');
    if (footer && !footer.querySelector('.footer__wordmark')) {
      var wm = document.createElement('div');
      wm.className = 'footer__wordmark';
      wm.setAttribute('aria-hidden', 'true');
      wm.innerHTML = '<svg viewBox="0 0 1000 205" preserveAspectRatio="none"><text x="0" y="200" textLength="1000" lengthAdjust="spacingAndGlyphs">SUJAL</text></svg>';
      footer.appendChild(wm);
      if (hasGsap && hasST && !reduced) {
        gsap.fromTo(wm.firstChild, { yPercent: 55 }, {
          yPercent: 0, ease: 'none',
          scrollTrigger: { trigger: wm, start: 'top bottom', end: 'bottom bottom', scrub: 0.6 }
        });
      }
    }
    if (!document.querySelector('.talk-pill')) {
      var pill = document.createElement('a');
      pill.className = 'talk-pill';
      pill.href = 'https://wa.me/919359742537?text=' + encodeURIComponent('Hi Sujal, I saw your portfolio and would like to talk about a project.');
      pill.target = '_blank'; pill.rel = 'noopener';
      pill.setAttribute('aria-label', "Let's talk on WhatsApp");
      pill.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"/></svg><span>Let’s talk</span>';
      document.body.appendChild(pill);
      var onScroll = function () { pill.classList.toggle('is-shown', (win.scrollY || 0) > 500); };
      win.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initExtras);
  else initExtras();

  function boot() {
    fontsReady().then(function () {
      transitionIn(function () {
        runIntro(function () {
          fireReady();
          hashOnLoad();
        });
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  // clocks / marquees / magnetic can start immediately (they don't reveal content)
  function earlyInit() { initReveals(document); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', earlyInit);
  else earlyInit();

  win.addEventListener('load', function () { if (hasST) ST.refresh(); });

  // bfcache restore: reset transition panel & state
  win.addEventListener('pageshow', function (e) {
    if (!e.persisted) return;
    leaving = false;
    ss('del', 'pt');
    html.classList.remove('pt-in');
    if (panel) {
      panel.classList.remove('is-active');
      if (hasGsap) { gsap.killTweensOf(panel); gsap.set(panel, { clearProps: 'clipPath' }); }
      else panel.style.clipPath = '';
    }
    if (menuOpen) setMenu(false);
    startScroll();
  });
})();
