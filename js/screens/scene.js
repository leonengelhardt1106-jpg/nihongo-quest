// Hintergrund-Landschaften für den Lernpfad: wechseln je nach Präfektur, die gerade im Blick ist.
// Pixelige Silhouetten (SVG), Sterne, fallende Blüten, Wellen – nur transform/opacity animiert (flüssig).
import { el } from '../ui.js';

const rng = seed => { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); };
const VW = 240, VH = 90;
const rect = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
function ridge(rnd, base, amp, col, step = 3, smooth = 0.86) {
  let r = '', v = 0;
  for (let x = 0; x < VW; x += step) { v = v * smooth + (rnd() - 0.5) * amp; const top = Math.round(base + v); r += rect(x, top, step, VH - top, col); }
  return r;
}
function mountain(cx, base, h, col, snow) {
  let r = '';
  for (let i = 0; i < h; i++) { const half = Math.round(i * 1.6) + 1; r += rect(cx - half, base - h + i, half * 2, 1, i < h * 0.28 ? snow : col); }
  return r;
}
function blossoms(rnd, base, col, col2) {
  let r = '';
  for (let x = 6; x < VW; x += 14 + Math.floor(rnd() * 16)) {
    const s = 5 + Math.floor(rnd() * 4);
    r += rect(x, base - s, 2, s, '#3a1f45');
    for (let k = 0; k < 9; k++) r += rect(x - 5 + Math.floor(rnd() * 11), base - s - 6 + Math.floor(rnd() * 7), 3, 2, rnd() < 0.6 ? col : col2);
  }
  return r;
}
function city(rnd, base, col) {
  let body = '', winA = '', winB = '';
  for (let x = 0; x < VW;) {
    const w = 6 + Math.floor(rnd() * 9), h = 10 + Math.floor(rnd() * 30);
    body += rect(x, base - h, w, h + 20, col);
    for (let wy = base - h + 2; wy < base - 1; wy += 3) for (let wx = x + 1; wx < x + w - 1; wx += 2) {
      const p = rnd();
      if (p < 0.22) winA += rect(wx, wy, 1, 1, p < 0.05 ? '#73eff7' : '#ffcd75');
      else if (p < 0.34) winB += rect(wx, wy, 1, 1, '#ffcd75');
    }
    x += w + (rnd() < 0.3 ? 2 : 0);
  }
  // Tokyo Tower
  let tw = '';
  for (let i = 0; i < 34; i++) { const half = Math.max(1, Math.round(i * 0.25)); tw += rect(170 - half, base - 34 + i, half * 2, 1, i % 6 === 5 ? '#f4f4f4' : '#b13e53'); }
  return { body: body + tw, winA, winB };
}
const svg = (inner, cls = '') => `<svg class="sc-svg ${cls}" viewBox="0 0 ${VW} ${VH}" preserveAspectRatio="xMidYMax slice" shape-rendering="crispEdges">${inner}</svg>`;
function stars(n, seed, cls) {
  const r = rng(seed), pts = [];
  for (let i = 0; i < n; i++) pts.push(`${Math.round(r() * 100)}vw ${Math.round(r() * 60)}vh 0 ${r() < 0.2 ? '1px' : '0'} rgba(255,255,255,${(0.35 + r() * 0.6).toFixed(2)})`);
  return el('i.stars' + (cls ? '.' + cls : ''), { style: { boxShadow: pts.join(',') } });
}

const BUILD = {
  sakura() { // Chiba: Sonnenuntergang, Fuji in der Ferne, Kirschbäume
    const r = rng(7);
    return [
      el('div.sc-sun'),
      el('div.sc-land', { html: svg(mountain(150, 62, 26, '#6a3c72', '#f5d0e0') + ridge(r, 62, 7, '#4a2556') + ridge(r, 72, 5, '#3a1f45') + blossoms(r, 76, '#f5a3c7', '#e0709a') + ridge(r, 82, 2, '#2a1535', 4)) }),
      el('div.sc-petals', [...Array(10)].map((_, k) => el('i', { style: { left: (k * 10 + 3) + '%', animationDelay: -(k * 1.7) + 's', animationDuration: (9 + (k % 4) * 2) + 's' } }))),
    ];
  },
  tokyo() { // Tokio: Nacht, Skyline mit blinkenden Fenstern, Tokyo Tower
    const r = rng(13), c = city(r, 80, '#141a3a');
    return [
      stars(50, 3), stars(18, 5, 'tw'),
      el('div.sc-land', { html: svg(ridge(rng(2), 66, 4, '#1d2350') + c.body + c.winA) }),
      el('div.sc-land.sc-winb', { html: svg(c.winB) }),
      el('i.sc-beacon'),
    ];
  },
  wave() { // Kanagawa: Dämmerung am Meer, Fuji, große Welle
    const r = rng(21);
    let waves = '';
    for (let x = 0; x < VW * 2; x += 16) waves += rect(x, 70, 8, 1, '#bfe9ff') + rect(x + 2, 69, 4, 1, '#f4f4f4');
    return [
      stars(30, 9), el('div.sc-moon'),
      el('div.sc-land', { html: svg(mountain(70, 66, 22, '#33407a', '#dfe8f5') + ridge(r, 66, 4, '#26305e')) }),
      el('div.sc-sea', { html: `<svg class="sc-svg" viewBox="0 0 ${VW * 2} ${VH}" preserveAspectRatio="xMinYMax slice" shape-rendering="crispEdges">${rect(0, 68, VW * 2, 30, '#1d3a7a') + waves + rect(0, 78, VW * 2, 20, '#172f66')}</svg>` }),
    ];
  },
  fuji() { // Shizuoka/Yamanashi: Morgenrot, großer Fuji, Teefelder, ziehende Wolken
    const r = rng(51);
    let tea = '';
    for (let y = 74; y < VH; y += 3) tea += rect(0, y, VW, 2, y % 2 ? '#2f7a4a' : '#38b764') + rect(0, y + 2, VW, 1, '#1d4a33');
    return [
      el('div.sc-sun.sc-sun-hi'),
      el('div.sc-land', { html: svg(mountain(120, 70, 44, '#3a4a8c', '#f4f4f4') + ridge(r, 70, 4, '#2a3a6a') + tea) }),
      el('div.sc-clouds', [0, 1, 2].map(k => el('i', { style: { top: (12 + k * 11) + '%', animationDelay: -(k * 9) + 's', animationDuration: (38 + k * 10) + 's' } }))),
    ];
  },
  temple() { // Kyoto/Nara: Herbstabend, Pagode, Ahornbäume, fallende Blätter
    const r = rng(61);
    let pg = '';
    for (let t = 0; t < 5; t++) { const y = 70 - t * 7, w = 16 - t * 2; pg += rect(180 - w, y, w * 2, 2, '#2a0f20') + rect(180 - w + 3, y + 2, (w - 3) * 2, 5, '#3a1528'); }
    pg += rect(179, 30, 2, 8, '#2a0f20');
    return [
      el('div.sc-sun'),
      el('div.sc-land', { html: svg(ridge(r, 64, 6, '#5a2340') + pg + ridge(r, 74, 3, '#3a1530') + blossoms(r, 80, '#e0503a', '#f0a03a') + ridge(r, 84, 2, '#24101e', 4)) }),
      el('div.sc-petals.sc-leaves', [...Array(10)].map((_, k) => el('i', { style: { left: (k * 10 + 4) + '%', animationDelay: -(k * 1.9) + 's', animationDuration: (10 + (k % 4) * 2) + 's' } }))),
    ];
  },
  beach() { // Kyūshū/Okinawa: Sonnenuntergang am Meer, Palmen
    let waves = '', palms = '';
    for (let x = 0; x < VW * 2; x += 14) waves += rect(x, 71, 7, 1, '#bff7ff') + rect(x + 3, 75, 5, 1, '#73eff7');
    for (const px of [30, 46, 205]) { palms += rect(px, 60, 2, 22, '#2a1830'); for (let k = -6; k <= 6; k += 2) palms += rect(px + k, 59 - Math.abs(k) / 2, 3, 2, '#24402a'); }
    return [
      el('div.sc-sun'),
      el('div.sc-sea', { html: `<svg class="sc-svg" viewBox="0 0 ${VW * 2} ${VH}" preserveAspectRatio="xMinYMax slice" shape-rendering="crispEdges">${rect(0, 68, VW * 2, 30, '#1f6f9a') + waves + rect(0, 80, VW * 2, 20, '#f0c98a')}</svg>` }),
      el('div.sc-land', { html: svg(palms) }),
    ];
  },
  night() { // Weiter oben: Sternennacht über den Bergen
    const r = rng(33);
    return [
      stars(70, 11), stars(25, 17, 'tw'), el('div.sc-moon'),
      el('div.sc-land', { html: svg(mountain(60, 60, 24, '#2a3466', '#c9d6ea') + mountain(185, 64, 20, '#263060', '#c9d6ea') + ridge(r, 66, 6, '#1f2650') + ridge(r, 78, 3, '#171c3d', 4)) }),
    ];
  },
  boss() { // Endboss: glühender Himmel, aufsteigende Funken
    const r = rng(41);
    return [
      el('div.sc-land', { html: svg(mountain(120, 62, 30, '#3a0d1f', '#7a2030') + ridge(r, 70, 6, '#2a0816')) }),
      el('div.sc-embers', [...Array(12)].map((_, k) => el('i', { style: { left: (k * 8 + 4) + '%', animationDelay: -(k * 0.9) + 's', animationDuration: (6 + (k % 3) * 2) + 's' } }))),
    ];
  },
};

// Ein fester Hintergrund mit allen Szenen; die sichtbare wird weich überblendet
export function sceneBg() {
  const box = el('div.scene-bg');
  const layers = {};
  for (const [k, f] of Object.entries(BUILD)) { layers[k] = el('div.scene.sc-' + k, f()); box.append(layers[k]); }
  let cur = null;
  const set = t => {
    if (!layers[t] || t === cur) return;
    if (cur) layers[cur].classList.remove('on');
    layers[t].classList.add('on'); cur = t;
  };
  return { el: box, set };
}
