// Geräteübergreifender Spielstand über ein PRIVATES GitHub-Repo (save.json).
// Der Token bleibt nur auf diesem Gerät (localStorage), er wird nie ins Repo geschrieben.
import * as S from './store.js';

const KEY = 'nq-sync';
const listeners = new Set();
export let status = { state: 'off', msg: '' };
export const onStatus = fn => { listeners.add(fn); return () => listeners.delete(fn); };
function setStatus(st, msg = '', changed = false) { status = { state: st, msg, changed }; listeners.forEach(f => { try { f(status); } catch {} }); }

export function getConfig() { try { return JSON.parse(localStorage.getItem(KEY)) || null; } catch { return null; } }
export function setConfig(c) {
  try { c ? localStorage.setItem(KEY, JSON.stringify(c)) : localStorage.removeItem(KEY); } catch {}
  setStatus(c ? 'idle' : 'off');
}
export function defaultOwner() {
  const h = location.hostname;
  return h.endsWith('.github.io') ? h.split('.')[0] : '';
}

function b64encode(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}
function b64decode(b64) {
  const bin = atob(b64.replace(/\s/g, ''));
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}
// Schlüssel sortiert → stabiler Vergleich, ob sich etwas geändert hat
const stable = o => JSON.stringify(o, (k, v) => (v && typeof v === 'object' && !Array.isArray(v))
  ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))) : v);

function api(cfg, method, body) {
  const url = `https://api.github.com/repos/${encodeURIComponent(cfg.owner)}/${encodeURIComponent(cfg.repo)}/contents/save.json`;
  return fetch(method === 'GET' ? `${url}?t=${Date.now()}` : url, {
    method, cache: 'no-store',
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
}

function httpError(code) {
  if (code === 401) return new Error('Token ungültig oder abgelaufen.');
  if (code === 403) return new Error('Keine Berechtigung – Token braucht „Contents: Read and write“.');
  if (code === 404) return new Error('Repo nicht gefunden – Name/Besitzer prüfen.');
  return new Error('GitHub-Fehler ' + code);
}

let running = null;
export function sync() {
  if (!running) running = doSync().finally(() => { running = null; });
  return running;
}

async function doSync() {
  const cfg = getConfig();
  if (!cfg?.token) { setStatus('off'); return false; }
  if (!navigator.onLine) { setStatus('offline', 'Offline – Sync folgt später.'); return false; }
  setStatus('busy');
  try {
    for (let attempt = 0; attempt < 4; attempt++) {
      const g = await api(cfg, 'GET');
      let remote = null, sha;
      if (g.ok) {
        const j = await g.json();
        sha = j.sha;
        if (j.content) remote = JSON.parse(b64decode(j.content));
      } else if (g.status !== 404) throw httpError(g.status);

      const merged = S.merge(S.state, remote);
      const changedRemote = !remote || stable({ ...merged, updatedAt: 0 }) !== stable({ ...remote, updatedAt: 0 });
      const changedLocal = stable({ ...merged, updatedAt: 0 }) !== stable({ ...S.state, updatedAt: 0 });
      if (changedLocal) S.replaceState(merged);
      if (!changedRemote) { done(cfg, changedLocal); return true; }

      const p = await api(cfg, 'PUT', {
        message: `Spielstand ${new Date().toISOString().slice(0, 16)} (${S.deviceId})`,
        content: b64encode(JSON.stringify(merged)),
        ...(sha ? { sha } : {}),
      });
      if (p.ok) { done(cfg, changedLocal); return true; }
      if (p.status === 409 || p.status === 422) { await new Promise(r => setTimeout(r, 400 * (attempt + 1))); continue; }
      throw httpError(p.status);
    }
    throw new Error('Konflikt beim Speichern – bitte gleich nochmal versuchen.');
  } catch (e) {
    setStatus('error', e.message || String(e));
    return false;
  }
}
function done(cfg, changed) { cfg.last = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(cfg)); } catch {} setStatus('ok', '', changed); }

// Sync nach Lektionen (leicht verzögert) und beim Wechsel in den Hintergrund
let timer = null, lastAuto = 0;
export function scheduleSync(delay = 1500) {
  if (!getConfig()?.token) return;
  clearTimeout(timer);
  timer = setTimeout(() => { lastAuto = Date.now(); sync(); }, delay);
}
export function autoSync() {
  if (!getConfig()?.token || Date.now() - lastAuto < 20000) return;
  lastAuto = Date.now(); sync();
}
