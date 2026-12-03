// UI-Helfer: Elemente, Toast, Modal, Effekte, Pixel-Sprites
import { state } from './store.js';

export function el(sel, props, ...kids) {
  const [tag, ...cls] = sel.split('.');
  const n = document.createElement(tag || 'div');
  if (cls.length) n.className = cls.join(' ');
  if (props == null || typeof props !== 'object' || props instanceof Node || Array.isArray(props)) { kids.unshift(props); props = {}; }
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else if (k === 'class') n.className += (n.className ? ' ' : '') + v;
    else if (k === 'html') n.innerHTML = v;
    else if (k === 'style' && typeof v === 'object') Object.assign(n.style, v);
    else if (k === 'value' || k === 'checked' || k === 'disabled') n[k] = v;
    else n.setAttribute(k, v === true ? '' : v);
  }
  add(n, kids);
  return n;
}
function add(n, kids) {
  for (const c of kids.flat(Infinity)) {
    if (c == null || c === false) continue;
    n.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
}
export const clear = n => { while (n.firstChild) n.firstChild.remove(); return n; };

// ---------- Toast ----------
let toastBox;
export function toast(content, { ms = 2600, kind = '', onclick } = {}) {
  if (!toastBox) { toastBox = el('div.toasts'); document.body.append(toastBox); }
  const t = el('div.toast' + (kind ? '.' + kind : ''), { onclick: () => { onclick?.(); t.remove(); } }, content);
  toastBox.append(t);
  setTimeout(() => t.classList.add('out'), ms);
  setTimeout(() => t.remove(), ms + 400);
  return t;
}

// ---------- Modal / Bottom-Sheet ----------
export function modal(content, { sheet = false, onClose } = {}) {
  const box = el('div.modal-box' + (sheet ? '.sheet' : ''));
  const bg = el('div.modal-bg', { onclick: e => { if (e.target === bg) close(); } }, box);
  add(box, [content]);
  document.body.append(bg);
  requestAnimationFrame(() => bg.classList.add('in'));
  let closed = false;
  function close() {
    if (closed) return; closed = true;
    bg.classList.remove('in');
    setTimeout(() => bg.remove(), 200);
    onClose?.();
  }
  return close;
}
export function confirmBox(text, yesLabel = 'Ja', noLabel = 'Abbrechen') {
  return new Promise(res => {
    let close;
    const body = el('div.confirm', el('p', text), el('div.row',
      el('button.btn.ghost', { onclick: () => { res(false); close(); } }, noLabel),
      el('button.btn.red', { onclick: () => { res(true); close(); } }, yesLabel)));
    close = modal(body, { onClose: () => res(false) });
  });
}

// ---------- Effekte (iPad hat keinen Vibrationsmotor → visuelles Feedback) ----------
export function shake(node) {
  if (!node) return;
  node.classList.remove('shake'); void node.offsetWidth; node.classList.add('shake');
  setTimeout(() => node.classList.remove('shake'), 450);
}
export function flash(color = 'rgba(177,62,83,.35)') {
  const f = el('div.flash', { style: { background: color } });
  document.body.append(f);
  setTimeout(() => f.remove(), 350);
}
const BURST = ['#ffcd75', '#a7f070', '#73eff7', '#ef7d57', '#f4f4f4', '#41a6f6', '#b13e53'];
export function confetti(n = 40, x = innerWidth / 2, y = innerHeight / 3) {
  const box = el('div.confetti');
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, d = 80 + Math.random() * 260;
    box.append(el('i', { style: {
      left: x + 'px', top: y + 'px', background: BURST[i % BURST.length],
      '--dx': Math.cos(a) * d + 'px', '--dy': Math.sin(a) * d * 0.7 + 'px', '--fall': 120 + Math.random() * 260 + 'px',
      animationDelay: Math.random() * 0.12 + 's',
    } }));
  }
  document.body.append(box);
  setTimeout(() => box.remove(), 1700);
}

// ---------- Pixel-Sprites ----------
const PAL = {
  k: '#1a1c2c', p: '#5d275d', r: '#b13e53', o: '#ef7d57', y: '#ffcd75', l: '#a7f070', g: '#38b764', t: '#257179',
  n: '#29366f', B: '#3b5dc9', b: '#41a6f6', c: '#73eff7', w: '#f4f4f4', s: '#94b0c2', d: '#566c86', D: '#333c57',
};
const SPRITES = {
  torii: [
    'kk............kk',
    'kkkkkkkkkkkkkkkk',
    '.rrrrrrrrrrrrrr.',
    '...or..or..or...',
    '.rrrrrrrrrrrrrr.',
    '...or......or...',
    '...or......or...',
    '...or......or...',
    '...or......or...',
    '...or......or...',
    '...or......or...',
    '..kkkk....kkkk..',
  ],
  tama: [
    '..k.......k.....',
    '.kok.....kok....',
    '.kookkkkkook.kk.',
    '.kwwwwwwwwwk.kwk',
    'kwwwwwwwwwwwkkwk',
    'kwkkwwwwkkwwkwwk',
    'kwwwwwwwwwwwkwwk',
    'kwoowwkwwoowkwwk',
    '.kwwwkwkwwwwkwk.',
    '..krrrrrrrrkwwk.',
    '.kwwwwyywwwwwk..',
    '.kwwwwyywwwwwk..',
    'kwwwwwwwwwwwwk..',
    'kwwwwwwwwwwwwk..',
    'kwkwwkwwwwwkwk..',
    '.kkkkkkkkkkkkk..',
  ],
  tamaSad: [
    '..k.......k.....',
    '.kok.....kok....',
    '.kookkkkkook.kk.',
    '.kwwwwwwwwwk.kwk',
    'kwwwwwwwwwwwkkwk',
    'kwwwwwwwwwwwkwwk',
    'kwkkwwwwkkwwkwwk',
    'kwbwwwkwwwwwkwwk',
    '.kbwwkwkwwwwkwk.',
    '..krrrrrrrrkwwk.',
    '.kwwwwyywwwwwk..',
    '.kwwwwyywwwwwk..',
    'kwwwwwwwwwwwwk..',
    'kwwwwwwwwwwwwk..',
    'kwkwwkwwwwwkwk..',
    '.kkkkkkkkkkkkk..',
  ],
  coin: [
    '..kkkk..',
    '.kyyyyk.',
    'kywyyyok',
    'kywyyyok',
    'kyyyyyok',
    'kyyyyook',
    '.kooook.',
    '..kkkk..',
  ],
  flame: [
    '...r....',
    '...rr...',
    '..rorr..',
    '.rroor..',
    '.rooorr.',
    'rooyoor.',
    'royyyoor',
    'royyyyor',
    '.ryyyyr.',
    '..rrrr..',
  ],
  flameOff: [
    '...d....',
    '...dd...',
    '..dsdd..',
    '.ddssd..',
    '.dsssdd.',
    'dsswssd.',
    'dswwwssd',
    'dswwwwsd',
    '.dwwwwd.',
    '..dddd..',
  ],
  star: [
    '....y....',
    '....y....',
    '...yyy...',
    'yyyyyyyyy',
    '.yyyyyyy.',
    '..yyyyy..',
    '..yy.yy..',
    '.yy...yy.',
    '.y.....y.',
  ],
  lock: [
    '..ssss..',
    '.s....s.',
    '.s....s.',
    'oyyyyyyo',
    'oyykkyyo',
    'oyykkyyo',
    'oyyyyyyo',
    'oooooooo',
  ],
  speaker: [
    '...w.....',
    '..ww..w..',
    'wwsw...w.',
    'wssw.w.w.',
    'wssw.w.w.',
    'wwsw...w.',
    '..ww..w..',
    '...w.....',
  ],
  sword: [
    '........w',
    '.......ws',
    '......ws.',
    '.....ws..',
    'y...ws...',
    '.y.ws....',
    '..yo.....',
    '.oyy.....',
    'o..y.....',
  ],
  kappa: [
    '.....kkkkkk.....',
    '....kccsscck....',
    '..kGGGGGGGGGGk..',
    '.kgGgGgGgGgGgGk.',
    '.kggggggggggggk.',
    '.kgwkggggggwkgk.',
    '.kggggggggggggk.',
    '.kgggyyyyyygggk.',
    '.kggyyooooyyggk.',
    '..kgggyyyygggk..',
    '...kggggggggk...',
    '..kGttttttttGk..',
    '.kgGttttttttGgk.',
    '.kgGttttttttGgk.',
    '..kGGGGGGGGGGk..',
    '...kgk....kgk...',
  ],
  check: [
    '.......l',
    '......ll',
    'l....ll.',
    'll..ll..',
    '.llll...',
    '..ll....',
  ],
  fuji: [
    '......wwww......',
    '.....wwwwww.....',
    '....wwswwsww....',
    '...dssdsddsdd...',
    '..dddddddddddd..',
    '.dddDdddddDdddd.',
    'dddDDdddddDDdddd',
    'DDDDDDDDDDDDDDDD',
  ],
  tree: [
    '...PPqPP....',
    '.PPPPPPPqP..',
    'PPqPPPPPPPP.',
    'PPPPPqPPPqPP',
    '.PPPPPPPPPP.',
    '..PqPPPPqP..',
    '....PPpPP...',
    '.....pp.....',
    '.....pp.....',
    '....ppp.....',
    '...pp.pp....',
  ],
  lantern: [
    '.kkkk.',
    'rrrrrr',
    'royrrr',
    'rrrrrr',
    'royrrr',
    'rrrrrr',
    '.kkkk.',
    '..yy..',
  ],
  tower: [
    '....w....',
    '....r....',
    '....r....',
    '...rwr...',
    '...rrr...',
    '...wrw...',
    '..rrrrr..',
    '..rwwwr..',
    '..r.r.r..',
    '..rr.rr..',
    '.rr...rr.',
    '.rwrrrwr.',
    '.r.....r.',
    'rr.....rr',
    'r.......r',
    'r.......r',
  ],
  plane: [
    '.......kk.......',
    '......kwwk......',
    'kk....kwsk......',
    'kwk..kwwsk......',
    'kwwkkwwwwkkkkkk.',
    'kbwwwwwwwwwwwwwk',
    'kwwwwwwwwwwwwwsk',
    '.kkkkkwwwwkkkkk.',
    '.....kwwsk......',
    '.....kwsk.......',
    '......kk........',
  ],
  wave: [
    '.....kkkk.......',
    '...kkwwbbk......',
    '..kwwbbBBbk.....',
    '.kwbbBBBBBbk....',
    '.kbBBnnnBBbk..k.',
    'kwbBn..knBBbkkwk',
    'kbBn....knBBbbwk',
    'kbn......knBBBbk',
    'kBn.......knnBBk',
    'kBBBBBBBBBBBBBBk',
    'nnnnnnnnnnnnnnnn',
  ],
  heart: [
    '.rr.rr.',
    'rwrrrrr',
    'rrrrrrr',
    '.rrrrr.',
    '..rrr..',
    '...r...',
  ],
};
PAL.G = '#38b764'; PAL.g = '#a7f070'; // Kappa: dunkles/helles Grün
PAL.P = '#f5a3c7'; PAL.q = '#e0709a'; // Sakura-Rosa
PAL.K = '#07070d'; // Umrandung
Object.assign(PAL, { u: '#9a6237', U: '#5f3b26', e: '#f2c79b', a: '#e8c87a', m: '#e4ecf7' });
// Animierte Pixel: [Grundfarbe, Leuchtfarbe, Animation]
const BLINK = { 1: ['#7a2030', '#ff5050', 'bk'], 2: ['#a0601a', '#ffe066', 'bk'], 3: ['#257179', '#8ff9ff', 'bk3'], 4: ['#ffcd75', '#ffffff', 'gl'],
  5: ['#41a6f6', '#d4f2ff', 'fl'], 6: ['#7a3a5a', '#ff9ecf', 'bk'], 7: ['#b13e53', '#ffb347', 'bk'] };

// Dünne schwarze Kontur um farbige Pixel (4er-Nachbarschaft, nicht neben vorhandenem Schwarz)
function outline(rows) {
  const w = Math.max(...rows.map(r => r.length)), h = rows.length;
  const at = (x, y) => rows[y]?.[x] ?? '.';
  const out = [];
  for (let y = -1; y <= h; y++) {
    let s = '';
    for (let x = -1; x <= w; x++) {
      const c = at(x, y);
      s += c !== '.' ? c : [at(x + 1, y), at(x - 1, y), at(x, y + 1), at(x, y - 1)].some(n => n !== '.' && n !== 'k') ? 'K' : '.';
    }
    out.push(s);
  }
  return out;
}

const cache = {};
export function sprite(name, px = 3) {
  const ol = state.settings.outline !== false;
  const key = name + px + ol;
  if (cache[key]) return cache[key];
  let rows = SPRITES[name]; if (!rows) return '';
  if (ol) rows = outline(rows);
  const w = Math.max(...rows.map(r => r.length)), h = rows.length;
  let rects = '';
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const c = row[x];
      if (c === '.') { x++; continue; }
      let e = x; while (e < row.length && row[e] === c) e++;
      rects += `<rect x="${x}" y="${y}" width="${e - x}" height="1" fill="${PAL[c]}"/>`;
      x = e;
    }
  });
  return (cache[key] = `<svg class="spr" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w * px}" height="${h * px}" shape-rendering="crispEdges" aria-hidden="true">${rects}</svg>`);
}
// Pixel-Art mit animierten Leucht-Pixeln (Ziffern in den Zeilen) – Leuchten als eigene Ebene (flüssig, GPU)
export function pixelArt(rows, px = 3, cls = '') {
  if (typeof rows === 'string') rows = SPRITES[rows];
  if (state.settings.outline !== false) rows = outline(rows);
  const w = Math.max(...rows.map(r => r.length)), h = rows.length, over = [];
  let rects = '';
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const c = row[x];
      if (c === '.') { x++; continue; }
      if (BLINK[c]) over.push({ x, y, d: c });
      const col = BLINK[c] ? BLINK[c][0] : PAL[c];
      let e = x + 1; while (e < row.length && row[e] !== '.' && (BLINK[row[e]] ? BLINK[row[e]][0] : PAL[row[e]]) === col) e++;
      rects += `<rect x="${x}" y="${y}" width="${e - x}" height="1" fill="${col}"/>`;
      x = e;
    }
  });
  const box = el('span.pix' + (cls ? '.' + cls : ''), { html: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w * px}" height="${h * px}" shape-rendering="crispEdges" aria-hidden="true">${rects}</svg>` });
  box.style.width = w * px + 'px'; box.style.height = h * px + 'px';
  over.forEach(({ x, y, d }) => {
    const [, glow, kind] = BLINK[d];
    const delay = kind === 'fl' ? -(y * 0.12 + (x % 2) * 0.3) : -(Math.random() * 3);
    box.append(el('i.' + kind, { style: { left: x * px + 'px', top: y * px + 'px', width: px + 'px', height: px + 'px', background: glow, color: glow, animationDelay: delay.toFixed(2) + 's' } }));
  });
  return box;
}
export const spr = (name, px, cls = '') => el('span.sprite' + (cls ? '.' + cls : ''), { html: sprite(name, px) });

// Fortschrittsbalken (Pixel)
export function bar(pct, cls = '') {
  return el('div.pbar' + (cls ? '.' + cls : ''), el('div.pfill', { style: { width: Math.max(0, Math.min(100, pct * 100)) + '%' } }));
}
