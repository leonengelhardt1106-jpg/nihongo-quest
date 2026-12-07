// Chiptune-Musik, live mit Web Audio erzeugt (keine Audiodateien):
// • Arrangements gemeinfreier Lieder: „Sakura Sakura“ (trad.), „Kōjō no Tsuki“ (Rentarō Taki, 1901)
// • eigene Stücke in japanischen Tonleitern (Yo, Miyako-bushi, Ryūkyū, Hirajōshi, Min'yō), per Zufallsgenerator mit festem Startwert komponiert
// Lautstärke: Einstellung „Musik“ (Aus / Leise / An), in Lektionen leiser, während der Sprachausgabe abgesenkt.
import { state, onChange } from './store.js';
import { audioCtx, setDuck } from './audio.js';

const midi = n => 440 * Math.pow(2, (n - 69) / 12);
const NAMES = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const noteNum = s => { const m = /^([A-G])([#b]?)(-?\d)$/.exec(s); return m ? 12 * (+m[3] + 1) + NAMES[m[1]] + (m[2] === '#' ? 1 : m[2] === 'b' ? -1 : 0) : null; };
// 'A4:2 r:2 C5' → [{ n, len }] (len in Schritten, Standard 1)
const parse = str => str.split(/\s+/).filter(t => t && t !== '|').map(t => { const [a, l] = t.split(':'); return { n: a === 'r' ? null : noteNum(a), len: +(l || 1) }; });

// ---------- Zufallsgenerator & Komponist ----------
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const SCALES = { yo: [0, 2, 5, 7, 9], miyako: [0, 1, 5, 7, 8], ryukyu: [0, 4, 5, 7, 11], hira: [0, 2, 3, 7, 8], minyo: [0, 3, 5, 7, 10] };
const RHYTHMS = [[2, 2, 2, 2], [2, 1, 1, 2, 2], [3, 1, 2, 2], [1, 1, 2, 4], [2, 2, 4], [4, 2, 2], [2, 1, 1, 1, 1, 2], [3, 1, 4]];
const MOVES = [-2, -1, -1, -1, 0, 1, 1, 1, 2, 3, -3];

// Form A A' B A' (16 Takte à 8 Achtel), Bass folgt einer Stufenfolge
function compose(seed, o) {
  const R = rng(seed), sc = SCALES[o.scale], L = sc.length;
  const pitch = d => o.root + 12 * Math.floor(d / L) + sc[((d % L) + L) % L];
  const pickR = () => RHYTHMS[Math.floor(R() * RHYTHMS.length)];
  const clamp = d => Math.max(o.low ?? 2, Math.min(o.high ?? 9, d));
  // 4 Takte: Motiv – Fortspinnung – Motiv (versetzt) – Schlusston; Ergebnis als Liste von Takten
  function phrase(start, end, motif) {
    let d = start;
    const bars = [motif.r, pickR(), motif.r, [4, 4]].map((rh, b) => rh.map((len, k) => {
      if (b === 3 && k === rh.length - 1) d = end;
      else if (b === 2) d = clamp(motif.d[k] + motif.shift);
      else if (!(b === 0 && k === 0)) d = clamp(d + MOVES[Math.floor(R() * MOVES.length)]);
      if (b === 0) motif.d[k] = d;
      return { n: b > 0 && k > 0 && R() < 0.07 ? null : pitch(d), len };
    }));
    return bars;
  }
  const cadence = (bars, end) => [...bars.slice(0, 3), [{ n: pitch(end + 1), len: 2 }, { n: pitch(end), len: 6 }]];
  const A = phrase(L, L + 2, { r: pickR(), d: [], shift: R() < 0.5 ? 1 : -1 });
  const A2 = cadence(A, L);
  const B = phrase(L + 3, L + 2, { r: pickR(), d: [], shift: 1 });
  const lead = [A, A2, B, A2].flat(2);
  const prog = [0, 0, 3, 2, 0, 0, 3, 0, 3, 3, 0, 2, 0, 0, 3, 0];
  const bass = prog.flatMap(p => {
    const r = pitch(p) - 24, f = pitch(p + 2) - 24;
    if (o.bass === 'drone') return [{ n: r, len: 8 }];
    if (o.bass === 'walk') return [{ n: r, len: 2 }, { n: f, len: 2 }, { n: r + 12, len: 2 }, { n: f, len: 2 }];
    if (o.bass === 'pulse') return Array.from({ length: 8 }, (_, i) => ({ n: i % 4 === 3 ? f : r, len: 1 }));
    return [{ n: r, len: 4 }, { n: f, len: 4 }];
  });
  const voices = [{ inst: o.lead, vol: o.leadVol ?? 0.5, notes: lead }, { inst: 'tri', vol: 0.55, notes: bass }];
  if (o.arp) { // leises Zupf-Arpeggio als Begleitung
    const arp = prog.flatMap(p => [0, 2, 4, 2].map(k => ({ n: pitch(p + k) - 12, len: 2 })));
    voices.push({ inst: 'pluck', vol: 0.22, notes: arp });
  }
  return { bpm: o.bpm, voices, drums: o.drums, dvol: o.dvol ?? 0.5 };
}

// ---------- Gemeinfreie Lieder (eigene Arrangements) ----------
const SAKURA = {
  bpm: 70, dvol: 0.35, drums: 't.......t.......',
  voices: [
    { inst: 'koto', vol: 0.6, notes: parse(`A4:2 A4:2 B4:4 | A4:2 A4:2 B4:4 | A4:2 B4:2 C5:2 B4:2 | A4:2 B4:1 A4:1 F4:4 | E4:2 C4:2 E4:2 F4:2 | E4:2 E4:1 C4:1 B3:4
      A4:2 B4:2 C5:2 B4:2 | A4:2 B4:1 A4:1 F4:4 | E4:2 C4:2 E4:2 F4:2 | E4:2 E4:1 C4:1 B3:4 | A4:2 A4:2 B4:4 | A4:2 A4:2 B4:4 | E4:2 F4:2 B4:1 A4:1 F4:2 | E4:8`) },
    { inst: 'tri', vol: 0.5, notes: parse('A2:8 A2:8 A2:8 F2:8 E2:8 E2:8 A2:8 F2:8 E2:8 E2:8 A2:8 A2:8 E2:8 E2:8') },
    { inst: 'pluck', vol: 0.18, notes: parse('r:4 E4:2 A4:2 r:4 E4:2 A4:2 r:4 E4:2 C5:2 r:4 F4:2 A4:2 r:4 B3:2 E4:2 r:4 B3:2 E4:2 r:4 E4:2 C5:2 r:4 F4:2 A4:2 r:4 B3:2 E4:2 r:4 B3:2 E4:2 r:4 E4:2 A4:2 r:4 E4:2 A4:2 r:4 B3:2 F4:2 r:4 B3:2 E4:2') },
  ],
};
const KOJO = {
  bpm: 64, dvol: 0.3, drums: 't...............',
  voices: [
    { inst: 'flute', vol: 0.55, notes: parse(`E4:2 E4:2 A4:2 B4:2 | C5:2 B4:2 A4:4 | F4:2 F4:2 E4:2 D4:2 | E4:8 | E4:2 E4:2 A4:2 B4:2 | C5:2 B4:2 A4:4 | F4:2 D4:2 E4:2 E4:2 | A3:8
      C5:2 C5:2 B4:2 A4:2 | G#4:2 A4:2 B4:4 | F4:2 F4:2 E4:2 D4:2 | E4:8 | E4:2 E4:2 A4:2 B4:2 | C5:2 B4:2 A4:4 | F4:2 D4:2 E4:2 E4:2 | A3:8`) },
    { inst: 'tri', vol: 0.5, notes: parse('A2:8 A2:8 D2:8 E2:8 A2:8 A2:8 D2:4 E2:4 A2:8 A2:8 E2:8 D2:8 E2:8 A2:8 A2:8 D2:4 E2:4 A2:8') },
    { inst: 'koto', vol: 0.2, notes: parse('r:2 A3:2 C4:2 E4:2 r:2 A3:2 C4:2 E4:2 r:2 D4:2 F4:2 A4:2 r:2 B3:2 E4:2 G#4:2 r:2 A3:2 C4:2 E4:2 r:2 A3:2 C4:2 E4:2 r:2 D4:2 B3:2 E4:2 r:2 A3:2 C4:2 E4:2 r:2 A3:2 C4:2 E4:2 r:2 B3:2 E4:2 G#4:2 r:2 D4:2 F4:2 A4:2 r:2 B3:2 E4:2 G#4:2 r:2 A3:2 C4:2 E4:2 r:2 A3:2 C4:2 E4:2 r:2 D4:2 B3:2 E4:2 r:2 A3:2 C4:2 E4:2') },
  ],
};

// ---------- Stücke je Landschaft ----------
const G = (seed, o) => () => compose(seed, o);
const THEMES = {
  sakura: [() => SAKURA, G(12, { scale: 'yo', root: 62, bpm: 92, lead: 'koto', bass: 'half', arp: true, drums: 't.......h.......' })],
  tokyo: [G(13, { scale: 'yo', root: 64, bpm: 132, lead: 'pulse', leadVol: 0.42, bass: 'pulse', drums: 'k.h.s.h.k.hkshh.' }), G(131, { scale: 'minyo', root: 62, bpm: 126, lead: 'pulse', leadVol: 0.42, bass: 'walk', drums: 'k.h.s.hhk.h.s.h.' })],
  neon: [G(14, { scale: 'minyo', root: 62, bpm: 128, lead: 'pulse', leadVol: 0.42, bass: 'pulse', drums: 'k.h.s.h.k.hkshh.' })],
  wave: [G(15, { scale: 'minyo', root: 60, bpm: 108, lead: 'pulse', leadVol: 0.4, bass: 'walk', arp: true, drums: 'k...s...k.k.s...' }), G(151, { scale: 'yo', root: 62, bpm: 104, lead: 'koto', bass: 'walk', drums: 'k...s..hk...s...' })],
  fuji: [G(22, { scale: 'yo', root: 62, bpm: 90, lead: 'flute', bass: 'drone', arp: true, drums: 't.......t...t...' }), G(221, { scale: 'yo', root: 60, bpm: 96, lead: 'koto', bass: 'half', arp: true, drums: 't...h...t...h...' })],
  temple: [() => KOJO, G(26, { scale: 'miyako', root: 64, bpm: 78, lead: 'koto', bass: 'drone', arp: true, drums: 't...............' })],
  beach: [G(47, { scale: 'ryukyu', root: 60, bpm: 112, lead: 'sanshin', bass: 'walk', arp: false, drums: 'k.hhs.hhk.hhs.hh' }), G(471, { scale: 'ryukyu', root: 62, bpm: 104, lead: 'sanshin', bass: 'half', arp: true, drums: 'k..hs..hk..hs.hh' })],
  night: [G(99, { scale: 'hira', root: 57, bpm: 72, lead: 'flute', bass: 'drone', arp: true, low: 3, high: 8, drums: 't...............' })],
  boss: [G(66, { scale: 'hira', root: 57, bpm: 120, lead: 'pulse', leadVol: 0.4, bass: 'pulse', drums: 'k.k.s.k.k.kks.s.' })],
  dojo: [G(88, { scale: 'miyako', root: 62, bpm: 84, lead: 'flute', bass: 'drone', arp: true, drums: 't.......t..t....' }), G(881, { scale: 'yo', root: 62, bpm: 88, lead: 'koto', bass: 'half', drums: 't...h...t.t.h...' })],
};
export const MUSIC_THEMES = Object.keys(THEMES);

// ---------- Instrumente ----------
let bus = null, noiseBuf = null, pulseWave = null;
function setup() {
  const c = audioCtx(); if (!c) return null;
  if (!bus) {
    bus = c.createGain(); bus.gain.value = 0; bus.connect(c.destination);
    noiseBuf = c.createBuffer(1, c.sampleRate, c.sampleRate);
    const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const N = 24, re = new Float32Array(N), im = new Float32Array(N), duty = 0.25; // 25-%-Puls wie bei alten Konsolen
    for (let n = 1; n < N; n++) { re[n] = 2 / (n * Math.PI) * Math.sin(2 * Math.PI * n * duty); im[n] = 2 / (n * Math.PI) * (1 - Math.cos(2 * Math.PI * n * duty)); }
    pulseWave = c.createPeriodicWave(re, im);
  }
  return c;
}
function voice(c, t, n, dur, inst, vol) {
  const o = c.createOscillator(), g = c.createGain(), f = midi(n);
  let a = 0.01, rel = 0, peak = vol, end = t + dur;
  if (inst === 'pulse') { o.setPeriodicWave(pulseWave); peak *= 0.5; end = t + dur * 0.9; }
  else if (inst === 'tri') { o.type = 'triangle'; peak *= 0.9; end = t + dur * 0.95; }
  else if (inst === 'flute') { // Shakuhachi-artig: weicher Einsatz + Vibrato
    o.type = 'triangle'; a = 0.07; peak *= 0.75;
    const lfo = c.createOscillator(), lg = c.createGain(); lfo.frequency.value = 5; lg.gain.value = f * 0.006;
    lfo.connect(lg); lg.connect(o.frequency); lfo.start(t + 0.15); lfo.stop(t + dur + 0.05);
  } else { // koto / pluck / sanshin: gezupft, schnell abklingend
    o.setPeriodicWave(pulseWave); a = 0.004;
    peak *= inst === 'koto' ? 0.42 : inst === 'sanshin' ? 0.4 : 0.32;
    rel = inst === 'koto' ? 1.1 : inst === 'sanshin' ? 0.45 : 0.3;
    end = t + Math.min(dur, rel);
    o.frequency.setValueAtTime(f * 1.012, t); o.frequency.exponentialRampToValueAtTime(f, t + 0.04);
  }
  if (inst !== 'koto' && inst !== 'pluck' && inst !== 'sanshin') o.frequency.setValueAtTime(f, t);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(peak, t + a);
  if (['koto', 'pluck', 'sanshin'].includes(inst)) g.gain.exponentialRampToValueAtTime(0.0001, end);
  else { g.gain.linearRampToValueAtTime(peak * 0.7, Math.max(t + a + 0.01, end - 0.04)); g.gain.exponentialRampToValueAtTime(0.0001, end + 0.04); }
  o.connect(g); g.connect(bus); o.start(t); o.stop(end + 0.08);
}
function drum(c, t, k, vol) {
  if (k === 'k' || k === 't') { // Kick / Taiko: tiefer Sinus mit Tonhöhen-Abfall
    const o = c.createOscillator(), g = c.createGain(), big = k === 't';
    o.type = 'sine'; o.frequency.setValueAtTime(big ? 110 : 150, t); o.frequency.exponentialRampToValueAtTime(big ? 52 : 45, t + (big ? 0.3 : 0.12));
    g.gain.setValueAtTime(vol * (big ? 0.9 : 0.8), t); g.gain.exponentialRampToValueAtTime(0.0001, t + (big ? 0.45 : 0.16));
    o.connect(g); g.connect(bus); o.start(t); o.stop(t + 0.5);
    if (!big) return;
  }
  const s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain();
  s.buffer = noiseBuf;
  const len = k === 'h' ? 0.03 : k === 's' ? 0.12 : 0.08;
  fl.type = k === 'h' ? 'highpass' : k === 't' ? 'lowpass' : 'bandpass'; fl.frequency.value = k === 'h' ? 7000 : k === 't' ? 400 : 1800;
  g.gain.setValueAtTime(vol * (k === 'h' ? 0.25 : k === 's' ? 0.45 : 0.35), t); g.gain.exponentialRampToValueAtTime(0.0001, t + len);
  s.connect(fl); fl.connect(g); g.connect(bus); s.start(t, Math.random() * 0.5, len + 0.02);
}

// ---------- Ablaufsteuerung (vorausschauend geplant, stabil auch bei ruckelndem UI) ----------
let song = null, events = null, len = 0, step = 0, nextT = 0, timer = null, theme = null, songIdx = 0, loops = 0;
let mode = 'map', ducked = false, wanted = false, unlocked = false;

function load(s) {
  song = s; events = new Map(); len = 0;
  s.voices.forEach(v => { let p = 0; v.notes.forEach(x => { if (x.n != null) { if (!events.has(p)) events.set(p, []); events.get(p).push({ n: x.n, len: x.len, inst: v.inst, vol: v.vol }); } p += x.len; }); len = Math.max(len, p); });
  step = 0; loops = 0;
}
const stepDur = () => 60 / song.bpm / 2;
function schedule() {
  const c = audioCtx(); if (!c || !song) return;
  if (nextT < c.currentTime) nextT = c.currentTime + 0.05;
  while (nextT < c.currentTime + 0.3) {
    const sd = stepDur();
    (events.get(step) || []).forEach(e => voice(c, nextT, e.n, e.len * sd, e.inst, e.vol));
    const dk = song.drums?.[step % song.drums.length];
    if (dk && dk !== '.') drum(c, nextT, dk, song.dvol);
    nextT += sd; step++;
    if (step >= len) { step = 0; loops++; const list = THEMES[theme]; if (loops >= 2 && list.length > 1) { songIdx = (songIdx + 1) % list.length; load(list[songIdx]()); } }
  }
}
function level() {
  const m = state.settings.music;
  const base = m === 'low' ? 0.035 : m ? 0.07 : 0;
  return base * (mode === 'lesson' ? 0.55 : 1) * (ducked ? 0.3 : 1);
}
function fade(to, sec = 0.4) { const c = audioCtx(); if (!c || !bus) return; bus.gain.cancelScheduledValues(c.currentTime); bus.gain.setTargetAtTime(to, c.currentTime, sec / 3); }
function run() {
  const on = wanted && unlocked && level() > 0 && document.visibilityState !== 'hidden' && theme;
  if (on && !timer) { if (!setup()) return; nextT = 0; timer = setInterval(schedule, 60); schedule(); }
  if (!on && timer) { clearInterval(timer); timer = null; }
  fade(on ? level() : 0);
}

// Öffentliche Steuerung
export function playTheme(name) {
  if (!THEMES[name]) name = 'fuji';
  wanted = true;
  if (name === theme && song) return run();
  const swap = () => { theme = name; songIdx = 0; load(THEMES[name][0]()); nextT = 0; run(); };
  if (timer && bus) { fade(0, 0.3); setTimeout(swap, 350); } else swap();
}
export function musicMode(m) { if (mode !== m) { mode = m; run(); } }
export function startMusic() { unlocked = true; run(); }
setDuck(on => { ducked = on; if (timer) fade(level(), on ? 0.15 : 0.8); });
onChange(() => run());
document.addEventListener('visibilitychange', run);
