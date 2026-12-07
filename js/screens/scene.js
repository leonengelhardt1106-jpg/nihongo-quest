// Hintergrund-Landschaften für den Lernpfad – Pixel-Art im feinen Raster (640×180 statt früher 240×90).
// Jedes Thema wird beim ersten Anzeigen in Pixelpuffer gezeichnet, als Bild eingesetzt und danach gecacht.
// Ebenen: Himmel (Farbbänder mit Dithering), Landschaft, Leucht-Ebenen (nur opacity animiert),
// Meer/Züge/Wolken (nur transform animiert) – flüssig, ohne Filter-Animationen.
import { el } from '../ui.js';

const W = 640, H = 180;          // Raster der Landschaft; Handys sehen etwa x 210–430, Tablets alles
const rng = seed => { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); };
const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const dith = (x, y, t) => BAY[((y & 3) << 2) | (x & 3)] < t * 16;
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => { const A = hex(a), B = hex(b), k = Math.max(0, Math.min(1, t)); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
const C32 = new Map();
const u32 = c => { let v = C32.get(c); if (v === undefined) { const [r, g, b] = hex(c); v = ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0; C32.set(c, v); } return v; };

// ---------- Pixelpuffer ----------
function cnv(w = W, h = H) {
  const buf = new Uint32Array(w * h);
  const P = {
    w, h, buf,
    p(x, y, c) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < w && y < h) buf[y * w + x] = u32(c); },
    r(x, y, ww, hh, c) {
      const v = u32(c), x0 = Math.max(0, Math.round(x)), y0 = Math.max(0, Math.round(y)), x1 = Math.min(w, Math.round(x + ww)), y1 = Math.min(h, Math.round(y + hh));
      for (let j = y0; j < y1; j++) if (x1 > x0) buf.fill(v, j * w + x0, j * w + x1);
    },
    clr(x, y) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < w && y < h) buf[y * w + x] = 0; },
    has(x, y) { return x >= 0 && y >= 0 && x < w && y < h && buf[y * w + x] !== 0; },
    url() {
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(buf.buffer), w, h), 0, 0);
      return c.toDataURL();
    },
  };
  return P;
}
function doubled(P) { // für endlos scrollende Ebenen: Kachel zweimal nebeneinander
  const Q = cnv(P.w * 2, P.h);
  for (let y = 0; y < P.h; y++) { const row = P.buf.subarray(y * P.w, (y + 1) * P.w); Q.buf.set(row, y * Q.w); Q.buf.set(row, y * Q.w + P.w); }
  return Q;
}
function smooth1(rnd, n, oct = [[48, 1], [16, 0.45], [5, 0.18]]) { // weiches 1D-Rauschen (−1…1)
  const out = new Float32Array(n);
  for (const [per, a] of oct) {
    const pts = Array.from({ length: Math.ceil(n / per) + 2 }, () => rnd() * 2 - 1);
    for (let x = 0; x < n; x++) { const f = x / per, i = Math.floor(f), t = f - i, s = t * t * (3 - 2 * t); out[x] += a * (pts[i] + (pts[i + 1] - pts[i]) * s); }
  }
  return out;
}
function line(P, x0, y0, x1, y1, c) {
  x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
  const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
  let e = dx + dy;
  for (let n = 0; n < 2000; n++) { P.p(x0, y0, c); if (x0 === x1 && y0 === y1) break; const e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx; } if (e2 <= dx) { e += dx; y0 += sy; } }
}
function inPoly(pts, x, y) {
  let ins = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i], [xj, yj] = pts[j];
    if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) ins = !ins;
  }
  return ins;
}
function segDist(px, py, [ax, ay], [bx, by]) {
  const vx = bx - ax, vy = by - ay, t = Math.max(0, Math.min(1, ((px - ax) * vx + (py - ay) * vy) / (vx * vx + vy * vy || 1)));
  return Math.hypot(px - ax - vx * t, py - ay - vy * t);
}
const pathDist = (pts, x, y) => { let d = 1e9; for (let i = 0; i + 1 < pts.length; i++) d = Math.min(d, segDist(x, y, pts[i], pts[i + 1])); return d; };
function rows(P, x, y, R, pal) { // kleine handgezeichnete Teile (Zeichen → Farbe, '.' = leer)
  R.forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== '.' && pal[ch]) P.p(x + i, y + j, pal[ch]); }));
}

// ---------- Bausteine ----------
function skyURL(stops, h = 380) { // Farbbänder mit Dither-Übergängen (wie in 16-Bit-Spielen)
  const P = cnv(4, h), N = 28;
  const at = t => {
    for (let i = 1; i < stops.length; i++) if (t <= stops[i][0]) { const [a, ca] = stops[i - 1], [b, cb] = stops[i]; return mix(ca, cb, (t - a) / (b - a || 1)); }
    return stops[stops.length - 1][1];
  };
  for (let y = 0; y < h; y++) {
    const t = y / (h - 1), b = Math.floor(t * N), f = t * N - b, c1 = at(b / N), c2 = at(Math.min(1, (b + 1) / N));
    for (let x = 0; x < 4; x++) P.p(x, y, f > 0.5 && dith(x, y, (f - 0.5) * 1.7) ? c2 : c1);
  }
  return P.url();
}
function ridge(P, rnd, base, amp, col, o = {}) {
  const n = smooth1(rnd, P.w + 2, o.oct), tops = [];
  for (let x = 0; x < P.w; x++) {
    const t = Math.round(base + n[x] * amp); tops.push(t);
    P.r(x, t, 1, P.h - t, col);
    if (o.rim) P.p(x, t, o.rim);
  }
  if (o.tex) for (let i = 0; i < P.w * (o.texN || 1.2); i++) { const x = Math.floor(rnd() * P.w), y = tops[x] + 2 + Math.floor(rnd() * (P.h - tops[x])); P.p(x, y, o.tex); }
  return tops;
}
function forest(P, rnd, tops, cols, step = 4) { // Baumkronen-Buckel auf einer Hügelkante
  for (let x = 0; x < P.w; x += step + Math.floor(rnd() * 3)) {
    const r = 2 + Math.floor(rnd() * 3), cy = tops[x] - r + 2;
    for (let y = -r; y <= r; y++) for (let i = -r; i <= r; i++) {
      if (i * i + y * y > r * r + 1) continue;
      P.p(x + i, cy + y, i + y < -r * 0.6 ? cols[1] : cols[0]);
    }
  }
}
function blob(P, rnd, cx, cy, rx, ry, cols, o = {}) { // Laubballen, Licht von links oben, ausgefranster Rand
  for (let y = -ry - 1; y <= ry + 1; y++) for (let x = -rx - 1; x <= rx + 1; x++) {
    const d = Math.hypot(x / rx, y / ry);
    if (d > 1 + (rnd() - 0.5) * (o.fray ?? 0.4)) continue;
    const l = (-x / rx * 0.55 - y / ry * 0.85) * 0.6 + (1 - d) * 0.3 + (rnd() - 0.5) * (o.noise ?? 0.3);
    P.p(cx + x, cy + y, l > 0.55 && cols[3] ? cols[3] : l > 0.18 ? cols[2] : l > -0.2 ? cols[1] : cols[0]);
  }
}
function sun(P, cx, cy, r, top, bot, stripes = true) { // Retro-Sonne mit Streifen in der unteren Hälfte
  for (let y = -r; y <= r; y++) {
    const s = y - r * 0.15;
    if (stripes && s > 0) { const k = Math.floor(s / 5), gap = Math.min(3, 1 + k); if (s % 5 >= 5 - gap) continue; }
    const half = Math.floor(Math.sqrt(r * r - y * y + r * 0.6)), t = (y + r) / (2 * r);
    for (let x = -half; x <= half; x++) {
      const q = t * 3, b = Math.floor(q);
      P.p(cx + x, cy + y, mix(top, bot, (b + (dith(cx + x, cy + y, q - b) ? 1 : 0)) / 3));
    }
  }
}
function mountain(P, rnd, cx, base, h, o) {
  // o: slope (Breite/Höhe), pow, body/shade, low (Dunst am Fuß), snow/snowSh, snowFrac, streak, rough, crater, rock
  const R = Math.round(h * o.slope), n = smooth1(rnd, 2 * R + 3, [[17, 1], [6, 0.5], [2, 0.2]]);
  const sn = smooth1(rnd, 2 * R + 3, [[9, 1], [4, 0.6], [2, 0.25]]), rid = smooth1(rnd, h + 3, [[11, 1], [4, 0.4]]);
  for (let i = -R; i <= R; i++) {
    const a = Math.abs(i) / R, cr = o.crater || 0, ap = Math.max(0, (Math.abs(i) - cr) / (R - cr));
    let ht = h * Math.pow(1 - ap, o.pow || 1.3) + n[i + R] * (o.rough || 0) * Math.min(1, a * 4);
    if (cr && Math.abs(i) < cr) ht -= (Math.abs(i) % 4 === 1 ? 1 : 0) + (Math.abs(i) < cr * 0.4 ? 1 : 0);
    const x = cx + i, top = Math.round(base - ht);
    for (let y = top; y < base + (o.extend || 0); y++) {
      const d = (y - (base - h)) / h, split = cx + Math.round(rid[Math.max(0, Math.min(h + 2, y - base + h))] * 4 * d);
      const lit = x < split;
      const sl = (o.snowFrac || 0) * (1 + (o.streak ?? 0.5) * sn[i + R] * Math.min(1, a * 3 + 0.3));
      let c;
      if (d < sl || (d < sl + 0.03 && dith(x, y, 0.5))) c = lit ? o.snow : o.snowSh;
      else {
        c = lit ? o.body : o.shade;
        if (o.low && d > 0.55 && dith(x, y, (d - 0.55) / 0.45)) c = o.low;
        if (o.rock && rnd() < 0.05) c = o.rock;
      }
      if (y === top && o.rim && lit) c = o.rim;
      P.p(x, y, c);
    }
  }
}
function roof(P, cx, y, w, th, rise, col, hi, lift = 3, under) { // japanisches Dach mit hochgezogenen Ecken
  for (let x = -w; x <= w; x++) {
    const a = Math.abs(x) / w, up = Math.round(lift * Math.pow(a, 3)), t = th + Math.round(rise * Math.pow(1 - a, 0.8));
    P.r(cx + x, y - up - t + 1, 1, t, col);
    P.p(cx + x, y - up - t + 1, hi);
    if (under) P.p(cx + x, y - up + 1, under);
  }
}
function pagoda(P, L, cx, base, o) {
  P.r(cx - o.w0 * 0.75, base - 3, o.w0 * 1.5, 3, o.stone);
  let y = base - 3;
  for (let i = 0; i < o.tiers; i++) {
    const w = Math.round(o.w0 * (1 - i * 0.12)), bw = Math.round(w * 0.55);
    P.r(cx - bw, y - o.bh, bw * 2, o.bh, o.body);
    P.r(cx - bw, y - o.bh, 1, o.bh, o.bodyHi);
    if (i > 0) P.r(cx - bw - 1, y - 2, bw * 2 + 2, 1, o.rail);
    (o.lit && i % 2 === 0 ? L : P).r(cx - 1, y - o.bh + 2, 3, o.bh - 3, o.win);
    if (o.lit) { P.p(cx - bw + 2, y - o.bh + 3, o.win); P.p(cx + bw - 3, y - o.bh + 3, o.win); }
    y -= o.bh;
    roof(P, cx, y, w, 2, 2, o.roof, o.roofHi, 3, o.under);
    y -= 5;
  }
  // Sōrin (Spitze mit neun Ringen) und Hōju
  for (let k = 0; k < o.spire; k++) P.r(cx - (k % 3 === 1 ? 1 : 0), y - k, k % 3 === 1 ? 3 : 1, 1, k % 3 === 1 ? o.roofHi : o.roof);
  P.r(cx - 1, y - o.spire - 2, 2, 2, o.roofHi);
}
function torii(P, cx, base, h, col, dark, hi) {
  const w = Math.round(h * 0.62);
  for (let y = base - h + 3; y < base; y++) { // zwei leicht schräge Pfeiler
    const sl = Math.round((y - (base - h)) / h * 1.2), x1 = Math.round(cx - w * 0.62) - sl, x2 = Math.round(cx + w * 0.62) + sl - 2;
    P.r(x1, y, 2, 1, col); P.p(x1, y, hi); P.r(x2, y, 2, 1, col); P.p(x2, y, hi);
  }
  P.r(cx - w * 0.62 - 3, base - 2, 4, 2, dark); P.r(cx + w * 0.62 - 1, base - 2, 4, 2, dark);
  for (let x = -w; x <= w; x++) { const a = Math.abs(x) / w, up = Math.round(2.2 * a * a * a); P.r(cx + x, base - h - up, 1, 2, col); P.p(cx + x, base - h - up - 1, dark); }
  P.r(cx - w * 0.82, base - h + 5, w * 1.64, 2, col); P.r(cx - w * 0.82, base - h + 5, w * 1.64, 1, hi);
  P.r(cx - 1, base - h + 1, 2, 4, col);
}
function lantern(P, L, x, base, s, lit = '#ffcf6a') { // Steinlaterne (Tōrō)
  rows(P, x - 4, base - 13, [
    '...aa....', '..aaaa...', '.aaaaaa..', 'aAAAAAAA.', '..bLLb...', '..bLLb...', '.aaaaaa..', '...ab....', '...ab....', '...ab....', '..aaab...', '.aaaaab..', '.AAAAAA..',
  ], { a: s[0], A: s[1], b: s[1], L: lit });
  if (L) L.r(x - 2, base - 9, 2, 2, '#fff2b0');
}

// ---------- Tokio ----------
function skytree(P, L, B, cx, base, h) {
  const Y = m => base - Math.round(m / 634 * h), d1 = Y(350), d2 = Y(450), g0 = Y(497), top = Y(634);
  const k = { hi: '#dff3ff', mid: '#93c9f2', sh: '#4f7fc6', lat: '#2c4c8e', latHi: '#79aee8' };
  const half = y => y >= d1 + 4 ? 3.5 + 5 * Math.pow((y - d1 - 4) / (base - d1 - 4), 1.7)
    : y >= d2 + 2 ? 3 : y >= g0 ? 2.2 : y >= top + 9 ? 1.2 : 0.4;
  for (let y = top; y < base; y++) {
    const hw = half(y), x0 = Math.round(cx - hw), x1 = Math.round(cx + hw);
    for (let x = x0; x <= x1; x++) {
      const u = (x - x0) / Math.max(1, x1 - x0);
      let c = u < 0.34 ? k.hi : u < 0.7 ? k.mid : k.sh;
      if (x1 - x0 >= 4 && x > x0 && x < x1 && ((x - cx + y) % 4 === 0 || (cx - x + y + 400) % 4 === 0)) c = u < 0.5 ? k.latHi : k.lat;
      P.p(x, y, c);
    }
  }
  // Tembo Deck (350 m): drei Etagen, beleuchtete Fensterbänder
  rows(P, cx - 7, d1 - 3, [
    '...wwwwwwwww...', '.wwhhhhhhhhhww.', 'mLLLLLLLLLLLLLs', 'mmmmmmmmmmmmmss', 'mLLLLLLLLLLLLLs', '.mmmmmmmmmmmss.', '..sssssssssss..', '....sssssss....',
  ], { w: '#ffffff', h: k.hi, m: k.mid, s: k.sh, L: '#fff8d8' });
  L.r(cx - 5, d1 - 1, 11, 1, '#ffffff');
  // Tembo Galleria (450 m)
  rows(P, cx - 5, d2 - 2, ['..wwwwwww..', '.mhhhhhhhs.', 'mLLLLLLLLLs', '.mmmmmmmms.', '...sssss...'], { w: '#ffffff', h: k.hi, m: k.mid, s: k.sh, L: '#fff8d8' });
  B.r(cx, top - 1, 1, 2, '#ff3a3a'); B.p(cx - 1, g0, '#ff3a3a'); B.p(cx + 1, d2 - 3, '#ff3a3a');
}
function tokyoTower(P, L, B, cx, base, h) {
  const Y = m => base - Math.round(m / 333 * h), main = Y(150), topd = Y(250), top = Y(333);
  const k = { hi: '#ffd28a', mid: '#ff8a3a', sh: '#c8482a', band: '#fff1d6' };
  const half = y => y >= main ? 3.5 + 15 * Math.pow((y - main) / (base - main), 2.1)
    : y >= topd ? 2 + 1.5 * (y - topd) / (main - topd) : y >= Y(275) ? 1.5 : 0.4;
  const arch = base - Math.round((base - main) * 0.3), bands = new Set([Y(40), Y(80), Y(118), Y(200), Y(232), Y(290)]);
  for (let y = top; y < base; y++) {
    const hw = half(y), x0 = Math.round(cx - hw), x1 = Math.round(cx + hw);
    for (let x = x0; x <= x1; x++) {
      const dx = Math.abs(x - cx);
      if (y > arch && dx < (hw - 3) * Math.sqrt((y - arch) / (base - arch))) continue; // Bogen zwischen den Beinen
      const u = (x - x0) / Math.max(1, x1 - x0), edge = x <= x0 + 1 || x >= x1 - 1;
      // Fachwerk: im unteren Teil sieht man durch das Gitter hindurch
      if (!edge && hw > 5 && y > main && (x - cx + y) % 4 !== 0 && (cx - x + y + 400) % 4 !== 0) continue;
      let c = u < 0.35 ? k.hi : u < 0.7 ? k.mid : k.sh;
      if (bands.has(y) || bands.has(y - 1)) c = k.band;
      P.p(x, y, c);
    }
  }
  rows(P, cx - 8, main - 6, ['..bbbbbbbbbbbbb..', '.hhhhhhhhhhhhhhh.', 'mLLLLLLLLLLLLLLLs', 'mmmmmmmmmmmmmmmss', '.sssssssssssssss.', '...sssssssssss...'],
    { b: k.band, h: k.hi, m: k.mid, s: k.sh, L: '#fff6c8' });
  rows(P, cx - 4, topd - 4, ['.bbbbbbb.', 'hLLLLLLLs', 'mmmmmmmss', '..sssss..'], { b: k.band, h: k.hi, m: k.mid, s: k.sh, L: '#fff6c8' });
  L.r(cx - 6, main - 4, 13, 1, '#ffffff');
  B.r(cx, top - 1, 1, 2, '#ff3a3a');
}
function building(P, L, B, r, x, base, w, h, pal) {
  const top = base - h, roofKind = r();
  P.r(x, top, w, h, pal.body);
  if (roofKind < 0.28 && w > 9) { const bw = Math.max(4, Math.round(w * 0.35)); P.r(x + 2, top - 4, bw, 4, pal.body); P.r(x + 2, top - 4, 1, 4, pal.edge); }
  else if (roofKind > 0.78 && w > 14) { P.r(x + 3, top - 6, w - 6, 6, pal.body); P.r(x + 6, top - 11, w - 12, 5, pal.body); P.r(x + 3, top - 6, 1, 6, pal.edge); P.r(x + 6, top - 11, 1, 5, pal.edge); }
  P.r(x, top, 1, h, pal.edge); P.r(x, top, w, 1, pal.edge);
  if (r() < 0.4) { const ax = x + 2 + Math.floor(r() * (w - 4)), ah = 5 + Math.floor(r() * 9); P.r(ax, top - ah, 1, ah, pal.edge); B.p(ax, top - ah - 1, '#ff4a4a'); }
  const office = r() < 0.28, lit = 0.16 + r() * 0.34;
  for (let wy = top + 3; wy < base - 2; wy += 3) {
    if (office) { const on = r() < 0.55; (on && r() < 0.15 ? L : P).r(x + 2, wy, w - 4, 1, on ? (r() < 0.5 ? '#a9c1ff' : '#ffeaa8') : pal.dark); continue; }
    for (let wx = x + 2; wx < x + w - 2; wx += 3) {
      const p = r();
      if (p < lit) (r() < 0.14 ? L : P).r(wx, wy, 2, 1, p < lit * 0.15 ? '#7ff3ff' : p < lit * 0.5 ? '#fff3cc' : '#ffcd75');
      else P.r(wx, wy, 2, 1, pal.dark);
    }
  }
}

// ---------- Akihabara: kleine Pixel-Katakana für Leuchtschilder (8×8) ----------
const KANA = {
  ア: ['#######.', '.....#..', '..#.#...', '..##....', '..#.....', '..#.....', '.#......', '#.......'],
  キ: ['...#....', '.######.', '....#...', '########', '....#...', '....#...', '....#...', '....#...'],
  バ: ['.....#.#', '.....#.#', '..#.....', '..#..#..', '.#....#.', '.#....#.', '#......#', '........'],
  ゲ: ['.#...#.#', '.#...#.#', '#####...', '#...#...', '....#...', '...#....', '..#.....', '.#......'],
  ー: ['........', '........', '........', '########', '........', '........', '........', '........'],
  '｜': ['...#....', '...#....', '...#....', '...#....', '...#....', '...#....', '...#....', '...#....'],
  ム: ['...#....', '...#....', '..#.....', '..#.....', '.#...#..', '.#....#.', '########', '......#.'],
  カ: ['...#....', '...#....', '#######.', '...#..#.', '...#..#.', '..#...#.', '.#....#.', '#...##..'],
  ラ: ['.######.', '........', '########', '......#.', '.....#..', '....#...', '..##....', '##......'],
  オ: ['.....#..', '.....#..', '########', '....##..', '...#.#..', '..#..#..', '.#...#..', '#..###..'],
  ケ: ['.#......', '.#......', '#######.', '#...#...', '....#...', '...#....', '..#.....', '.#......'],
  メ: ['......#.', '......#.', '.#...#..', '..#.#...', '...#....', '..#.#...', '.#...#..', '#.......'],
  ン: ['##......', '..#....#', '......#.', '.....#..', '....#...', '...#....', '.##.....', '#.......'],
  デ: ['.###.#.#', '.....#.#', '######..', '...#....', '...#....', '...#....', '..#.....', '.#......'],
};
function sign(P, G, text, x, y, o) { // Leuchtschrift mit Glüh-Saum; vertical: Zeichen untereinander
  const s = o.scale || 1, step = 8 * s + (o.gap ?? 2);
  [...text].forEach((ch, n) => {
    const g = KANA[ch]; if (!g) return;
    const gx = x + (o.vertical ? 0 : n * step), gy = y + (o.vertical ? n * step : 0);
    g.forEach((row, j) => [...row].forEach((c, i) => {
      if (c !== '#') return;
      for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) P.r(gx + i * s + a, gy + j * s + b, s, s, o.halo);
    }));
    g.forEach((row, j) => [...row].forEach((c, i) => { if (c === '#') { P.r(gx + i * s, gy + j * s, s, s, o.dim); G.r(gx + i * s, gy + j * s, s, s, o.col); } }));
  });
}

// ---------- Züge, Flugzeug, Wolken, Mond ----------
function shinkansenURL() {
  const P = cnv(132, 9);
  for (let x = 0; x < 132; x++) {
    const nose = x > 110 ? (x - 110) / 22 : 0, topY = Math.round(nose * nose * 6), tail = x < 8 ? Math.round((8 - x) / 8 * 3) : 0;
    for (let y = Math.max(topY, tail); y < 8; y++) {
      let c = y < 2 ? '#ffffff' : y < 5 ? '#f0f2f6' : y === 5 ? '#2456c8' : y === 6 ? '#c9d0dc' : '#8a93a8';
      if (y === 3 && x % 3 !== 0 && x > 6 && x < 108 && x % 44 > 3) c = '#36415a';
      if (y === 3 && x > 108 && x < 116) c = '#1a2238';
      P.p(x, y, c);
    }
    if (x % 44 === 0) P.r(x, 1, 1, 6, '#9aa3b8');
  }
  P.r(0, 8, 132, 1, '#3a3f52');
  return P.url();
}
function commuterURL() { // silberner Nahverkehrszug mit gelbem Streifen (Akihabara-Hochbahn)
  const P = cnv(184, 12);
  for (let car = 0; car < 4; car++) {
    const x0 = car * 46;
    P.r(x0, 1, 44, 10, '#c9d0dc'); P.r(x0, 1, 44, 1, '#eef2f8'); P.r(x0, 8, 44, 1, '#ffd400'); P.r(x0, 10, 44, 1, '#6a7286');
    for (let wx = x0 + 4; wx < x0 + 41; wx += 7) { P.r(wx, 3, 5, 3, '#2a3348'); P.r(wx, 3, 5, 1, '#ffeaa8'); }
    P.r(x0 + 1, 3, 2, 5, '#8a93a8'); P.r(x0 + 41, 3, 2, 5, '#8a93a8');
  }
  P.r(182, 3, 2, 5, '#fff6c8');
  return P.url();
}
function planeURL() {
  const P = cnv(30, 10);
  rows(P, 0, 0, [
    '.bb...........................',
    '.bbb..........................',
    '.bbbb.........................',
    '..wwwwwwwwwwwwwwwwwwwwwwwww...',
    '.wwkwkwkwkwkwkwkwkwkwkwkwwwww.',
    '..sssssssssssssssssssssssssss.',
    '...........ssssss.............',
    '.............ssss.............',
    '..............ss..............',
  ], { b: '#3b5dc9', w: '#f4f4f4', k: '#56607a', s: '#aab6c8' });
  P.p(29, 4, '#ff4a4a');
  return P.url();
}
function cloudURL(seed, cols) {
  const P = cnv(56, 18), r = rng(seed);
  blob(P, r, 16, 11, 11, 6, cols, { fray: 0.2 }); blob(P, r, 30, 8, 13, 7, cols, { fray: 0.2 }); blob(P, r, 43, 11, 10, 5, cols, { fray: 0.2 });
  for (let y = 15; y < 18; y++) for (let x = 0; x < 56; x++) P.clr(x, y);
  return P.url();
}
function moonURL() {
  const P = cnv(22, 22), r = rng(5);
  for (let y = 0; y < 22; y++) for (let x = 0; x < 22; x++) {
    const d = Math.hypot(x - 10.5, y - 10.5); if (d > 10.6) continue;
    const l = (-(x - 10.5) - (y - 10.5)) / 21 + 0.5;
    P.p(x, y, l > 0.62 ? '#ffffff' : l > 0.32 ? '#eef2fa' : '#c9d3e6');
  }
  [[7, 8, 2], [13, 12, 3], [9, 15, 1], [14, 6, 1]].forEach(([cx, cy, cr]) => { for (let y = -cr; y <= cr; y++) for (let x = -cr; x <= cr; x++) if (x * x + y * y <= cr * cr) P.p(cx + x, cy + y, r() < 0.5 ? '#c9d3e6' : '#b7c2da'); });
  return P.url();
}

// ---------- Hilfen für die Ebenen ----------
const img = (P, cls = '') => el('img.sc-img' + (cls ? '.' + cls : ''), { src: P.url(), alt: '', draggable: 'false' });
const frame = (...kids) => el('div.sc-frame', kids);
const glow = (x, y, size, cls = '') => el('i.sc-glow' + (cls ? '.' + cls : ''), { style: { left: (x / W * 100) + '%', top: (y / H * 100) + '%', width: size + '%' } });
const mover = (src, y, h, wPct, cls, dur, delay = 0) => el('div.sc-mover.' + cls, { style: { top: (y / H * 100) + '%', height: (h / H * 100) + '%', animationDuration: dur + 's', animationDelay: delay + 's' } },
  el('img', { src, alt: '', draggable: 'false', style: { width: wPct + '%' } }));
function stars(n, seed, cls) {
  const r = rng(seed), pts = [];
  for (let i = 0; i < n; i++) pts.push(`${Math.round(r() * 100)}vw ${Math.round(r() * 60)}vh 0 ${r() < 0.2 ? '1px' : '0'} rgba(255,255,255,${(0.35 + r() * 0.6).toFixed(2)})`);
  return el('i.stars' + (cls ? '.' + cls : ''), { style: { boxShadow: pts.join(',') } });
}
const particles = (cls, n, dur) => el('div.sc-petals' + (cls ? '.' + cls : ''), [...Array(n)].map((_, k) => el('i', { style: { left: (k * (100 / n) + 3) + '%', animationDelay: -(k * 1.7) + 's', animationDuration: (dur + (k % 4) * 2) + 's' } })));

// ---------- Die Themen ----------
const BUILD = {
  sakura() { // Chiba – Ankunft: Diamant-Fuji bei Sonnenuntergang, Kirschbäume, kleiner Schrein, Flugzeug im Landeanflug
    const r = rng(7), P = cnv();
    sun(P, 330, 70, 15, '#fff0b0', '#ff9a6a', false);
    mountain(P, r, 330, 134, 62, { slope: 2.1, pow: 1.35, body: '#7a4a88', shade: '#5a3670', low: '#8f5a8e', snow: '#ffe4ee', snowSh: '#d9a6c8', snowFrac: 0.3, streak: 0.35, crater: 6, rim: '#ffc0a0' });
    const t1 = ridge(P, r, 138, 7, '#4f2858', { rim: '#7a3f78' });
    forest(P, r, t1, ['#4a2454', '#6a3570'], 5);
    const t2 = ridge(P, r, 150, 5, '#3a1f45', { rim: '#5a3062' });
    forest(P, r, t2, ['#361c42', '#55305e'], 6);
    const sk = ['#b0457a', '#e3739f', '#f9a9c8', '#ffd6e6'], tr = ['#2a1420', '#4a2a30'];
    [[38, 18], [104, 16], [170, 19], [236, 12], [424, 12], [486, 19], [552, 16], [612, 18]].forEach(([x, s]) => sakuraTree(P, r, x, 164, s, sk, tr));
    ridge(P, r, 163, 1.5, '#2a1535', { rim: '#4a2550', oct: [[30, 1]] });
    for (let y = 164; y < H; y++) { const hw = 10 + (y - 164) * 2.6; P.r(330 - hw, y, hw * 2, 1, dith(0, y, 0.5) ? '#3d2648' : '#45294e'); }
    torii(P, 330, 166, 24, '#e0483a', '#2a1020', '#ff8a6a');
    lantern(P, null, 300, 167, ['#6a5a70', '#4a3a55']); lantern(P, null, 362, 167, ['#6a5a70', '#4a3a55']);
    for (let i = 0; i < 260; i++) P.p(r() * W, 166 + r() * 14, r() < 0.5 ? '#f9a9c8' : '#e3739f');
    return { sky: [[0, '#24173f'], [0.3, '#4a2552'], [0.58, '#8a3a62'], [0.8, '#d9708a'], [1, '#f6a77e']], parts: [
      stars(16, 4),
      el('div.sc-fly', el('img', { src: planeURL(), alt: '' })),
      frame(glow(330, 72, 18), img(P)),
      particles('', 10, 9),
    ] };
  },
  tokyo() { // Tokio bei Nacht: Skytree (634 m), Tokyo Tower (333 m), Sumida-Fluss mit Spiegelungen
    const r = rng(13), P = cnv(), L = cnv(), B = cnv(), S = cnv(), base = 164;
    for (let x = 0; x < W;) { // ferne Skyline
      const w = 8 + Math.floor(r() * 16), h = 16 + Math.floor(r() * 44);
      P.r(x, base - h, w, h, '#1d2252'); P.r(x, base - h, w, 1, '#2a3166');
      for (let wy = base - h + 3; wy < base; wy += 4) for (let wx = x + 2; wx < x + w - 1; wx += 3) if (r() < 0.12) P.p(wx, wy, '#4a5aa0');
      x += w;
    }
    skytree(P, L, B, 272, base, 150);
    tokyoTower(P, L, B, 386, base, 104);
    for (let x = -4; x < W;) { // Häuser davor
      const w = 10 + Math.floor(r() * 22), mid = x + w / 2;
      let h = 16 + Math.floor(r() * 50);
      if (Math.abs(mid - 272) < 24) h = Math.min(h, 40);
      if (Math.abs(mid - 386) < 30) h = Math.min(h, 9);
      building(P, L, B, r, x, base, w, h, { body: '#121738', edge: '#232b5c', dark: '#0d1130' });
      x += w + (r() < 0.25 ? 2 : 0);
    }
    P.r(0, base, W, 3, '#090b22'); P.r(0, base, W, 1, '#1f2552');
    for (let x = 12; x < W; x += 28) { P.r(x, base - 6, 1, 6, '#2a3060'); L.r(x - 1, base - 7, 3, 1, '#ffe9a8'); P.r(x - 1, base - 7, 3, 1, '#c9a860'); }
    for (let y = base + 3; y < H; y++) P.r(0, y, W, 1, y % 3 ? '#0a0d2b' : '#0d1134');
    for (let y = base + 4; y < H; y++) { // Spiegelungen auf dem Wasser
      const k = (y - base) / (H - base);
      if (r() < 0.8) (r() < 0.5 ? S : P).r(268 + Math.round((r() - 0.5) * 6 * k), y, 3 + Math.floor(r() * 4), 1, r() < 0.5 ? '#93c9f2' : '#4f7fc6');
      if (r() < 0.8) (r() < 0.5 ? S : P).r(382 + Math.round((r() - 0.5) * 8 * k), y, 3 + Math.floor(r() * 5), 1, r() < 0.5 ? '#ff8a3a' : '#c8482a');
      for (let n = 0; n < 7; n++) if (r() < 0.5) (r() < 0.5 ? S : P).r(Math.floor(r() * W), y, 2 + Math.floor(r() * 3), 1, r() < 0.7 ? '#a08040' : '#3a5a8a');
    }
    return { sky: [[0, '#05071c'], [0.45, '#0f1744'], [0.78, '#2a2160'], [1, '#5a3172']], parts: [
      stars(50, 3), stars(18, 5, 'tw'),
      frame(img(P), img(L, 'sc-bl1'), img(B, 'sc-bl2'), img(S, 'sc-shim')),
    ] };
  },
  neon() { // Akihabara: Leuchtschilder in Katakana, Hochbahn mit gelb gestreiftem Zug
    const r = rng(29), P = cnv(), G1 = cnv(), G2 = cnv(), F = cnv(), S = cnv();
    for (let x = 0; x < W;) { const w = 14 + Math.floor(r() * 20), h = 70 + Math.floor(r() * 50); P.r(x, 150 - h, w, h, '#1a1033'); for (let wy = 150 - h + 4; wy < 150; wy += 5) for (let wx = x + 2; wx < x + w - 2; wx += 4) if (r() < 0.15) P.p(wx, wy, '#5a3a8a'); x += w; }
    const bld = [[0, 92, 34, '#2a1838'], [94, 204, 56, '#24163a'], [206, 304, 22, '#2e1a3e'], [306, 422, 40, '#261640'], [424, 524, 28, '#2c1a3a'], [526, 640, 62, '#231538']];
    bld.forEach(([x0, x1, top, c]) => {
      P.r(x0, top, x1 - x0, 150 - top, c); P.r(x0, top, x1 - x0, 2, mix(c, '#ffffff', 0.15)); P.r(x0, top, 1, 150 - top, mix(c, '#ffffff', 0.1));
      for (let wy = top + 6; wy < 112; wy += 6) for (let wx = x0 + 4; wx < x1 - 4; wx += 6) P.r(wx, wy, 3, 3, r() < 0.22 ? '#ffe0a0' : mix(c, '#000000', 0.35));
    });
    const N = (G, t, x, y, col, halo, o = {}) => sign(P, G, t, x, y, { col, halo, dim: mix(col, '#000000', 0.25), ...o });
    P.r(66, 30, 18, 46, '#120a1c'); N(G1, 'カラオケ', 71, 33, '#ff5ab0', '#5a1040', { vertical: true, gap: 3 });
    P.r(106, 62, 90, 24, '#120a1c'); N(G2, 'アキバ', 114, 66, '#7ff3ff', '#103a50', { scale: 2, gap: 8 });
    P.r(216, 34, 52, 34, '#0c0818');
    for (let y = 36; y < 66; y++) for (let x = 218; x < 266; x++) P.p(x, y, ['#ff5ab0', '#ffd23a', '#7ff3ff', '#9a6aff'][(Math.floor((x - 218) / 6) + Math.floor((y - 36) / 5)) % 4]);
    for (let y = 36; y < 66; y += 2) for (let x = 218; x < 266; x++) G1.p(x, y, '#ffffff');
    P.r(280, 24, 18, 46, '#120a1c'); N(G2, 'ラ｜メン', 285, 27, '#ff4a3a', '#5a1010', { vertical: true, gap: 3 });
    P.r(318, 46, 56, 16, '#120a1c'); N(G1, 'ゲーム', 322, 50, '#ffd23a', '#5a4010', { gap: 10 });
    P.r(396, 48, 18, 36, '#120a1c'); N(G2, 'デンキ', 401, 51, '#7aff8a', '#104a20', { vertical: true, gap: 3 });
    P.r(440, 40, 70, 18, '#120a1c'); N(G1, 'カラオケ', 444, 45, '#ff9a3a', '#5a2a10', { gap: 8 });
    P.r(560, 66, 18, 38, '#120a1c'); N(G2, 'アキバ', 565, 69, '#ff5ab0', '#5a1040', { vertical: true, gap: 3 });
    // Hochbahn-Brücke
    P.r(0, 116, W, 12, '#3a3050'); P.r(0, 116, W, 1, '#6a5a80'); P.r(0, 127, W, 1, '#1a1428');
    for (let x = 4; x < W; x += 8) P.p(x, 121, '#5a4a70');
    for (let x = 40; x < W; x += 120) { P.r(x, 128, 12, 30, '#2e2640'); P.r(x, 128, 2, 30, '#4a3e60'); }
    for (let x = 0; x < W; x++) { // Geschäfte unter der Brücke
      if ((x - 40 + 1200) % 120 < 12) continue;
      const shop = Math.floor((x + 1200 - 52) / 30) % 4;
      P.r(x, 132, 1, 26, ['#3a2a20', '#2a2a3a', '#3a2030', '#20303a'][shop]);
      if (x % 30 > 3 && x % 30 < 27) P.r(x, 138, 1, 14, ['#ffd27a', '#bfe8ff', '#ffb0c8', '#c8ffb0'][shop]);
    }
    for (let x = 0; x < W; x += 30) for (let k = 0; k < 4; k++) G2.r(x + 6 + k * 5, 133, 3, 3, '#ff5050');
    P.r(0, 158, W, 22, '#120c20');
    for (let y = 160; y < H; y++) for (let n = 0; n < 9; n++) if (r() < 0.6) (r() < 0.5 ? S : P).r(Math.floor(r() * W), y, 2 + Math.floor(r() * 4), 1, ['#ff5ab0', '#7ff3ff', '#ffd23a', '#ffd27a'][Math.floor(r() * 4)]);
    P.r(0, 158, W, 1, '#3a2a50');
    F.r(0, 111, W, 5, '#4a3e62'); F.r(0, 111, W, 1, '#8a7aa6'); for (let x = 0; x < W; x += 6) F.r(x, 112, 1, 4, '#3a3050');
    return { sky: [[0, '#0a0520'], [0.6, '#1d0f3d'], [1, '#43206a']], parts: [
      stars(24, 8),
      frame(img(P), img(G1, 'sc-neo'), img(G2, 'sc-neo2'), img(S, 'sc-shim'), mover(commuterURL(), 100, 12, 28.75, 'sc-train', 22, -6), img(F)),
    ] };
  },
  wave() { // Kanagawa: die große Welle, dahinter der Fuji, Enoshima mit Leuchtturm
    const r = rng(21), P = cnv(), B = cnv(), Sea = cnv(), F = cnv();
    mountain(P, r, 430, 148, 46, { slope: 2.0, pow: 1.3, body: '#33437f', shade: '#283669', low: '#3f5590', snow: '#eef4ff', snowSh: '#aebfe0', snowFrac: 0.36, streak: 0.35, crater: 4 });
    ridge(P, r, 148, 3, '#1d2a5a', { rim: '#2c3c78' });
    blob(P, r, 566, 142, 30, 10, ['#152048', '#1c2a5a', '#26386e']);
    P.r(571, 118, 3, 20, '#c9d6ea'); P.r(573, 118, 1, 20, '#8a9cc0'); P.r(569, 116, 7, 2, '#8a9cc0'); P.r(570, 114, 5, 2, '#fff6a0'); B.r(570, 114, 5, 2, '#ffffff');
    // Meer (kachelbar, scrollt)
    for (let y = 148; y < H; y++) { const t = (y - 148) / 32; Sea.r(0, y, W, 1, mix('#3f6fb5', '#13285e', t)); }
    for (let y = 150; y < H; y += 2 + Math.floor((y - 148) / 8)) for (let n = 0; n < 14 + (y - 148); n++) {
      const x = Math.floor(r() * W), len = 3 + Math.floor(r() * (3 + (y - 148) / 3));
      for (let i = 0; i < len; i++) Sea.p((x + i) % W, y, '#7fb3e8');
      Sea.p((x + 1) % W, y - 1, '#e8f4ff');
    }
    // Die große Welle (Fläche mit Gischt-Krallen, darunter der hohle Tunnel)
    const outer = [[150, 180], [172, 162], [192, 142], [208, 122], [222, 104], [238, 90], [256, 81], [274, 78], [292, 80], [306, 87], [318, 97], [324, 107]];
    const inner = [[324, 107], [314, 106], [302, 100], [290, 99], [279, 104], [273, 114], [275, 126], [286, 136], [304, 144], [328, 152], [352, 162], [372, 172], [384, 180]];
    const shape = [...outer, ...inner];
    for (let y = 70; y < H; y++) for (let x = 140; x < 392; x++) {
      if (!inPoly(shape, x + 0.5, y + 0.5)) continue;
      const dT = pathDist(outer, x, y), dI = pathDist(inner, x, y);
      let c = dT < 2 ? '#f4f8ff' : dT < 3.5 ? (dith(x, y, 0.5) ? '#f4f8ff' : '#b9dcff') : dT < 7 ? '#8fc0f4' : dT < 12 ? '#4f86d4' : dT < 20 ? '#2c58ad' : '#1c3a82';
      if (dT > 8 && Math.round(dT) % 6 === 0) c = '#6a9ee0';
      if (dI < 1.5 && dT > 4) c = '#9fd0ff';
      F.p(x, y, c);
    }
    for (let k = 0; k < 9; k++) { // Krallen der Gischt
      const t = 0.42 + k * 0.065, i = Math.floor(t * (outer.length - 1)), f = t * (outer.length - 1) - i;
      const [ax, ay] = outer[Math.min(i, outer.length - 1)], [bx, by] = outer[Math.min(i + 1, outer.length - 1)];
      const x = Math.round(ax + (bx - ax) * f), y = Math.round(ay + (by - ay) * f);
      rows(F, x - 2, y - 3, ['.ww..', 'w..w.', '...w.', '..ww.', '.ww..'], { w: '#f4f8ff' });
    }
    for (let i = 0; i < 70; i++) { const a = r(), x = 230 + a * 100, y = 82 - r() * 14 + a * 10; F.p(x, y, r() < 0.6 ? '#f4f8ff' : '#b9dcff'); }
    const small = [[392, 180], [410, 170], [428, 164], [444, 163], [456, 167], [462, 174], [470, 180]];
    for (let y = 160; y < H; y++) for (let x = 388; x < 476; x++) if (inPoly(small, x + 0.5, y + 0.5)) { const d = pathDist(small.slice(0, 5), x, y); F.p(x, y, d < 2 ? '#f4f8ff' : d < 5 ? '#8fc0f4' : '#2c58ad'); }
    return { sky: [[0, '#121c46'], [0.45, '#24387a'], [0.75, '#3f6fb5'], [1, '#a6c9ea']], parts: [
      stars(30, 9), el('img.sc-moon', { src: moonURL(), alt: '' }),
      frame(img(P), img(B, 'sc-bl2'), el('img.sc-img.sc-sea', { src: doubled(Sea).url(), alt: '' }), img(F)),
    ] };
  },
  fuji() { // Shizuoka/Yamanashi: großer Fuji im Morgenlicht, Pagode, Teefelder, vorbeifahrender Shinkansen
    const r = rng(51), P = cnv(), F = cnv();
    sun(P, 150, 92, 12, '#fff6d0', '#ffc080', false);
    mountain(P, r, 336, 152, 104, { slope: 1.95, pow: 1.3, body: '#4f63ad', shade: '#394b8e', low: '#8494cc', snow: '#ffffff', snowSh: '#c9d5f2', snowFrac: 0.34, streak: 0.35, crater: 10, rim: '#fff0e0' });
    const t1 = ridge(P, r, 144, 5, '#2f5a6e', { rim: '#4a7a86' }); forest(P, r, t1, ['#2a5262', '#3f7078'], 5);
    const t2 = ridge(P, r, 150, 3, '#24503e', { rim: '#3a6e50' }); forest(P, r, t2, ['#224a3a', '#356a4a'], 4);
    P.r(0, 152, W, 4, '#5a6a5a'); P.r(0, 152, W, 1, '#8a9a8a');
    for (let x = 6; x < W; x += 22) { P.r(x, 138, 1, 14, '#3a4250'); P.r(x - 2, 139, 5, 1, '#3a4250'); }
    P.r(0, 139, W, 1, '#2f3644');
    // Vordergrund: Hügel mit Pagode (Chūreitō) und Kirschbäumen, Teefelder
    const hill = smooth1(r, W, [[60, 1], [20, 0.3]]);
    const htop = [];
    for (let x = 120; x < 320; x++) { const a = Math.abs(x - 224) / 100, top = Math.round(122 + 42 * a * a + hill[x] * 3); htop[x] = top; F.r(x, top, 1, H - top, '#244e38'); }
    for (let k = 0; k < 90; k++) { const x = 124 + Math.floor(r() * 192), y = htop[x] + 3 + Math.floor(r() * (156 - htop[x])); blob(F, r, x, y, 4 + Math.floor(r() * 3), 3, ['#1c4030', '#2a5e3e', '#3f7c48', '#5a9a52'], { fray: 0.3 }); }
    for (let x = 120; x < 320; x++) blob(F, r, x, htop[x] + 1, 2, 2, ['#2a5e3e', '#3f7c48', '#5a9a52', '#7ab86a'], { fray: 0.5 });
    pagoda(F, F, 226, 126, { tiers: 5, w0: 13, bh: 5, stone: '#5a5a62', body: '#c8402a', bodyHi: '#ff7a4a', rail: '#7a2a1a', win: '#3a1a1a', roof: '#3a2a3a', roofHi: '#6a5a7a', under: '#1a1420', spire: 9 });
    [[178, 10], [272, 10], [150, 9], [300, 8], [204, 7]].forEach(([x, s]) => sakuraTree(F, r, x, x < 190 || x > 260 ? 150 : 140, s, ['#c0508a', '#f08cb8', '#ffc4dc', '#ffe8f0'], ['#3a2420', '#5a3a30']));
    for (let y = 156; y < H; y++) { // Teefelder in Reihen (perspektivisch breiter)
      const k = (y - 156) / 24, per = 3 + Math.round(k * 4), ph = (y - 156) % per;
      for (let x = 0; x < W; x++) {
        if (F.has(x, y)) continue;
        const bump = Math.round(Math.sin(x / (5 + k * 6)) * 0.6);
        F.p(x, y, ph + bump <= 0 ? '#8fdc6a' : ph === per - 1 ? '#1a4a30' : ph < per / 2 ? '#4fb85a' : '#2f8a4a');
      }
    }
    return { sky: [[0, '#1d2a5e'], [0.38, '#3f5aa6'], [0.66, '#9fb0e0'], [0.88, '#f5c39a'], [1, '#ffdcae']], parts: [
      el('div.sc-clouds', [0, 1, 2].map(k => el('img', { src: cloudURL(70 + k, ['#b8a8d8', '#dcd2f0', '#ffffff', '#fff4e4']), alt: '', style: { top: (8 + k * 10) + '%', animationDelay: -(k * 14) + 's', animationDuration: (48 + k * 12) + 's' } }))),
      frame(glow(150, 92, 14), img(P), mover(shinkansenURL(), 143, 9, 20.6, 'sc-train', 26, -4), img(F)),
    ] };
  },
  temple() { // Kyoto/Nara: Herbstabend, fünfstöckige Pagode, Tempelhalle, Ahorn, Steinlaternen
    const r = rng(61), P = cnv(), L = cnv();
    sun(P, 320, 112, 20, '#ffe6a0', '#ff7a3a');
    ridge(P, r, 122, 9, '#5e2442', { rim: '#8a3a52' });
    const t2 = ridge(P, r, 138, 6, '#42163a', { rim: '#62254e' }); forest(P, r, t2, ['#3f1538', '#5e2448'], 4);
    pagoda(P, L, 420, 160, { tiers: 5, w0: 22, bh: 7, stone: '#3a2030', body: '#3e1628', bodyHi: '#c0603a', rail: '#2a0f1e', win: '#ffb35a', roof: '#24101c', roofHi: '#d9703a', under: '#14080f', spire: 16, lit: true });
    // Tempelhalle mit geschwungenem Dach
    P.r(206, 152, 92, 8, '#3a2030'); P.r(206, 152, 92, 1, '#7a4a4a');
    P.r(214, 136, 76, 16, '#3a1428');
    for (let x = 216; x < 288; x += 8) { P.r(x, 136, 2, 16, '#24101c'); (x % 16 ? L : P).r(x + 2, 140, 6, 10, '#ffbf6a'); P.r(x + 2, 144, 6, 1, '#c8803a'); }
    roof(P, 252, 136, 54, 3, 13, '#24101c', '#d9703a', 6, '#14080f');
    P.r(232, 121, 40, 2, '#2e1422'); P.r(229, 119, 4, 3, '#d9703a'); P.r(271, 119, 4, 3, '#d9703a');
    ridge(P, r, 160, 1.5, '#2a0f22', { rim: '#4a1a32', oct: [[40, 1]] });
    const mp = [['#8a1a20', '#c8302a', '#f06a2a', '#ffb040'], ['#9a2a18', '#e0502a', '#ff9a3a', '#ffd060']];
    [[40, 20], [118, 17], [186, 12], [478, 14], [548, 19], [616, 16]].forEach(([x, s], k) => sakuraTree(P, r, x, 168, s, mp[k % 2], ['#1e0a14', '#3a1a20']));
    lantern(P, L, 318, 166, ['#6a4a5a', '#4a3040']); lantern(P, L, 352, 166, ['#6a4a5a', '#4a3040']);
    P.r(0, 168, W, 12, '#1e0b19'); P.r(0, 168, W, 1, '#3a1a2a');
    for (let i = 0; i < 300; i++) P.p(r() * W, 168 + r() * 12, ['#c8302a', '#f06a2a', '#ffb040'][Math.floor(r() * 3)]);
    return { sky: [[0, '#1c1030'], [0.35, '#4a1f45'], [0.65, '#9a3a3a'], [0.88, '#f07a3a'], [1, '#ffb75e']], parts: [
      stars(12, 6),
      frame(glow(320, 112, 22), img(P), img(L, 'sc-bl1')),
      particles('sc-leaves', 10, 10),
    ] };
  },
  beach() { // Kyūshū/Okinawa: Sonnenuntergang am Meer, Palmen, Shīsā auf der Korallenmauer
    const r = rng(77), P = cnv(), Sea = cnv(), S = cnv(), R = cnv();
    sun(P, 320, 136, 22, '#fff0b0', '#ff8a5a');
    [[40, 34, 9], [118, 22, 5], [506, 40, 12], [596, 24, 4]].forEach(([cx, rx, h]) => {
      for (let x = cx - rx; x <= cx + rx; x++) { const d = Math.abs(x - cx) / rx, top = Math.round(146 - h * Math.pow(1 - d * d, 0.7) - Math.sin(x / 3) * 0.6); P.r(x, top, 1, 146 - top, x < cx ? '#6a4a88' : '#56407a'); P.p(x, top, '#8a5a96'); }
    });
    for (let y = 146; y < H; y++) { const t = (y - 146) / 34; Sea.r(0, y, W, 1, mix(mix('#f0a080', '#3a7ab0', Math.min(1, t * 2.2)), '#1f5a86', Math.max(0, t * 1.4 - 0.4))); }
    for (let y = 148; y < H; y += 2 + Math.floor((y - 146) / 7)) for (let n = 0; n < 10 + (y - 146); n++) {
      const x = Math.floor(r() * W), len = 3 + Math.floor(r() * (2 + (y - 146) / 3));
      for (let i = 0; i < len; i++) Sea.p((x + i) % W, y, y < 156 ? '#ffd0a8' : '#9fdcff');
      if (y > 158) Sea.p((x + 1) % W, y - 1, '#ffffff');
    }
    for (let y = 147; y < 172; y++) { // Sonnenspiegelung (bleibt stehen, schimmert)
      const hw = 4 + (y - 146) * 0.7;
      for (let x = Math.round(320 - hw); x < 320 + hw; x += 1 + Math.floor(r() * 3)) { if (r() < 0.45) (r() < 0.5 ? S : R).r(x, y, 1 + Math.floor(r() * 3), 1, r() < 0.5 ? '#ffe6a8' : '#ffb070'); }
    }
    const shore = x => Math.round(168 + Math.sin(x / 70) * 3 + Math.sin(x / 23) * 1);
    for (let x = 0; x < W; x++) {
      const t = shore(x);
      P.r(x, t - 2, 1, 1, '#ffffff'); P.r(x, t - 1, 1, 2, '#c8a070');
      for (let y = t + 1; y < H; y++) P.p(x, y, dith(x, y, (y - t) / 14) ? '#d9a870' : '#f0c98a');
    }
    for (let i = 0; i < 40; i++) P.p(r() * W, 172 + r() * 8, r() < 0.5 ? '#ffffff' : '#ffb0a0');
    const pc = { trunk: '#5a3a3a', trunkHi: '#8a5a4a', ring: '#3a2028', leaf: '#1f5a3a', leafHi: '#4aa04a', nut: '#4a2a1a' };
    [[92, 170, 46, 0.35], [238, 170, 58, -0.55], [424, 172, 62, 0.5], [576, 171, 50, -0.4]].forEach(([x, b, h, l]) => palm(P, r, x, b, h, l, pc));
    // Korallenmauer mit Shīsā
    for (let x = 494; x < 540; x += 7) for (let y = 160; y < 172; y += 4) { P.r(x + (y % 8 ? 3 : 0), y, 6, 3, '#b8a08a'); P.r(x + (y % 8 ? 3 : 0), y + 3, 6, 1, '#7a6a5a'); }
    rows(P, 508, 146, [
      '..oo.....oo..', '.oOOo...oOOo.', '.oOOOoooOOOo.', 'oOkwOOOOOkwOo', 'oOkkOOOOOkkOo', 'oOOOOrrrOOOOo', '.oOwrwrwrwOo.', '.oOOrrrrrOOo.', '..oOOOOOOOo..', '..oOOoOoOOo..', '..oOOOOOOOo..', '.oooooooooooo', '.OOOOOOOOOOOO', '.aaaaaaaaaaaa',
    ], { o: '#8a3a20', O: '#d0603a', k: '#1a0a0a', w: '#ffffff', r: '#a02020', a: '#7a6a5a' });
    return { sky: [[0, '#14205a'], [0.4, '#2a5fa6'], [0.75, '#f08a6a'], [1, '#ffd38a']], parts: [
      stars(10, 12),
      frame(glow(320, 136, 24), el('img.sc-img.sc-sea', { src: doubled(Sea).url(), alt: '' }), img(R), img(S, 'sc-shim'), img(P)),
    ] };
  },
  night() { // Norden: Winternacht, verschneite Alpen, Tannen, Gasshō-Häuser mit warmem Licht, Schneefall
    const r = rng(33), P = cnv(), L = cnv();
    ridge(P, r, 118, 12, '#26306a', { rim: '#4a5a9a' });
    const pk = { body: '#2a3468', shade: '#1f2754', snow: '#e2eaf8', snowSh: '#8e9fcc', rock: '#1a2048', pow: 1.05, streak: 0.32, rough: 6 };
    mountain(P, r, 180, 148, 78, { ...pk, slope: 1.25, snowFrac: 0.42 });
    mountain(P, r, 400, 148, 98, { ...pk, slope: 1.1, snowFrac: 0.45 });
    mountain(P, r, 570, 148, 62, { ...pk, slope: 1.35, snowFrac: 0.4 });
    const t = ridge(P, r, 150, 4, '#16203e', { rim: '#2a3a66' });
    for (let x = 4; x < W; x += 5 + Math.floor(r() * 6)) pine(P, r, x, t[x] + 6, 10 + Math.floor(r() * 12), ['#0e1a30', '#16284a', '#244068'], ['#e2eaf8', '#9fb0d8']);
    for (let y = 160; y < H; y++) P.r(0, y, W, 1, dith(0, y, 0.5) && y < 164 ? '#9fb0d8' : y < 166 ? '#cdd8f0' : mix('#cdd8f0', '#9fb0d8', (y - 166) / 14));
    [[282, 162, 14], [322, 164, 18], [364, 162, 13]].forEach(([cx, b, s]) => house(P, L, cx, b, s));
    for (let x = 0; x < W; x += 3) if (r() < 0.3) P.p(x, 166 + r() * 14, '#ffffff');
    [[60, 176, 26], [130, 178, 20], [520, 177, 24], [600, 178, 30]].forEach(([x, b, h]) => pine(P, r, x, b, h, ['#0a1426', '#12223e', '#1e3658'], ['#eef3fc', '#a8b8dc']));
    return { sky: [[0, '#05071a'], [0.5, '#10163a'], [1, '#2a3466']], parts: [
      stars(70, 11), stars(25, 17, 'tw'), el('img.sc-moon', { src: moonURL(), alt: '' }),
      frame(img(P), img(L, 'sc-bl1')),
      particles('sc-snow', 14, 12),
    ] };
  },
  boss() { // Endboss: Vulkan mit Lavaströmen, finstere Burg auf dem Felsen, aufsteigende Funken
    const r = rng(41), P = cnv(), Lv = cnv(), L = cnv();
    ridge(P, r, 128, 10, '#2a0816', { rim: '#4a1020' });
    mountain(P, r, 300, 154, 108, { slope: 1.45, pow: 1.2, body: '#3c0e20', shade: '#2a0816', snow: '#6a1a24', snowSh: '#4a1020', snowFrac: 0.12, rough: 4, crater: 12, rock: '#22060f', rim: '#ff6a3a' });
    for (let k = 0; k < 6; k++) { // Lavaströme
      let x = 300 + (k - 2.5) * 4, y = 48;
      const dir = k < 3 ? -1 : 1;
      for (let s = 0; s < 70 + k * 6; s++) {
        x += dir * (0.75 + Math.sin(s / 7 + k * 2) * 0.7); y += 1;
        if (!P.has(Math.round(x), Math.round(y))) break;
        P.p(x, y, '#7a1a10'); Lv.p(x, y, s < 20 ? '#ffe08a' : '#ff6a2a'); if (r() < 0.4) Lv.p(x + 1, y, '#c83a1a');
      }
    }
    for (let x = 289; x < 312; x++) { const t = 46 + Math.floor(r() * 2); for (let y = t; y < 51; y++) if (P.has(x, y) || y < 49) Lv.p(x, y, y === t ? '#ffe08a' : y < t + 2 ? '#ffb347' : '#ff6a2a'); }
    blob(P, r, 292, 30, 16, 8, ['#1e0610', '#2a0a16', '#3a1020', '#5a1a28'], { fray: 0.3 }); blob(P, r, 316, 20, 13, 7, ['#1e0610', '#2a0a16', '#3a1020'], { fray: 0.3 }); blob(P, r, 302, 10, 9, 5, ['#1e0610', '#2a0a16', '#3a1020'], { fray: 0.4 });
    // Felsen mit Burg
    for (let x = 440; x < 560; x++) { const a = Math.abs(x - 500) / 60, top = Math.round(112 + 50 * Math.pow(a, 1.6) + Math.sin(x / 4) * 2); P.r(x, top, 1, H - top, '#1c0610'); if (x < 500) P.p(x, top, '#4a1020'); }
    castle(P, L, 500, 114);
    ridge(P, r, 164, 4, '#14040a', { rim: '#3a0a18' });
    return { sky: [[0, '#12030a'], [0.45, '#2c0716'], [0.8, '#5a1226'], [1, '#a03a2a']], parts: [
      frame(glow(300, 48, 26, 'sc-glow-red'), img(P), img(Lv, 'sc-lava'), img(L, 'sc-bl2')),
      el('div.sc-embers', [...Array(14)].map((_, k) => el('i', { style: { left: (k * 7 + 4) + '%', animationDelay: -(k * 0.9) + 's', animationDuration: (6 + (k % 3) * 2) + 's' } }))),
    ] };
  },
};

function sakuraTree(P, rnd, x, base, s, cols, trunk) { // Baum mit Stamm, Ästen und mehreren Blüten-/Laubballen
  const th = Math.round(s * 1.05), top = base - th;
  for (let i = 0; i < th; i++) { const lean = Math.round(Math.sin(i / th * 2.2) * 1.5); P.r(x + lean - 1, base - i, 3, 1, trunk[0]); P.p(x + lean - 1, base - i, trunk[1]); }
  const cl = [];
  for (let k = 0; k < 5 + Math.floor(s / 5); k++) {
    const ang = -Math.PI / 2 + (rnd() - 0.5) * 2.6, d = s * (0.35 + rnd() * 0.6);
    cl.push([x + Math.cos(ang) * d * 1.3, top + Math.sin(ang) * d * 0.7 + s * 0.12, s * (0.36 + rnd() * 0.22)]);
  }
  cl.forEach(([cx, cy]) => line(P, x, top + 2, cx, cy, trunk[0]));
  blob(P, rnd, x, Math.round(top - s * 0.15), Math.round(s * 1.05), Math.round(s * 0.62), [cols[0], cols[0], cols[1]]);
  cl.sort((a, b) => a[1] - b[1]).forEach(([cx, cy, rr]) => blob(P, rnd, Math.round(cx), Math.round(cy), Math.round(rr * 1.25), Math.round(rr), cols));
}
function pine(P, rnd, x, base, h, cols, snow) {
  P.r(x - 1, base - Math.round(h * 0.2), 2, Math.round(h * 0.2), '#2a1a24');
  const top = base - h, tiers = Math.max(3, Math.round(h / 6)), body = h * 0.85;
  for (let y = top; y < base - h * 0.12; y++) {
    const rel = (y - top) / body, tp = (rel * tiers) % 1;
    const half = Math.round((0.12 + 0.88 * Math.min(1, rel)) * h * 0.3 * (0.45 + 0.55 * tp));
    for (let i = -half; i <= half; i++) {
      if (Math.abs(i) === half && half > 1 && rnd() < 0.35) continue;
      let c = i < -half * 0.3 ? cols[2] : i < half * 0.35 ? cols[1] : cols[0];
      if (snow && tp < 0.32 && rnd() > 0.12) c = i < half * 0.3 ? snow[0] : snow[1];
      P.p(x + i, y, c);
    }
  }
  if (snow) P.p(x, top - 1, snow[0]);
}
function palm(P, rnd, x, base, h, lean, c) {
  let cx = x, cy = base;
  for (let i = 0; i <= h; i++) {
    const t = i / h; cx = x + lean * t * t * h * 0.55; cy = base - i;
    P.r(cx - 1, cy, 3, 1, i % 4 === 0 ? c.ring : c.trunk); P.p(cx - 1, cy, c.trunkHi);
  }
  [[-1, 1], [1, 1], [0, 2]].forEach(([dx, dy]) => P.r(cx + dx * 2 - 1, cy + dy, 3, 3, c.nut));
  [-2.95, -2.5, -2.05, -1.55, -1.1, -0.6, -0.15].forEach(a0 => {
    const len = h * (0.5 + rnd() * 0.18), a = a0 + (rnd() - 0.5) * 0.15;
    let px = cx, py = cy;
    for (let s = 0; s < len; s++) {
      const t = s / len, dx = Math.cos(a), dy = Math.sin(a) * (1 - t) + t * 1.1;
      px += dx * 0.95; py += dy * 0.75;
      const fl = Math.round((1 - t) * 4 + 1);
      for (let k = 1; k <= fl; k++) P.p(px + dx * k * 0.3, py + k, k === fl ? c.leaf : mix(c.leaf, c.leafHi, 0.4));
      P.p(px, py, c.leafHi);
    }
  });
}
function house(P, L, cx, base, s) { // Gasshō-zukuri: steiles Strohdach mit Schnee, warme Fenster
  const h = Math.round(s * 0.55), roofH = Math.round(s * 1.1);
  P.r(cx - s * 0.7, base - h, s * 1.4, h, '#2a1a22'); P.r(cx - s * 0.7, base - h, 1, h, '#4a3038');
  for (let wx = cx - s * 0.55; wx < cx + s * 0.6; wx += 5) { L.r(wx, base - h + 2, 3, 3, '#ffcf6a'); P.r(wx, base - h + 2, 3, 3, '#c88a3a'); }
  for (let j = 0; j < roofH; j++) {
    const half = Math.round((j + 1) / roofH * s * 0.85), y = base - h - roofH + j;
    for (let i = -half; i <= half; i++) P.p(cx + i, y, i < 0 ? (j < roofH * 0.8 ? '#eef3fc' : '#c9d3ea') : (j < roofH * 0.8 ? '#a8b8dc' : '#8a98c0'));
  }
  P.r(cx - 1, base - h - roofH * 0.55, 3, 3, '#3a2a30'); L.r(cx, base - h - roofH * 0.55 + 1, 1, 1, '#ffcf6a');
}
function castle(P, L, cx, base) { // Burgturm (Tenshu) – dunkel mit rot glühenden Fenstern
  P.r(cx - 18, base - 8, 36, 8, '#24101a');
  for (let x = cx - 18; x < cx + 18; x += 4) P.r(x, base - 8 + ((x / 4) % 2 ? 2 : 4), 3, 1, '#3a1a28');
  let y = base - 8;
  [[15, 9], [12, 8], [9, 8]].forEach(([w, bh], i) => {
    P.r(cx - w + 3, y - bh, (w - 3) * 2, bh, '#2a1220');
    for (let wx = cx - w + 5; wx < cx + w - 5; wx += 4) { L.r(wx, y - bh + 3, 2, 2, '#ff3a2a'); P.r(wx, y - bh + 3, 2, 2, '#7a1a1a'); }
    y -= bh;
    roof(P, cx, y + 1, w + 2, 2, 3, '#140810', '#7a2030', 3);
    y -= 5;
  });
  P.r(cx - 5, y - 1, 3, 2, '#c8a040'); P.r(cx + 3, y - 1, 3, 2, '#c8a040');
}

// Ein fester Hintergrund; Themen werden erst bei Bedarf gezeichnet und dann wiederverwendet.
const BUILT = {};
function build(t) {
  const spec = BUILD[t]();
  return el('div.scene.sc-' + t, { style: { backgroundImage: `url(${skyURL(spec.sky)})` } }, spec.parts);
}
export function sceneBg() {
  const box = el('div.scene-bg');
  let cur = null;
  const set = t => {
    if (!BUILD[t] || t === cur) return;
    const first = cur === null, n = BUILT[t] || (BUILT[t] = build(t));
    box.querySelectorAll('.scene.on').forEach(s => s.classList.remove('on'));
    if (first) { n.classList.add('on'); box.append(n); }
    else { n.classList.remove('on'); if (n.parentNode !== box) box.append(n); void n.offsetWidth; n.classList.add('on'); }
    cur = t;
  };
  return { el: box, set };
}
