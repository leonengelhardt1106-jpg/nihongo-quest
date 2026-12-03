// Schreiben mit Finger / Apple Pencil: Strichfolge ansehen, nachfahren, frei schreiben – jeder Strich wird geprüft
import { STROKES, ALPHA } from './data/strokes.js';
import { KANA } from './data/kana.js';
import { KANJI } from './data/dojo.js';
import { sfx, say } from './audio.js';
import { el, shake } from './ui.js';
import { addKind } from './engine.js';

const G = 85; // Rastergröße der Daten
const dec = c => ALPHA.indexOf(c);
const cache = new Map();
function strokes(ch) {
  if (!cache.has(ch)) cache.set(ch, STROKES[ch] ? STROKES[ch].split(' ').map(s => { const p = []; for (let i = 0; i < s.length; i += 2) p.push([dec(s[i]), dec(s[i + 1])]); return p; }) : null);
  return cache.get(ch);
}
export const hasStrokes = ch => !!STROKES[ch];
export const strokeCount = ch => strokes(ch)?.length || 0;

// mode: 'watch' (nur ansehen), 'trace' (nachfahren mit Vorlage), 'free' (ohne Vorlage), 'auto' (je nach Können)
export function exDraw(ch, item, mode = 'trace') {
  return { kind: 'draw', ch, item, mode };
}

// ---------- Geometrie ----------
function resample(pts, n = 14) {
  const L = [0];
  for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const tot = L[L.length - 1] || 1, out = [];
  for (let k = 0; k < n; k++) {
    const t = tot * k / (n - 1);
    let j = 1; while (j < L.length - 1 && L[j] < t) j++;
    const a = pts[j - 1], b = pts[j] || a, f = L[j] === L[j - 1] ? 0 : (t - L[j - 1]) / (L[j] - L[j - 1]);
    out.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]);
  }
  return out;
}
const len = p => p.reduce((s, q, i) => i ? s + Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) : 0, 0);
const meanDist = (a, b) => a.reduce((s, p, i) => s + Math.hypot(p[0] - b[i][0], p[1] - b[i][1]), 0) / a.length;
// Abstand Nutzerstrich ↔ Sollstrich (in Rastereinheiten 0..85)
function score(user, want) {
  const u = resample(user), w = resample(want), wr = [...w].reverse();
  const d = meanDist(u, w), dr = meanDist(u, wr);
  const lu = len(user), lw = len(want);
  return { d, dr, ratio: lw > 6 ? lu / lw : 1, start: Math.hypot(u[0][0] - w[0][0], u[0][1] - w[0][1]) };
}
const TOL = 13;
const fits = s => s.d < TOL && s.start < TOL * 1.9 && s.ratio > 0.4 && s.ratio < 2.4;

// ---------- Zeichnen ----------
function smoothPath(ctx, p) {
  ctx.beginPath(); ctx.moveTo(p[0][0], p[0][1]);
  if (p.length < 3) { p.slice(1).forEach(q => ctx.lineTo(q[0], q[1])); if (p.length === 1) ctx.lineTo(p[0][0] + 0.1, p[0][1]); }
  else { for (let i = 1; i < p.length - 1; i++) ctx.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); ctx.lineTo(p[p.length - 1][0], p[p.length - 1][1]); }
  ctx.stroke();
}
function partial(p, f) { // erster Anteil f (0..1) eines Strichs
  if (f >= 1) return p;
  const L = len(p) * f, out = [p[0]];
  let acc = 0;
  for (let i = 1; i < p.length; i++) {
    const s = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
    if (acc + s >= L) { const t = (L - acc) / (s || 1); out.push([p[i - 1][0] + (p[i][0] - p[i - 1][0]) * t, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * t]); break; }
    acc += s; out.push(p[i]);
  }
  return out;
}
const ease = t => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

addKind('draw', (ex, api) => {
  const ch = ex.ch, S0 = strokes(ch), mode = ex.mode;
  const size = Math.min(340, Math.max(240, (api.body.clientWidth || 360) - 40));
  const dpr = Math.min(3, window.devicePixelRatio || 1);
  const cv = el('canvas.draw-cv', { width: size * dpr, height: size * dpr, style: { width: size + 'px', height: size + 'px' } });
  const ctx = cv.getContext('2d');
  const k = size / G, W = Math.max(5, size * 0.045);
  const want = S0.map(s => s.map(([x, y]) => [x * k, y * k]));
  const info = KANA[ex.item] ? `${KANA[ex.item].romaji}` : KANJI[ch] ? `„${KANJI[ch].de}“` : '';
  const status = el('div.draw-status');
  const done = [];
  let cur = [], drawing = false, anim = 0, mistakes = 0, failsHere = 0, finished = false, hintStroke = -1;

  const title = mode === 'watch' ? 'Schau dir die Strichfolge an' : mode === 'trace' ? 'Fahre die Striche nach' : 'Schreibe das Zeichen';
  api.body.append(el('h2.prompt', title),
    el('div.q.draw-q', el('span.big.jp.draw-ref' + (mode === 'free' ? '.small-ref' : ''), mode === 'free' ? '' : ch), el('div.romaji', mode === 'free' ? `${info} · ${S0.length} Striche` : `${info} · ${S0.length} ${S0.length === 1 ? 'Strich' : 'Striche'}`)),
    el('div.draw-wrap', cv), status);

  function paint(extra) {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    // Hilfslinien
    ctx.strokeStyle = 'rgba(148,176,194,.22)'; ctx.lineWidth = 1; ctx.setLineDash([6, 6]);
    ctx.beginPath(); ctx.moveTo(size / 2, 0); ctx.lineTo(size / 2, size); ctx.moveTo(0, size / 2); ctx.lineTo(size, size / 2); ctx.stroke();
    ctx.setLineDash([]);
    // Vorlage
    if (mode !== 'free') { ctx.strokeStyle = 'rgba(148,176,194,.28)'; ctx.lineWidth = W; want.forEach(p => smoothPath(ctx, p)); }
    // Fertige Striche
    ctx.strokeStyle = '#f4f4f4'; ctx.lineWidth = W;
    done.forEach(i => smoothPath(ctx, want[i]));
    // Startpunkt des nächsten Strichs (nur beim Nachfahren)
    const nx = done.length;
    if (mode === 'trace' && nx < want.length && !anim) {
      const [sx, sy] = want[nx][0];
      ctx.fillStyle = '#ef7d57'; ctx.beginPath(); ctx.arc(sx, sy, W * 0.9, 0, 7); ctx.fill();
      ctx.fillStyle = '#1a1c2c'; ctx.font = `${Math.round(W * 1.1)}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(nx + 1), sx, sy + 1);
    }
    extra?.();
    // Eigener Strich
    if (cur.length) { ctx.strokeStyle = '#73eff7'; ctx.lineWidth = W * 0.9; smoothPath(ctx, cur); }
  }

  // Animation: Striche ab Index `from` nacheinander zeichnen
  function play(from, to, cb) {
    cancelAnimationFrame(anim);
    const per = 520, t0 = performance.now();
    const step = now => {
      const t = Math.max(0, (now - t0) / per), i = from + Math.floor(t);
      if (i >= to) { anim = 0; paint(); cb?.(); return; }
      paint(() => {
        ctx.strokeStyle = '#ffcd75'; ctx.lineWidth = W;
        for (let j = from; j < i; j++) smoothPath(ctx, want[j]);
        smoothPath(ctx, partial(want[i], ease(Math.min(1, t - Math.floor(t)) * 1.15)));
        const p = partial(want[i], ease(Math.min(1, (t - Math.floor(t)) * 1.15))), e = p[p.length - 1];
        ctx.fillStyle = '#ef7d57'; ctx.beginPath(); ctx.arc(e[0], e[1], W * 0.55, 0, 7); ctx.fill();
      });
      anim = requestAnimationFrame(step);
    };
    anim = requestAnimationFrame(step);
  }

  const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * size / r.width, (e.clientY - r.top) * size / r.height]; };
  if (mode !== 'watch') {
    cv.addEventListener('pointerdown', e => {
      if (finished || api.locked) return;
      if (anim) { cancelAnimationFrame(anim); anim = 0; }
      e.preventDefault(); cv.setPointerCapture?.(e.pointerId);
      drawing = true; cur = [pos(e)]; paint();
    });
    cv.addEventListener('pointermove', e => {
      if (!drawing) return;
      const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
      evs.forEach(x => cur.push(pos(x)));
      paint();
    });
    const up = () => { if (!drawing) return; drawing = false; judge(); };
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  }

  function judge() {
    const i = done.length, u = cur.map(([x, y]) => [x / k, y / k]);
    cur = [];
    if (len(u) < 1.5 && S0[i] && len(S0[i]) > 8) { paint(); return; } // versehentliches Antippen
    const s = score(u, S0[i]);
    if (fits(s)) {
      done.push(i); failsHere = 0; sfx('select');
      paint();
      if (done.length === want.length) return complete();
      status.textContent = `Strich ${done.length + 1} von ${want.length}`;
      status.className = 'draw-status';
      return;
    }
    mistakes++; failsHere++;
    let why = 'Nicht ganz – versuch diesen Strich nochmal.';
    if (s.dr < TOL && s.dr < s.d) why = '↩︎ Falsche Richtung! Japanische Striche laufen meist von oben nach unten und von links nach rechts.';
    else { const later = S0.findIndex((w, j) => j > i && fits(score(u, w))); if (later > 0) why = `Reihenfolge! Das war Strich ${later + 1} – zuerst kommt Strich ${i + 1}.`; }
    status.textContent = why; status.className = 'draw-status bad';
    shake(cv); sfx('wrong');
    if (failsHere >= 2 || mode === 'trace') { hintStroke = i; play(i, i + 1); } else paint();
  }

  function complete() {
    finished = true;
    const ok = mistakes <= Math.max(1, Math.floor(want.length / 3));
    status.textContent = mistakes ? `Fertig – ${mistakes} ${mistakes === 1 ? 'Korrektur' : 'Korrekturen'}.` : 'Perfekt geschrieben! ✨';
    status.className = 'draw-status ok';
    say(KANA[ex.item] ? KANA[ex.item].char : ch);
    api.grade(ok, { items: ex.item ? [ex.item] : [], solution: `${ch}${info ? ' · ' + info : ''} · ${want.length} Striche`,
      lines: ok ? [] : ['Schau dir die Strichfolge nochmal in Ruhe an: zuerst oben/links, dann unten/rechts. Waagerecht vor senkrecht, wenn sie sich kreuzen.'] });
  }

  if (mode === 'watch') {
    status.textContent = 'Merke dir die Reihenfolge der Striche.';
    const again = el('button.btn.ghost.small', { onclick: () => play(0, want.length) }, '↻ Nochmal zeigen');
    api.body.append(el('div.center', again));
    play(0, want.length);
    say(KANA[ex.item] ? KANA[ex.item].char : ch);
    api.next('Weiter');
  } else {
    status.textContent = `Strich 1 von ${want.length}` + (mode === 'free' ? ' – ohne Vorlage!' : '');
    api.body.append(el('div.center', el('button.btn.ghost.small', { onclick: () => { if (!finished) { mistakes++; play(done.length, done.length + 1); } } }, '💡 Nächsten Strich zeigen')));
    if (mode === 'trace') play(0, want.length, () => { status.textContent = `Jetzt du: Strich 1 von ${want.length}`; });
    else paint();
  }
});
