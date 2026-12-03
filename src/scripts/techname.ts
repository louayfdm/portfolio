/*
 * Home header name (round 12): a plain TypeScript port of "Tech Text" from React Bits (reactbits.dev),
 * used only inside this website, with the settings Louay picked: intro "metrics" (2.8 s), solid outline
 * 1.25 px, no specks, no labels, bounce 0.75.
 *
 * Changes for this site:
 * - The letters are drawn exactly where the real HTML name puts them, so the name can wrap onto several
 *   lines (phones) and stays the real, readable heading for screen readers and search.
 * - The outline and the fill are drawn on one canvas from the same letter images, so they can't drift
 *   apart while the name loads (the glitch of the previous SVG outline over HTML letters).
 * - Only the parts used here are kept: the "metrics" intro, letter reveal, selection frame, drag, click
 *   kick and the idle sweep. Round 13: the sweep and the click kick are switched off, and the intro draws
 *   only the top and bottom guide lines of each line.
 *
 * Original component: React Bits, Copyright (c) 2026 David Haz.
 * MIT + Commons Clause License Condition v1.0
 * Permission is hereby granted, free of charge, to any person obtaining a copy of this software and
 * associated documentation files (the "Software"), to deal in the Software without restriction, including
 * without limitation the rights to use, copy, modify, merge, publish, and distribute the Software as part of
 * an application, website, or product, subject to the following conditions:
 * The above copyright notice and this permission notice shall be included in all copies or substantial
 * portions of the Software.
 * Commons Clause Restriction: You may use this Software, including for any commercial purpose, so long as you
 * do not sell, sublicense, or redistribute the components themselves-whether alone, in a bundle, or as a
 * ported version.
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT
 * LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO
 * EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
 * IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE
 * USE OR OTHER DEALINGS IN THE SOFTWARE.
 */

type Box = { x1: number; y1: number; x2: number; y2: number };
type Art = { image: HTMLCanvasElement; left: number; top: number };
type Band = { y0: number; y1: number; up: boolean; order: number };
type Row = { baseline: number; left: number; right: number; top: number; bottom: number; lines: number[]; bands: Band[] };
type Glyph = {
  char: string; x: number; box: Box; row: number; index: number;
  offset: { x: number; y: number }; velocity: { x: number; y: number };
  outline: number; fill: Art; dashes: Art;
};
type Kick = { index: number; at: number; velocity: number };

const S = {
  strokeWidth: 1.25, reach: 200, bounce: 0.75, speed: 1, introDuration: 2.8,
  sweep: false, selection: true, draggable: true, clickKick: false,
};
const SPRING = 320, INTRO_DELAY = 0.15, KICK_DECAY = 0.62;

const approach = (c: number, t: number, dt: number, s: number) => c + (t - c) * (1 - Math.exp(-dt / s));
const clamp01 = (v: number) => Math.min(1, Math.max(0, Number(v) || 0));
const smoothstep = (a: number, b: number, v: number) => { const t = clamp01((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const STRETCH: Record<string, string> = { '50%': 'ultra-condensed', '62.5%': 'extra-condensed', '75%': 'condensed', '87.5%': 'semi-condensed', '100%': 'normal', '112.5%': 'semi-expanded', '125%': 'expanded', '150%': 'extra-expanded', '200%': 'ultra-expanded' };

/** Returns false when this browser can't draw the name with the right width (no canvas fontStretch). */
export function techName(name: HTMLElement, still: boolean): boolean {
  const letters = [...name.querySelectorAll<HTMLElement>('.l')];
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const probe = document.createElement('canvas').getContext('2d');
  if (!ctx || !probe || !letters.length) return false;
  const cs0 = getComputedStyle(name);
  const stretch = STRETCH[cs0.fontStretch] ?? cs0.fontStretch;
  if (stretch !== 'normal' && !('fontStretch' in ctx)) return false;

  canvas.className = 'hero__tech';
  canvas.setAttribute('aria-hidden', 'true');
  name.append(canvas);
  name.classList.add('is-tech');

  let P = 0, width = 1, height = 1, dpr = 1, size = 100, raf = 0, last = performance.now();
  let visible = true, layoutKey = '', rows: Row[] = [], glyphs: Glyph[] = [];
  let clock = 0, pulse = 0, placed = false, dragging = -1, cursor = '', introClock = 0;
  let ink = '#F2F2EE';
  const kicks: Kick[] = [];
  const press = { x: 0, y: 0, time: 0, index: -1 };
  const pointer = { x: 0, y: 0, inside: false };
  const grab = { x: 0, y: 0 };
  const lens = { x: 0, y: 0 };
  const frame = { x1: 0, y1: 0, x2: 0, y2: 0, alpha: 0, index: -1 };

  const setFont = (c: CanvasRenderingContext2D) => {
    const cs = getComputedStyle(name);
    c.font = `${cs.fontWeight} ${size}px ${cs.fontFamily}`;
    if ('fontStretch' in c) (c as any).fontStretch = stretch;
    if ('letterSpacing' in c) (c as any).letterSpacing = '0px';
    c.textAlign = 'left';
    c.textBaseline = 'alphabetic';
  };

  const sprite = (g: { char: string; x: number; box: Box }, baseline: number, stroke: boolean): Art => {
    const pad = Math.ceil(S.strokeWidth * 2 + 4);
    const left = g.box.x1 - pad, top = g.box.y1 - pad;
    const w = g.box.x2 - g.box.x1 + pad * 2, h = g.box.y2 - g.box.y1 + pad * 2;
    const image = document.createElement('canvas');
    image.width = Math.max(1, Math.ceil(w * dpr));
    image.height = Math.max(1, Math.ceil(h * dpr));
    const c = image.getContext('2d');
    if (!c) return { image, left, top };
    c.setTransform(dpr, 0, 0, dpr, -left * dpr, -top * dpr);
    setFont(c);
    if (stroke) {
      // A solid outline drawn on both sides of the edge, then the inside cut away: only the outer line stays.
      c.lineJoin = 'round';
      c.lineWidth = S.strokeWidth * 2;
      c.strokeStyle = ink;
      c.strokeText(g.char, g.x, baseline);
      c.globalCompositeOperation = 'destination-out';
      c.fillStyle = '#000';
      c.fillText(g.char, g.x, baseline);
      c.globalCompositeOperation = 'source-over';
    } else {
      c.fillStyle = ink;
      c.fillText(g.char, g.x, baseline);
    }
    return { image, left, top };
  };

  // Where the HTML puts each letter: its left edge, and its baseline read from a zero-size probe placed after it.
  const baseOf = (l: HTMLElement, top: number) => {
    const p = document.createElement('span');
    p.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
    l.after(p);
    const y = p.getBoundingClientRect().top - top;
    p.remove();
    return y;
  };

  const ensureLayout = () => {
    const box = name.getBoundingClientRect();
    const cs = getComputedStyle(name);
    const key = [box.width, box.height, cs.fontSize, cs.fontFamily, devicePixelRatio].join('|');
    if (key === layoutKey && glyphs.length) return;
    layoutKey = key;
    ink = cs.color;
    size = parseFloat(cs.fontSize);
    P = Math.round(size * 0.6);
    width = box.width + P * 2;
    height = box.height + P * 2;
    dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.style.left = `${-P}px`;
    canvas.style.top = `${-P}px`;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    setFont(probe);

    const placedLetters = letters.map((l) => ({ l, x: l.getBoundingClientRect().left - box.left + P, base: baseOf(l, box.top) + P }));
    const bases = [...new Set(placedLetters.map((p) => Math.round(p.base)))].sort((a, b) => a - b);
    const asc = (ch: string) => probe.measureText(ch).actualBoundingBoxAscent;
    rows = bases.map((b) => {
      const xH = b - asc('x'), cap = b - asc('H'), desc = b + probe.measureText('p').actualBoundingBoxDescent;
      return {
        baseline: b, left: Infinity, right: -Infinity, top: cap, bottom: b,
        lines: [cap, b], // only the top and bottom of each line of the name (round 13)
        bands: [
          { y0: xH, y1: b, up: true, order: 0 },
          { y0: cap, y1: xH, up: true, order: 1 },
          { y0: cap - size * 0.06, y1: cap, up: true, order: 2 },
          { y0: b, y1: b + size * 0.06, up: false, order: 1 },
        ],
      };
    });
    const previous = glyphs;
    glyphs = placedLetters.map(({ l, x, base }, i) => {
      const t = cs.textTransform, raw = l.textContent || '';
      const char = t === 'uppercase' ? raw.toUpperCase() : t === 'lowercase' ? raw.toLowerCase() : raw;
      const m = probe.measureText(char);
      const row = bases.indexOf(Math.round(base));
      const r = rows[row];
      const b = r.baseline;
      const g = { char, x, box: { x1: x - m.actualBoundingBoxLeft, y1: b - m.actualBoundingBoxAscent, x2: x + m.actualBoundingBoxRight, y2: b + m.actualBoundingBoxDescent } };
      r.left = Math.min(r.left, g.box.x1);
      r.right = Math.max(r.right, g.box.x2);
      const kept = previous[i];
      return {
        ...g, row, index: i,
        offset: kept ? kept.offset : { x: 0, y: 0 },
        velocity: kept ? kept.velocity : { x: 0, y: 0 },
        outline: kept ? kept.outline : 0,
        fill: sprite(g, b, false),
        dashes: sprite(g, b, true),
      };
    });
  };

  const glyphAt = (x: number, y: number) => {
    let row = -1, rd = Infinity;
    rows.forEach((r, k) => {
      if (y < r.top - 24 || y > r.bottom + 24) return;
      const d = Math.abs(y - (r.top + r.bottom) / 2);
      if (d < rd) { rd = d; row = k; }
    });
    if (row < 0) return -1;
    let best = -1, bd = Infinity;
    glyphs.forEach((g, i) => {
      if (g.row !== row) return;
      const x1 = g.box.x1 + g.offset.x, x2 = g.box.x2 + g.offset.x;
      const d = x < x1 ? x1 - x : x > x2 ? x - x2 : 0;
      if (d < bd) { bd = d; best = i; }
    });
    return bd < 28 ? best : -1;
  };

  const blit = (art: Art, dx: number, dy: number) => {
    ctx.drawImage(art.image, Math.round((art.left + dx) * dpr), Math.round((art.top + dy) * dpr));
  };
  const crisp = (v: number) => (Math.round(v * dpr) + 0.5) / dpr;

  const drawFrame = () => {
    const g = glyphs[frame.index];
    if (!g || frame.alpha < 0.01) return;
    const a = frame.alpha;
    const x1 = crisp(frame.x1), y1 = crisp(frame.y1), x2 = crisp(frame.x2), y2 = crisp(frame.y2);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = ink;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1;
    const moved = Math.hypot(g.offset.x, g.offset.y);
    if (moved > 1) {
      const hx = (g.box.x1 + g.box.x2) / 2, hy = (g.box.y1 + g.box.y2) / 2;
      ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx + g.offset.x, hy + g.offset.y);
      ctx.setLineDash([3, 4]); ctx.globalAlpha = 0.45 * a; ctx.stroke(); ctx.setLineDash([]);
      ctx.beginPath(); ctx.rect(Math.round(hx) - 2, Math.round(hy) - 2, 4, 4); ctx.globalAlpha = 0.7 * a; ctx.fill();
    }
    ctx.beginPath(); ctx.rect(x1, y1, x2 - x1, y2 - y1); ctx.globalAlpha = 0.5 * a; ctx.stroke();
    ctx.beginPath();
    for (const [cx, cy] of [[x1, y1], [x2, y1], [x2, y2], [x1, y2]]) ctx.rect(Math.round(cx) - 2, Math.round(cy) - 2, 5, 5);
    ctx.globalAlpha = 0.95 * a; ctx.fill();
    ctx.globalAlpha = 1;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
  };

  // Intro: the type's guide lines (baseline, x-height, cap height, descender) draw across each line of the name.
  const drawLines = (alpha: number, growth: (k: number) => number) => {
    const pad = Math.max(12, size * 0.12);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.strokeStyle = ink; ctx.fillStyle = ink; ctx.lineWidth = 1;
    rows.forEach((r, ri) => {
      const x1 = Math.round(r.left - pad), x2 = Math.round(r.right + pad);
      r.lines.forEach((ly, k) => {
        const grow = growth(k + ri * 0.5);
        if (grow <= 0.001) return;
        const y = crisp(ly), end = x1 + (x2 - x1) * grow;
        ctx.globalAlpha = alpha * 0.4;
        ctx.beginPath(); ctx.moveTo(x1, y); ctx.lineTo(end, y); ctx.stroke();
        ctx.globalAlpha = alpha * 0.9;
        ctx.fillRect(x1 - 1, Math.round(ly) - 1, 3, 3);
        ctx.fillRect(Math.round(end) - 1, Math.round(ly) - 1, 3, 3);
      });
    });
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
  };

  // Intro: each letter shows its outline, then fills band by band between the guide lines.
  const drawFilling = (g: Glyph, lead: number, progress: number) => {
    const art = g.fill;
    const left = Math.floor(art.left * dpr), top = Math.floor(art.top * dpr);
    const w = art.image.width + 2, h = art.image.height + 2;
    const fill = clamp01((progress - 0.24 - 0.28 * lead) / 0.48);
    const rects: [number, number][] = [];
    for (const band of rows[g.row].bands) {
      const amount = smoothstep(0.3 * band.order, 0.3 * band.order + 0.4, fill);
      if (amount <= 0) continue;
      const span = (band.y1 - band.y0) * amount;
      const y0 = Math.round((band.up ? band.y1 - span : band.y0) * dpr);
      const y1 = Math.round((band.up ? band.y1 : band.y0 + span) * dpr);
      if (y1 > y0) rects.push([y0, y1 - y0]);
    }
    const outline = smoothstep(0.08 + 0.2 * lead, 0.22 + 0.2 * lead, progress);
    if (outline > 0.001) {
      ctx.save(); ctx.beginPath();
      ctx.rect(left - 2, top - 2, w + 2, h + 2);
      for (const [y, span] of rects) ctx.rect(left - 2, y, w + 2, span);
      ctx.clip('evenodd');
      ctx.globalAlpha = outline;
      blit(g.dashes, 0, 0);
      ctx.restore();
    }
    if (rects.length) {
      ctx.save(); ctx.beginPath();
      for (const [y, span] of rects) ctx.rect(left - 2, y, w + 2, span);
      ctx.clip();
      blit(g.fill, 0, 0);
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  };

  const kick = (index: number) => {
    const strength = size * 11;
    kicks.push({ index, at: pulse, velocity: strength });
    for (let d = 1; d < glyphs.length; d++) {
      const v = strength * Math.pow(KICK_DECAY, d);
      if (v < 30) break;
      for (const j of [index - d, index + d]) if (j >= 0 && j < glyphs.length) kicks.push({ index: j, at: pulse + d * 0.055, velocity: v });
    }
    wake();
  };

  // Idle sweep: with no pointer on the name, the focus travels along the lines in reading order.
  const sweepTarget = (): [number, number] => {
    const total = rows.reduce((s, r) => s + (r.right - r.left), 0);
    let u = (0.5 - 0.5 * Math.cos(clock * 0.45)) * total;
    for (let k = 0; k < rows.length; k++) {
      const r = rows[k], w = r.right - r.left;
      if (u <= w || k === rows.length - 1) return [r.left + Math.min(u, w), r.top + (r.bottom - r.top) * (0.45 + 0.1 * Math.sin(clock * 0.8))];
      u -= w;
    }
    return [0, 0];
  };

  const tick = (now: number) => {
    raf = 0;
    ensureLayout();
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    const damping = 2 * Math.sqrt(SPRING) * (1 - clamp01(S.bounce) * 0.96);
    const introOn = !still && glyphs.length > 0;
    if (introOn) introClock += dt;
    const progress = introOn ? clamp01((introClock - INTRO_DELAY) / S.introDuration) : 1;
    const introducing = introOn && progress < 1;

    const sweeping = !introducing && S.sweep && !still && !pointer.inside && dragging < 0;
    if (sweeping) clock += dt * S.speed;
    pulse += dt;
    let tx = pointer.x, ty = pointer.y;
    if (sweeping) [tx, ty] = sweepTarget();
    const active = !introducing && (pointer.inside || sweeping || dragging >= 0);
    if (active && !placed) { lens.x = tx; lens.y = ty; }
    if (active) {
      const lag = pointer.inside ? 0.05 : 0.22;
      lens.x = approach(lens.x, tx, dt, lag);
      lens.y = approach(lens.y, ty, dt, lag);
    }
    placed = active;

    for (let k = kicks.length - 1; k >= 0; k--) {
      if (kicks[k].at > pulse) continue;
      const g = glyphs[kicks[k].index];
      if (g) g.velocity.y -= kicks[k].velocity;
      kicks.splice(k, 1);
    }

    let moving = false;
    glyphs.forEach((g, i) => {
      if (i === dragging) {
        g.offset.x = approach(g.offset.x, pointer.x - grab.x, dt, 0.03);
        g.offset.y = approach(g.offset.y, pointer.y - grab.y, dt, 0.03);
        g.velocity.x = 0; g.velocity.y = 0;
        moving = true;
        return;
      }
      const { offset: o, velocity: v } = g;
      if (Math.abs(o.x) < 0.05 && Math.abs(o.y) < 0.05 && Math.hypot(v.x, v.y) < 0.5) { o.x = 0; o.y = 0; v.x = 0; v.y = 0; return; }
      v.x += (-SPRING * o.x - damping * v.x) * dt;
      v.y += (-SPRING * o.y - damping * v.y) * dt;
      o.x += v.x * dt; o.y += v.y * dt;
      moving = true;
    });

    const focus = introducing ? -1 : dragging >= 0 ? dragging : active ? glyphAt(lens.x, lens.y) : -1;
    if (focus >= 0 && S.selection) {
      const g = glyphs[focus];
      const bx1 = g.box.x1 + g.offset.x - 6, by1 = g.box.y1 + g.offset.y - 6;
      const bx2 = g.box.x2 + g.offset.x + 6, by2 = g.box.y2 + g.offset.y + 6;
      if (frame.index < 0 || frame.alpha < 0.02) { frame.x1 = bx1; frame.y1 = by1; frame.x2 = bx2; frame.y2 = by2; }
      const glide = focus === dragging ? 0.02 : 0.08;
      frame.x1 = approach(frame.x1, bx1, dt, glide);
      frame.y1 = approach(frame.y1, by1, dt, glide);
      frame.x2 = approach(frame.x2, bx2, dt, glide);
      frame.y2 = approach(frame.y2, by2, dt, glide);
      frame.index = focus;
    }
    frame.alpha = approach(frame.alpha, focus >= 0 && S.selection ? 1 : 0, dt, 0.1);

    glyphs.forEach((g, i) => {
      const target = !introducing && i === focus && i !== dragging ? 1 : 0;
      g.outline = approach(g.outline, target, dt, 0.09);
      if (Math.abs(g.outline - target) > 0.002) moving = true;
      else g.outline = target;
    });

    const hovering = !introducing && focus >= 0 && pointer.inside;
    const next = dragging >= 0 ? 'grabbing' : hovering ? 'grab' : '';
    if (next !== cursor) { cursor = next; name.style.cursor = next; }

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // A moved letter leaves its outline at home, so you can see where it springs back to.
    for (const g of glyphs) {
      const moved = Math.hypot(g.offset.x, g.offset.y);
      if (moved > 1) { ctx.globalAlpha = Math.min(1, moved / 24) * 0.55; blit(g.dashes, 0, 0); ctx.globalAlpha = 1; }
    }
    if (introducing) drawLines(1 - smoothstep(0.84, 1, progress), (k) => smoothstep(0.02 + 0.04 * k, 0.2 + 0.04 * k, progress));
    glyphs.forEach((g, i) => {
      if (introducing) {
        const lead = glyphs.length > 1 ? i / (glyphs.length - 1) : 0;
        if (progress < 0.72 + 0.28 * lead) { drawFilling(g, lead, progress); return; }
      }
      if (g.outline < 0.999) { ctx.globalAlpha = 1 - g.outline; blit(g.fill, g.offset.x, g.offset.y); }
      if (g.outline > 0.001) { ctx.globalAlpha = g.outline; blit(g.dashes, g.offset.x, g.offset.y); }
      ctx.globalAlpha = 1;
    });
    drawFrame();

    const settling = moving || introducing || kicks.length > 0 || (frame.alpha > 0.01 && frame.alpha < 0.99);
    if ((active || settling) && visible) raf = requestAnimationFrame(tick);
  };

  const wake = () => {
    if (raf || !visible) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  };

  const locate = (e: PointerEvent) => {
    const r = canvas.getBoundingClientRect();
    pointer.x = e.clientX - r.left;
    pointer.y = e.clientY - r.top;
  };
  const introRunning = () => !still && introClock - INTRO_DELAY < S.introDuration;
  name.addEventListener('pointermove', (e) => { locate(e); pointer.inside = true; wake(); }, { passive: true });
  name.addEventListener('pointerenter', (e) => { locate(e); pointer.inside = true; wake(); }, { passive: true });
  name.addEventListener('pointerleave', () => { if (dragging >= 0) return; pointer.inside = false; wake(); });
  name.addEventListener('pointerdown', (e) => {
    locate(e);
    pointer.inside = true;
    const primary = e.pointerType !== 'mouse' || e.button === 0;
    const index = introRunning() || !primary ? -1 : glyphAt(pointer.x, pointer.y);
    Object.assign(press, { x: pointer.x, y: pointer.y, time: performance.now(), index });
    if (S.draggable && index >= 0) {
      dragging = index;
      grab.x = pointer.x - glyphs[index].offset.x;
      grab.y = pointer.y - glyphs[index].offset.y;
      name.setPointerCapture?.(e.pointerId);
    }
    wake();
  });
  const up = (e: PointerEvent) => {
    if (dragging >= 0) {
      dragging = -1;
      name.releasePointerCapture?.(e.pointerId);
      const r = name.getBoundingClientRect();
      pointer.inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    }
    if (e.type === 'pointerup' && press.index >= 0 && S.clickKick && !still && performance.now() - press.time < 450) {
      locate(e);
      if (Math.hypot(pointer.x - press.x, pointer.y - press.y) < 6) kick(press.index);
    }
    press.index = -1;
    wake();
  };
  name.addEventListener('pointerup', up);
  name.addEventListener('pointercancel', up);

  new ResizeObserver(() => { layoutKey = ''; wake(); }).observe(name);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; wake(); }).observe(name);
  wake();
  return true;
}
