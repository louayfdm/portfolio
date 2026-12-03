// Home header. The name is a port of React Bits Tech Text (round 12, see techname.ts); the dot field is original
// code after React Bits DotGrid (reactbits.dev, MIT + Commons Clause). Plain TypeScript, used only inside this website.
import { techName } from './techname';

const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/* Name: Tech Text (see techname.ts). It waits for the real font, because every letter is drawn where the
   HTML puts it. If the font never arrives, or the browser can't draw the expanded width, the plain name shows. */
function name() {
  const el = document.querySelector<HTMLElement>('.hero__name');
  if (!el) return;
  const plain = () => el.classList.add('is-plain');
  const cs = getComputedStyle(el);
  const face = document.fonts.load(`${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`, el.textContent || 'A')
    .then((f) => document.fonts.ready.then(() => f.length > 0))
    .catch(() => false);
  const late = new Promise<boolean>((r) => setTimeout(() => r(false), 3000));
  Promise.race([face, late]).then((ok) => {
    if (!ok) return plain();
    requestAnimationFrame(() => { if (!techName(el, still)) plain(); });
  });
}

/* DotGrid: dots on a 24px grid. Near the pointer they brighten and are pushed away, then spring back.
   A click sends a ring through the field. Touch and reduced motion get the same grid, still. */
function dots() {
  const host = document.querySelector<HTMLElement>('[data-dots]');
  if (!host || !fine || still) return;
  const hero = host.parentElement!;
  const cv = document.createElement('canvas');
  host.append(cv);
  host.classList.add('is-live');
  const ctx = cv.getContext('2d')!;
  const GAP = 24, R = 150, PUSH = 11;
  let w = 0, h = 0, dpr = 1, pts: Float32Array = new Float32Array(0);
  let px = -9999, py = -9999, cx = -9999, cy = -9999, a = 0, ta = 0, raf = 0, seen = true;
  const rings: { x: number; y: number; t0: number }[] = [];

  const size = () => {
    const r = host.getBoundingClientRect();
    dpr = Math.min(2, devicePixelRatio || 1);
    w = r.width; h = r.height;
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    const ox = (w / 2) % GAP, oy = (h / 2) % GAP, list: number[] = [];
    for (let y = oy; y < h; y += GAP) for (let x = ox; x < w; x += GAP) list.push(x, y);
    pts = new Float32Array(list);
    draw(performance.now());
  };
  const draw = (now: number) => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    for (let i = rings.length - 1; i >= 0; i--) if (now - rings[i].t0 > 1100) rings.splice(i, 1);
    for (let i = 0; i < pts.length; i += 2) {
      let x = pts[i], y = pts[i + 1], glow = 0;
      if (a > 0.01) {
        const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy);
        if (d < R) {
          const k = 1 - d / R, f = k * k * a;
          glow = Math.max(glow, f);
          if (d > 0.1) { x += (dx / d) * f * PUSH; y += (dy / d) * f * PUSH; }
        }
      }
      for (const rg of rings) {
        const t = (now - rg.t0) / 1100, rad = t * 520, dx = x - rg.x, dy = y - rg.y, d = Math.hypot(dx, dy);
        const k = Math.max(0, 1 - Math.abs(d - rad) / 46) * (1 - t);
        if (k > 0 && d > 0.1) { x += (dx / d) * k * 9; y += (dy / d) * k * 9; glow = Math.max(glow, k); }
      }
      ctx.globalAlpha = 0.1 + 0.42 * glow;
      ctx.fillStyle = '#F2F2EE';
      ctx.beginPath();
      ctx.arc(x, y, 1 + 0.8 * glow, 0, 6.2832);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  };
  const tick = (now: number) => {
    raf = 0;
    cx += (px - cx) * 0.18; cy += (py - cy) * 0.18; a += (ta - a) * 0.1;
    draw(now);
    const busy = Math.abs(px - cx) > 0.3 || Math.abs(py - cy) > 0.3 || Math.abs(ta - a) > 0.004 || rings.length > 0;
    if (seen && busy) raf = requestAnimationFrame(tick);
  };
  const wake = () => { if (!raf && seen) raf = requestAnimationFrame(tick); };
  hero.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = host.getBoundingClientRect();
    px = e.clientX - r.left; py = e.clientY - r.top;
    if (ta === 0) { cx = px; cy = py; }
    ta = 1; wake();
  }, { passive: true });
  hero.addEventListener('pointerleave', () => { ta = 0; wake(); });
  hero.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || (e.target as Element).closest('a, button')) return;
    const r = host.getBoundingClientRect();
    rings.push({ x: e.clientX - r.left, y: e.clientY - r.top, t0: performance.now() });
    if (rings.length > 3) rings.shift();
    wake();
  });
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen) wake(); }).observe(host);
  new ResizeObserver(size).observe(host);
  void clamp;
}

name();
dots();
