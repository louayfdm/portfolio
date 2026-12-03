// Motion layer (v9 test). Adapted from React Bits (reactbits.dev, MIT + Commons Clause, © David Haz):
// MaskedHeading, LineSidebar, GradualBlur (CSS), VariableProximity, SpotlightCard + BorderGlow, Magnet, ScrollReveal, FadeContent, CountUp.
// Rewritten in plain TypeScript for this site: no React, no GSAP. Used only inside this website.
//
// Rules: transform and opacity only (plus the hero canvas), one easing (--ease in CSS), pointer effects only on a
// real mouse or trackpad, nothing loops on its own, and with reduced motion everything shows its final state.

const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const smooth = (k: number) => k * k * (3 - 2 * k);

/* 2e. Reading order (round 8): titles, leads and paragraphs each come in with one short, quick rise as you
   reach them, in the order you read them. No title moves while the text under it is already sitting there. */
function textFlow() {
  if (still) return;
  const els = [...document.querySelectorAll<HTMLElement>('.sec-title, .intro__big, .intro__small, .sec__h, .sec__lead, .sec__p, .learn__label, .learn__text')]
    .filter((el) => !el.closest('.tr'));
  els.forEach((el) => el.classList.add('tx'));
  const io = new IntersectionObserver((es) => {
    const now = es.filter((e) => e.isIntersecting).map((e) => e.target as HTMLElement)
      .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
    now.forEach((el, i) => { io.unobserve(el); el.style.transitionDelay = `${i * 90}ms`; el.classList.add('tx-in'); });
  }, { rootMargin: '0px 0px -6% 0px' });
  els.forEach((el) => io.observe(el));
}

/* 2f. Layers panel (LineSidebar): items near the pointer lean right and their marker grows. */
function layers() {
  const nav = document.querySelector<HTMLElement>('[data-layers]');
  if (!nav || !fine || still) return;
  const items = [...nav.querySelectorAll<HTMLElement>('a')];
  nav.addEventListener('pointermove', (e) => {
    items.forEach((a) => {
      const r = a.getBoundingClientRect();
      const d = Math.abs(e.clientY - (r.top + r.height / 2));
      a.style.setProperty('--e', smooth(clamp(1 - d / 72, 0, 1)).toFixed(3));
    });
  }, { passive: true });
  nav.addEventListener('pointerleave', () => items.forEach((a) => a.style.setProperty('--e', '0')));
}

/* 3. The name (VariableProximity): letters near the pointer get heavier (800 → 900) and lift a little.
      Each letter keeps its 800 box and the heavier glyph is narrowed back, so the name never moves or overflows. */
function proximity() {
  const name = document.querySelector<HTMLElement>('.hero__name');
  if (!name || !fine || still) return;
  const ls = [...name.querySelectorAll<HTMLElement>('.l')];
  let w8: number[] = [], k9: number[] = [], lv = ls.map(() => 0), tg = ls.map(() => 0), raf = 0, ready = false;

  const measure = () => {
    ls.forEach((l) => { l.style.width = ''; l.style.fontWeight = ''; l.style.transform = ''; });
    w8 = ls.map((l) => l.getBoundingClientRect().width);
    ls.forEach((l) => { l.style.fontWeight = '900'; });
    k9 = ls.map((l, i) => w8[i] / l.getBoundingClientRect().width);
    ls.forEach((l, i) => { l.style.fontWeight = ''; l.style.width = `${w8[i]}px`; });
    lv = ls.map(() => 0);
    ready = true;
  };
  const tick = () => {
    raf = 0;
    let moving = false;
    ls.forEach((l, i) => {
      const v = lv[i] + (tg[i] - lv[i]) * 0.16;
      lv[i] = Math.abs(tg[i] - v) < 0.002 ? tg[i] : v;
      if (lv[i] !== tg[i]) moving = true;
      const t = lv[i];
      l.style.fontWeight = String(Math.round(800 + 100 * t));
      l.style.transform = `translateY(${(-5 * t).toFixed(2)}%) scaleX(${(1 + (k9[i] - 1) * t).toFixed(4)})`;
      // StrokeText, kept alive: near the pointer the letter empties to a clean white outline, no fill left.
      l.style.color = `rgba(242, 242, 238, ${(1 - t).toFixed(3)})`;
    });
    if (moving) raf = requestAnimationFrame(tick);
  };
  const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };
  name.addEventListener('pointermove', (e) => {
    if (!ready || e.pointerType !== 'mouse') return;
    const R = name.getBoundingClientRect().height * 0.42;
    ls.forEach((l, i) => {
      const r = l.getBoundingClientRect();
      const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
      tg[i] = smooth(clamp(1 - d / R, 0, 1));
    });
    wake();
  }, { passive: true });
  name.addEventListener('pointerleave', () => { tg = ls.map(() => 0); wake(); });
  // Wait for the entrance to finish, then measure with the real font.
  // Start once the name has finished drawing itself (see hero.ts).
  const start = () => { measure(); name.classList.add('is-prox'); };
  if (name.classList.contains('is-drawn')) document.fonts.ready.then(start);
  else new MutationObserver((_, mo) => { if (name.classList.contains('is-drawn')) { mo.disconnect(); setTimeout(start, 500); } }).observe(name, { attributes: true, attributeFilter: ['class'] });
  let rt = 0;
  addEventListener('resize', () => { clearTimeout(rt); ready = false; rt = window.setTimeout(measure, 150); });
}

/* 4. Spotlight + edge (SpotlightCard, BorderGlow): a soft light follows the pointer inside a card,
      tinted with the project's own colour (--spot). Colour still comes only from the work. */
function spotlight() {
  if (!fine) return;
  document.querySelectorAll<HTMLElement>('.card__link, .fact, .dec, .cs-facts > div, .sys__panel, .tool, .why > li, .flow3 > li, .bento > .tile, .talk__form, .reach').forEach((el) => {
    const s = document.createElement('span');
    s.className = 'spot';
    s.setAttribute('aria-hidden', 'true');
    el.prepend(s);
    el.classList.add('has-spot');
    let raf = 0, x = 0, y = 0;
    el.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      x = e.clientX - r.left; y = e.clientY - r.top;
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; el.style.setProperty('--sx', `${x}px`); el.style.setProperty('--sy', `${y}px`); });
      el.classList.add('is-lit');
    }, { passive: true });
    el.addEventListener('pointerleave', () => el.classList.remove('is-lit'));
  });
}

/* 5. Magnet: round icon buttons lean toward the pointer, 6px at most. */
function magnet() {
  // Round 9: buttons stay put under the pointer (Louay asked for no pull). Kept as a no-op.
  return;
  const pairs: [string, string][] = [['.card__link', '.card__open'], ['.reach', '.obtn'], ['.hero__cue', '.hero__cueico']];
  pairs.forEach(([area, btn]) => document.querySelectorAll<HTMLElement>(area).forEach((a) => {
    const b = a.querySelector<HTMLElement>(btn);
    if (!b) return;
    b.classList.add('is-mag');
    a.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = b.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      const d = Math.hypot(dx, dy), max = 6, k = Math.min(1, max / Math.max(d * 0.3, 0.001));
      b.style.translate = `${(dx * 0.3 * k).toFixed(1)}px ${(dy * 0.3 * k).toFixed(1)}px`;
    }, { passive: true });
    a.addEventListener('pointerleave', () => { b.style.translate = ''; });
  }));
}

/* 6. Word reveal (ScrollReveal): the About headline goes from 30% to full white, word by word, as it scrolls in.
      Plays once. The text itself never changes. */
function words() {
  if (still) return;
  document.querySelectorAll<HTMLElement>('[data-words]').forEach((el) => {
    const parts = (el.textContent ?? '').split(/(\s+)/);
    el.textContent = '';
    const ws: HTMLElement[] = [];
    parts.forEach((p) => {
      if (/^\s+$/.test(p) || !p) { el.append(p); return; }
      const s = document.createElement('span');
      s.className = 'rw';
      s.textContent = p;
      el.append(s);
      ws.push(s);
    });
    el.classList.add('is-words');
    let lit = 0, q = false;
    const run = () => {
      q = false;
      const r = el.getBoundingClientRect(), vh = innerHeight;
      const p = clamp((vh * 0.88 - r.top) / (vh * 0.42 + r.height * 0.4), 0, 1);
      const n = Math.round(p * ws.length);
      for (; lit < n; lit++) ws[lit].classList.add('on');
      if (lit >= ws.length) removeEventListener('scroll', ask);
    };
    const ask = () => { if (!q) { q = true; requestAnimationFrame(run); } };
    addEventListener('scroll', ask, { passive: true });
    run();
  });
}

/* 7. Tiles settle in (FadeContent): fade and rise 8px once, 50ms apart inside a row. */
function rise() {
  if (still) return;
  const items = [...document.querySelectorAll<HTMLElement>('.cards > .card, .bento > .tile, .talk > *')];
  if (!items.length) return;
  items.forEach((el) => {
    const sibs = [...el.parentElement!.children];
    el.style.setProperty('--d', `${(sibs.indexOf(el) % 3) * 50}ms`);
    el.classList.add('rise');
  });
  let q = false;
  const run = () => {
    q = false;
    const limit = innerHeight * 0.92;
    items.forEach((el) => { if (!el.classList.contains('up') && el.getBoundingClientRect().top < limit) el.classList.add('up'); });
  };
  const ask = () => { if (!q) { q = true; requestAnimationFrame(run); } };
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask);
  run();
}

/* 8. Figures count up (CountUp): only numbers already written at the start of a fact or result title,
      and only from 5 up. The final number is in the HTML, so it is right without JavaScript. */
function counts() {
  if (still) return;
  document.querySelectorAll<HTMLElement>('.fact h3, .res__items h3').forEach((h) => {
    const node = h.firstChild;
    if (!node || node.nodeType !== 3) return;
    const m = /^(\d+)(?=[\s ])/.exec(node.textContent ?? '');
    if (!m || +m[1] < 5) return;
    const n = +m[1];
    const span = document.createElement('span');
    span.className = 'cnt';
    node.textContent = (node.textContent ?? '').slice(m[1].length);
    h.insertBefore(span, node);
    // Screen readers always get the real number.
    span.setAttribute('aria-hidden', 'true');
    const real = document.createElement('span');
    real.className = 'vh';
    real.textContent = m[1];
    h.insertBefore(real, span);
    // Already on screen at load: leave it. Below the fold: start from 0 and count when it arrives.
    if (h.getBoundingClientRect().top < innerHeight) { span.textContent = m[1]; return; }
    span.textContent = '0';
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now(), D = 900;
      const step = (now: number) => {
        const t = clamp((now - t0) / D, 0, 1);
        span.textContent = String(Math.round(n * (1 - Math.pow(1 - t, 3))));
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(h);
  });
}

textFlow();
layers();
// proximity(); replaced by the Tech Text name in round 12
spotlight();
magnet();
rise();
counts();
