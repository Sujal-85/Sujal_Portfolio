/* ==========================================================================
   home.js — Home page behaviour
   Hero intro · rotating role · selected-work index + floating preview ·
   services accordion · testimonials slider · contact form (EmailJS)
   Depends (softly) on: gsap, ScrollTrigger, window.Core, window.PROJECTS,
   window.PROFILE. Every module degrades gracefully if missing.
   ========================================================================== */
(function () {
  'use strict';

  var doc = document;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasGsap = typeof window.gsap !== 'undefined';
  var EASE = 'expo.out';

  function $(sel, ctx) { return (ctx || doc).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); }
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function safe(name, fn) {
    try { fn(); } catch (err) { if (window.console) console.error('[home] ' + name + ' failed', err); }
  }
  function coreRefresh() { if (window.Core && typeof Core.refresh === 'function') Core.refresh(); }
  function coreReveals(el) { if (window.Core && typeof Core.initReveals === 'function') Core.initReveals(el); }

  /* ------------------------------------------------------------------------
     1. Hero intro — waits for core:ready (after intro curtain), 2.5s fallback
     ------------------------------------------------------------------------ */
  function initHero() {
    var hero = $('.hero');
    if (!hero) return;
    var started = false;
    function play() {
      if (started) return;
      started = true;
      hero.classList.add('is-in');
      startRoles();
    }
    if (reduceMotion) { play(); return; }
    doc.addEventListener('core:ready', play, { once: true });
    if (window.Core && typeof Core.onReady === 'function') {
      // core is present: it fires core:ready after the intro curtain (≈3s on
      // first visit) — keep a generous safety net in case something stalls.
      Core.onReady(play);
      setTimeout(play, 6000);
    } else {
      setTimeout(play, 2500);
    }
  }

  /* ------------------------------------------------------------------------
     2. Rotating role word — vertical slot
     ------------------------------------------------------------------------ */
  var rolesStarted = false;
  function startRoles() {
    if (rolesStarted) return;
    rolesStarted = true;
    var track = $('.roles__track');
    if (!track) return;
    var items = $$('.roles__item', track);
    var count = items.length - 1; // last item is a duplicate of the first
    if (count < 2) return;
    var i = 0;
    var roles = $('.roles');

    function sizeBox() {
      // width follows the current word so the line never jumps awkwardly
      var w = items[i % count].offsetWidth;
      if (roles && w) roles.style.width = w + 'px';
    }
    sizeBox();
    window.addEventListener('resize', sizeBox);

    setInterval(function () {
      if (doc.hidden) return;
      i += 1;
      track.classList.remove('no-anim');
      track.style.transform = 'translateY(' + (-i * 100 / items.length) + '%)';
      if (roles) roles.style.width = items[i].offsetWidth + 'px';
      if (i === count) {
        setTimeout(function () {
          track.classList.add('no-anim');
          i = 0;
          track.style.transform = 'translateY(0)';
        }, reduceMotion ? 0 : 900);
      }
    }, 2600);
  }

  /* ------------------------------------------------------------------------
     3. Selected-work index
     ------------------------------------------------------------------------ */
  var STATUS_LABEL = { live: 'Live', building: 'Building', concept: 'Concept', archived: 'Archived' };
  function statusText(s) { return STATUS_LABEL[s] || (s ? s.charAt(0).toUpperCase() + s.slice(1) : ''); }

  function coverHTML(p, idx) {
    var num = pad(idx + 1);
    if (p.cover) {
      return '<div class="cover cover--img">' +
        '<img src="' + esc(p.cover) + '" alt="' + esc(p.name) + ' cover" loading="lazy" decoding="async" width="1200" height="900">' +
        '</div>';
    }
    var fg = p.textOnColor || '#F2EFE9';
    return '<div class="cover cover--type" style="background-color:' + esc(p.color || '#161616') + ';color:' + esc(fg) + '">' +
      '<span class="cover__top"><span>' + num + '</span><span>' + esc(p.kind || '') + '</span></span>' +
      '<span class="cover__device" aria-hidden="true"><span></span></span>' +
      '<span class="cover__name">' + esc(p.name) + '</span>' +
      '<span class="cover__bottom"><span>' + esc(p.year || '') + '</span><span>' + esc(statusText(p.status)) + '</span></span>' +
      '</div>';
  }

  function featuredProjects() {
    var all = Array.isArray(window.PROJECTS) ? window.PROJECTS.slice() : [];
    var list = all.filter(function (p) { return p && p.featured; });
    if (!list.length) list = all.slice(0, 8);
    list.sort(function (a, b) { return (a.order || 99) - (b.order || 99); });
    return list;
  }

  function initWork() {
    var list = $('#work-list');
    if (!list) return;
    var all = Array.isArray(window.PROJECTS) ? window.PROJECTS : [];
    var countEl = $('.work__count');
    if (countEl && all.length) countEl.textContent = '(' + all.length + ')';

    var projects = featuredProjects();
    if (!projects.length) {
      list.innerHTML = '<li class="work__empty"><a class="link-line" href="projects.html">Browse all projects →</a></li>';
      return;
    }

    list.innerHTML = projects.map(function (p, i) {
      var meta = p.client && p.kind !== 'Own product' ? p.kind + ' · ' + p.client : (p.kind || '');
      var status = p.status || 'live';
      return '<li class="work-row" data-index="' + i + '">' +
        '<a class="work-row__link" href="project.html?p=' + encodeURIComponent(p.slug) + '" data-cursor="view">' +
          '<span class="work-row__media" aria-hidden="true">' + coverHTML(p, i) + '</span>' +
          '<span class="work-row__idx mono">' + pad(i + 1) + '</span>' +
          '<span class="work-row__name">' + esc(p.name) + '</span>' +
          '<span class="work-row__kind mono">' + esc(meta) + '</span>' +
          '<span class="work-row__status"><span class="status status--' + esc(status) + '" title="' + esc(p.statusLabel || '') + '">' + esc(statusText(status)) + '</span></span>' +
          '<span class="work-row__year mono">' + esc(p.year || '') + '</span>' +
          '<span class="work-row__arrow" aria-hidden="true">→</span>' +
        '</a></li>';
    }).join('');

    initPreview(list, projects);
    coreReveals(list);
    coreRefresh();
  }

  function initPreview(list, projects) {
    var preview = $('.preview');
    var track = preview && $('.preview__track', preview);
    if (!preview || !track || !hasGsap) return;

    var mq = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 900px)');
    track.innerHTML = projects.map(function (p, i) {
      return '<div class="preview__item">' + coverHTML(p, i) + '</div>';
    }).join('');

    var inner = $('.preview__inner', preview);
    gsap.set(preview, { xPercent: -50, yPercent: -50, x: window.innerWidth / 2, y: window.innerHeight / 2 });
    var dur = reduceMotion ? 0.01 : 0.7;
    var xTo = gsap.quickTo(preview, 'x', { duration: dur, ease: 'power3' });
    var yTo = gsap.quickTo(preview, 'y', { duration: dur, ease: 'power3' });
    var visible = false;
    var current = -1;

    function onMove(e) { xTo(e.clientX); yTo(e.clientY); }

    function show() {
      if (visible) return;
      visible = true;
      preview.classList.add('is-visible');
      gsap.killTweensOf(inner);
      gsap.fromTo(inner,
        { clipPath: 'inset(100% 0% 0% 0%)', scale: 0.85 },
        { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: reduceMotion ? 0 : 0.7, ease: EASE });
    }
    function hide() {
      if (!visible) return;
      visible = false;
      gsap.killTweensOf(inner);
      gsap.to(inner, {
        clipPath: 'inset(0% 0% 100% 0%)', scale: 0.9, duration: reduceMotion ? 0 : 0.5, ease: EASE,
        onComplete: function () { if (!visible) preview.classList.remove('is-visible'); }
      });
    }
    function setActive(i) {
      if (i === current) return;
      var h = inner.offsetHeight;
      if (current === -1 || !visible) gsap.set(track, { y: -i * h });
      else gsap.to(track, { y: -i * h, duration: reduceMotion ? 0 : 0.75, ease: EASE });
      current = i;
    }

    list.addEventListener('mousemove', function (e) { if (mq.matches) onMove(e); });
    list.addEventListener('mouseleave', function () { hide(); });
    $$('.work-row', list).forEach(function (row) {
      row.addEventListener('mouseenter', function (e) {
        if (!mq.matches) return;
        onMove(e);
        setActive(+row.getAttribute('data-index'));
        show();
      });
    });
    window.addEventListener('scroll', function () { if (visible && !list.matches(':hover')) hide(); }, { passive: true });
    if (mq.addEventListener) mq.addEventListener('change', function () { if (!mq.matches) hide(); });
    window.addEventListener('resize', function () {
      if (current > -1) gsap.set(track, { y: -current * inner.offsetHeight });
    });
  }

  /* ------------------------------------------------------------------------
     4. Services accordion (CSS grid-template-rows 0fr → 1fr)
     ------------------------------------------------------------------------ */
  function initAccordion() {
    var items = $$('.acc__item');
    if (!items.length) return;
    var refreshTimer;
    function setOpen(item, open) {
      var btn = $('.acc__btn', item);
      item.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    items.forEach(function (item) {
      setOpen(item, false);
      $('.acc__btn', item).addEventListener('click', function () {
        var open = !item.classList.contains('is-open');
        items.forEach(function (other) { if (other !== item) setOpen(other, false); });
        setOpen(item, open);
        clearTimeout(refreshTimer);
        refreshTimer = setTimeout(coreRefresh, 800);
      });
    });
    var acc = $('.acc');
    if (acc) acc.classList.add('is-ready');
  }

  /* ------------------------------------------------------------------------
     5. Testimonials slider
     ------------------------------------------------------------------------ */
  function normaliseTestimonials() {
    var src = window.PROFILE && Array.isArray(window.PROFILE.testimonials) ? window.PROFILE.testimonials : null;
    if (!src || !src.length) return null;
    return src.map(function (t) {
      return {
        quote: t.quote || t.text || '',
        name: t.name || '',
        role: t.role || t.company || t.position || t.org || '',
        photo: t.photo || t.image || t.img || t.avatar || '',
        logo: !!t.logo
      };
    }).filter(function (t) { return t.quote; });
  }

  function splitLines(el) {
    if (!el.getAttribute('data-text')) el.setAttribute('data-text', el.textContent.trim());
    var text = el.getAttribute('data-text');
    var words = text.split(/\s+/);
    el.innerHTML = words.map(function (w) { return '<span class="q-w">' + esc(w) + '</span>'; }).join(' ');
    var lines = [];
    var top = null;
    $$('.q-w', el).forEach(function (w) {
      if (top === null || Math.abs(w.offsetTop - top) > 4) { lines.push([]); top = w.offsetTop; }
      lines[lines.length - 1].push(w.textContent);
    });
    el.innerHTML = lines.map(function (l) {
      return '<span class="q-line"><span class="q-line__in">' + l.map(esc).join(' ') + '</span></span>';
    }).join('');
    return $$('.q-line__in', el);
  }

  function initQuotes() {
    var section = $('#testimonials');
    var listEl = $('#quotes-list');
    if (!section || !listEl) return;

    var data = normaliseTestimonials();
    if (data) {
      listEl.innerHTML = data.map(function (t) {
        var photo = t.photo
          ? '<img class="quote__photo' + (t.logo ? ' quote__photo--logo' : '') + '" src="' + esc(t.photo) + '" alt="' + esc(t.logo ? t.name + ' logo' : t.name) + '" width="72" height="72" loading="lazy">'
          : '<span class="quote__photo quote__photo--empty" aria-hidden="true">' + esc((t.name || '?').charAt(0)) + '</span>';
        return '<li class="quote"><blockquote class="quote__text">“' + esc(t.quote.replace(/^[“"]|[”"]$/g, '')) + '”</blockquote>' +
          '<div class="quote__by">' + photo + '<span><strong>' + esc(t.name) + '</strong><span class="mono muted">' + esc(t.role) + '</span></span></div></li>';
      }).join('');
    }

    var slides = $$('.quote', listEl);
    var total = slides.length;
    var curEl = $('.quotes__current', section);
    var totEl = $('.quotes__total', section);
    var labelCounter = $('.quotes__counter', section);
    var bar = $('.quotes__progress > span', section);
    if (totEl) totEl.textContent = pad(total);
    section.classList.add('is-slider');
    listEl.setAttribute('aria-live', 'off');

    var index = 0;
    var busy = false;
    var paused = false;
    var inView = false;
    var auto = null;

    slides.forEach(function (s, i) {
      s.setAttribute('role', 'group');
      s.setAttribute('aria-roledescription', 'slide');
      s.setAttribute('aria-label', (i + 1) + ' of ' + total);
      s.classList.toggle('is-active', i === 0);
      s.setAttribute('aria-hidden', i === 0 ? 'false' : 'true');
    });

    function updateCounter() {
      var label = pad(index + 1) + ' / ' + pad(total);
      if (curEl) curEl.textContent = pad(index + 1);
      if (labelCounter) labelCounter.textContent = label;
    }

    function resplitAll() { slides.forEach(function (s) { splitLines($('.quote__text', s)); }); }
    resplitAll();
    // Re-measure once web fonts finish loading, or lines break at the wrong words
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(resplitAll);
    var rw;
    window.addEventListener('resize', function () {
      clearTimeout(rw);
      rw = setTimeout(resplitAll, 150);
    });

    function go(next) {
      if (busy || total < 2) return;
      next = (next + total) % total;
      if (next === index) return;
      var from = slides[index];
      var to = slides[next];
      index = next;
      updateCounter();

      if (!hasGsap || reduceMotion) {
        from.classList.remove('is-active'); from.setAttribute('aria-hidden', 'true');
        to.classList.add('is-active'); to.setAttribute('aria-hidden', 'false');
        restartAuto();
        return;
      }
      busy = true;
      var outLines = $$('.q-line__in', from);
      var inLines = splitLines($('.quote__text', to));
      var outBy = $('.quote__by', from);
      var inBy = $('.quote__by', to);
      gsap.set(inLines, { yPercent: 110 });
      gsap.set(inBy, { autoAlpha: 0, y: 12 });
      var tl = gsap.timeline({
        defaults: { ease: EASE },
        onComplete: function () {
          busy = false;
          gsap.set([outLines, outBy], { clearProps: 'all' });
        }
      });
      tl.to(outLines, { yPercent: -110, duration: 0.6, stagger: 0.04, ease: 'power3.in' })
        .to(outBy, { autoAlpha: 0, y: -8, duration: 0.4 }, 0)
        .add(function () {
          from.classList.remove('is-active'); from.setAttribute('aria-hidden', 'true');
          to.classList.add('is-active'); to.setAttribute('aria-hidden', 'false');
        })
        .to(inLines, { yPercent: 0, duration: 1, stagger: 0.08 })
        .to(inBy, { autoAlpha: 1, y: 0, duration: 0.8 }, '-=0.8');
      restartAuto();
    }

    // Auto-advance every 7s, paused on hover / focus / off-screen
    function restartAuto() {
      if (reduceMotion) return;
      if (auto) auto.kill ? auto.kill() : clearTimeout(auto);
      if (hasGsap && bar) {
        auto = gsap.fromTo(bar, { scaleX: 0 }, {
          scaleX: 1, duration: 7, ease: 'none',
          onComplete: function () { go(index + 1); }
        });
        if (paused || !inView) auto.pause();
      } else {
        auto = setTimeout(function () { if (!paused && inView) go(index + 1); else restartAuto(); }, 7000);
      }
    }
    function syncAuto() {
      if (!auto || !auto.pause) return;
      if (paused || !inView) auto.pause(); else auto.resume();
    }

    var stage = $('#quotes-stage');
    stage.addEventListener('mouseenter', function () { paused = true; syncAuto(); });
    stage.addEventListener('mouseleave', function () { paused = false; syncAuto(); });
    stage.addEventListener('focusin', function () { paused = true; syncAuto(); });
    stage.addEventListener('focusout', function (e) {
      if (!stage.contains(e.relatedTarget)) { paused = false; syncAuto(); }
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
        syncAuto();
      }, { threshold: 0.25 }).observe(stage);
    } else { inView = true; }

    $$('[data-quote]', section).forEach(function (btn) {
      btn.addEventListener('click', function () {
        go(index + (btn.getAttribute('data-quote') === 'next' ? 1 : -1));
      });
    });
    stage.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
    });

    updateCounter();
    restartAuto();
    coreRefresh();
  }

  /* ------------------------------------------------------------------------
     6. Contact form — EmailJS (same keys & params as v1)
     ------------------------------------------------------------------------ */
  function initContact() {
    var form = $('#contactForm');
    if (!form) return;
    var btn = $('#submitBtn');
    var label = $('.form__btn-label', btn);
    var status = $('#formStatus');
    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    var endpoint = form.getAttribute('data-endpoint') || '';
    var openedAt = Date.now();
    var FALLBACK = 'Email me directly at <a href="mailto:khedekarsujay720@gmail.com">khedekarsujay720@gmail.com</a>.';

    function setStatus(type, html) {
      status.className = 'form__status mono' + (type ? ' is-' + type : '');
      status.innerHTML = html;
    }

    $$('.field__input', form).forEach(function (input) {
      input.addEventListener('input', function () { input.closest('.field').classList.remove('is-invalid'); });
    });

    form.addEventListener('submit', async function (e) {
      e.preventDefault();

      // Lightweight validation
      var firstBad = null;
      $$('.field__input', form).forEach(function (input) {
        var v = input.value.trim();
        var bad = !v || (input.type === 'email' && !EMAIL_RE.test(v));
        input.closest('.field').classList.toggle('is-invalid', bad);
        input.setAttribute('aria-invalid', bad ? 'true' : 'false');
        if (bad && !firstBad) firstBad = input;
      });
      if (firstBad) {
        setStatus('error', 'Please fill in every field with a valid email.');
        firstBad.focus();
        return;
      }

      if (!endpoint) {
        setStatus('error', 'The form is offline right now. ' + FALLBACK);
        return;
      }

      var original = label.textContent;
      label.textContent = 'Sending…';
      btn.disabled = true;
      form.classList.add('is-sending');
      setStatus('', '');

      var payload = {
        name: doc.getElementById('name').value,
        email: doc.getElementById('email').value,
        subject: doc.getElementById('subject').value,
        message: doc.getElementById('message').value,
        company: (doc.getElementById('company') || {}).value || '',
        ts: openedAt
      };

      var ctrl = 'AbortController' in window ? new AbortController() : null;
      var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 20000) : null;
      try {
        var res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
          signal: ctrl ? ctrl.signal : undefined
        });
        var data = {};
        try { data = await res.json(); } catch (_) { /* non-JSON reply */ }
        if (!res.ok || !data.success) {
          var err = new Error(data.message || ('HTTP ' + res.status));
          err.userMessage = res.status === 400 || res.status === 429 ? data.message : '';
          throw err;
        }
        setStatus('success', 'Message sent — thank you. I’ll reply within a day.');
        form.reset();
        openedAt = Date.now();
      } catch (error) {
        console.error('Contact form error:', error);
        setStatus('error', (error.userMessage ? error.userMessage + ' ' : 'Couldn’t send that. ') + FALLBACK);
      } finally {
        if (timer) clearTimeout(timer);
        label.textContent = original;
        btn.disabled = false;
        form.classList.remove('is-sending');
      }
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  /* About statement: words light up one by one as you scroll (scrubbed) */
  function initAboutFill() {
    var el = $('[data-fill]');
    if (!el) return;
    // Wrap every word, keeping <em> highlights
    function wrap(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (n) {
        if (n.nodeType === 3) {
          var frag = doc.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(doc.createTextNode(part)); return; }
            var w = doc.createElement('span'); w.className = 'fw'; w.textContent = part; frag.appendChild(w);
          });
          node.replaceChild(frag, n);
        } else if (n.nodeType === 1) wrap(n);
      });
    }
    wrap(el);
    if (reduceMotion || !hasGsap || typeof window.ScrollTrigger === 'undefined') { el.classList.add('is-filled'); return; }
    gsap.fromTo($$('.fw', el), { opacity: 0.18 }, {
      opacity: 1, ease: 'none', stagger: 0.1,
      scrollTrigger: { trigger: el, start: 'top 85%', end: 'bottom 50%', scrub: 0.5 }
    });
  }

  /* Project reel: tilted screenshot cards that drift sideways (Zoomcar-style) */
  function initReel() {
    var section = $('#reel');
    var track = section && $('.reel__track', section);
    if (!track) return;
    var all = Array.isArray(window.PROJECTS) ? window.PROJECTS : [];
    var list = all.filter(function (p) { return p && p.cover && p.featured; });
    if (!list.length) { section.remove(); return; }
    track.innerHTML = list.map(function (p, i) {
      return '<a class="rcard" style="--r:' + ([-5, 4, -3, 6, -6, 3, -4, 5][i % 8]) + 'deg" href="project.html?p=' + encodeURIComponent(p.slug) + '" data-cursor="view">' +
        '<img class="rcard__img" src="' + esc(p.cover) + '" alt="' + esc(p.name) + ' preview" loading="lazy" decoding="async">' +
        '<span class="rcard__label">' + (p.logo ? '<img src="' + esc(p.logo) + '" alt="" width="22" height="22">' : '') + esc(p.name) + '</span></a>';
    }).join('');
    track.setAttribute('data-marquee', '');
    track.setAttribute('data-speed', '42');
    if (window.Core && typeof Core.initReveals === 'function') Core.initReveals(section);
  }

  /* Service tags: show the tool's logo next to its name */
  function initTagIcons() {
    if (!window.techIcon) return;
    $$('.acc__tags .tag').forEach(function (t) {
      if (t.querySelector('img')) return;
      var ic = window.techIcon(t.textContent);
      if (!ic) return;
      var img = doc.createElement('img');
      var label = t.textContent.trim();
      img.src = ic; img.alt = label; img.width = 32; img.height = 32; img.className = 'tag__icon';
      t.textContent = '';
      t.appendChild(img);
      t.title = label;
      t.classList.add('tag--icon');
    });
  }

  function boot() {
    safe('reel', initReel);
    safe('tags', initTagIcons);
    safe('about', initAboutFill);
    safe('hero', initHero);
    safe('work', initWork);
    safe('accordion', initAccordion);
    safe('quotes', initQuotes);
    safe('contact', initContact);
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
