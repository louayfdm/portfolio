// Case-study motion (v9 test, round 4). All original code, plain TypeScript, no libraries.
// After ideas from React Bits: BranchedMenu (free, MIT + Commons Clause) and, from React Bits Pro, the documented
// behaviour of Tile Reveal, Signal Map, Center Flow and Arc List. We did not use React Bits Pro code.
// One motion language for the whole site: the same easing as CSS (--ease), the project colour (--accent)
// for anything live, pointer effects only on a mouse, and a still final state with reduced motion.

const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const accent = () => getComputedStyle(document.querySelector('.cs') ?? document.body).getPropertyValue('--accent').trim() || '#F2F2EE';

/* Tile Reveal: the name alone first. Scrolling brings the screens in over it, in real frames;
   the frames zoom and part, and the full header is there. Pinned only when the full header fits the screen. */
function tileReveal() {
  const tr = document.querySelector<HTMLElement>('[data-tr]');
  if (!tr) return;
  const box = tr.querySelector<HTMLElement>('.tr__phones')!;
  const phs = [...tr.querySelectorAll<HTMLElement>('.tr__ph')].map((el) => ({ el, i: +getComputedStyle(el).getPropertyValue('--i') }));
  const full = tr.querySelector<HTMLElement>('.tr__full')!;
  const id = tr.querySelector<HTMLElement>('.tr__id')!;
  const more = [...tr.querySelectorAll<HTMLElement>('.tr__more')];
  const back = tr.querySelector<HTMLElement>('.tr__back')!;
  const cue = tr.querySelector<HTMLElement>('.tr__cue')!;
  const out = (t: number) => 1 - Math.pow(1 - t, 3);
  let on = false, q = false, pw = 0, gap = 0, introY = 0, xs: number[] = [], ys: number[] | null = null;
  const clear = () => [id, back, cue, box, ...more, ...phs.map((p) => p.el)].forEach((el) => { el.style.transform = ''; el.style.opacity = ''; });
  const measure = () => {
    tr.classList.add('is-pin');
    clear();
    const bar = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--bar')) || 60;
    const fits = !still && innerWidth >= 700 && full.offsetHeight <= innerHeight - bar - 40;
    on = fits;
    tr.classList.toggle('is-pin', fits);
    if (!fits) return;
    pw = phs[0].el.offsetWidth;
    gap = Math.max(14, innerWidth * 0.018);
    // Frames can differ in width (browsers and phones mixed): place them edge to edge from the middle one.
    const w = phs.map((p) => p.el.offsetWidth);
    const mid = phs.findIndex((p) => p.i === 0);
    // Mixed header: a fixed cluster (browser in the middle, browsers behind, phones in front).
    ys = null;
    if (tr.dataset.kind === 'mix') {
      const wc = phs.find((p) => p.i === 0)!.el.offsetWidth;
      // Phones overlap the browser's edges; side browsers (web-only products) sit further out, behind it.
      const side = phs.some((p) => p.el.dataset.role === 'side');
      const at: Record<string, [number, number]> = { '0': [0, -0.02], '1': side ? [0.5, 0.1] : [0.586, 0.06] };
      xs = phs.map(({ i }) => Math.sign(i) * at[Math.abs(i)][0] * wc);
      ys = phs.map(({ i }) => at[Math.abs(i)][1] * wc);
    } else xs = phs.map((_, k) => {
      if (k === mid) return 0;
      const dir = k > mid ? 1 : -1;
      let x = 0;
      for (let j = mid; j !== k; j += dir) x += dir * (w[j] / 2 + gap + w[j + dir] / 2);
      return x;
    });
    // How far the name block sits from the middle of the screen in the final layout.
    const r = id.getBoundingClientRect(), pin = tr.querySelector<HTMLElement>('.tr__pin')!.getBoundingClientRect();
    introY = pin.top + bar + (pin.height - bar) / 2 - (r.top + r.height / 2);
    run();
  };
  const run = () => {
    q = false;
    if (!on) return;
    const r = tr.getBoundingClientRect();
    const p = clamp(-r.top / Math.max(1, r.height - innerHeight));
    const vh = innerHeight, vw = innerWidth;
    // 1. Frames fly in, the middle one first, from below and above in turn.
    const spread = ease(clamp((p - 0.44) / 0.3));
    box.style.transform = `scale(${(1 + 0.85 * spread).toFixed(4)})`;
    phs.forEach(({ el, i }, k) => {
      const a = Math.abs(i), dir = i % 2 === 0 ? 1 : -1;
      const t = out(clamp((p - 0.05 - a * 0.035) / 0.24));
      const lift = ys ? ys[k] : [0, -0.035, 0.03, -0.02][a] * vh;
      let x = xs[k] ?? i * (pw + gap), y = lift + (1 - t) * dir * 1.15 * vh;
      // Mixed lineup: the browser rises from below, the phones slide in from the sides.
      if (ys) { x += (1 - t) * Math.sign(i) * 0.6 * vw; y = lift + (1 - t) * (i === 0 ? 1.1 : 0.18) * vh; }
      // 2. Then they part: outward, the middle one down.
      x += Math.sign(i) * spread * (0.32 * vw + a * 0.08 * vw);
      y += (i === 0 ? 0.9 : dir * 0.22) * spread * vh;
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      el.style.opacity = (1 - clamp((spread - 0.3) / 0.55)).toFixed(3);
    });
    // The name: in the middle first, hidden while the frames cover it, back in its place with the rest.
    const hide = clamp((p - 0.2) / 0.16), show = out(clamp((p - 0.56) / 0.18));
    const yName = p < 0.46 ? introY : 0;
    id.style.opacity = (p < 0.46 ? 1 - hide : show).toFixed(3);
    id.style.transform = `translateY(${(yName + (p < 0.46 ? 0 : (1 - show) * 24)).toFixed(1)}px)${p < 0.46 ? ' scale(1.08)' : ''}`;
    more.forEach((el, k) => {
      const v = out(clamp((p - 0.6 - k * 0.045) / 0.18));
      el.style.opacity = v.toFixed(3);
      el.style.transform = `translateY(${((1 - v) * 28).toFixed(1)}px)`;
    });
    cue.style.opacity = (1 - clamp(p / 0.04)).toFixed(3);
  };
  const ask = () => { if (!q) { q = true; requestAnimationFrame(run); } };
  addEventListener('scroll', ask, { passive: true });
  let rt = 0;
  addEventListener('resize', () => { clearTimeout(rt); rt = window.setTimeout(measure, 120); });
  document.fonts.ready.then(measure);
  // The opened Inscribe page swaps in before its style file has loaded: measure again once everything is in.
  if (document.readyState !== 'complete') addEventListener('load', measure, { once: true });
  measure();
}

/* Contents: a plain list. A soft pill slides behind the section in view. */
function contents() {
  const nav = document.querySelector<HTMLElement>('[data-toc]');
  if (!nav) return;
  const pill = nav.querySelector<HTMLElement>('.toc__pill')!;
  const links = [...nav.querySelectorAll<HTMLAnchorElement>('a')];
  let first = true;
  const place = () => {
    const a = links.find((l) => l.getAttribute('aria-current') === 'true');
    nav.classList.toggle('has-on', !!a);
    if (!a) return;
    nav.classList.toggle('is-fresh', first);
    pill.style.setProperty('--py', `${(a.getBoundingClientRect().top - nav.getBoundingClientRect().top).toFixed(1)}px`);
    pill.style.setProperty('--ph', `${a.offsetHeight}px`);
    if (first) { first = false; requestAnimationFrame(() => nav.classList.remove('is-fresh')); }
  };
  new MutationObserver(place).observe(nav, { attributes: true, subtree: true, attributeFilter: ['aria-current'] });
  new ResizeObserver(place).observe(nav);
}

/* Max it constraints (round 8): one block. The dotted world first, then the camera parks Africa and the
   Middle East on the right and the 4 cards come in on the left. Markets are plain marks with their name on hover. */
function signalMap() {
  const root = document.querySelector<HTMLElement>('[data-smap]');
  if (!root) return;
  const data = JSON.parse(root.querySelector('.smap__data')!.textContent!) as { w: number; h: number; s: number; dots: number[][]; points: { code: string; xy: number[] }[] };
  const stage = root.querySelector<HTMLElement>('.mapx__stage')!;
  const cv = root.querySelector<HTMLCanvasElement>('.smap__cv')!;
  const ctx = cv.getContext('2d')!;
  const P = data.points.map((p) => p.xy);
  const pts = data.points.map((p) => root.querySelector<HTMLElement>(`.smap__pt[data-code="${p.code}"]`)!);
  const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]);
  // The markets' frame, with a little room around it.
  const bx0 = Math.min(...xs) - 55, bx1 = Math.max(...xs) + 55, by0 = Math.min(...ys) - 30, by1 = Math.max(...ys) + 30;
  const bw = bx1 - bx0, bh = by1 - by0, cx = (bx0 + bx1) / 2, cy = (by0 + by1) / 2;
  let W = 0, H = 0, dpr = 1, e = 0, done = false;
  // Camera = screen offset + scale. Start: the whole world in the block. End: the markets on the right part
  // (on a phone, the whole stage), so the cards sit on the left.
  const cam = (u: number) => {
    const s0 = Math.min(W / data.w, H / data.h);
    const ox0 = (W - data.w * s0) / 2, oy0 = (H - data.h * s0) / 2;
    const side = innerWidth >= 1000;
    const rx = side ? W * 0.47 : 16, rw = side ? W * 0.53 - 28 : W - 32, ry = 24, rh = H - 48;
    const s1 = Math.min(rw / bw, rh / bh);
    const c0x = ox0 + cx * s0, c0y = oy0 + cy * s0, c1x = rx + rw / 2, c1y = ry + rh / 2;
    const s = s0 * Math.pow(s1 / s0, u);
    return { s, ox: c0x + (c1x - c0x) * u - cx * s, oy: c0y + (c1y - c0y) * u - cy * s };
  };
  const paint = () => {
    const { s, ox, oy } = cam(e);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, cv.width, cv.height);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const r = Math.max(0.7, data.s * 0.3 * s);
    // Once parked, the land under the cards steps back so the cards read on a calm ground.
    const cut = innerWidth >= 1000 ? W * 0.46 : -1;
    const near = new Path2D(), far = new Path2D();
    for (const [x, y] of data.dots) {
      const X = ox + x * s, Y = oy + y * s;
      if (X < -r || Y < -r || X > W + r || Y > H + r) continue;
      const path = X < cut ? far : near;
      path.moveTo(X + r, Y); path.arc(X, Y, r, 0, 6.2832);
    }
    ctx.fillStyle = '#2E2E2C';
    ctx.fill(near);
    ctx.globalAlpha = 1 - 0.65 * e;
    ctx.fill(far);
    ctx.globalAlpha = 1;
    pts.forEach((el, i) => { el.style.left = `${(ox + P[i][0] * s).toFixed(1)}px`; el.style.top = `${(oy + P[i][1] * s).toFixed(1)}px`; });
  };
  const size = () => {
    const r = stage.getBoundingClientRect();
    dpr = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    cv.style.width = `${W}px`; cv.style.height = `${H}px`;
    paint();
  };
  // The story follows the scroll (round 9). On a wide screen the block stays pinned while you scroll through it:
  // first the world, then the zoom that parks Africa and the Middle East on the right, then the 4 cards, one by one.
  // On a phone the zoom follows the map as it crosses the screen, and the cards come in after it.
  const run = root.closest<HTMLElement>('[data-smap-run]')!;
  const cards = [...root.querySelectorAll<HTMLElement>('.mapx__facts > li')];
  const ease = (u: number) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
  let pinned = false, q = false;
  const story = () => {
    q = false;
    let p: number;
    if (pinned) {
      const top = parseFloat(getComputedStyle(root).top) || 0;
      const r = run.getBoundingClientRect();
      p = clamp((top - r.top) / Math.max(1, r.height - root.offsetHeight));
      e = ease(clamp((p - 0.12) / 0.42));
      cards.forEach((c, k) => {
        const v = clamp((p - 0.58 - k * 0.08) / 0.14);
        c.style.opacity = v.toFixed(3);
        c.style.transform = `translateX(${((1 - v) * -28).toFixed(1)}px)`;
      });
    } else {
      const r = stage.getBoundingClientRect();
      e = ease(clamp((innerHeight * 0.85 - r.top) / (innerHeight * 0.55)));
      root.classList.toggle('is-told', e > 0.8);
    }
    root.classList.toggle('is-zoomed', e > 0.55);
    paint();
  };
  const ask = () => { if (!q) { q = true; requestAnimationFrame(story); } };
  const mode = () => {
    pinned = !still && innerWidth >= 1000 && innerHeight >= 600;
    run.classList.toggle('is-pin', pinned);
    root.classList.toggle('is-scrub', pinned);
    if (!pinned) cards.forEach((c) => { c.style.opacity = ''; c.style.transform = ''; });
    if (still) { e = 1; root.classList.add('is-zoomed', 'is-told'); paint(); return; }
    story();
  };
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', () => { mode(); });
  mode();
  new ResizeObserver(size).observe(stage);
  size();
}

/* Center Flow: the customer in the middle, the four stages around. Pulses run from each stage into the
   centre, which glows when they arrive. Pointing at a stage (or its text) sends its pulse. */
function centerFlow() {
  document.querySelectorAll<HTMLElement>('[data-cf]').forEach((root) => {
    const nodes = [...root.querySelectorAll<HTMLButtonElement>('.cf__node')];
    const items = [...root.querySelectorAll<HTMLElement>('.cf__item')];
    const pulses = [...root.querySelectorAll<SVGGElement>('.cf__pulse')];
    let cur = -1, seen = false, timer = 0, glowT = 0;
    const fire = (i: number) => {
      if (still) return;
      pulses[i].querySelectorAll('line').forEach((ln) => ln.animate(
        [{ strokeDashoffset: 0.36, opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.85 }, { strokeDashoffset: -1, opacity: 0 }],
        { duration: 1700, easing: 'cubic-bezier(.45, .05, .25, 1)' }));
      window.setTimeout(() => {
        root.classList.add('is-hit');
        clearTimeout(glowT);
        glowT = window.setTimeout(() => root.classList.remove('is-hit'), 160);
      }, 1350);
    };
    const select = (i: number, pulse = true) => {
      if (i !== cur) {
        cur = i;
        nodes.forEach((n, j) => n.setAttribute('aria-pressed', String(j === i)));
        items.forEach((it, j) => it.classList.toggle('is-on', j === i));
      }
      if (pulse) fire(i);
    };
    nodes.forEach((n, i) => { n.addEventListener('click', () => select(i)); if (fine) n.addEventListener('pointerenter', () => select(i)); });
    items.forEach((it, i) => { it.addEventListener('focus', () => select(i)); if (fine) it.addEventListener('pointerenter', () => select(i)); });
    select(0, false);
    const loop = () => {
      if (!seen) return;
      fire(Math.floor(Math.random() * pulses.length));
      timer = window.setTimeout(loop, 1300 + Math.random() * 1900);
    };
    new IntersectionObserver(([e]) => {
      const was = seen; seen = e.isIntersecting;
      if (seen && !was && !still) { clearTimeout(timer); timer = window.setTimeout(loop, 400); }
    }, { threshold: 0.25 }).observe(root);
  });
}

/* Dial (round 11, written from scratch, no React Bits code): one phone and a short list.
   Every row is placed from numbers computed here from the screen width (title sizes, gaps, slot widths);
   the only thing measured is the subtitle, whose size never animates. So a resize lays it out again
   cleanly, and a switch between the side list and the strip across can't leave a row behind. */
function dial() {
  document.querySelectorAll<HTMLElement>('[data-dial]').forEach((wrap) => {
    const card = wrap.querySelector<HTMLElement>('.dial__card')!;
    const list = wrap.querySelector<HTMLElement>('.dial__list')!;
    const arrow = wrap.querySelector<HTMLElement>('.dial__arrow')!;
    const rows = [...wrap.querySelectorAll<HTMLElement>('.dial__row')];
    const btns = rows.map((r) => r.querySelector<HTMLButtonElement>('.dial__btn')!);
    const subs = rows.map((r) => r.querySelector<HTMLElement>('.dial__sub'));
    const imgs = [...wrap.querySelectorAll<HTMLElement>('.dial__img')];
    const n = rows.length, logo = wrap.dataset.variant === 'logo';
    let cur = 0, pinned = false, across = false, top = 0, q = false;
    let fa = 56, fb = 31, gap = 20, subH = 0, W = 300, Wn = 180, band = 60, bend = 0, lastW = -1;

    const sizes = () => {
      const vw = innerWidth;
      across = vw < 900;
      wrap.classList.toggle('is-across', across);
      // Slot widths from the strip mode would change how the subtitles wrap: clear them before reading.
      rows.forEach((r) => { r.style.width = ''; });
      fa = across ? clamp(vw * 0.07, 24, 34) : logo ? clamp(vw * 0.032, 30, 48) : clamp(vw * 0.044, 34, 64);
      fb = Math.round(fa * 0.56);
      fa = Math.round(fa);
      gap = Math.round(fa * 0.38);
      band = Math.round(fa * 2.1);
      W = Math.round(Math.min(vw * 0.62, 320));
      Wn = Math.round(Math.min(vw * 0.4, 220));
      wrap.style.setProperty('--fa', `${fa}px`);
      wrap.style.setProperty('--fb', `${fb}px`);
      // Subtitles keep one font size, so their height can be read at any time.
      subH = Math.max(0, ...subs.map((s) => (s ? s.offsetHeight : 0)));
      const hasSub = subs.some(Boolean);
      const lh = across
        ? band + (hasSub ? 8 + subH : 0) + 6
        : fa + (hasSub ? 14 + subH : 0) + 4 * (fb + gap) + 8;
      wrap.style.setProperty('--lh', `${Math.ceil(lh)}px`);
      bend = across ? 0 : Math.min(56, list.clientWidth * 0.1);
    };

    const layout = () => {
      const aH = fa + (subs[cur] ? 14 + subH : 0);
      rows.forEach((r, k) => {
        const d = k - cur, a = Math.abs(d), on = d === 0;
        r.classList.toggle('is-on', on);
        btns[k].setAttribute('aria-pressed', String(on));
        let x: number, y: number;
        if (across) {
          r.style.width = `${on ? W : Wn}px`;
          x = on ? -W / 2 : d > 0 ? W / 2 + 14 + (a - 1) * (Wn + 14) : -W / 2 - 14 - (a - 1) * (Wn + 14) - Wn;
          y = a * 6;
        } else {
          r.style.width = '';
          x = bend * Math.pow(a, 1.5);
          y = on ? -aH / 2 : d > 0 ? aH / 2 + gap + (a - 1) * (fb + gap) : -aH / 2 - a * (fb + gap);
        }
        r.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
        r.style.opacity = on ? '1' : String(Math.max(0.3, 1 - 0.35 * a));
        btns[k].tabIndex = 0;
      });
      if (!across) arrow.style.transform = `translateY(${Math.round(-aH / 2 + fa / 2)}px) rotate(45deg)`;
      imgs.forEach((im, k) => im.classList.toggle('is-on', k === cur));
    };
    const go = (i: number) => { i = clamp(i, 0, n - 1); if (i === cur) return; cur = i; layout(); };
    const fill = (f: number) => btns.forEach((b, k) => b.style.setProperty('--f', k === cur ? f.toFixed(3) : '0'));

    // Pinned: the card stays while the page scrolls through one stretch per row.
    const span = () => wrap.offsetHeight - card.offsetHeight;
    const onScroll = () => {
      q = false;
      if (!pinned) return;
      const p = clamp((top - wrap.getBoundingClientRect().top) / Math.max(1, span()));
      const seg = Math.min(n - 0.0001, p * n), i = Math.floor(seg);
      go(i);
      fill(i === n - 1 ? clamp((seg - i) * 1.6) : seg - i);
    };
    const measure = () => {
      wrap.classList.add('is-sizing');
      pinned = !still && innerHeight >= 560;
      wrap.classList.toggle('is-pin', pinned);
      sizes();
      top = parseFloat(getComputedStyle(card).top) || 0;
      layout();
      if (pinned) onScroll(); else fill(1);
      lastW = list.clientWidth;
      requestAnimationFrame(() => requestAnimationFrame(() => wrap.classList.remove('is-sizing')));
    };
    const jump = (i: number) => {
      i = clamp(i, 0, n - 1);
      if (!pinned) { go(i); fill(1); return; }
      const y = scrollY + wrap.getBoundingClientRect().top - top + ((i + 0.35) / n) * span();
      scrollTo({ top: y, behavior: still ? 'auto' : 'smooth' });
    };

    btns.forEach((b, i) => b.addEventListener('click', () => jump(i)));
    list.addEventListener('keydown', (e) => {
      const k = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0;
      if (!k) return;
      e.preventDefault();
      const i = clamp(cur + k, 0, n - 1);
      jump(i);
      btns[i].focus({ preventScroll: true });
    });
    addEventListener('scroll', () => { if (!q) { q = true; requestAnimationFrame(onScroll); } }, { passive: true });
    let rt = 0;
    const later = () => { cancelAnimationFrame(rt); rt = requestAnimationFrame(measure); };
    addEventListener('resize', later);
    // Width changes that don't come from the window (scrollbar, zoom) are caught here; height changes we cause are ignored.
    new ResizeObserver(() => { if (list.clientWidth !== lastW) later(); }).observe(list);
    document.fonts.ready.then(measure);
    measure();
  });
}

/* Rebrand (round 12, written from scratch): "One template, every brand" as one pinned scroll story.
   Steps: what the template is built for, what stays the same (copies slide out), what changes (they repaint).
   The page scroll drives --s and --c; the three bars jump to a step. Short screens and reduced motion get the end state. */
function rebrand() {
  document.querySelectorAll<HTMLElement>('[data-rb]').forEach((run) => {
    const card = run.querySelector<HTMLElement>('.rb__card')!;
    const steps = [...run.querySelectorAll<HTMLElement>('.rb__step')];
    const bars = [...run.querySelectorAll<HTMLButtonElement>('.rb__bar')];
    const paint = [...run.querySelectorAll<HTMLElement>('.rb__list--paint li')];
    const marks = [0, 0.3, 0.6, 1];
    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    let pinned = false, top = 0, cur = -1, q = false;
    const show = (p: number) => {
      const sv = ease(clamp((p - 0.24) / 0.14));
      const cv = ease(clamp((p - 0.6) / 0.28));
      run.style.setProperty('--s', sv.toFixed(3));
      run.style.setProperty('--c', cv.toFixed(3));
      const k = p < marks[1] ? 0 : p < marks[2] ? 1 : 2;
      if (k !== cur) {
        cur = k;
        steps.forEach((el, i) => el.classList.toggle('is-on', i === k));
        bars.forEach((b, i) => b.setAttribute('aria-pressed', String(i === k)));
      }
      bars.forEach((b, i) => b.style.setProperty('--f', clamp((p - marks[i]) / (marks[i + 1] - marks[i])).toFixed(3)));
      paint.forEach((li, i) => li.classList.toggle('is-on', cv > (i + 0.5) / paint.length));
    };
    const span = () => Math.max(1, run.offsetHeight - card.offsetHeight);
    const onScroll = () => { q = false; if (pinned) show(clamp((top - run.getBoundingClientRect().top) / span())); };
    const measure = () => {
      pinned = !still && innerHeight >= (innerWidth < 900 ? 700 : 600);
      run.classList.toggle('is-pin', pinned);
      top = parseFloat(getComputedStyle(card).top) || 0;
      cur = -1;
      if (pinned) onScroll();
      else { show(1); steps.forEach((el) => el.classList.add('is-on')); }
    };
    bars.forEach((b, i) => b.addEventListener('click', () => {
      if (!pinned) return;
      const at = [0.12, 0.45, 0.96][i];
      scrollTo({ top: scrollY + run.getBoundingClientRect().top - top + at * span(), behavior: 'smooth' });
    }));
    addEventListener('scroll', () => { if (!q) { q = true; requestAnimationFrame(onScroll); } }, { passive: true });
    addEventListener('resize', measure);
    measure();
  });
}

/* Page scroll (round 14, written from scratch): a long landing page read in a browser window, by chapter.
   Pinned (900 x 600 and up): the page scroll moves the landing page inside the window and opens the chapter it reaches.
   Otherwise the window scrolls by itself, and its scroll opens the chapters. A click on a chapter goes there. */
function pageScroll() {
  document.querySelectorAll<HTMLElement>('[data-pg]').forEach((run) => {
    const card = run.querySelector<HTMLElement>('.pg__card')!;
    const win = run.querySelector<HTMLElement>('.pg__win')!;
    const img = run.querySelector<HTMLElement>('.pg__img')!;
    const chs = [...run.querySelectorAll<HTMLElement>('.pg__ch')];
    const btns = chs.map((c) => c.querySelector<HTMLButtonElement>('.pg__btn')!);
    const ys = chs.map((c) => Number(c.dataset.y) || 0);
    const H = Number(run.dataset.h), W = Number(run.dataset.w) || 1440;
    let pinned = false, top = 0, cur = -1, q = false;
    // How much of the landing page (in its own pixels) the window shows at once.
    const seen = () => (W * win.clientHeight) / Math.max(1, win.clientWidth);
    const open = (k: number) => {
      if (k === cur) return;
      cur = k;
      chs.forEach((c, i) => c.classList.toggle('is-on', i === k));
      btns.forEach((b, i) => b.setAttribute('aria-current', i === k ? 'step' : 'false'));
    };
    const at = (y: number) => { let k = 0; ys.forEach((v, i) => { if (y + seen() * 0.35 >= v) k = i; }); return k; };
    const span = () => Math.max(1, run.offsetHeight - card.offsetHeight);
    const show = (p: number) => {
      const y = p * Math.max(0, H - seen());
      img.style.transform = `translateY(${((-y / H) * 100).toFixed(3)}%)`;
      run.style.setProperty('--p', p.toFixed(3));
      open(at(y));
    };
    const onScroll = () => { q = false; if (pinned) show(clamp((top - run.getBoundingClientRect().top) / span())); };
    const measure = () => {
      pinned = !still && innerWidth >= 900 && innerHeight >= 600;
      run.classList.toggle('is-pin', pinned);
      top = parseFloat(getComputedStyle(card).top) || 0;
      if (pinned) onScroll(); else { img.style.transform = ''; open(at((win.scrollTop / Math.max(1, img.clientHeight)) * H)); }
    };
    win.addEventListener('scroll', () => { if (!pinned) open(at((win.scrollTop / Math.max(1, img.clientHeight)) * H)); }, { passive: true });
    btns.forEach((b, i) => b.addEventListener('click', () => {
      if (pinned) {
        const p = Math.min(1, ys[i] / Math.max(1, H - seen()));
        scrollTo({ top: scrollY + run.getBoundingClientRect().top - top + p * span() + 2, behavior: still ? 'auto' : 'smooth' });
      } else {
        win.scrollTo({ top: (ys[i] / H) * img.clientHeight, behavior: still ? 'auto' : 'smooth' });
        open(i);
      }
    }));
    addEventListener('scroll', () => { if (!q) { q = true; requestAnimationFrame(onScroll); } }, { passive: true });
    addEventListener('resize', measure);
    img.addEventListener('load', measure);
    measure();
  });
}

/* Walk (round 15, written from scratch): one task from start to finish on real screens.
   Pinned (900 x 600 and up): the page scroll moves through the steps. Otherwise a tap on a step shows it. */
function walk() {
  document.querySelectorAll<HTMLElement>('[data-wk]').forEach((run) => {
    const card = run.querySelector<HTMLElement>('.wk__card')!;
    const steps = [...run.querySelectorAll<HTMLElement>('.wk__step')];
    const btns = steps.map((x) => x.querySelector<HTMLButtonElement>('.wk__btn')!);
    const imgs = [...run.querySelectorAll<HTMLElement>('.wk__img')];
    const spot = run.querySelector<HTMLElement>('.wk__spot')!;
    const n = steps.length;
    let pinned = false, top = 0, cur = 0, q = false;
    const go = (k: number) => {
      if (k === cur) return;
      cur = k;
      steps.forEach((x, i) => x.classList.toggle('is-on', i === k));
      btns.forEach((b, i) => b.setAttribute('aria-current', i === k ? 'step' : 'false'));
      imgs.forEach((im, i) => im.classList.toggle('is-on', i === k));
      spot.setAttribute('style', steps[k].dataset.spot || '');
    };
    const span = () => Math.max(1, run.offsetHeight - card.offsetHeight);
    const onScroll = () => {
      q = false;
      if (!pinned) return;
      const p = clamp((top - run.getBoundingClientRect().top) / span());
      run.style.setProperty('--p', p.toFixed(3));
      go(Math.min(n - 1, Math.floor(p * n)));
    };
    const measure = () => {
      pinned = !still && innerWidth >= 900 && innerHeight >= 600;
      run.classList.toggle('is-pin', pinned);
      top = parseFloat(getComputedStyle(card).top) || 0;
      onScroll();
    };
    btns.forEach((b, i) => b.addEventListener('click', () => {
      if (!pinned) { go(i); return; }
      scrollTo({ top: scrollY + run.getBoundingClientRect().top - top + ((i + 0.4) / n) * span(), behavior: still ? 'auto' : 'smooth' });
    }));
    addEventListener('scroll', () => { if (!q) { q = true; requestAnimationFrame(onScroll); } }, { passive: true });
    addEventListener('resize', measure);
    measure();
  });
}

/* Round 16 components: chat thread, data path map, annotated screen, workspace tree.
   Each one waits until it is on screen, plays once, and shows its end state under reduced motion. */
const onceInView = (el: Element, fn: () => void, threshold = 0.3) => {
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); fn(); } }, { threshold });
  io.observe(el);
};
function chats() {
  document.querySelectorAll<HTMLElement>('[data-chat]').forEach((root) => {
    if (still) return;
    const msgs = [...root.querySelectorAll<HTMLElement>('.chat__msg')];
    root.classList.add('is-armed');
    onceInView(root, () => {
      let t = 0;
      msgs.forEach((m) => {
        const ai = m.classList.contains('chat__msg--ai');
        setTimeout(() => { m.classList.add('is-shown'); if (ai) m.classList.add('is-typing'); }, t);
        if (ai) { t += 900; setTimeout(() => m.classList.remove('is-typing'), t); t += 700; } else t += 500;
      });
    }, 0.35);
  });
}
function reveals() {
  document.querySelectorAll<HTMLElement>('[data-trust], [data-ana], [data-plan], [data-mini], [data-filing], [data-sbx], [data-orbit]').forEach((root) => {
    if (still) { root.classList.add('is-in'); return; }
    onceInView(root, () => root.classList.add('is-in'), 0.35);
  });
}
function orbits() {
  document.querySelectorAll<HTMLElement>('[data-orbit]').forEach((root) => {
    const parts = [...root.querySelectorAll<HTMLElement>('.wsm__part')];
    const links = [...root.querySelectorAll<SVGGElement>('.wsm__link')];
    const set = (k: string | null) => {
      if (k) root.dataset.on = k; else delete root.dataset.on;
      parts.forEach((p) => p.classList.toggle('is-on', p.dataset.k === k));
      links.forEach((l) => l.classList.toggle('is-on', l.dataset.k === k));
    };
    parts.forEach((p) => {
      p.addEventListener('pointerenter', () => set(p.dataset.k!));
      p.addEventListener('focus', () => set(p.dataset.k!));
      p.addEventListener('click', () => set(root.dataset.on === p.dataset.k ? null : p.dataset.k!));
      p.addEventListener('blur', () => set(null));
    });
    root.querySelector('.wsm__map')!.addEventListener('pointerleave', () => set(null));
  });
}
function trees() {
  document.querySelectorAll<HTMLElement>('[data-tree]').forEach((root) => {
    const base = root.querySelector<SVGGElement>('.tree__base')!;
    const flow = root.querySelector<SVGGElement>('.tree__flow')!;
    const svg = root.querySelector<SVGSVGElement>('.tree__lines')!;
    root.querySelectorAll<HTMLElement>('.tree__ws').forEach((w, k) => w.style.setProperty('--k', String(k)));
    const box = (el: Element) => { const r = el.getBoundingClientRect(), o = root.getBoundingClientRect(); return { x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height }; };
    // A soft S-curve from the bottom middle of one box to the top middle of another.
    const link = (a: Element, b: Element) => {
      const p = box(a), q = box(b);
      const x1 = p.x + p.w / 2, y1 = p.y + p.h, x2 = q.x + q.w / 2, y2 = q.y, m = (y1 + y2) / 2;
      return `M${x1} ${y1}C${x1} ${m} ${x2} ${m} ${x2} ${y2}`;
    };
    const draw = () => {
      const o = root.getBoundingClientRect();
      svg.setAttribute('viewBox', `0 0 ${o.width} ${o.height}`);
      const rootEl = root.querySelector('[data-node="root"]')!;
      const open = root.querySelector('[data-node="open"]')!;
      const panel = root.querySelector('[data-node="panel"]')!;
      const rule = root.querySelector('[data-node="rule"]')!;
      const lines: { d: string; hot?: boolean; delay: number }[] = [];
      root.querySelectorAll('.tree__ws').forEach((w, k) => lines.push({ d: link(rootEl, w), hot: w === open, delay: 0.2 + k * 0.06 }));
      lines.push({ d: link(open, panel), hot: true, delay: 0.8 });
      base.innerHTML = lines.map((l) => `<path d="${l.d}"${l.hot ? ' class="is-hot"' : ''} style="--d:${l.delay}s"/>`).join('');
      base.querySelectorAll('path').forEach((p) => p.style.setProperty('--len', String(Math.ceil(p.getTotalLength()))));
      // The client's instructions flow into every person's conversation.
      // Each line leaves the instructions and comes into the person's card from its right side.
      const r0 = box(rule);
      flow.innerHTML = [...root.querySelectorAll('[data-node="person"]')].map((el) => {
        const p = box(el), x1 = r0.x + r0.w / 2, y1 = r0.y + r0.h, x2 = p.x + p.w, y2 = p.y + p.h / 2;
        return `<path d="M${x1} ${y1}C${x1} ${y2} ${x2 + 60} ${y2} ${x2} ${y2}"/>`;
      }).join('');
    };
    draw();
    new ResizeObserver(() => draw()).observe(root);
    document.fonts.ready.then(draw);
    if (still) root.classList.add('is-in'); else onceInView(root, () => root.classList.add('is-in'), 0.25);
  });
}

/* Line icons, the same on every page: white strokes that draw as their card arrives,
   then take the project colour and draw again when the card is pointed at. No tiles behind them. */
function lineIcons() {
  const pairs: [string, string][] = [['.fact', '.fact__ico'], ['.tool', '.tool__ico'], ['.flow3 > li', '.flow3__ico'], ['.cut > li', '.cut__ico'], ['.why > li', '.why__ico'], ['.res__item', '.res__ico']];
  const hosts: HTMLElement[] = [];
  pairs.forEach(([h, i]) => document.querySelectorAll<HTMLElement>(h).forEach((host) => {
    const ico = host.querySelector<HTMLElement>(i);
    if (!ico) return;
    ico.classList.add('lico');
    host.classList.add('lico-host');
    ico.querySelectorAll('svg *').forEach((el) => el.setAttribute('pathLength', '1'));
    host.style.setProperty('--k', String([...host.parentElement!.children].indexOf(host) % 4));
    hosts.push(host);
  }));
  document.querySelectorAll('.learn__label svg *').forEach((el) => el.setAttribute('pathLength', '1'));
  if (still) { hosts.forEach((h) => h.classList.add('is-drawn', 'is-done')); return; }
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    const h = e.target as HTMLElement;
    io.unobserve(h);
    h.classList.add('is-drawn');
    h.querySelector('.lico svg *')?.addEventListener('animationend', () => h.classList.add('is-done'), { once: true });
  }), { threshold: 0.35 });
  hosts.forEach((h) => io.observe(h));
}

/* Pipeline (original code after the description of React Bits Pro "Pipeline"): the design tokens travel
   from Figma to the platforms. Each step runs, is ticked, and fills the connector to the next; it loops while in view. */
function pipeline() {
  document.querySelectorAll<HTMLElement>('[data-pipe]').forEach((root) => {
    const nodes = (n: number) => [...root.querySelectorAll<HTMLElement>(`.pipe__node[data-n="${n}"]`)];
    const link = (n: number) => root.querySelector<HTMLElement>(`.pipe__link[data-n="${n}"]`);
    if (still) { root.querySelectorAll('.pipe__node').forEach((n) => n.classList.add('is-done')); root.querySelectorAll('.pipe__link').forEach((l) => l.classList.add('is-fill')); return; }
    const RUN = 1100, FILL = 600, REST = 2200;
    let timers: number[] = [], on = false;
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));
    const reset = () => {
      timers.forEach(clearTimeout); timers = [];
      root.classList.add('is-reset');
      root.querySelectorAll('.is-run, .is-done, .is-fill').forEach((el) => el.classList.remove('is-run', 'is-done', 'is-fill'));
      requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('is-reset')));
    };
    const run = () => {
      reset();
      let t = 450;
      for (let n = 0; n <= 3; n++) {
        const at = t;
        later(() => nodes(n).forEach((x) => x.classList.add('is-run')), at);
        later(() => nodes(n).forEach((x) => { x.classList.remove('is-run'); x.classList.add('is-done'); }), at + RUN);
        t += RUN;
        if (n < 3) { later(() => link(n)?.classList.add('is-fill'), t); t += FILL; }
      }
      later(() => { if (on) run(); }, t + REST);
    };
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !on) { on = true; run(); }
      else if (!e.isIntersecting && on) { on = false; timers.forEach(clearTimeout); timers = []; }
    }, { threshold: 0.4 }).observe(root);
  });
}

/* Screen tour: a wide screen played like a short film, with no controls. The camera frames each detail the
   text names, a label says what it is, and a reading line runs down the Hermes answer. Runs only on screen,
   pauses under the pointer, loops. Reduced motion: the whole screen, still. */
function tours() {
  document.querySelectorAll<HTMLElement>('[data-tour]').forEach((root) => {
    if (still) return;
    type Step = { at: [number, number, number]; label: string; read?: [number, number, number, number] };
    const steps = JSON.parse(root.dataset.tour!) as Step[];
    const cam = root.querySelector<HTMLElement>('.tour__cam')!;
    const cap = root.querySelector<HTMLElement>('.tour__cap')!;
    const txt = root.querySelector<HTMLElement>('.tour__txt')!;
    const band = root.querySelector<HTMLElement>('.tour__read')!;
    const prog = root.querySelector<HTMLElement>('.tour__prog i')!;
    const MOVE = 1300;
    const hold = steps.map((s) => (s.read ? 5200 : s.at[2] === 1 ? 2400 : 3000));
    const dur = hold.map((h) => MOVE + h), total = dur.reduce((a, b) => a + b, 0);
    let t = 0, cur = -1, last = 0, raf = 0, seen = false, over = false;
    const frame = (s: Step) => {
      const [x, y, w] = s.at;
      cam.style.transform = `scale(${(1 / w).toFixed(4)}) translate(${(-x * 100).toFixed(2)}%, ${(-y * 100).toFixed(2)}%)`;
    };
    const go = (i: number) => {
      cur = i;
      frame(steps[i]);
      cap.classList.remove('is-on');
      band.classList.remove('is-on');
      window.setTimeout(() => {
        if (cur !== i) return;
        txt.textContent = steps[i].label;
        cap.classList.toggle('is-on', !!steps[i].label);
      }, MOVE * 0.6);
    };
    const tick = (now: number) => {
      raf = 0;
      t = (t + Math.min(64, now - (last || now))) % total;
      last = now;
      let i = 0, a = t;
      while (a >= dur[i]) { a -= dur[i]; i++; }
      if (i !== cur) go(i);
      // The reading line: once the camera has arrived, it runs down the answer, line by line.
      const r = steps[i].read;
      if (r && a > MOVE) {
        const u = Math.min(1, (a - MOVE) / (hold[i] - 600)), lh = 0.032;
        band.style.left = `${r[0] * 100}%`; band.style.width = `${r[2] * 100}%`; band.style.height = `${lh * 100}%`;
        band.style.top = `${(r[1] + (r[3] - lh) * u) * 100}%`;
        band.classList.add('is-on');
      } else if (band.classList.contains('is-on') && !r) band.classList.remove('is-on');
      prog.style.transform = `scaleX(${(t / total).toFixed(4)})`;
      if (seen && !over) raf = requestAnimationFrame(tick);
    };
    const play = () => { if (!raf && seen && !over) { last = performance.now(); raf = requestAnimationFrame(tick); } };
    root.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') over = true; });
    root.addEventListener('pointerleave', () => { over = false; play(); });
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) play(); }, { threshold: 0.45 }).observe(root);
    go(0);
  });
}

/* Decision videos: AV1 WebM where the browser plays it, H.264 MP4 otherwise; the 1280 cut on small or
   data-saving screens. Nothing loads until the video is near; it plays only on screen. Reduced motion: the poster,
   and a click plays it. */
function videos() {
  document.querySelectorAll<HTMLElement>('[data-vid]').forEach((box) => {
    const v = box.querySelector('video')!;
    const base = box.dataset.vid!;
    let loaded = false, wanted = !still, seen = false;
    const load = () => {
      if (loaded) return;
      loaded = true;
      const small = innerWidth < 900 || (navigator as any).connection?.saveData;
      const q = small ? '720' : '1080';
      v.innerHTML = `<source src="${base}-${q}.webm" type='video/webm; codecs="av01.0.08M.08"'><source src="${base}-${q}.mp4" type="video/mp4">`;
      v.load();
    };
    const sync = () => {
      box.classList.toggle('is-paused', !wanted);
      if (seen && wanted) { load(); v.play().catch(() => {}); } else v.pause();
    };
    new IntersectionObserver(([e]) => { if (e.isIntersecting) load(); }, { rootMargin: '400px 0px' }).observe(box);
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync(); }, { threshold: 0.35 }).observe(box);
    box.addEventListener('click', () => { wanted = !wanted; sync(); });
    sync();
  });
}

tileReveal();
contents();
pipeline();
tours();
videos();
signalMap();
centerFlow();
dial();
rebrand();
pageScroll();
walk();
chats();
reveals();
trees();
orbits();
lineIcons();
