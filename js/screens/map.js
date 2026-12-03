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
const SUB = 3;
const SNOW = { 1: 1, 2: 0.75, 5: 0.6, 3: 0.5, 6: 0.4, 15: 0.3, 20: 0.35, 16: 0.25, 21: 0.25, 17: 0.15, 4: 0.15, 7: 0.15 };
const ALPS = new Set([20, 21, 16, 19, 10, 9]);
const TROPIC = new Set([47, 46, 45]);
const hash = (x, y) => { let h = x * 374761393 + y * 668265263; h = (h ^ (h >>> 13)) * 1274126177; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
function noise(x, y, s) { // weiches Werte-Rauschen
  const gx = x / s, gy = y / s, x0 = Math.floor(gx), y0 = Math.floor(gy), fx = gx - x0, fy = gy - y0;
  const l = (a, b, t) => a + (b - a) * t * t * (3 - 2 * t);
  return l(l(hash(x0, y0), hash(x0 + 1, y0), fx), l(hash(x0, y0 + 1), hash(x0 + 1, y0 + 1), fx), fy);
}
let baseCanvas = null, seaDist = null;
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
function drawBase() {
  if (baseCanvas) return baseCanvas;
  const D = distances();
  const c = document.createElement('canvas');
  c.width = W * SUB; c.height = H * SUB;
  const g = c.getContext('2d'), img = g.createImageData(c.width, c.height), px = img.data;
  const hex = s => [parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16)];
  const C = {};
  const col = s => (C[s] ||= hex(s));
  const put = (X, Y, s) => { const i = (Y * c.width + X) * 4, k = col(s); px[i] = k[0]; px[i + 1] = k[1]; px[i + 2] = k[2]; px[i + 3] = 255; };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const ch = cell(x, y), d = D[y * W + x];
    for (let j = 0; j < SUB; j++) for (let i = 0; i < SUB; i++) {
      const X = x * SUB + i, Y = y * SUB + j, r = hash(X, Y);
      if (ch === '.') {
        let s = d >= 6 ? '#172552' : d >= 4 ? '#1b2d62' : d >= 3 ? '#203a74' : d === 2 ? '#26508c' : '#2f67a8';
        if (d === 1) {
          // Brandung: Subpixel zur Küste hin heller
          const nx = i === 0 ? -1 : i === SUB - 1 ? 1 : 0, ny = j === 0 ? -1 : j === SUB - 1 ? 1 : 0;
          if ((nx && cell(x + nx, y) !== '.') || (ny && cell(x, y + ny) !== '.')) s = r < 0.5 ? '#73eff7' : '#4fb6e3';
        }
        if (d >= 3 && r < 0.012) s = '#3b5dc9';
        put(X, Y, s);
        continue;
      }
      const code = PREF[ch].code;
      // Strand: Subpixel, die zum Meer zeigen
      const nx = i === 0 ? -1 : i === SUB - 1 ? 1 : 0, ny = j === 0 ? -1 : j === SUB - 1 ? 1 : 0;
      const beach = (nx && cell(x + nx, y) === '.') || (ny && cell(x, y + ny) === '.');
      const snow = (SNOW[code] || 0) > noise(X, Y, 7) * 0.9 + 0.05;
      if (beach) { put(X, Y, snow ? (r < 0.5 ? '#f4f4f4' : '#dfe8f5') : r < 0.6 ? '#f2d899' : '#e3c27e'); continue; }
      // Präfekturgrenze: gepunktete dunkle Linie
      const bx = i === SUB - 1 && cell(x + 1, y) !== '.' && cell(x + 1, y) !== ch, by = j === SUB - 1 && cell(x, y + 1) !== '.' && cell(x, y + 1) !== ch;
      if ((bx || by) && (X + Y) % 2 === 0) { put(X, Y, snow ? '#8fa3c4' : '#1d5a38'); continue; }
      if (snow) { put(X, Y, r < 0.06 ? '#2a6f4a' : r < 0.45 ? '#dfe8f5' : r < 0.9 ? '#f4f4f4' : '#c4d3ea'); continue; }
      const forest = noise(X, Y, 11), n2 = noise(X + 97, Y + 31, 4);
      let s;
      if (ALPS.has(code) && noise(X + 300, Y, 9) > 0.45) s = r < 0.12 ? '#9aa6b8' : r < 0.2 ? '#f4f4f4' : forest > 0.5 ? '#4b7a45' : '#5c8a4c';
      else if (TROPIC.has(code)) s = forest > 0.62 ? '#2f9e58' : r < 0.1 ? '#a7f070' : n2 > 0.5 ? '#52c96a' : '#48bd62';
      else s = forest > 0.64 ? (r < 0.3 ? '#1f6e45' : '#2a8a52') : r < 0.05 ? '#a7f070' : n2 > 0.55 ? '#3fbf6a' : '#38b764';
      put(X, Y, s);
    }
  }
  g.putImageData(img, 0, 0);
  return (baseCanvas = c);
}
let baseUrl = null;
// Status-Ebene (pro Zelle eine Tönung)
function statusCanvas(statusOf) {
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d');
  const TINT = { done: 'rgba(255,205,117,.30)', current: 'rgba(245,163,199,.34)', ready: 'rgba(65,166,246,.12)', later: 'rgba(10,12,30,.30)' };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const ch = cell(x, y); if (ch === '.') continue;
    g.fillStyle = TINT[statusOf(PREF[ch].code)];
    g.fillRect(x, y, 1, 1);
  }
  return c;
}
// Leuchten nur um die aktuelle Präfektur (kleines Element → wenig Speicher, flüssig)
function glowFor(p) {
  const { box } = mainBoxes()[p.ch], m = 6, b = [box[0] - m, box[1] - m, box[2] + m, box[3] + m];
  const c = document.createElement('canvas');
  c.width = b[2] - b[0]; c.height = b[3] - b[1];
  const g = c.getContext('2d'); g.fillStyle = '#ff9ecf';
  for (let y = box[1]; y < box[3]; y++) for (let x = box[0]; x < box[2]; x++) if (cell(x, y) === p.ch) g.fillRect(x - b[0], y - b[1], 1, 1);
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
      el('div.cloud', { style: { transform: `scale(${rnd(0.7, 1.3).toFixed(2)})` } }, pixelArt(CLOUD, 6))));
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
  baseUrl ||= drawBase().toDataURL();
  const tint = statusCanvas(statusOf); tint.className = 'wm-tint';
  world.append(el('img.wm-base', { src: baseUrl, alt: '' }), tint, glowFor(cur));
  // Route als gepunktete Linie
  const pts = PREFS.map(p => `${p.cx},${p.cy}`), ci = cur.n - 1;
  world.append(el('div.wm-route', { html: `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
    <polyline points="${pts.slice(ci).join(' ')}" class="r-todo"/><polyline points="${pts.slice(0, ci + 1).join(' ')}" class="r-glow"/><polyline points="${pts.slice(0, ci + 1).join(' ')}" class="r-done"/></svg>` }));
  weather(world);
  // Wahrzeichen
  const marks = {};
  for (const p of PREFS.map(q => PREF[q.code])) {
    const L = LANDMARKS[p.code], st = statusOf(p.code), [ox, oy] = LM_OFFSET[p.code] || [0, 0];
    const art = L.sprite ? pixelArt(L.sprite, 3) : pixelArt(L.rows, 3);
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
      el('div.wp-art', L.sprite ? pixelArt(L.sprite, 3) : pixelArt(L.rows, 3)),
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
