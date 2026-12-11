/* Habitaciones Fundadores · interacción del sitio (sin dependencias). */
(() => {
  'use strict';
  const D = document;
  const root = D.documentElement;
  const dataEl = D.getElementById('site-data');
  const S = dataEl ? JSON.parse(dataEl.textContent) : { t: {}, cfg: {}, urls: {} };
  const t = S.t || {};
  const cfg = S.cfg || {};
  const $ = (s, c = D) => c.querySelector(s);
  const $$ = (s, c = D) => [...c.querySelectorAll(s)];
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* sin almacenamiento */ } },
  };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fmt = (s, v) => String(s ?? '').replace(/\{(\w+)\}/g, (m, k) => (v[k] !== undefined ? v[k] : m));
  const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  // El logo se dibuja cuando la página ya está pintada (no mientras carga)
  requestAnimationFrame(() => requestAnimationFrame(() => D.documentElement.classList.add('mark-go')));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const icon = (id) => `<svg class="ico" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const scrollToId = (id) => D.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });

  /* ---------- Cabecera ---------- */
  const header = $('[data-header]');
  const toTop = $('[data-to-top]');
  let ticking = false;
  const onScroll = () => {
    header?.classList.toggle('is-scrolled', scrollY > 24);
    toTop?.classList.toggle('is-visible', scrollY > 900);
    ticking = false;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  const menuBtn = $('[data-menu-btn]');
  const mobileNav = $('#mobile-nav');
  const setMenu = (open) => {
    if (!menuBtn || !mobileNav) return;
    menuBtn.setAttribute('aria-expanded', String(open));
    header.classList.toggle('menu-open', open);
    D.body.classList.toggle('no-scroll', open);
    if (open) { mobileNav.hidden = false; requestAnimationFrame(() => mobileNav.classList.add('is-open')); }
    else { mobileNav.classList.remove('is-open'); setTimeout(() => { if (!mobileNav.classList.contains('is-open')) mobileNav.hidden = true; }, 350); }
  };
  menuBtn?.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
  mobileNav?.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  D.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menuBtn?.getAttribute('aria-expanded') === 'true') setMenu(false); });

  $$('[data-lang-menu]').forEach((menu) => {
    const btn = $('button', menu);
    const list = $('.lang-list', menu);
    const close = () => { btn.setAttribute('aria-expanded', 'false'); list.hidden = true; };
    btn.addEventListener('click', (e) => { e.stopPropagation(); const open = list.hidden; list.hidden = !open; btn.setAttribute('aria-expanded', String(open)); });
    D.addEventListener('click', (e) => { if (!menu.contains(e.target)) close(); });
    D.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  });
  D.addEventListener('click', (e) => { const a = e.target.closest('[data-set-lang]'); if (a) store.set('fundadores-lang', a.dataset.setLang); });

  const navLinks = $$('.main-nav a[href*="#"]').filter((a) => a.pathname === location.pathname);
  if (navLinks.length && 'IntersectionObserver' in window) {
    const map = new Map();
    navLinks.forEach((a) => { const sec = a.hash && D.getElementById(a.hash.slice(1)); if (sec) map.set(sec, a); });
    const io = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { navLinks.forEach((l) => l.classList.remove('is-active')); map.get(en.target)?.classList.add('is-active'); } }), { rootMargin: '-45% 0px -50% 0px' });
    map.forEach((_, sec) => io.observe(sec));
  }

  /* ---------- Tema claro / oscuro con transición circular ---------- */
  $$('[data-theme-toggle]').forEach((btn) => btn.addEventListener('click', (e) => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    const apply = () => { root.dataset.theme = next; store.set('fundadores-theme', next); };
    if (!D.startViewTransition || reduce) return apply();
    const x = e.clientX || innerWidth - 60;
    const y = e.clientY || 40;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    D.startViewTransition(apply).ready.then(() => {
      root.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] }, { duration: 650, easing: 'cubic-bezier(.22,.8,.24,1)', pseudoElement: '::view-transition-new(root)' });
    }).catch(() => {});
  }));
  matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', (e) => { if (!store.get('fundadores-theme')) root.dataset.theme = e.matches ? 'dark' : 'light'; });

  /* ---------- Aparición al hacer scroll ---------- */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else reveals.forEach((el) => el.classList.add('is-in'));

  /* ---------- Carrusel del hero ---------- */
  const slides = $$('.hero-slide');
  const dots = $$('[data-dots] span');
  if (slides.length > 1 && !reduce) {
    let i = 0;
    const show = (n) => { slides[i].classList.remove('is-active'); dots[i]?.classList.remove('is-active'); i = n; slides[i].classList.add('is-active'); dots[i]?.classList.add('is-active'); };
    let timer = setInterval(() => show((i + 1) % slides.length), 7000);
    D.addEventListener('visibilitychange', () => { clearInterval(timer); if (!D.hidden) timer = setInterval(() => show((i + 1) % slides.length), 7000); });
  }

  /* ---------- Avisos ---------- */
  const toastBox = $('[data-toasts]');
  function toast(text, actions = [], { timeout = 0, lang } = {}) {
    if (!toastBox) return null;
    const el = D.createElement('div');
    el.className = 'toast';
    el.setAttribute('role', 'status');
    if (lang) el.lang = lang;
    el.innerHTML = `<p>${text}</p>${actions.length ? '<div class="toast-actions"></div>' : ''}`;
    const close = () => { el.classList.add('is-out'); setTimeout(() => el.remove(), 360); };
    actions.forEach((a) => {
      const b = D.createElement(a.href ? 'a' : 'button');
      b.className = a.primary ? 'btn btn-primary' : a.href ? '' : 'btn btn-ghost';
      b.textContent = a.label;
      if (a.href) b.href = a.href; else b.type = 'button';
      b.addEventListener('click', () => { a.onClick?.(); close(); });
      $('.toast-actions', el).append(b);
    });
    toastBox.append(el);
    if (timeout) setTimeout(close, timeout);
    return el;
  }
  if (!store.get('fundadores-privacy') && t.toasts) {
    setTimeout(() => toast(esc(t.toasts.privacy), [
      { label: t.toasts.privacyOk, primary: true, onClick: () => store.set('fundadores-privacy', '1') },
      { label: t.toasts.privacyMore, href: `${S.urls.legal}#terminos`, onClick: () => store.set('fundadores-privacy', '1') },
    ]), 1600);
  }
  // Sugerencia de idioma según el navegador (sin redirigir: mejor para SEO)
  if (!store.get('fundadores-lang') && S.suggest) {
    const prefs = (navigator.languages || [navigator.language || '']).map((l) => l.slice(0, 2).toLowerCase());
    const match = prefs.find((l) => S.suggest[l]);
    if (match && match !== S.lang) {
      const s = S.suggest[match];
      setTimeout(() => toast(esc(s.text), [
        { label: s.cta, href: s.url, primary: true, onClick: () => store.set('fundadores-lang', match) },
        { label: s.close, onClick: () => store.set('fundadores-lang', S.lang) },
      ], { lang: match }), 900);
    }
  }

  /* ---------- WhatsApp: línea según la hora de Colombia ---------- */
  // Línea de fin de semana: viernes 17:30 a sábado 18:30 (hora de Bogotá). El resto, línea principal.
  function activeLine() {
    const lines = cfg.lines || [];
    if (lines.length < 2) return lines[0];
    const parts = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Bogota', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map((p) => [p.type, p.value]));
    const mins = +parts.hour * 60 + +parts.minute;
    const weekend = (parts.weekday === 'Fri' && mins >= 17 * 60 + 30) || (parts.weekday === 'Sat' && mins < 18 * 60 + 30);
    return lines.find((l) => l.id === (weekend ? 'weekend' : 'main')) || lines[0];
  }
  const LINE = activeLine();
  const waUrl = (text) => `https://wa.me/${LINE.whatsapp}?text=${encodeURIComponent(text)}`;
  function openWhatsApp(text) {
    const url = waUrl(text);
    const w = window.open(url, '_blank');
    if (w) w.opener = null; else location.href = url;
  }
  if (LINE) {
    $$('[data-wa-fab]').forEach((a) => { a.href = waUrl(t.contact?.waMsg || ''); });
    $$(`.channel[data-line="${LINE.id}"]`).forEach((c) => c.classList.add('is-now'));
  }

  /* ---------- Calculadora ---------- */
  const calcBox = $('[data-calc]');
  const calcForm = calcBox ? $('form', calcBox) : null;
  const contactForm = $('[data-contact]');
  let quote = null;
  const DAY = 864e5;
  const parseDate = (v) => (v ? new Date(`${v}T12:00:00`) : null);
  const iso = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  const longDate = (d) => new Intl.DateTimeFormat(S.locale, { dateStyle: 'medium' }).format(d);
  const money = (cop, cur = 'COP') => {
    const v = cur === 'COP' ? cop : cop / (cfg.fx?.[cur] || 1);
    return new Intl.NumberFormat(S.locale, { style: 'currency', currency: cur, maximumFractionDigits: 0 }).format(Math.round(v));
  };
  function setMinDates(form) {
    if (!form) return;
    const today = iso(new Date());
    const inp = form.elements.in;
    const out = form.elements.out;
    inp.min = today;
    out.min = inp.value ? iso(new Date(parseDate(inp.value).getTime() + DAY)) : iso(new Date(Date.now() + DAY));
  }
  function computeQuote() {
    if (!calcForm) return;
    const f = calcForm.elements;
    const C = t.calc;
    const tier = $('[data-tier]', calcBox);
    const lines = $('[data-lines]', calcBox);
    const warn = $('[data-warn]', calcBox);
    const note = $('[data-note]', calcBox);
    setMinDates(calcForm);
    const din = parseDate(f.in.value);
    const dout = parseDate(f.out.value);
    const cur = f.cur.value || 'COP';
    const room = cfg.rooms.find((r) => r.id === f.room.value) || cfg.rooms[0];
    const guests = +f.guests.value || 1;
    warn.hidden = true;
    note.textContent = '';
    if (!din || !dout) { tier.textContent = C.pickDates; lines.innerHTML = ''; quote = null; return; }
    const nights = Math.round((dout - din) / DAY);
    if (nights <= 0) { tier.textContent = C.pickDates; lines.innerHTML = ''; warn.textContent = C.invalid; warn.hidden = false; quote = null; return; }
    const total = room.night * nights;
    const nightsTxt = nights === 1 ? C.night : fmt(C.nights, { n: nights });
    tier.textContent = `${room.name} · ${nightsTxt}`;
    const row = (dt, dd, cls = '') => `<div class="${cls}"><dt>${dt}</dt><dd>${dd}</dd></div>`;
    lines.innerHTML = row(`${C.subtotal} <small>(${nightsTxt} × ${money(room.night, cur)})</small>`, money(total, cur)) + row(C.total, money(total, cur), 'is-total');
    const notes = [];
    if (nights >= 7) notes.push(C.longNote);
    if (cur !== 'COP') notes.push(fmt(C.approx, { cur }));
    note.textContent = notes.join(' ');
    if (guests > room.guests) { warn.textContent = fmt(C.capacity, { n: room.guests }); warn.hidden = false; }
    quote = { din, dout, nightsTxt, guests, room, total: money(total, 'COP') + (cur !== 'COP' ? ` (≈ ${money(total, cur)})` : '') };
    store.set('fundadores-cur', cur);
  }
  function quoteText() {
    const C = t.calc;
    if (!quote) return C.waIntro;
    const v = { in: longDate(quote.din), out: longDate(quote.dout), nights: quote.nightsTxt, guests: quote.guests, room: quote.room.name, total: quote.total };
    return [C.waIntro, ...C.waLines.map((l) => `• ${fmt(l, v)}`)].join('\n');
  }
  if (calcForm) {
    const savedCur = store.get('fundadores-cur');
    if (savedCur) { const r = calcForm.querySelector(`input[name="cur"][value="${savedCur}"]`); if (r) r.checked = true; }
    calcForm.addEventListener('input', computeQuote);
    calcForm.addEventListener('change', computeQuote);
    $('[data-calc-wa]', calcBox).addEventListener('click', () => openWhatsApp(quoteText()));
    const d0 = new Date(Date.now() + 7 * DAY);
    calcForm.elements.in.value = iso(d0);
    calcForm.elements.out.value = iso(new Date(d0.getTime() + 2 * DAY));
    computeQuote();
  }

  // Botones "Reservar esta habitación": calculadora en el inicio, formulario en las demás páginas
  D.addEventListener('click', (e) => {
    const r = e.target.closest('[data-room]');
    if (!r) return;
    if (calcForm) {
      e.preventDefault();
      calcForm.elements.room.value = r.dataset.room;
      computeQuote(); scrollToId('tarifas');
    } else if (contactForm) {
      e.preventDefault();
      contactForm.elements.room.value = r.dataset.room;
      scrollToId('contacto');
      setTimeout(() => contactForm.elements.name.focus({ preventScroll: true }), reduce ? 0 : 600);
    }
  });

  // Reserva rápida del hero
  const qb = $('[data-quickbook]');
  if (qb) {
    const syncMin = () => {
      const today = iso(new Date());
      qb.elements.in.min = today;
      qb.elements.out.min = qb.elements.in.value ? iso(new Date(parseDate(qb.elements.in.value).getTime() + DAY)) : today;
    };
    qb.addEventListener('input', syncMin);
    syncMin();
    qb.addEventListener('submit', (e) => {
      e.preventDefault();
      if (calcForm) {
        if (qb.elements.in.value) calcForm.elements.in.value = qb.elements.in.value;
        if (qb.elements.out.value) calcForm.elements.out.value = qb.elements.out.value;
        calcForm.elements.guests.value = qb.elements.guests.value;
        computeQuote();
      }
      scrollToId('tarifas');
    });
  }

  /* ---------- Mapa bajo consentimiento ---------- */
  $$('[data-map]').forEach((box) => {
    $('[data-map-load]', box)?.addEventListener('click', () => {
      const lat = +box.dataset.lat;
      const lng = +box.dataset.lng;
      const f = D.createElement('iframe');
      f.title = box.dataset.title || 'Mapa';
      f.loading = 'lazy';
      f.referrerPolicy = 'no-referrer';
      f.src = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.008},${lat - 0.005},${lng + 0.008},${lat + 0.005}&layer=mapnik&marker=${lat},${lng}`;
      box.innerHTML = '';
      box.append(f);
    });
  });

  /* ---------- Galería por habitación ---------- */
  const lb = $('[data-lightbox]');
  if (lb && S.gallery) {
    const im = $('[data-lb-img]', lb);
    const cap = $('[data-lb-cap]', lb);
    let set = [];
    let idx = 0;
    const show = (n) => {
      idx = (n + set.length) % set.length;
      const g = set[idx];
      im.src = g.src; im.alt = g.alt; cap.textContent = `${g.alt} / ${set.length}`;
      im.style.animation = 'none'; void im.offsetWidth; im.style.animation = '';
      const next = new Image(); next.src = set[(idx + 1) % set.length].src;
    };
    D.addEventListener('click', (e) => {
      const b = e.target.closest('[data-gallery]');
      if (!b || !S.gallery[b.dataset.gallery]) return;
      set = S.gallery[b.dataset.gallery];
      show(+(b.dataset.index || 0));
      lb.showModal();
    });
    $('[data-lb-close]', lb).addEventListener('click', () => lb.close());
    $('[data-lb-prev]', lb).addEventListener('click', () => show(idx - 1));
    $('[data-lb-next]', lb).addEventListener('click', () => show(idx + 1));
    lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });
    lb.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') show(idx - 1); if (e.key === 'ArrowRight') show(idx + 1); });
    let x0 = null;
    lb.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1)); x0 = null; });
  }

  /* ---------- Formulario de contacto → WhatsApp ---------- */
  if (contactForm) {
    const status = $('[data-status]', contactForm);
    const C = t.contact;
    const f = contactForm.elements;
    const sync = () => { const today = iso(new Date()); f.in.min = today; f.out.min = f.in.value ? iso(new Date(parseDate(f.in.value).getTime() + DAY)) : today; };
    contactForm.addEventListener('input', sync);
    sync();
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      status.className = 'form-status';
      if (f._honey.value) return;
      if (!f.name.value.trim() || !f.phone.value.trim() || !f.consent.checked) {
        status.textContent = C.required; status.classList.add('is-err');
        (!f.name.value.trim() ? f.name : !f.phone.value.trim() ? f.phone : f.consent).focus();
        return;
      }
      const room = f.room.value ? f.room.options[f.room.selectedIndex].text : C.anyRoom;
      const dIn = parseDate(f.in.value);
      const dOut = parseDate(f.out.value);
      const text = [
        C.waMsg,
        `• ${C.name}: ${f.name.value.trim()}`,
        `• ${C.phone}: ${f.phone.value.trim()}`,
        f.email.value.trim() && `• ${C.email}: ${f.email.value.trim()}`,
        dIn && `• ${C.checkin}: ${longDate(dIn)}`,
        dOut && `• ${C.checkout}: ${longDate(dOut)}`,
        `• ${C.room}: ${room}`,
        `• ${C.guests}: ${f.guests.value}`,
        f.message.value.trim() && `\n${C.message}: ${f.message.value.trim()}`,
      ].filter(Boolean).join('\n');
      openWhatsApp(text);
      status.textContent = C.success; status.classList.add('is-ok');
    });
  }

  /* ---------- Asistente ---------- */
  const fab = $('[data-bot-open]');
  const panel = $('#bot');
  if (fab && panel && t.assistant) {
    const A = t.assistant;
    const log = $('[data-bot-log]', panel);
    const chips = $('[data-bot-chips]', panel);
    const form = $('[data-bot-form]', panel);
    let started = false;
    let lastQ = '';
    const actionUrl = { calc: `${S.urls.home}#tarifas`, health: S.urls.health, rooms: S.urls.rooms, map: `${S.urls.home}#ubicacion`, legal: `${S.urls.legal}#cancelacion`, guide: S.urls.guide };
    const say = (html, who = 'bot-msg') => { const m = D.createElement('div'); m.className = `msg ${who}`; m.innerHTML = html; log.append(m); const sc = log.parentElement; requestAnimationFrame(() => { sc.scrollTop = sc.scrollHeight; }); return m; };
    const reply = (html) => {
      const typing = say('<span></span><span></span><span></span>');
      typing.classList.add('typing');
      setTimeout(() => { typing.remove(); say(html); }, reduce ? 0 : 600);
    };
    const hostBtn = () => `<button class="btn btn-wa btn-sm" type="button" data-bot-host>${icon('whatsapp')}${esc(A.toHost)}</button>`;
    const answer = (topic) => {
      let html = esc(topic.a);
      if (topic.action && actionUrl[topic.action]) html += `<br><a class="btn btn-ghost btn-sm" href="${actionUrl[topic.action]}">${esc(A.actions[topic.action])}${icon('arrow')}</a>`;
      reply(html);
    };
    const renderChips = (all = false) => {
      const list = all ? A.topics : A.topics.slice(0, 6);
      chips.innerHTML = list.map((tp) => `<button class="chip" type="button" data-topic="${tp.id}">${esc(tp.label)}</button>`).join('') +
        (all ? '' : `<button class="chip" type="button" data-more>${esc(A.more)} +</button>`) +
        `<button class="chip is-host" type="button" data-bot-host>${esc(A.toHost)}</button>`;
    };
    const open = (v) => {
      fab.setAttribute('aria-expanded', String(v));
      panel.hidden = !v;
      D.body.classList.toggle('bot-open', v);
      if (v) {
        if (!started) { started = true; say(esc(A.greeting)); renderChips(); }
        setTimeout(() => $('input', form).focus({ preventScroll: true }), 50);
      } else fab.focus({ preventScroll: true });
    };
    fab.addEventListener('click', () => open(panel.hidden));
    $('[data-bot-close]', panel).addEventListener('click', () => open(false));
    D.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) open(false); });
    panel.addEventListener('click', (e) => {
      const tp = e.target.closest('[data-topic]');
      if (tp) { const topic = A.topics.find((x) => x.id === tp.dataset.topic); say(esc(topic.label), 'user'); lastQ = topic.label; answer(topic); }
      if (e.target.closest('[data-more]')) renderChips(true);
      if (e.target.closest('[data-bot-host]')) openWhatsApp(lastQ ? `${t.contact.waMsg}\n${lastQ}` : t.contact.waMsg);
      if (e.target.closest('a[href]')) open(false);
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = form.elements.q.value.trim();
      if (!q) return;
      form.elements.q.value = '';
      lastQ = q;
      say(esc(q), 'user');
      const words = norm(q).split(/[^a-z0-9ßæøœ-]+/).filter(Boolean);
      let best = null;
      let bestScore = 0;
      for (const tp of A.topics) {
        const score = (tp.kw || []).reduce((s, k) => s + (words.some((w) => w.startsWith(norm(k)) || (w.length > 4 && norm(k).startsWith(w))) ? 1 : 0), 0);
        if (score > bestScore) { best = tp; bestScore = score; }
      }
      if (best) answer(best);
      else reply(`${esc(A.fallback)}<br>${hostBtn()}`);
    });
  }

  /* ---------- Índice de políticas ---------- */
  const tocLinks = $$('.legal-toc a');
  if (tocLinks.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) tocLinks.forEach((a) => a.classList.toggle('is-active', a.hash === `#${en.target.id}`));
    }), { rootMargin: '-30% 0px -60% 0px' });
    $$('.legal-block').forEach((b) => io.observe(b));
  }

  /* ---------- Funciona sin conexión (solo en HTTPS) ---------- */
  if ('serviceWorker' in navigator && location.protocol === 'https:' && S.sw) {
    addEventListener('load', () => navigator.serviceWorker.register(S.sw, { scope: S.base }).catch(() => {}));
    // Si se publica una versión nueva mientras la página carga, se muestra de una vez (solo en los primeros segundos y sin interrumpir a quien escribe)
    const hadCtrl = !!navigator.serviceWorker.controller, t0 = Date.now();
    let reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      const typing = D.activeElement && /^(INPUT|TEXTAREA|SELECT)$/.test(D.activeElement.tagName);
      if (hadCtrl && !reloaded && !typing && Date.now() - t0 < 15000) { reloaded = true; location.reload(); }
    });
  }
})();
