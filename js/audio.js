// Sound-Effekte (Web Audio, live erzeugte Chiptune-Töne) + Sprachausgabe (ja-JP)
import { state } from './store.js';

let ctx = null, out = null;
function ac() {
  if (!ctx) {
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    ctx = new C();
    out = ctx.createGain(); out.gain.value = 0.6; out.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export const audioCtx = ac;
// Musik leiser stellen, solange gesprochen wird (music.js meldet sich hier an)
let duck = () => {};
export const setDuck = fn => { duck = fn; };
let duckT = 0;

// iOS gibt Audio erst nach einer Berührung frei
export function unlockAudio() {
  const c = ac(); if (!c) return;
  const s = c.createBufferSource(); s.buffer = c.createBuffer(1, 1, 22050); s.connect(c.destination); s.start(0);
}

const midi = n => 440 * Math.pow(2, (n - 69) / 12);

function tone(note, start, dur, { type = 'square', vol = 0.12, slide = 0 } = {}) {
  const c = ac(); if (!c) return;
  const t = c.currentTime + start;
  const o = c.createOscillator(), g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(midi(note), t);
  if (slide) o.frequency.exponentialRampToValueAtTime(midi(note + slide), t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(out);
  o.start(t); o.stop(t + dur + 0.03);
}

function noise(start, dur, vol = 0.08) {
  const c = ac(); if (!c) return;
  const t = c.currentTime + start;
  const b = c.createBuffer(1, Math.max(1, c.sampleRate * dur), c.sampleRate);
  const d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const s = c.createBufferSource(), g = c.createGain();
  s.buffer = b; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(g); g.connect(out); s.start(t);
}

// Melodien in japanischen Tonleitern (Yo: D E G A B, Miyako-bushi: E F A B C)
const seq = (notes, step, opt) => notes.forEach((n, i) => n != null && tone(n, i * step, step * 1.6, opt));
const SFX = {
  click: () => tone(88, 0, 0.035, { vol: 0.04 }),
  select: () => tone(81, 0, 0.05, { vol: 0.06, type: 'triangle' }),
  correct: (c = 0) => { const u = [0, 2, 4, 7, 9, 12][Math.min(c, 5)]; tone(76 + u, 0, 0.08); tone(83 + u, 0.07, 0.18); if (c >= 2) tone(88 + u, 0.14, 0.16, { type: 'triangle', vol: 0.06 }); },
  boom: () => { noise(0, 0.3, 0.05); tone(45, 0, 0.18, { type: 'triangle', vol: 0.1, slide: -10 }); },
  combo: () => seq([74, 79, 83, 86], 0.05, { vol: 0.07, type: 'triangle' }),
  fanfare: () => { seq([67, 72, 76, 79, null, 76, 79], 0.09, { vol: 0.1 }); tone(84, 0.66, 0.7, { type: 'triangle', vol: 0.14 }); tone(79, 0.66, 0.7, { vol: 0.05 }); },
  wrong: () => { tone(53, 0, 0.12, { type: 'sawtooth', vol: 0.09 }); tone(52, 0.1, 0.25, { type: 'sawtooth', vol: 0.09, slide: -3 }); },
  match: () => { tone(79, 0, 0.05, { type: 'triangle' }); tone(86, 0.05, 0.1, { type: 'triangle' }); },
  coin: () => { tone(81, 0, 0.06, { vol: 0.08 }); tone(88, 0.06, 0.28, { vol: 0.08 }); },
  done: () => { seq([62, 64, 67, 69, 71, 74], 0.08); tone(79, 0.5, 0.45, { type: 'triangle', vol: 0.14 }); },
  levelup: () => {
    seq([64, 65, 69, 71, 72, 76, 77, 81], 0.07, { vol: 0.1 });
    tone(76, 0.62, 0.6, { type: 'triangle', vol: 0.15 }); tone(81, 0.62, 0.6, { vol: 0.07 });
    noise(0.62, 0.3, 0.04);
  },
  achievement: () => { seq([74, 79, 81, 86], 0.06, { type: 'triangle', vol: 0.12 }); tone(91, 0.26, 0.3, { vol: 0.05 }); },
  fail: () => seq([69, 65, 64, null, 52], 0.12, { type: 'triangle', vol: 0.12 }),
  tick: () => tone(96, 0, 0.02, { vol: 0.03 }),
  fly: () => { noise(0, 1.6, 0.03); tone(55, 0, 1.4, { type: 'triangle', vol: 0.05, slide: 12 }); seq([72, 76, 79, 84], 0.1, { type: 'triangle', vol: 0.06 }); },
  land: () => { noise(0, 0.25, 0.04); seq([79, 84, 88, null, 91], 0.08, { vol: 0.09 }); },
  unlock: () => { noise(0, 0.08, 0.05); tone(67, 0.05, 0.08); tone(74, 0.12, 0.2); },
};

export function sfx(name, arg) {
  if (!state.settings.sound) return;
  try { SFX[name]?.(arg); } catch (e) { /* ignorieren */ }
}

// ---------- Sprachausgabe ----------
let voice = null;
const synth = 'speechSynthesis' in window ? window.speechSynthesis : null;
function pickVoice() {
  if (!synth) return;
  const vs = synth.getVoices().filter(v => /^ja[-_]?JP/i.test(v.lang) || /^ja$/i.test(v.lang));
  voice = vs.find(v => /Kyoko|Otoya|O-ren|Hattori/i.test(v.name)) || vs.find(v => v.localService) || vs[0] || null;
}
if (synth) { pickVoice(); synth.addEventListener?.('voiceschanged', pickVoice); }

export const canSpeak = () => !!synth;
export const hasJapaneseVoice = () => { pickVoice(); return !!voice; };

// „Kann gerade nicht zuhören“: Höraufgaben + automatisches Vorlesen für X Minuten aus (nur dieses Gerät)
const NA = 'nq-noaudio';
const pauseListeners = new Set();
export const onAudioPause = fn => pauseListeners.add(fn);
export function audioPausedUntil() { try { return +(localStorage.getItem(NA) || 0); } catch { return 0; } }
export const audioPaused = () => audioPausedUntil() > Date.now();
export const pauseMinutesLeft = () => Math.max(0, Math.ceil((audioPausedUntil() - Date.now()) / 60000));
export function pauseAudio(min = 15) {
  try { localStorage.setItem(NA, String(Date.now() + min * 60000)); } catch {}
  synth?.cancel();
  pauseListeners.forEach(f => f());
}
export function resumeAudio() {
  try { localStorage.removeItem(NA); } catch {}
  pauseListeners.forEach(f => f());
}
// Automatisches Vorlesen (nicht bei Pause); speak() = vom Nutzer angetippt
export function say(text) { if (!audioPaused()) speak(text); }

export function speak(text, rate) {
  if (!synth || !text) return;
  try {
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'ja-JP';
    if (voice) u.voice = voice;
    u.rate = rate || state.settings.rate || 0.85;
    duck(true); clearTimeout(duckT);
    const up = () => { clearTimeout(duckT); duckT = setTimeout(() => duck(false), 250); };
    u.onend = up; u.onerror = up; duckT = setTimeout(() => duck(false), 1500 + text.length * 260);
    synth.speak(u);
  } catch (e) { /* ignorieren */ }
}
