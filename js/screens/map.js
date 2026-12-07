// Reisekarte: große, scrollbare Pixel-Karte Japans mit Stränden, Schnee, Bergen, Meer,
// animierten Wahrzeichen je Präfektur und deiner Route. Alle Animationen nur transform/opacity (flüssig).
import { W, H, GRID, PREFS, REGIONS } from '../data/prefs.js';
import { LANDMARKS, LM_OFFSET } from '../data/landmarks.js';
import { el, spr, clear, pixelArt } from '../ui.js';
import { sfx } from '../audio.js';

// Route-Nummer (= Kapitel) je Präfektur
export const PREF = {};
PREFS.forEach((p, i) => { PREF[p.code] = PREF[p.ch] = { ...p, n: i + 1 }; });
export const regionOf = id => REGIONS.find(r => r.id === id);

// ---------- Kleine Silhouetten (Banner, Listen) ----------
const COLORS = {
  later: { f: ['#38b764', '#2c9a55'], c: '#a7f070', b: '#1e5e3e' },
  ready: { f: ['#41a6f6', '#3b8fe0'], c: '#73eff7', b: '#29366f' },
  done: { f: ['#ffcd75', '#f5bb5a'], c: '#fff3d1', b: '#c4683f' },
  current: { f: ['#f5a3c7', '#f5a3c7'], c: '#fff0f7', b: '#b4507c' },
  sel: { f: ['#f4f4f4', '#f4f4f4'], c: '#ffffff', b: '#94b0c2' },
};
let boxes = null;
function mainBoxes() {
  if (boxes) return boxes;
  boxes = {};
  const seen = new Uint8Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const c = GRID[y][x];
    if (c === '.' || seen[y * W + x]) continue;
    const st = [[x, y]]; seen[y * W + x] = 1;
    let n = 0, x0 = x, x1 = x, y0 = y, y1 = y;
    while (st.length) {
      const [a, b] = st.pop(); n++;
      if (a < x0) x0 = a; if (a > x1) x1 = a; if (b < y0) y0 = b; if (b > y1) y1 = b;
      for (const [u, v] of [[a + 1, b], [a - 1, b], [a, b + 1], [a, b - 1]]) {
        if (u >= 0 && u < W && v >= 0 && v < H && !seen[v * W + u] && GRID[v][u] === c) { seen[v * W + u] = 1; st.push([u, v]); }
      }
    }
    if (!boxes[c] || n > boxes[c].n) boxes[c] = { n, box: [x0, y0, x1 + 1, y1 + 1] };
  }
  return boxes;
}
const cell = (x, y) => GRID[y]?.[x] ?? '.';
function edge(c, x, y) {
  let coast = false, border = false;
  for (const [u, v] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) {
    const d = cell(u, v);
    if (d === '.') coast = true; else if (d !== c) border = true;
  }
  return border ? 'b' : coast ? 'c' : 'f';
}
export function prefShape(code, status = 'later', px = 2) {
  const p = PREF[code], { box } = mainBoxes()[p.ch];
  const v = [box[0] - 1, box[1] - 1, box[2] + 1, box[3] + 1], pal = COLORS[status];
  let r = '';
  for (let y = v[1]; y < v[3]; y++) for (let x = v[0]; x < v[2]; x++) {
    if (cell(x, y) !== p.ch) continue;
    const e = edge(p.ch, x, y);
    r += `<rect x="${x}" y="${y}" width="1" height="1" fill="${e === 'f' ? pal.f[(x + y) % 2 ? 0 : 1] : pal[e]}"/>`;
  }
  const w = v[2] - v[0], h = v[3] - v[1], s = Math.min(1, 46 / Math.max(w, h)) * px;
  return el('span.pshape.st-' + status, { html: `<svg viewBox="${v[0]} ${v[1]} ${w} ${h}" width="${Math.round(w * s)}" height="${Math.round(h * s)}" shape-rendering="crispEdges">${r}</svg>` });
}

// ---------- Grundkarte (einmal gezeichnet, pixelig hochskaliert) ----------
const SUB = 4; // Unterpixel je Rasterzelle (Küsten werden darin geglättet)
const SEA = ['#2f67a8', '#26508c', '#203a74', '#1b2d62', '#1b2d62', '#172552', '#152049'];
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const SNOW = { 1: 1, 2: 0.75, 5: 0.6, 3: 0.5, 6: 0.4, 15: 0.3, 20: 0.35, 16: 0.25, 21: 0.25, 17: 0.15, 4: 0.15, 7: 0.15 };
const ALPS = new Set([20, 21, 16, 19, 10, 9]);
const TROPIC = new Set([47, 46, 45]);
const hash = (x, y) => { let h = x * 374761393 + y * 668265263; h = (h ^ (h >>> 13)) * 1274126177; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
function noise(x, y, s) { // weiches Werte-Rauschen
  const gx = x / s, gy = y / s, x0 = Math.floor(gx), y0 = Math.floor(gy), fx = gx - x0, fy = gy - y0;
  const l = (a, b, t) => a + (b - a) * t * t * (3 - 2 * t);
  return l(l(hash(x0, y0), hash(x0 + 1, y0), fx), l(hash(x0, y0 + 1), hash(x0 + 1, y0 + 1), fx), fy);
}
let baseCanvas = null, seaDist = null, sub = null;
function distances() {
  if (seaDist) return seaDist;
  seaDist = new Uint8Array(W * H).fill(255);
  let q = [];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (cell(x, y) !== '.') { seaDist[y * W + x] = 0; q.push([x, y]); }
  for (let d = 1; d <= 8 && q.length; d++) {
    const nq = [];
    for (const [x, y] of q) for (const [u, v] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) {
      if (u < 0 || v < 0 || u >= W || v >= H || seaDist[v * W + u] !== 255) continue;
      seaDist[v * W + u] = d; nq.push([u, v]);
    }
    q = nq;
  }
  return seaDist;
}
// Unterpixel-Karte: 0 = Meer, sonst Präfektur-Index + 1. Küsten werden bilinear geglättet und leicht verrauscht,
// dadurch runde, natürliche Küstenlinien statt Treppenstufen.
function subGrid() {
  if (sub) return sub;
  const w = W * SUB, h = H * SUB, m = new Uint8Array(w * h), idx = {};
  PREFS.forEach((p, i) => { idx[p.ch] = i + 1; });
  for (let Y = 0; Y < h; Y++) {
    const fy = (Y + 0.5) / SUB - 0.5, y0 = Math.floor(fy), ty = fy - y0;
    for (let X = 0; X < w; X++) {
      const fx = (X + 0.5) / SUB - 0.5, x0 = Math.floor(fx), tx = fx - x0;
      const a = cell(x0, y0), b = cell(x0 + 1, y0), c = cell(x0, y0 + 1), d = cell(x0 + 1, y0 + 1);
      const wa = (1 - tx) * (1 - ty), wb = tx * (1 - ty), wc = (1 - tx) * ty, wd = tx * ty;
      let v = (a !== '.' ? wa : 0) + (b !== '.' ? wb : 0) + (c !== '.' ? wc : 0) + (d !== '.' ? wd : 0);
      if (v > 0 && v < 1) v += (noise(X, Y, 3) - 0.5) * 0.36;
      if (v <= 0.5) continue;
      const own = cell(Math.floor(X / SUB), Math.floor(Y / SUB));
      let ch = own;
      if (own === '.') { let bw = -1; for (const [q, wq] of [[a, wa], [b, wb], [c, wc], [d, wd]]) if (q !== '.' && wq > bw) { bw = wq; ch = q; } }
      m[Y * w + X] = idx[ch];
    }
  }
  return (sub = { m, w, h });
}
function drawBase() {
  if (baseCanvas) return baseCanvas;
  const D = distances(), { m } = subGrid(), K = SUB / 3;
  const c = document.createElement('canvas');
  c.width = W * SUB; c.height = H * SUB;
  const g = c.getContext('2d'), img = g.createImageData(c.width, c.height), px = img.data;
  const hex = s => [parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16)];
  const C = {};
  const col = s => (C[s] ||= hex(s));
  const put = (X, Y, s) => { const i = (Y * c.width + X) * 4, k = col(s); px[i] = k[0]; px[i + 1] = k[1]; px[i + 2] = k[2]; px[i + 3] = 255; };
  const sw = W * SUB, sh = H * SUB, at = (X, Y) => (X < 0 || Y < 0 || X >= sw || Y >= sh ? 0 : m[Y * sw + X]);
  for (let Y = 0; Y < sh; Y++) for (let X = 0; X < sw; X++) {
    const v = m[Y * sw + X], r = hash(X, Y);
    const nE = at(X + 1, Y), nW = at(X - 1, Y), nS = at(X, Y + 1), nN = at(X, Y - 1);
    if (!v) {
      // Meerestiefe weich interpoliert, Übergänge mit geordnetem Dithering
      const fx = (X + 0.5) / SUB - 0.5, fy = (Y + 0.5) / SUB - 0.5, x0 = Math.floor(fx), y0 = Math.floor(fy), tx = fx - x0, ty = fy - y0;
      const dv = (x, y) => Math.min(7, Math.max(1, x < 0 || y < 0 || x >= W || y >= H ? 7 : D[y * W + x]));
      const dd = (dv(x0, y0) * (1 - tx) + dv(x0 + 1, y0) * tx) * (1 - ty) + (dv(x0, y0 + 1) * (1 - tx) + dv(x0 + 1, y0 + 1) * tx) * ty;
      const d = Math.round(dd), lo = Math.min(SEA.length - 1, Math.floor(dd - 1)), hi = Math.min(SEA.length - 1, lo + 1);
      let s = BAYER[(Y & 3) * 4 + (X & 3)] < (dd - 1 - lo) * 16 ? SEA[hi] : SEA[lo];
      if (nE || nW || nS || nN) s = r < 0.5 ? '#73eff7' : '#4fb6e3';   // Brandung direkt an der Küste
      else if (d === 1 && r < 0.35 && (at(X + 2, Y) || at(X - 2, Y) || at(X, Y + 2) || at(X, Y - 2))) s = '#3f86c8';
      if (d >= 3 && r < 0.01) s = '#3b5dc9';
      put(X, Y, s);
      continue;
    }
    const code = PREFS[v - 1].code;
    const snow = !!SNOW[code] && SNOW[code] > noise(X, Y, 7 * K) * 0.9 + 0.05;
    if (!nE || !nW || !nS || !nN) { put(X, Y, snow ? (r < 0.5 ? '#f4f4f4' : '#dfe8f5') : r < 0.6 ? '#f2d899' : '#e3c27e'); continue; }   // Strand
    // Präfekturgrenze: gepunktete dunkle Linie
    if ((nE && nE !== v || nS && nS !== v) && (X + Y) % 2 === 0) { put(X, Y, snow ? '#8fa3c4' : '#1d5a38'); continue; }
    {
      if (snow) { put(X, Y, r < 0.06 ? '#2a6f4a' : r < 0.45 ? '#dfe8f5' : r < 0.9 ? '#f4f4f4' : '#c4d3ea'); continue; }
      const forest = noise(X, Y, 11 * K), n2 = noise(X + 97, Y + 31, 4 * K);
      let s;
      if (ALPS.has(code) && noise(X + 300, Y, 9 * K) > 0.45) s = r < 0.12 ? '#9aa6b8' : r < 0.2 ? '#f4f4f4' : forest > 0.5 ? '#4b7a45' : '#5c8a4c';
      else if (TROPIC.has(code)) s = forest > 0.62 ? '#2f9e58' : r < 0.1 ? '#a7f070' : n2 > 0.5 ? '#52c96a' : '#48bd62';
      else s = forest > 0.64 ? (r < 0.3 ? '#1f6e45' : '#2a8a52') : r < 0.05 ? '#a7f070' : n2 > 0.55 ? '#3fbf6a' : '#38b764';
      put(X, Y, s);
    }
  }
  g.putImageData(img, 0, 0);
  return (baseCanvas = c);
}
// Status-Ebene (pro Zelle eine Tönung)
function statusCanvas(statusOf) {
  const { m, w, h } = subGrid(), c = document.createElement('canvas');
  c.width = w; c.height = h;
  const g = c.getContext('2d'), img = g.createImageData(w, h), px = new Uint32Array(img.data.buffer);
  const TINT = { done: [255, 205, 117, 0.30], current: [245, 163, 199, 0.34], ready: [65, 166, 246, 0.12], later: [10, 12, 30, 0.30] };
  const per = [0, ...PREFS.map(p => { const [r, gg, b, a] = TINT[statusOf(p.code)]; return ((Math.round(a * 255) << 24) | (b << 16) | (gg << 8) | r) >>> 0; })];
  for (let i = 0; i < m.length; i++) if (m[i]) px[i] = per[m[i]];
  g.putImageData(img, 0, 0);
  return c;
}
// Leuchten nur um die aktuelle Präfektur (kleines Element → wenig Speicher, flüssig)
function glowFor(p) {
  const { box } = mainBoxes()[p.ch], m = 6, b = [box[0] - m, box[1] - m, box[2] + m, box[3] + m];
  const c = document.createElement('canvas'), { m: sm, w: sw } = subGrid(), me = PREFS.findIndex(q => q.ch === p.ch) + 1;
  c.width = (b[2] - b[0]) * SUB; c.height = (b[3] - b[1]) * SUB;
  const g = c.getContext('2d'); g.fillStyle = '#ff9ecf';
  for (let Y = box[1] * SUB; Y < box[3] * SUB; Y++) for (let X = box[0] * SUB; X < box[2] * SUB; X++) if (sm[Y * sw + X] === me) g.fillRect(X - b[0] * SUB, Y - b[1] * SUB, 1, 1);
  const a = area(b, 'wm-glow'); a.append(c);
  return a;
}

// ---------- Effekte ----------
const CLOUD = ['......wwww............', '....wwwwwwww..www.....', '..wwwwwwwwwwwwwwwww...', '.wwwwwwwwwwwwwwwwwwww.', 'wwwwwwwwwwwwwwwwwwwwww', '.ssssssssssssssssssss.']
const rnd = (a, b) => a + Math.random() * (b - a);
const pct = (v, max) => (100 * v / max) + '%';
function area(box, cls) { // absolut positionierter Bereich in Rasterkoordinaten
  return el('div.wm-area' + (cls ? '.' + cls : ''), { style: { left: pct(box[0], W), top: pct(box[1], H), width: pct(box[2] - box[0], W), height: pct(box[3] - box[1], H) } });
}
function weather(world) {
  const hk = mainBoxes()[PREF[1].ch].box;
  const snowBoxes = [[hk[0] - 4, hk[1] - 6, hk[2] + 4, hk[3] + 2, 46], [...mainBoxes()[PREF[2].ch].box.slice(0, 2).map(v => v - 3), mainBoxes()[PREF[5].ch].box[2] + 6, mainBoxes()[PREF[3].ch].box[3], 18]];
  for (const [x0, y0, x1, y1, n] of snowBoxes) {
    const a = area([x0, y0, x1, y1], 'fall');
    for (let i = 0; i < n; i++) {
      a.append(el('div.flake-col', { style: { left: rnd(0, 100) + '%', animationDuration: rnd(7, 13) + 's', animationDelay: -rnd(0, 13) + 's' } },
        el('i.flake', { style: { animationDuration: rnd(2, 3.5) + 's', animationDelay: -rnd(0, 3) + 's', width: (Math.random() < 0.3 ? 5 : 3) + 'px', height: (Math.random() < 0.3 ? 5 : 3) + 'px' } })));
    }
    world.append(a);
  }
  // Kirschblüten über Kyoto/Nara, Tokio und Yamanashi
  for (const code of [26, 13, 19]) {
    const b = mainBoxes()[PREF[code].ch].box, a = area([b[0] - 6, b[1] - 6, b[2] + 6, b[3] + 4], 'fall');
    for (let i = 0; i < 9; i++) a.append(el('div.flake-col.petal-col', { style: { left: rnd(0, 100) + '%', animationDuration: rnd(9, 15) + 's', animationDelay: -rnd(0, 15) + 's' } }, el('i.mpetal', { style: { animationDelay: -rnd(0, 4) + 's' } })));
    world.append(a);
  }
  // Wellen im Meer nahe der Küste
  const D = distances(), spots = [];
  for (let t = 0; t < 4000 && spots.length < 44; t++) {
    const x = (Math.random() * W) | 0, y = (Math.random() * H) | 0, d = D[y * W + x];
    if (d >= 2 && d <= 5 && cell(x, y) === '.') spots.push([x, y]);
  }
  for (const [x, y] of spots) world.append(el('i.wave', { style: { left: pct(x, W), top: pct(y, H), animationDelay: -rnd(0, 4) + 's', animationDuration: rnd(3, 5) + 's' } }));
  // Wolken ziehen langsam über die Karte
  for (let i = 0; i < 6; i++) {
    world.append(el('div.cloud-track', { style: { top: pct(rnd(10, H - 40), H), animationDuration: rnd(90, 150) + 's', animationDelay: -rnd(0, 150) + 's' } },
      el('div.cloud', { style: { transform: `scale(${rnd(0.7, 1.3).toFixed(2)})` } }, pixelArt(CLOUD, 6, '', true))));
  }
  // Fähre in der Seto-Inlandsee & Shinkansen-Strecke Tokio–Osaka
  const ferry = area([86, 226, 106, 230], 'ferry-track');
  ferry.append(el('div.ferry', pixelArt(['....w....', '...www...', 'rrrrrrrrr', '.wwwwwww.', '..ddddd..'], 2)));
  world.append(ferry);
}
function fxFor(kind) {
  if (kind === 'steam' || kind === 'smoke') return el('div.lm-fx.' + kind, [0, 1, 2].map(k => el('i', { style: { animationDelay: (k * (kind === 'smoke' ? 1.2 : 0.8)) + 's', left: (k - 1) * 7 + 'px' } })));
  if (kind === 'petals') return el('div.lm-fx.petals', [0, 1, 2, 3].map(k => el('i', { style: { animationDelay: (k * 1.3) + 's', left: (k * 13 - 18) + 'px' } })));
  if (kind === 'cloud') return el('div.lm-fx.lm-cloud', el('i'));
  return null;
}

// ---------- Karten-Fenster ----------
// statusOf(code) → 'done' | 'current' | 'ready' | 'later'; info(code) → { text, go?, jump? }
const ZOOMS = [6, 9, 12, 15];
let zoomIdx = 2;
export function openMap({ statusOf, info, curCode }) {
  sfx('select');
  const cur = PREF[curCode] || PREF[12];
  const root = el('div.wmap');
  const scroller = el('div.wm-scroll');
  const world = el('div.wm-world');
  const panel = el('div.wm-panel');
  const close = () => { root.classList.add('out'); setTimeout(() => root.remove(), 220); document.removeEventListener('keydown', esc); };
  const esc = e => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', esc);

  const zoomBtn = (d, t) => el('button.btn.small.ghost', { onclick: () => zoom(d) }, t);
  root.append(
    el('div.wm-head',
      el('button.x', { onclick: close, 'aria-label': 'Schließen' }, '✕'),
      el('div.wm-title', el('b', '旅 Deine Reise'), el('small', `Kapitel ${cur.n} von 47 · ${cur.de}`)),
      zoomBtn(-1, '−'), zoomBtn(1, '+'), el('button.btn.small.blue', { onclick: () => center(cur, true) }, '📍 Ich')),
    scroller, panel);
  scroller.append(world);

  // Ebenen
  const base = drawBase(); base.className = 'wm-base';
  const tint = statusCanvas(statusOf); tint.className = 'wm-tint';
  world.append(base, tint, glowFor(cur));
  // Route als gepunktete Linie
  const pts = PREFS.map(p => `${p.cx},${p.cy}`), ci = cur.n - 1;
  world.append(el('div.wm-route', { html: `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
    <polyline points="${pts.slice(ci).join(' ')}" class="r-todo"/><polyline points="${pts.slice(0, ci + 1).join(' ')}" class="r-glow"/><polyline points="${pts.slice(0, ci + 1).join(' ')}" class="r-done"/></svg>` }));
  weather(world);
  // Wahrzeichen
  const marks = {};
  for (const p of PREFS.map(q => PREF[q.code])) {
    const L = LANDMARKS[p.code], st = statusOf(p.code), [ox, oy] = LM_OFFSET[p.code] || [0, 0];
    const art = L.sprite ? pixelArt(L.sprite, 3) : pixelArt(L.rows, 3, '', true);
    const m = el('button.lm.st-' + st, { style: { left: pct(p.cx + ox, W), top: pct(p.cy + oy, H) }, onclick: e => { e.stopPropagation(); select(p.code); } },
      el('div.lm-in', el('div.lm-art' + (L.a ? '.a-' + L.a : ''), art, L.fx && fxFor(L.fx)),
        el('div.lm-lab', el('span.lm-n', String(p.n)), el('span.jp', p.jp), st === 'done' && el('span.lm-ok', '✓'))));
    marks[p.code] = m;
    world.append(m);
  }
  const me = el('div.wm-me', { style: { left: pct(cur.cx + 4, W), top: pct(cur.cy + 2, H) } }, el('div.me-ring'), spr('tama', 3, 'bob'), el('span.me-lab', 'Du bist hier'));
  world.append(me);
  // Tippen auf Land wählt die Präfektur
  world.addEventListener('click', e => {
    const r = world.getBoundingClientRect();
    const x = Math.floor((e.clientX - r.left) / r.width * W), y = Math.floor((e.clientY - r.top) / r.height * H);
    const c = cell(x, y);
    if (c !== '.') select(PREF[c].code);
  });

  let sel = null;
  function select(code) {
    sfx('click');
    if (sel) marks[sel]?.classList.remove('sel');
    sel = code; marks[code]?.classList.add('sel');
    const p = PREF[code], L = LANDMARKS[code], inf = info(code), st = statusOf(code);
    clear(panel).append(
      el('div.wp-art', L.sprite ? pixelArt(L.sprite, 3) : pixelArt(L.rows, 3, '', true)),
      el('div.wp-txt',
        el('small', `Kapitel ${p.n} von 47 · ${regionOf(p.region).de}`),
        el('b', el('span.jp', p.jp), ' ' + p.de, st === 'done' ? ' ✓' : st === 'current' ? ' ★' : ''),
        el('p.wp-known', '✨ Bekannt für: ' + L.t),
        el('p.wp-st', inf.text)),
      inf.jump ? el('button.btn.blue', { onclick: () => { close(); inf.jump(); } }, '✈️ Springen') : '',
      inf.go ? el('button.btn.green', { onclick: () => { close(); inf.go(); } }, 'Hin!') : '');
  }
  function sizeWorld() {
    const z = ZOOMS[zoomIdx];
    world.style.width = W * z + 'px'; world.style.height = H * z + 'px';
    root.dataset.zoom = z;
    root.style.setProperty('--lms', { 6: 0.55, 9: 0.8, 12: 1, 15: 1.2 }[z]);
  }
  function center(p, smooth) {
    const z = ZOOMS[zoomIdx];
    scroller.scrollTo({ left: p.cx * z - scroller.clientWidth / 2, top: p.cy * z - scroller.clientHeight / 2, behavior: smooth ? 'smooth' : 'auto' });
  }
  function zoom(d) {
    const ni = Math.max(0, Math.min(ZOOMS.length - 1, zoomIdx + d));
    if (ni === zoomIdx) return;
    sfx('click');
    const z0 = ZOOMS[zoomIdx], cx = (scroller.scrollLeft + scroller.clientWidth / 2) / z0, cy = (scroller.scrollTop + scroller.clientHeight / 2) / z0;
    zoomIdx = ni; sizeWorld();
    center({ cx, cy }, false);
  }
  sizeWorld();
  document.body.append(root);
  requestAnimationFrame(() => { root.classList.add('in'); center(cur, false); });
  select(cur.code);
}
