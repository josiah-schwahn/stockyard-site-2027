// Block-fill hover effect. Faint, varied-size blocks (or dots) pop in behind an element on hover,
// using the intro loader's spring. Reusable: add data-blockfx="<preset>" to any positioned element.
// Presets: sq-centre, sq-pointer, dot-centre, sq-depth, sq-flicker, sq-sweep.

type Cell = { x: number; y: number; s: number; a: number; d: number; z: number; j: number };
const spring = (t: number) => 1 - Math.cos(t * Math.PI * 2.6) * Math.exp(-t * 3.2);
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

function attach(el: HTMLElement) {
  if (el.dataset.blockfxReady) return; el.dataset.blockfxReady = '1';
  // 'sy' = the locked Stockyard fill (Josiah 2026-12-17): stepped left-to-right sweep, 10px spacing, 60% brightness, blocks 20% smaller
  const locked = el.dataset.blockfx === 'sy';
  const preset = locked ? 'sq-sweep' : (el.dataset.blockfx || 'sq-centre');
  // optional tuning: data-blockfx-gap (grid spacing px), data-blockfx-alpha (brightness multiplier), data-blockfx-skip (share of empty cells)
  const GAP = Number(el.dataset.blockfxGap) || (locked ? 10 : 0), AM = Number(el.dataset.blockfxAlpha) || (locked ? .6 : 1), SKIP = Number(el.dataset.blockfxSkip) || 0, SZ = Number(el.dataset.blockfxSize) || (locked ? .8 : 1);
  const dots = preset.startsWith('dot');
  const cv = document.createElement('canvas'); cv.className = 'blockfx'; cv.setAttribute('aria-hidden', 'true');
  el.prepend(cv);
  const cx = cv.getContext('2d')!;
  let W = 0, H = 0, cells: Cell[] = [], ox = .5, oy = .5;
  let on = false, tOn = 0, tOff = 0, raf = 0, px = 0, py = 0;

  const build = () => {
    const r = el.getBoundingClientRect(); W = r.width; H = r.height;
    const dp = Math.min(devicePixelRatio || 1, 2); cv.width = W * dp; cv.height = H * dp; cx.setTransform(dp, 0, 0, dp, 0, 0);
    const G = GAP || (preset === 'sq-depth' ? 6 : 7), S = preset === 'sq-depth' ? 6 : 7; cells = [];
    for (let y = G / 2; y < H; y += G) for (let x = G / 2; x < W; x += G) {
      if (SKIP && Math.random() < SKIP) continue;
      const z = preset === 'sq-depth' ? (Math.random() < .35 ? 1 : 0) : 0;   // 1 = near layer
      const roll = Math.random();
      // most cells tiny and very faint (the distance), a few larger and brighter
      const s = (roll < .55 ? .18 + Math.random() * .2 : roll < .9 ? .4 + Math.random() * .25 : .7 + Math.random() * .25) * S * SZ * (z ? 1.15 : .85);
      let a = (roll < .55 ? .05 : roll < .9 ? .09 : .16) * (z ? 1.4 : 1) + Math.random() * .04;
      a *= AM;
      cells.push({ x, y, s, a, d: 0, z, j: Math.random() });
    }
  };
  const order = () => {
    for (const c of cells) {
      if (preset === 'sq-sweep') c.d = c.x / W;
      else if (preset === 'sq-flicker') c.d = c.j;
      else { const dx = (c.x / W - ox) * (W / Math.max(H, 1)) * .35, dy = c.y / H - oy; c.d = Math.min(1, Math.hypot(dx, dy) / 1.1); }
    }
  };
  const draw = (now: number) => {
    cx.clearRect(0, 0, W, H);
    const T = now - tOn, U = on ? 1 : clamp(1 - (now - tOff) / 260);
    const spread = preset === 'sq-sweep' ? 380 : preset === 'sq-flicker' ? 420 : 420;
    let live = on || U > 0;
    const mx = preset === 'sq-depth' ? (px / W - .5) : 0, my = preset === 'sq-depth' ? (py / H - .5) : 0;
    for (const c of cells) {
      const t = clamp((T - c.d * spread - c.j * 60) / (preset === 'sq-flicker' ? 1 : 520));
      let v = preset === 'sq-flicker' ? (t >= 1 ? 1 : 0) : spring(t);
      if (preset === 'sq-sweep') v = t > 0 ? Math.min(1, Math.ceil(t * 3) / 3) : 0;   // stepped
      if (preset === 'dot-centre' && t >= 1) v *= 1 + .14 * Math.sin(now / 2600 * 6.283 - c.d * 2.4 + c.j * .5);
      if (preset === 'sq-flicker' && t >= 1) v *= (Math.sin(now / 900 + c.j * 40) > .985 ? .4 : 1);
      if (v <= 0) continue;
      const s = c.s * Math.max(0, v), al = c.a * Math.min(1, v) * U;
      if (al <= .003) continue;
      cx.fillStyle = `rgba(255,255,255,${al.toFixed(3)})`;
      const shift = c.z ? 3 : -1.2, X = c.x + mx * shift, Y = c.y + my * shift;
      if (dots) { cx.beginPath(); cx.arc(X, Y, s / 2, 0, 6.283); cx.fill(); }
      else cx.fillRect(Math.round(X - s / 2), Math.round(Y - s / 2), Math.max(1, Math.round(s)), Math.max(1, Math.round(s)));
    }
    if (live) raf = requestAnimationFrame(draw); else cx.clearRect(0, 0, W, H);
  };
  const enter = (e?: PointerEvent | FocusEvent) => {
    if (reduce) return;
    if (!cells.length || Math.abs(el.getBoundingClientRect().width - W) > 1) build();
    const r = el.getBoundingClientRect();
    if (preset === 'sq-pointer' && e && 'clientX' in e) { ox = (e.clientX - r.left) / r.width; oy = (e.clientY - r.top) / r.height; } else { ox = .5; oy = .5; }
    px = W / 2; py = H / 2; order(); on = true; tOn = performance.now();
    cancelAnimationFrame(raf); raf = requestAnimationFrame(draw);
  };
  const leave = () => { if (!on) return; on = false; tOff = performance.now(); };
  el.addEventListener('pointerenter', enter); el.addEventListener('focus', enter);
  el.addEventListener('pointerleave', leave); el.addEventListener('blur', leave);
  el.addEventListener('pointermove', (e) => { const r = el.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; });
}

export function initBlockFx(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('[data-blockfx]').forEach(attach);
}
