// Pixel-Partikel mit Bloom: Low-Res-Canvas (1/3), pixelig hochskaliert, additive Mischung → leuchtende Funken
import { sfx } from './audio.js';
import { el, spr } from './ui.js';

const PX = 3;
const GREEN = ['#a7f070', '#38b764', '#73eff7', '#f4f4f4', '#a7f070'];
const SHOW = [
  ['#f5a3c7', '#e0709a', '#f4f4f4'], ['#ffcd75', '#ef7d57', '#f4f4f4'], ['#73eff7', '#41a6f6', '#f4f4f4'],
  ['#a7f070', '#38b764', '#ffcd75'], ['#ffcd75', '#f4f4f4', '#f5a3c7'], ['#b13e53', '#ef7d57', '#ffcd75'],
];
const calm = matchMedia('(prefers-reduced-motion: reduce)');
let cv, ctx, raf = 0, last = 0;
const parts = [], bolts = [], rockets = [];

function ensure() {
  if (!cv) {
    cv = document.createElement('canvas');
    cv.className = 'fxcv';
    ctx = cv.getContext('2d');
    addEventListener('resize', size);
  }
  if (!cv.isConnected) document.body.append(cv);
  size();
  if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
}
function size() {
  if (!cv) return;
  const w = Math.ceil(innerWidth / PX), h = Math.ceil(innerHeight / PX);
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
}
const R = (a, b) => a + Math.random() * (b - a);
const pickc = a => a[(Math.random() * a.length) | 0];

function spark(x, y, a, sp, c, o = {}) {
  parts.push({ x, y, px: x, py: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, g: o.g ?? 0.02, drag: o.drag ?? 0.94,
    life: o.life ?? R(22, 36), max: 0, c, s: o.s ?? 1, tw: o.tw || false, trail: o.trail ?? true });
  parts[parts.length - 1].max = parts[parts.length - 1].life;
}
// Zickzack-Blitz von (x,y) nach außen
function bolt(x, y, a, len, c) {
  const pts = [[x, y]]; let cx = x, cy = y;
  const n = 4 + ((Math.random() * 3) | 0), step = len / n;
  for (let i = 0; i < n; i++) {
    const j = a + R(-0.7, 0.7);
    cx += Math.cos(j) * step; cy += Math.sin(j) * step;
    pts.push([cx, cy]);
  }
  bolts.push({ pts, c, life: 11, max: 11 });
}

function loop(now) {
  const k = Math.min(3, Math.max(0.5, (now - last) / 16.67)); last = now;
  ctx.clearRect(0, 0, cv.width, cv.height);
  ctx.globalCompositeOperation = 'lighter';
  // Raketen
  for (let i = rockets.length - 1; i >= 0; i--) {
    const r = rockets[i];
    r.vy += 0.05 * k; r.y += r.vy * k; r.x += r.vx * k;
    if (Math.random() < 0.8) spark(r.x, r.y, R(1.2, 1.9), R(0.2, 0.5), '#ffcd75', { life: R(7, 12), g: 0.01, trail: false });
    ctx.globalAlpha = 1; ctx.fillStyle = '#f4f4f4'; ctx.fillRect(Math.round(r.x), Math.round(r.y), 1, 2);
    if (r.vy > -0.4) { rockets.splice(i, 1); explode(r.x, r.y, r.pal, r.big); }
  }
  // Funken
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i];
    p.px = p.x; p.py = p.y;
    const d = Math.pow(p.drag, k);
    p.vx *= d; p.vy = p.vy * d + p.g * k;
    p.x += p.vx * k; p.y += p.vy * k; p.life -= k;
    if (p.life <= 0) { parts.splice(i, 1); continue; }
    if (p.tw && p.life < p.max * 0.6 && Math.random() < 0.35) continue;
    const a = Math.min(1, (p.life / p.max) * 1.4), x = Math.round(p.x), y = Math.round(p.y), s = p.s;
    ctx.fillStyle = p.c;
    ctx.globalAlpha = a * 0.12; ctx.fillRect(x - 3, y - 3, s + 6, s + 6);   // weicher Schein (Bloom)
    ctx.globalAlpha = a * 0.3; ctx.fillRect(x - 1, y - 1, s + 2, s + 2);
    if (p.trail) { ctx.globalAlpha = a * 0.6; ctx.strokeStyle = p.c; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.px - p.vx * 2, p.py - p.vy * 2); ctx.lineTo(p.x, p.y); ctx.stroke(); }
    ctx.globalAlpha = a; ctx.fillRect(x, y, s, s);
  }
  // Blitze
  for (let i = bolts.length - 1; i >= 0; i--) {
    const b = bolts[i]; b.life -= k;
    if (b.life <= 0) { bolts.splice(i, 1); continue; }
    const a = b.life / b.max;
    ctx.strokeStyle = b.c; ctx.lineJoin = 'miter';
    for (const [w, al] of [[5, 0.12], [3, 0.3], [1, 1]]) {
      ctx.globalAlpha = a * al; ctx.lineWidth = w; ctx.beginPath();
      b.pts.forEach(([x, y], j) => (j ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.stroke();
    }
    if (b.life > b.max - 3) { ctx.globalAlpha = 0.9; ctx.strokeStyle = '#f4f4f4'; ctx.lineWidth = 1; ctx.beginPath(); b.pts.forEach(([x, y], j) => (j ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); }
  }
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  if (parts.length || bolts.length || rockets.length) raf = requestAnimationFrame(loop);
  else { raf = 0; ctx.clearRect(0, 0, cv.width, cv.height); cv.remove(); }
}

function explode(x, y, pal, big) {
  const n = big ? 90 : R(45, 65) | 0, sp = big ? 3.2 : R(1.8, 2.6);
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + R(-0.05, 0.05);
    spark(x, y, a, sp * R(0.55, 1), pickc(pal), { g: 0.035, drag: 0.955, life: R(45, 80), tw: Math.random() < 0.4, s: Math.random() < 0.25 ? 2 : 1 });
  }
  for (let i = 0; i < 12; i++) spark(x, y, R(0, 7), R(0.3, 1), '#f4f4f4', { g: 0.01, drag: 0.9, life: R(10, 20) });
  if (big) for (let i = 0; i < 7; i++) bolt(x, y, (i / 7) * Math.PI * 2, R(25, 40), pal[0]);
  sfx('boom');
}

// Effekte ausklingen lassen (z. B. beim Verlassen des Erfolgsbildschirms)
export function calmFx() {
  rockets.length = 0; bolts.length = 0;
  parts.forEach(p => { p.life = Math.min(p.life, 10); p.max = Math.max(p.max, 10); });
}

// Richtige Antwort: kleine grüne Funken + Blitze (nicht zu dramatisch)
export function sparks(cx, cy, { n = 18, boltsN = 5, colors = GREEN } = {}) {
  if (calm.matches) return;
  ensure();
  const x = cx / PX, y = cy / PX;
  for (let i = 0; i < n; i++) spark(x, y, R(0, Math.PI * 2), R(1.2, 2.8), pickc(colors), { g: 0.04, life: R(18, 32) });
  for (let i = 0; i < boltsN; i++) bolt(x, y, (i / boltsN) * Math.PI * 2 + R(-0.3, 0.3), R(12, 22), colors[0]);
}
export function sparksAt(node, o) {
  if (!node) return;
  const r = node.getBoundingClientRect();
  sparks(r.left + r.width / 2, r.top + r.height / 2, o);
}

// Lichtstrahlen hinter dem Erfolgs-Sprite: bildschirmfüllend, pixelig (1/4-Auflösung), weich ausgeblendet
export function lightRays(cx, cy, { color = '255,205,117', n = 14 } = {}) {
  const P = 4, c = document.createElement('canvas');
  c.className = 'raycv';
  const g = c.getContext('2d');
  const W = c.width = Math.ceil(innerWidth / P), H = c.height = Math.ceil(innerHeight / P);
  const x = cx / P, y = cy / P, R = Math.hypot(Math.max(x, W - x), Math.max(y, H - y)) + 2;
  const t0 = performance.now();
  (function frame(now) {
    if (!c.isConnected && now - t0 > 800) return;
    const a = (now - t0) / 1000 * (calm.matches ? 0 : 0.14), k = Math.min(1, (now - t0) / 600);
    g.globalCompositeOperation = 'source-over';
    g.clearRect(0, 0, W, H);
    g.fillStyle = `rgba(${color},${0.3 * k})`;
    for (let i = 0; i < n; i++) {
      const b = a + i * Math.PI * 2 / n, w = 0.12;
      g.beginPath(); g.moveTo(x, y);
      g.lineTo(x + Math.cos(b - w) * R, y + Math.sin(b - w) * R);
      g.lineTo(x + Math.cos(b + w) * R, y + Math.sin(b + w) * R);
      g.closePath(); g.fill();
    }
    g.globalCompositeOperation = 'destination-in';
    const rg = g.createRadialGradient(x, y, 0, x, y, R);
    rg.addColorStop(0, '#000'); rg.addColorStop(0.3, 'rgba(0,0,0,.6)'); rg.addColorStop(1, 'rgba(0,0,0,.07)');
    g.fillStyle = rg; g.fillRect(0, 0, W, H);
    requestAnimationFrame(frame);
  })(t0);
  return c;
}

// Erfolg: große Explosion + Feuerwerk für ms Millisekunden
export function celebrate(node, { ms = 3600, perfect = false } = {}) {
  if (calm.matches) return;
  ensure();
  const r = node?.getBoundingClientRect();
  const x = (r ? r.left + r.width / 2 : innerWidth / 2) / PX, y = (r ? r.top + r.height / 2 : innerHeight / 3) / PX;
  explode(x, y, perfect ? SHOW[1] : SHOW[3], true);
  const W = cv.width, H = cv.height, end = performance.now() + ms;
  let first = true;
  (function launch() {
    if (performance.now() > end || !document.querySelector('.session.win')) return;
    const n = first ? 3 : Math.random() < 0.35 ? 2 : 1; first = false;
    for (let i = 0; i < n; i++) rockets.push({ x: R(W * 0.12, W * 0.88), y: H + 2, vx: R(-0.25, 0.25), vy: -Math.sqrt(H) * R(0.21, 0.27), pal: pickc(SHOW), big: false });
    ensure();
    setTimeout(launch, R(260, 520));
  })();
}

// Flug-Animation beim Springen: Himmel, Wolken, Flugzeug mit Kondensstreifen, Ankunft (nur transform/opacity)
export function flight(from, to, jp, done) {
  const clouds = [...Array(7)].map((_, i) => el('i.fl-cloud', { style: { top: (6 + i * 13) + '%', width: (56 + (i % 3) * 34) + 'px', height: (14 + (i % 3) * 6) + 'px', animationDuration: (1.5 + (i % 3) * 0.55) + 's', animationDelay: (-i * 0.41) + 's' } }));
  const ov = el('div.flight',
    el('div.fl-sky'), ...clouds,
    el('div.fl-route', el('span', from), el('b', '✈'), el('span', to)),
    el('div.fl-path', el('div.fl-bob', el('div.fl-trail'), spr('plane', 9))),
    el('div.fl-land', el('div.jp.fl-jp', jp), el('b', `Willkommen in ${to}!`), el('small.jp.fl-yo', 'ようこそ！')));
  document.body.append(ov);
  sfx('fly');
  requestAnimationFrame(() => ov.classList.add('in'));
  setTimeout(() => { ov.classList.add('arrive'); sfx('land'); }, 2300);
  setTimeout(() => { done?.(); ov.classList.add('out'); }, 3600);
  setTimeout(() => ov.remove(), 4200);
}
