// Präfektur-Karte: echte Grenzen als Pixel, pro Region herangezoomt, aktuelle Präfektur leuchtet (Bloom)
import { W, H, GRID, PREFS, REGIONS, INSET } from '../data/prefs.js';
import { el, spr, modal, clear } from '../ui.js';
import { sfx } from '../audio.js';

// Route-Nummer (= Kapitel) je Präfektur
export const PREF = {};
PREFS.forEach((p, i) => { PREF[p.code] = PREF[p.ch] = { ...p, n: i + 1 }; });
export const regionOf = id => REGIONS.find(r => r.id === id);

// Status je Präfektur: done | current | ready (Inhalt da, noch nicht erreicht) | later
const COLORS = {
  later: { f: ['#38b764', '#2c9a55'], c: '#a7f070', b: '#1e5e3e' },
  ready: { f: ['#41a6f6', '#3b8fe0'], c: '#73eff7', b: '#29366f' },
  done: { f: ['#ffcd75', '#f5bb5a'], c: '#fff3d1', b: '#c4683f' },
  current: { f: ['#f5a3c7', '#f5a3c7'], c: '#fff0f7', b: '#b4507c' },
  sel: { f: ['#f4f4f4', '#f4f4f4'], c: '#ffffff', b: '#94b0c2' },
};
const sea = (x, y) => (GRID[y]?.[x] ?? '.') === '.';

// Hauptfläche (größte zusammenhängende Fläche) je Präfektur → Bounding-Box für Silhouetten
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

function rects(view, colorOf) {
  const [x0, y0, x1, y1] = view;
  let r = '';
  for (let y = Math.max(0, y0); y < Math.min(H, y1); y++) {
    const row = GRID[y];
    let x = Math.max(0, x0);
    while (x < Math.min(W, x1)) {
      const c = row[x];
      const col = c === '.' ? null : colorOf(c, x, y);
      if (!col) { x++; continue; }
      let e = x + 1;
      while (e < x1 && row[e] !== '.' && row[e] !== undefined && colorOf(row[e], e, y) === col) e++;
      r += `<rect x="${x}" y="${y}" width="${e - x}" height="1" fill="${col}"/>`;
      x = e;
    }
  }
  return r;
}
const edge = (c, x, y) => {
  let coast = false, border = false;
  for (const [u, v] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) {
    const d = GRID[v]?.[u] ?? '.';
    if (d === '.') coast = true; else if (d !== c) border = true;
  }
  return border ? 'b' : coast ? 'c' : 'f';
};
const shade = (pal, c, x, y) => { const e = edge(c, x, y); return e === 'f' ? pal.f[PREF[c].code % 2] : pal[e]; };

// Kleine Silhouette einer Präfektur (für Banner & Liste)
export function prefShape(code, status = 'later', px = 2) {
  const p = PREF[code], { box } = mainBoxes()[p.ch];
  const pad = 1, v = [box[0] - pad, box[1] - pad, box[2] + pad, box[3] + pad];
  const pal = COLORS[status];
  const body = rects(v, (c, x, y) => (c === p.ch ? shade(pal, c, x, y) : null));
  const w = v[2] - v[0], h = v[3] - v[1], s = Math.min(1, 46 / Math.max(w, h)) * px;
  return el('span.pshape.st-' + status, { html: `<svg viewBox="${v[0]} ${v[1]} ${w} ${h}" width="${Math.round(w * s)}" height="${Math.round(h * s)}" shape-rendering="crispEdges">${body}</svg>` });
}

// ---------- Karten-Fenster ----------
// statusOf(code) → Status, info(code) → { text, go?: fn }
export function openMap({ statusOf, info, curCode }) {
  sfx('select');
  const cur = PREF[curCode] || PREF[12];
  let region = cur.region, sel = null;
  const head = el('div.mv-head');
  const tabs = el('div.mv-tabs');
  const stage = el('div.mv-stage');
  const foot = el('div.mv-info');
  let close;
  const body = el('div.mapview', head, tabs, stage, foot,
    el('div.mv-legend', [['current', 'Du bist hier'], ['done', 'Geschafft'], ['ready', 'Bereit'], ['later', 'Später']].map(([s, t]) => el('span', el('i.st-' + s), t))));

  function view() {
    if (region === 'all') return [0, 0, W, H];
    const b = regionOf(region).box, pad = 3;
    return [b[0] - pad, b[1] - pad, b[2] + pad, b[3] + pad];
  }
  function render() {
    const v = view(), w = v[2] - v[0], h = v[3] - v[1];
    const r = region === 'all' ? null : regionOf(region);
    clear(head).append(el('b', '🗺 ', r ? el('span.jp', r.jp) : 'Ganz Japan'), el('small', r ? r.de : '47 Präfekturen'));
    clear(tabs).append(...[...REGIONS.map(x => [x.id, x.de]), ['all', 'Japan']].map(([id, t]) =>
      el('button.chip' + (id === region ? '.on' : ''), { onclick: () => { region = id; sfx('click'); render(); } }, t)));
    const colorOf = (c, x, y) => shade(COLORS[sel === PREF[c].code ? 'sel' : statusOf(PREF[c].code)], c, x, y);
    const fs = Math.max(2.2, w / 20);
    const glow = (st, col) => rects(v, c => (statusOf(PREF[c].code) === st ? col : null));
    let labels = '';
    for (const p of PREFS) {
      const st = statusOf(p.code);
      if (p.cx < v[0] || p.cx > v[2] || p.cy < v[1] || p.cy > v[3]) continue;
      if (region === 'all' && st !== 'current') continue;
      const n = PREF[p.code].n;
      labels += st === 'later'
        ? `<text class="ml-n" x="${p.cx}" y="${p.cy}" font-size="${fs * 0.75}">${n}</text>`
        : `<text class="ml-${st}" x="${p.cx}" y="${p.cy}" font-size="${fs}">${p.jp}</text>`;
    }
    const inset = INSET[0] < v[2] && INSET[2] > v[0] && INSET[3] > v[1] && INSET[1] < v[3]
      ? `<rect class="inset" x="${INSET[0] - 1}" y="${INSET[1] - 1}" width="${INSET[2] - INSET[0] + 2}" height="${INSET[3] - INSET[1] + 2}"/>` : '';
    const svg = `<svg class="mv-svg" viewBox="${v[0]} ${v[1]} ${w} ${h}" preserveAspectRatio="none">
      <defs><filter id="mvglow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="${Math.max(1.2, w / 60)}"/></filter>
      <pattern id="mvsea" width="8" height="6" patternUnits="userSpaceOnUse"><rect width="8" height="6" fill="#29366f"/><rect x="1" y="1" width="2" height="1" fill="#3b5dc9" opacity=".55"/><rect x="5" y="4" width="2" height="1" fill="#3b5dc9" opacity=".35"/></pattern></defs>
      <rect x="${v[0]}" y="${v[1]}" width="${w}" height="${h}" fill="url(#mvsea)"/>
      <g shape-rendering="crispEdges">${rects(v, colorOf)}</g>
      <g class="glow-done" filter="url(#mvglow)">${glow('done', '#ffcd75')}</g>
      <g class="glow-cur" filter="url(#mvglow)">${glow('current', '#f5a3c7')}</g>
      ${inset}${labels}</svg>`;
    const sc = Math.min(Math.min(innerWidth - 56, 620) / w, (innerHeight * 0.56) / h);
    const wrap = el('div.mv-wrap', { html: svg, style: { width: Math.round(w * sc) + 'px', height: Math.round(h * sc) + 'px' } });
    if (cur.cx >= v[0] && cur.cx <= v[2] && cur.cy >= v[1] && cur.cy <= v[3]) {
      wrap.append(el('div.map-me', { style: { left: (100 * (cur.cx - v[0]) / w) + '%', top: (100 * (cur.cy - v[1]) / h) + '%' } }, spr('tama', 2, 'bob')));
    }
    wrap.addEventListener('click', e => {
      const rc = wrap.getBoundingClientRect();
      const x = Math.floor(v[0] + (e.clientX - rc.left) / rc.width * w), y = Math.floor(v[1] + (e.clientY - rc.top) / rc.height * h);
      const c = GRID[y]?.[x];
      if (!c || c === '.') return;
      sel = PREF[c].code; sfx('click'); render();
    });
    clear(stage).append(wrap);
    const p = PREF[sel || cur.code], inf = info(p.code);
    clear(foot).append(prefShape(p.code, sel ? 'sel' : statusOf(p.code), 2),
      el('div', el('small', `Kapitel ${p.n} von 47`), el('b', el('span.jp', p.jp), ' ' + p.de), el('p', inf.text)),
      inf.go ? el('button.btn.small.green', { onclick: () => { close(); inf.go(); } }, 'Hin!') : '');
  }
  render();
  close = modal(body, { sheet: true });
}
