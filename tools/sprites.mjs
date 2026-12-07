// Generator für die hochauflösenden UI-Sprites (doppeltes Raster). Ausgabe: js/data/sprites.js
// Aufruf: node tools/sprites.mjs   – danach die Datei committen (zur Laufzeit wird nichts generiert).
// Zeichen = Palettenfarben aus js/ui.js (PAL); '.' = transparent.
import { writeFileSync } from 'node:fs';

class Grid {
  constructor(w, h) { this.w = w; this.h = h; this.a = Array.from({ length: h }, () => Array(w).fill('.')); }
  p(x, y, c) { x = Math.round(x); y = Math.round(y); if (c && x >= 0 && y >= 0 && x < this.w && y < this.h) this.a[y][x] = c; }
  get(x, y) { return this.a[y]?.[x] ?? '.'; }
  rect(x, y, w, h, c) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.p(x + i, y + j, c); }
  // Fläche über Prüffunktion füllen; fn(x, y) → Zeichen oder null (Pixelmitte)
  fill(fn) { for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) { const c = fn(x + 0.5, y + 0.5, x, y); if (c) this.a[y][x] = c; } }
  line(x0, y0, x1, y1, c, t = 1) {
    const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 2) + 1;
    for (let i = 0; i <= n; i++) { const x = x0 + (x1 - x0) * i / n, y = y0 + (y1 - y0) * i / n; for (let a = 0; a < t; a++) for (let b = 0; b < t; b++) this.p(x + a - (t - 1) / 2, y + b - (t - 1) / 2, typeof c === 'function' ? c(i / n) : c); }
  }
  map(m) { this.a = this.a.map(r => r.map(c => m[c] ?? c)); return this; }
  rows() { return this.a.map(r => r.join('')); }
}
const inPoly = (pts, x, y) => { let ins = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) ins = !ins; } return ins; };
// Schattierung: Licht von links oben; l in −1…1 → Farbe aus Rampe (dunkel → hell)
const shade = (ramp, l) => ramp[Math.max(0, Math.min(ramp.length - 1, Math.floor((l + 1) / 2 * ramp.length)))];

const S = {};

// ---------- Herz (14×12) ----------
{ const g = new Grid(15, 13);
  g.fill((x, y) => {
    const ins = Math.hypot(x - 3.9, y - 4) < 3.9 || Math.hypot(x - 11.1, y - 4) < 3.9 || inPoly([[0.15, 5], [14.85, 5], [7.5, 12.9]], x, y);
    if (!ins) return null;
    const l = -(x - 6) / 7.5 * 0.6 - (y - 4.5) / 6.5 * 0.8;
    return shade(['R', 'r', 'r', 'F', 'O'], l);
  });
  g.p(3, 2, 'W'); g.p(2, 3, 'W'); g.p(3, 3, 'O');
  S.heart = g.rows(); }

// ---------- Stern (18×18) mit facettierter Wölbung ----------
{ const g = new Grid(18, 18), cx = 9, cy = 9.6, R = 9.2, r = 3.9, pts = [];
  for (let k = 0; k < 10; k++) { const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? r : R; pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]); }
  g.fill((x, y) => {
    if (!inPoly(pts, x, y)) return null;
    const a = Math.atan2(y - cy, x - cx), k = Math.floor(((a + Math.PI / 2 + Math.PI * 2) % (Math.PI * 2)) / (Math.PI / 5));
    const mid = -Math.PI / 2 + (k + 0.5) * Math.PI / 5, half = k % 2; // zwei Facetten je Zacke
    const l = Math.cos(mid - (-Math.PI * 0.75)) * 0.8 + (half ? -0.25 : 0.25);
    return shade(['H', 'o', 'y', 'y', 'Y'], l);
  });
  g.p(6, 7, 'W'); g.p(8, 3, 'W');
  S.star = g.rows(); }

// ---------- Münze (16×16) mit quadratischem Loch (wie alte Mon-Münzen) ----------
{ const g = new Grid(16, 16), c = 7.5;
  g.fill((x, y) => {
    const d = Math.hypot(x - 8, y - 8);
    if (d > 7.9) return null;
    if (Math.abs(x - 8) < 2 && Math.abs(y - 8) < 2) return null;
    const l = -(x - 8) / 8 * 0.7 - (y - 8) / 8 * 0.7;
    if (d > 6.6) return l > 0 ? 'y' : l > -0.3 ? 'o' : 'H';
    if (d > 5.6) return l > 0.1 ? 'o' : 'H';
    if (Math.abs(x - 8) < 3 && Math.abs(y - 8) < 3) return l > 0 ? 'H' : 'Y';
    return shade(['o', 'y', 'y', 'Y'], l + 0.2);
  });
  g.p(4, 4, 'W'); g.p(5, 3, 'W'); g.p(3, 5, 'Y');
  S.coin = g.rows(); }

// ---------- Flamme (16×20) ----------
function flame() {
  const g = new Grid(16, 20);
  const shape = (x, y, cx0, top, bot, wmax) => {
    const t = (y - top) / (bot - top); if (t < 0 || t > 1) return -1;
    const cx = cx0 + Math.sin(t * 5.5) * 1.3 * (1 - t), w = t > 0.68 ? wmax * Math.sqrt(1 - ((t - 0.68) / 0.32) ** 2) : wmax * Math.pow(t / 0.68, 0.85);
    const d = Math.abs(x - cx) / (w || 0.01); return d > 1 ? -1 : 1 - Math.max(d, t < 0.68 ? (0.68 - t) / 0.68 * 0.9 : (t - 0.68) / 0.32 * 0.75);
  };
  g.fill((x, y) => {
    const h = Math.max(shape(x, y, 8, 0, 19.8, 7.4), shape(x, y, 3.2, 7, 17, 2.4) * 0.8, shape(x, y, 12.6, 5, 16, 2.4) * 0.8);
    if (h < 0) return null;
    return h < 0.14 ? 'R' : h < 0.3 ? 'r' : h < 0.46 ? 'F' : h < 0.6 ? 'o' : h < 0.76 ? 'y' : 'Y';
  });
  return g;
}
S.flame = flame().rows();
S.flameOff = flame().map({ R: 'D', r: 'd', F: 'M', o: 's', y: 'S', Y: 'w' }).rows();

// ---------- Schloss (16×16) ----------
{ const g = new Grid(16, 16);
  g.fill((x, y) => { // Bügel
    if (y > 8) return null; const d = Math.hypot(x - 8, (y - 7) * 1.05);
    if (y < 7 ? d > 6.1 || d < 3.4 : Math.abs(x - 8) > 6.1 || Math.abs(x - 8) < 3.4) return null;
    return x < 6.5 ? 'w' : x < 9.5 ? 's' : 'd';
  });
  g.fill((x, y) => { // Körper
    if (y < 7 || y > 15.8 || x < 1 || x > 15) return null;
    if (y < 8) return 'Y'; if (y > 14.8) return 'H'; if (x < 2) return 'y'; if (x > 14) return 'o';
    return y > 12.5 ? 'o' : 'y';
  });
  g.fill((x, y) => (Math.hypot(x - 8, y - 10.3) < 1.5 || (Math.abs(x - 8) < 0.8 && y > 10 && y < 13.5)) ? 'k' : null);
  g.p(3, 9, 'Y'); g.p(3, 10, 'Y');
  S.lock = g.rows(); }

// ---------- Haken (16×12) ----------
{ const g = new Grid(16, 12);
  g.line(1.5, 6, 5.5, 9.8, 't', 3); g.line(5.5, 9.8, 14.5, 1.5, 't', 3);
  g.line(1.5, 5.3, 5.5, 9, 'G', 2); g.line(5.5, 9, 14, 1, 'G', 2);
  g.line(1.5, 4.8, 5.5, 8.4, 'g', 1); g.line(5.6, 8.4, 13.6, 0.7, 'g', 1);
  S.check = g.rows(); }

// ---------- Lautsprecher (18×16) ----------
{ const g = new Grid(18, 16);
  g.fill((x, y) => {
    if (x >= 1 && x < 5 && y >= 5 && y < 11) return x < 2 ? 'w' : 's';
    if (inPoly([[4.5, 5], [10, 0.5], [10, 15.5], [4.5, 11]], x, y)) return x > 9 ? 'd' : y < 6 ? 'w' : 'S';
    for (const r of [4.6, 7.4]) { const d = Math.hypot(x - 10, y - 8), a = Math.atan2(y - 8, x - 10); if (Math.abs(d - r) < 0.62 && Math.abs(a) < (r < 6 ? 0.85 : 0.95) && x > 11) return a < -0.15 ? 'w' : 'S'; }
    return null;
  });
  S.speaker = g.rows(); }

// ---------- Katana (18×18) ----------
{ const g = new Grid(18, 18);
  g.line(7.5, 10.5, 17.2, 0.8, t => t > 0.92 ? 'S' : 'w', 1);
  g.line(7.0, 10.0, 16.4, 0.6, 's', 1);
  g.line(8.2, 11.0, 16.8, 2.2, 'S', 1);
  g.fill((x, y) => { const u = (x - 6) * 0.707 + (y - 12) * 0.707, v = -(x - 6) * 0.707 + (y - 12) * 0.707; return Math.abs(u) < 0.9 && Math.abs(v) < 2.6 ? (v < 0 ? 'y' : 'H') : null; });
  for (let i = 0; i < 6; i++) { const x = 5 - i * 0.85, y = 13 + i * 0.85; g.p(x, y, i % 2 ? 'k' : 'R'); g.p(x + 1, y, i % 2 ? 'R' : 'k'); g.p(x, y + 1, 'k'); }
  g.p(0, 17, 'y'); g.p(1, 17, 'H'); g.p(0, 16, 'H');
  S.sword = g.rows(); }

// ---------- Papierlaterne Chōchin (12×16) ----------
{ const g = new Grid(12, 16);
  g.fill((x, y) => {
    if (y < 2) return Math.abs(x - 6) < 3.2 ? (y < 1 ? 'D' : 'k') : null;
    if (y >= 14 && y < 15) return Math.abs(x - 6) < 3.2 ? 'k' : null;
    if (y >= 15) return Math.abs(x - 6) < 1 ? 'y' : null;
    const ny = (y - 8) / 6.2, w = 5.9 * Math.sqrt(Math.max(0, 1 - ny * ny * 0.85));
    if (Math.abs(x - 6) > w) return null;
    const nx = (x - 6) / w, l = -nx * 0.6 - ny * 0.3 + 0.25 - Math.abs(nx) * 0.3;
    const rib = Math.round(y) % 2 === 1;
    const c = shade(['R', 'r', 'r', 'F', 'o', 'y'], l);
    return rib ? ({ y: 'o', o: 'F', F: 'r', r: 'R', R: 'R' })[c] : c;
  });
  S.lantern = g.rows(); }

// ---------- Torii (32×24) ----------
{ const g = new Grid(32, 24);
  g.fill((x, y) => { // Kasagi mit geschwungenen Enden: schwarz oben, rot darunter
    const a = Math.abs(x - 16) / 16, up = 2.6 * a ** 3;
    const top = 1.2 - up;
    if (y >= top && y < top + 1.6) return 'k';
    if (y >= top + 1.6 && y < top + 4) return y < top + 2.4 ? 'o' : x > 16 ? 'R' : 'r';
    return null;
  });
  g.rect(2, 9, 28, 3, 'r'); g.rect(2, 9, 28, 1, 'o'); g.rect(2, 11, 28, 1, 'R');   // Nuki
  g.rect(14, 4, 4, 5, 'r'); g.rect(14, 4, 1, 5, 'o'); g.rect(17, 4, 1, 5, 'R');   // Gakuzuka
  g.rect(14, 5, 4, 3, 'k'); g.rect(15, 6, 2, 1, 'y');
  for (let y = 5; y < 22; y++) { const s = (y - 5) / 17 * 1.2; for (const px of [6.5 - s, 22.5 + s]) { g.rect(px, y, 3, 1, 'r'); g.p(px, y, 'o'); g.p(px + 2, y, 'R'); } }
  g.rect(4, 21, 7, 3, 'k'); g.rect(4, 21, 7, 1, 'D'); g.rect(21, 21, 7, 3, 'k'); g.rect(21, 21, 7, 1, 'D');
  S.torii = g.rows(); }

// ---------- Fuji (32×16) ----------
{ const g = new Grid(32, 16);
  g.fill((x, y) => {
    const half = 2.6 + (y - 1) * 0.95 + Math.max(0, y - 9) * 0.25;
    if (y < 1.2 || Math.abs(x - 16) > half) return null;
    const lit = x < 16 + (y % 3 === 0 ? 0.5 : -0.5), streak = Math.sin(x * 1.7) * 1.2 + Math.sin(x * 0.6) * 0.8;
    if (y < 5.2 + streak * 0.7 && y < 7.5) return lit ? 'w' : 'S';
    if (y > 14) return 'N';
    return lit ? (y > 11 ? 'n' : 'B') : 'n';
  });
  g.p(14, 1, 'W'); g.p(13, 2, 'W');
  S.fuji = g.rows(); }

// ---------- Kirschbaum (24×22) ----------
{ const g = new Grid(24, 22);
  for (let y = 12; y < 22; y++) { const x = 11 + Math.round(Math.sin(y / 3) * 0.8); g.rect(x, y, 3, 1, 'U'); g.p(x, y, 'u'); }
  g.rect(9, 21, 7, 1, 'U'); g.line(12, 14, 6, 10, 'U'); g.line(13, 13, 18, 9, 'U');
  const blobs = [[12, 7, 9, 6.5], [6, 10, 5.5, 4.2], [18, 10, 5.5, 4.2], [12, 4, 6, 4]];
  g.fill((x, y) => {
    let best = null;
    for (const [cx, cy, rx, ry] of blobs) {
      const d = Math.hypot((x - cx) / rx, (y - cy) / ry); if (d > 1) continue;
      const l = -(x - cx) / rx * 0.5 - (y - cy) / ry * 0.8 + (1 - d) * 0.2 + ((x * 7 + y * 13) % 5 - 2) * 0.08;
      best = shade(['q', 'q', 'P', 'P', 'Q'], l);
    }
    return best;
  });
  [[5, 6], [16, 4], [9, 12], [19, 12], [13, 9]].forEach(([x, y]) => g.p(x, y, 'W'));
  S.tree = g.rows(); }

// ---------- Tokyo Tower (18×32) ----------
{ const g = new Grid(18, 32), cx = 8.5, main = 18, topd = 9;
  g.fill((x, y) => {
    if (y < 1) return null;
    const half = y >= main ? 1.8 + 7 * ((y - main) / 14) ** 2 : y >= topd ? 1 + (y - topd) / (main - topd) * 0.9 : y > 3 ? 0.6 : 0.3;
    const dx = Math.abs(x - cx);
    if (dx > half + 0.3) return null;
    if (y > 26 && dx < (half - 1.8) * Math.sqrt((y - 26) / 6)) return null;
    if (y > main + 1 && dx < half - 1.2 && (Math.floor(x) + Math.floor(y)) % 3 !== 0 && (Math.floor(x) - Math.floor(y) + 30) % 3 !== 0) return null;
    const band = [6, 13, 21, 27].includes(Math.floor(y));
    return band ? 'w' : x < cx - 0.5 ? 'F' : x > cx + 0.5 ? 'R' : 'r';
  });
  g.rect(5, main - 2, 8, 2, 'r'); g.rect(5, main - 2, 8, 1, 'w'); g.rect(6, main - 1, 6, 1, 'Y');
  g.rect(7, topd - 1, 4, 2, 'r'); g.rect(7, topd - 1, 4, 1, 'w');
  g.p(8, 0, 'r');
  S.tower = g.rows(); }

// ---------- Flugzeug von oben (32×22) ----------
{ const g = new Grid(32, 22);
  g.fill((x, y) => {
    if (inPoly([[12, 10], [17, 10], [10, 0.5], [7.5, 0.5]], x, y) || inPoly([[12, 12], [17, 12], [10, 21.5], [7.5, 21.5]], x, y)) return x < 10 ? 'S' : y < 11 ? 'w' : 's';
    if (inPoly([[2, 10.5], [5, 10.5], [2.5, 5.5], [0.8, 5.5]], x, y) || inPoly([[2, 11.5], [5, 11.5], [2.5, 16.5], [0.8, 16.5]], x, y)) return 'S';
    const d = Math.abs(y - 11), len = x > 26 ? Math.sqrt(Math.max(0, 1 - ((x - 26) / 5.8) ** 2)) * 2.4 : x < 3 ? 1.4 : 2.4;
    if (x < 0.5 || x > 31.8 || d > len) return null;
    return y < 10 ? 'w' : y > 12 ? 's' : 'w';
  });
  for (let x = 6; x < 25; x += 2) g.p(x, 10, 'b');
  g.rect(27, 10, 2, 2, 'N'); g.p(29, 11, 'n');
  g.rect(11, 4, 3, 2, 'd'); g.rect(11, 16, 3, 2, 'd'); g.rect(13, 7, 2, 1, 'B'); g.rect(13, 14, 2, 1, 'B');
  g.rect(1, 9, 3, 4, 'B');
  S.plane = g.rows(); }

// ---------- Große Welle (32×22) ----------
{ const g = new Grid(32, 22);
  const outer = [[0, 21.9], [3, 17], [6, 12], [9, 7.5], [12, 4], [16, 1.8], [20, 1.2], [24, 2.5], [27, 5], [29, 8.5], [29.5, 11]];
  const inner = [[29.5, 11], [27, 11.2], [24.5, 9.3], [22, 9.5], [20.4, 12], [21, 15], [24, 17.6], [28, 19.5], [31.9, 21], [31.9, 21.9]];
  const poly = [...outer, ...inner];
  const seg = (px, py, [ax, ay], [bx, by]) => { const vx = bx - ax, vy = by - ay, t = Math.max(0, Math.min(1, ((px - ax) * vx + (py - ay) * vy) / (vx * vx + vy * vy))); return Math.hypot(px - ax - vx * t, py - ay - vy * t); };
  const dist = (pts, x, y) => Math.min(...pts.slice(0, -1).map((p, i) => seg(x, y, p, pts[i + 1])));
  g.fill((x, y) => {
    if (!inPoly(poly, x, y)) return null;
    const d = dist(outer, x, y), di = dist(inner, x, y);
    if (d < 1.1) return 'w';
    if (d < 2) return 'c';
    if (di < 0.9) return 'b';
    if (Math.round(d) % 4 === 0 && d > 3) return 'b';
    return d < 4.5 ? 'B' : d < 8 ? 'B' : 'n';
  });
  [[20, 0], [23, 0], [26, 2], [28, 4], [30, 7]].forEach(([x, y]) => { g.p(x, y, 'w'); g.p(x + 1, y + 1, 'w'); });
  [[29, 12], [30, 13], [26, 12]].forEach(([x, y]) => g.p(x, y, 'w'));
  S.wave = g.rows(); }

// ---------- Maskottchen Tama (32×32) – weiße Katze mit Halsband und Glöckchen ----------
function tama(sad) {
  const g = new Grid(32, 32);
  const W_ = (x, y, cx, cy, rx, ry) => { const nx = (x - cx) / rx, ny = (y - cy) / ry, l = -nx * 0.55 - ny * 0.7 + 0.35; return l > 0.75 ? 'W' : l > -0.05 ? 'w' : l > -0.55 ? 'm' : 'S'; };
  // Schwanz rechts (geschwungen)
  const tail = [[21, 28.5], [25, 27.5], [27.6, 24.5], [28.4, 20.5], [27.6, 17], [25.8, 15]];
  for (let i = 0; i + 1 < tail.length; i++) g.line(...tail[i], ...tail[i + 1], i >= tail.length - 2 ? 'o' : 'w', 3);
  for (let i = 1; i + 1 < tail.length - 1; i++) g.line(tail[i][0] + 1, tail[i][1], tail[i + 1][0] + 1, tail[i + 1][1], 'S', 1);
  g.p(25, 14, 'o'); g.p(26, 14, 'O');
  // Körper
  g.fill((x, y) => Math.hypot((x - 14) / 10.5, (y - 25) / 6.8) < 1 && y < 31.5 ? W_(x, y, 13, 23, 10.5, 7) : null);
  // Pfoten
  [[9.5, 29.6], [18.5, 29.6]].forEach(([cx, cy]) => g.fill((x, y) => Math.hypot((x - cx) / 3, (y - cy) / 2) < 1 ? (y > cy + 0.8 ? 'm' : 'w') : null));
  g.p(9, 30, 'S'); g.p(10, 30, 'S'); g.p(18, 30, 'S'); g.p(19, 30, 'S');
  // Ohren
  [[[3, 11], [5, 0.6], [11, 6]], [[25, 11], [23, 0.6], [17, 6]]].forEach(tri => g.fill((x, y) => inPoly(tri, x, y) ? 'w' : null));
  [[[4.6, 8.4], [5.4, 3], [9, 6.4]], [[23.4, 8.4], [22.6, 3], [19, 6.4]]].forEach(tri => g.fill((x, y) => inPoly(tri, x, y) ? 'O' : null));
  // Kopf
  g.fill((x, y) => Math.hypot((x - 14) / 12.3, (y - 12) / 9.2) < 1 ? W_(x, y, 14, 12, 12.3, 9.2) : null);
  // Halsband + Glöckchen
  g.fill((x, y) => y >= 20 && y < 22 && Math.hypot((x - 14) / 11.3, (y - 12) / 9.6) < 1.06 && Math.abs(x - 14) < 10 ? (y < 21 ? 'r' : 'R') : null);
  g.fill((x, y) => { const d = Math.hypot(x - 14, y - 23.2); return d < 2.4 ? (d < 0.9 && y < 23 ? 'Y' : y > 24.3 ? 'H' : 'y') : null; });
  g.p(14, 24, 'H'); g.p(13, 24, 'H');
  // Gesicht
  if (!sad) {
    for (const ex of [9, 18]) { g.rect(ex, 10, 2, 4, 'k'); g.p(ex, 10, 'W'); g.p(ex + 1, 13, 'N'); }
  } else {
    for (const ex of [8, 18]) { g.p(ex, 12, 'k'); g.p(ex + 1, 11, 'k'); g.p(ex + 2, 11, 'k'); g.p(ex + 3, 12, 'k'); }
    g.p(9, 14, 'b'); g.p(9, 15, 'c'); g.p(10, 16, 'b');
  }
  g.rect(5, 15, 3, 1, 'O'); g.rect(21, 15, 3, 1, 'O'); g.p(6, 16, 'O'); g.p(22, 16, 'O');
  g.p(14, 14, 'q'); g.p(13, 14, 'q');
  if (!sad) { g.p(12, 15, 'k'); g.p(13, 16, 'k'); g.p(14, 15, 'k'); g.p(15, 16, 'k'); g.p(16, 15, 'k'); }
  else { g.p(12, 17, 'k'); g.p(13, 16, 'k'); g.p(14, 16, 'k'); g.p(15, 16, 'k'); g.p(16, 17, 'k'); }
  // Schnurrhaare
  [[1, 13], [2, 13], [3, 14], [1, 16], [2, 16], [3, 16]].forEach(([x, y]) => g.p(x, y, 's'));
  [[26, 14], [27, 13], [28, 13], [26, 16], [27, 16], [28, 16]].forEach(([x, y]) => g.p(x, y, 's'));
  return g;
}
S.tama = tama(false).rows();
S.tamaSad = tama(true).rows();

// ---------- Kappa (32×32) ----------
{ const g = new Grid(32, 32);
  const G_ = (x, y, cx, cy, rx, ry) => { const l = -(x - cx) / rx * 0.55 - (y - cy) / ry * 0.75 + 0.3; return l > 0.7 ? 'g' : l > 0 ? 'L' : l > -0.5 ? 'G' : 't'; };
  // Panzer-Körper
  g.fill((x, y) => Math.hypot((x - 16) / 10, (y - 25.5) / 6.3) < 1 && y < 31.6 ? (Math.abs(x - 16) < 6 && y > 22 ? ((Math.floor(x) + Math.floor(y)) % 4 === 0 ? 'u' : y > 28 ? 'E' : 'a') : G_(x, y, 16, 24, 10, 6.3)) : null);
  [[10, 30.4], [22, 30.4]].forEach(([cx, cy]) => g.fill((x, y) => Math.hypot((x - cx) / 3, (y - cy) / 1.6) < 1 ? 'G' : null));
  // Kopf
  g.fill((x, y) => Math.hypot((x - 16) / 13, (y - 13) / 9.4) < 1 ? G_(x, y, 16, 13, 13, 9.4) : null);
  // Haarkranz
  g.fill((x, y) => { const d = Math.hypot((x - 16) / 12.4, (y - 7.6) / 4.8); return d < 1 && d > 0.55 && y < 9.4 ? ((Math.floor(x) % 3) ? 'T' : 't') : null; });
  // Teller auf dem Kopf
  g.fill((x, y) => { const d = Math.hypot((x - 16) / 7.4, (y - 5.4) / 2.6); return d < 1 ? (d > 0.72 ? 'd' : y < 5 ? 'w' : 'c') : null; });
  // Augen
  for (const ex of [10, 20]) { g.rect(ex, 11, 3, 4, 'w'); g.rect(ex + 1, 12, 2, 3, 'k'); g.p(ex + 1, 12, 'W'); }
  // Schnabel
  g.fill((x, y) => { const d = Math.hypot((x - 16) / 5.2, (y - 18) / 2.6); return d < 1 ? (y < 17.6 ? 'Y' : y < 19 ? 'y' : 'o') : null; });
  g.rect(12, 18, 8, 1, 'o'); g.p(11, 18, 'H'); g.p(20, 18, 'H');
  g.rect(5, 16, 3, 1, 'q'); g.rect(24, 16, 3, 1, 'q');
  S.kappa = g.rows(); }

// ---------- Ausgabe ----------
const body = Object.entries(S).map(([k, rows]) => `  ${k}: [\n${rows.map(r => `    '${r}',`).join('\n')}\n  ],`).join('\n');
writeFileSync(new URL('../js/data/sprites.js', import.meta.url),
  `// GENERIERT von tools/sprites.mjs – nicht von Hand ändern. Hochauflösende UI-Sprites (doppeltes Raster).\nexport const HD = {\n${body}\n};\n`);
console.log(Object.entries(S).map(([k, r]) => `${k} ${r[0].length}×${r.length}`).join(', '));
