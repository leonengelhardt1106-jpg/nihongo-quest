// Spielstand: Laden, Speichern, Mergen (Sync), XP/Level/Streak/SRS
const KEY = 'nq-state';
const DEV_KEY = 'nq-device';

function safeGet(k) { try { return localStorage.getItem(k); } catch { return null; } }
function safeSet(k, v) { try { localStorage.setItem(k, v); return true; } catch { return false; } }

export const deviceId = (() => {
  let d = safeGet(DEV_KEY);
  if (!d) { d = 'd' + Math.random().toString(36).slice(2, 10); safeSet(DEV_KEY, d); }
  return d;
})();

export function today(d = new Date()) {
  const p = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

function fresh() {
  return {
    v: 1,
    profile: { name: 'Reisende/r', updatedAt: 0 },
    counters: { xp: {}, coinsEarned: {}, coinsSpent: {} },
    days: {},          // 'YYYY-MM-DD' -> { deviceId: xp }
    lessons: {},       // lessonId -> { done, best, plays, at }
    items: {},         // itemId -> { b, due, seen, wrong, last }
    dojo: {},          // mode -> { best, at }
    achievements: {},  // id -> ts
    inventory: {},     // für Arena (Phase 4)
    settings: { romaji: 'auto', kbd: 'jp', sound: true, music: true, rate: 0.85, goal: 30, outline: true, updatedAt: 0 },
    updatedAt: 0,
  };
}

export let state = load();

function load() {
  const raw = safeGet(KEY);
  if (!raw) return fresh();
  try {
    const s = JSON.parse(raw);
    const f = fresh();
    return { ...f, ...s, settings: { ...f.settings, ...(s.settings || {}) }, counters: { ...f.counters, ...(s.counters || {}) } };
  } catch { return fresh(); }
}

const listeners = new Set();
export const onChange = fn => listeners.add(fn);

export function save(silent) {
  state.updatedAt = Date.now();
  safeSet(KEY, JSON.stringify(state));
  if (!silent) listeners.forEach(fn => { try { fn(); } catch (e) { console.error(e); } });
}

export function replaceState(s) { state = s; save(); }
export function resetAll() { state = fresh(); save(); }

// ---------- Zähler (pro Gerät, für konfliktfreien Sync) ----------
const sum = o => Object.values(o || {}).reduce((a, b) => a + b, 0);
function inc(map, n) { map[deviceId] = (map[deviceId] || 0) + n; }

export const totalXp = () => sum(state.counters.xp);
export const coins = () => sum(state.counters.coinsEarned) - sum(state.counters.coinsSpent);
export const dayXp = (d = today()) => sum(state.days[d]);

export function addXp(n) {
  const before = level();
  inc(state.counters.xp, n);
  const d = today();
  state.days[d] = state.days[d] || {};
  inc(state.days[d], n);
  return { levelUp: level() > before, level: level() };
}
export function addCoins(n) { inc(state.counters.coinsEarned, n); }
export function spendCoins(n) { if (coins() < n) return false; inc(state.counters.coinsSpent, n); return true; }

// ---------- Level ----------
export const xpForLevel = L => 25 * L * (L - 1); // L1=0, L2=50, L3=150, L4=300 ...
export function level(xp = totalXp()) { let L = 1; while (xpForLevel(L + 1) <= xp) L++; return L; }
export function levelProgress(xp = totalXp()) {
  const L = level(xp), a = xpForLevel(L), b = xpForLevel(L + 1);
  return { L, cur: xp - a, need: b - a, pct: (xp - a) / (b - a) };
}

// ---------- Streak ----------
export function streak() {
  let n = 0; const d = new Date();
  if (dayXp(today(d)) <= 0) d.setDate(d.getDate() - 1); // heute noch nicht gelernt → ab gestern zählen
  while (dayXp(today(d)) > 0) { n++; d.setDate(d.getDate() - 1); }
  return n;
}
export const goalReachedToday = () => dayXp() >= state.settings.goal;

// ---------- Lektionen ----------
export function lessonDone(id) { return !!state.lessons[id]?.done; }
export function recordLesson(id, score, passed) {
  const l = state.lessons[id] || { done: false, best: 0, plays: 0, at: 0 };
  l.plays++; l.best = Math.max(l.best, score); l.at = Date.now();
  if (passed) { l.done = true; delete l.skipped; }
  state.lessons[id] = l;
}
// Springen: Lektionen als erledigt (übersprungen) markieren – sie lassen sich jederzeit nachholen
export function skipLessons(ids) {
  const t = Date.now();
  ids.forEach(id => { const l = state.lessons[id]; if (!l?.done) state.lessons[id] = { best: 0, plays: 0, ...(l || {}), done: true, skipped: true, at: t }; });
}
export const lessonSkipped = id => !!state.lessons[id]?.skipped;

// ---------- Wiederholung (Leitner-Boxen) ----------
const BOX_DAYS = [0, 1, 2, 4, 8, 16, 32, 64];
export function review(itemId, correct) {
  const it = state.items[itemId] || { b: 0, due: 0, seen: 0, wrong: 0, last: 0 };
  const due = it.due <= Date.now(); // nur fällige Items steigen auf (max. 1 Stufe pro Fälligkeit)
  it.seen++; it.last = Date.now();
  if (correct) { if (due) it.b = Math.min(it.b + 1, BOX_DAYS.length - 1); else return void (state.items[itemId] = it); }
  else { it.wrong++; it.b = Math.max(0, Math.min(it.b, 1)); }
  it.due = Date.now() + BOX_DAYS[it.b] * 86400000 - 3600000;
  state.items[itemId] = it;
}
export const itemBox = id => state.items[id]?.b || 0;
export const isDue = id => { const it = state.items[id]; return it && it.due <= Date.now(); };
// 0 = neu, 1-2 = lernend, 3-4 = sicher, 5+ = gemeistert
export function mastery(id) { const b = itemBox(id); return !state.items[id] ? 0 : b >= 5 ? 3 : b >= 3 ? 2 : 1; }
export function weakness(id) { // höher = schwächer
  const it = state.items[id]; if (!it) return 0.5;
  return (it.wrong + 1) / (it.seen + 2) + (it.due <= Date.now() ? 0.3 : 0) - it.b * 0.05;
}

// ---------- Erfolge ----------
export function unlock(id) {
  if (state.achievements[id]) return false;
  state.achievements[id] = Date.now();
  return true;
}

// ---------- Merge für Sync ----------
function maxMap(a = {}, b = {}) {
  const r = { ...a };
  for (const k in b) r[k] = Math.max(r[k] || 0, b[k]);
  return r;
}
export function merge(local, remote) {
  if (!remote) return local;
  const f = fresh();
  const out = { ...f, ...local };
  out.counters = {
    xp: maxMap(local.counters?.xp, remote.counters?.xp),
    coinsEarned: maxMap(local.counters?.coinsEarned, remote.counters?.coinsEarned),
    coinsSpent: maxMap(local.counters?.coinsSpent, remote.counters?.coinsSpent),
  };
  out.days = { ...(local.days || {}) };
  for (const d in remote.days || {}) out.days[d] = maxMap(out.days[d], remote.days[d]);
  out.lessons = { ...(local.lessons || {}) };
  for (const id in remote.lessons || {}) {
    const a = out.lessons[id], b = remote.lessons[id];
    out.lessons[id] = !a ? b : { done: a.done || b.done, best: Math.max(a.best, b.best), plays: Math.max(a.plays, b.plays), at: Math.max(a.at, b.at) };
    // übersprungen nur, solange kein Gerät die Lektion wirklich abgeschlossen hat
    if (a && (a.skipped || b.skipped) && (a.skipped || !a.done) && (b.skipped || !b.done)) out.lessons[id].skipped = true;
  }
  out.items = { ...(local.items || {}) };
  for (const id in remote.items || {}) {
    const a = out.items[id], b = remote.items[id];
    if (!a || (b.last || 0) > (a.last || 0)) out.items[id] = b;
  }
  out.dojo = { ...(local.dojo || {}) };
  for (const m in remote.dojo || {}) {
    if (!out.dojo[m] || remote.dojo[m].best > out.dojo[m].best) out.dojo[m] = remote.dojo[m];
  }
  out.achievements = { ...(remote.achievements || {}), ...(local.achievements || {}) };
  for (const a in remote.achievements || {}) out.achievements[a] = Math.min(out.achievements[a], remote.achievements[a]);
  out.inventory = { ...(remote.inventory || {}), ...(local.inventory || {}) };
  for (const i in remote.inventory || {}) {
    // Gegenstände: pro Gerät gezählt wie Münzen wäre ideal; hier: größere Menge gewinnt
    if (typeof remote.inventory[i] === 'number') out.inventory[i] = Math.max(out.inventory[i] || 0, remote.inventory[i]);
  }
  out.settings = (remote.settings?.updatedAt || 0) > (local.settings?.updatedAt || 0) ? { ...f.settings, ...remote.settings } : local.settings;
  out.profile = (remote.profile?.updatedAt || 0) > (local.profile?.updatedAt || 0) ? remote.profile : local.profile;
  out.updatedAt = Math.max(local.updatedAt || 0, remote.updatedAt || 0);
  return out;
}

export function setSetting(k, v) {
  state.settings[k] = v;
  state.settings.updatedAt = Date.now();
  save();
}
