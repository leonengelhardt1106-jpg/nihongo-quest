// Nihongo Quest – Start, Navigation, Kopfzeile
import * as S from './store.js';
import { sfx, unlockAudio, audioPaused, pauseMinutesLeft, resumeAudio, onAudioPause } from './audio.js';
import { autoSync, onStatus, getConfig } from './sync.js';
import { el, clear, spr, toast, confirmBox } from './ui.js';
import { renderPath } from './screens/path.js';
import { renderDojo } from './screens/dojo.js';
import { renderProfile } from './screens/profile.js';
import { renderWords } from './screens/words.js';
import { startMusic } from './music.js';

const TABS = [
  ['path', 'Lernpfad', () => spr('torii', 2), renderPath],
  ['dojo', 'Dojo', () => el('span.tab-glyph.jp', '道'), renderDojo],
  ['words', 'Wörter', () => el('span.tab-glyph.jp', '辞'), renderWords],
  ['profile', 'Profil', () => spr('tama', 2), renderProfile],
];
const OLD_TABS = { arena: 'dojo', kana: 'dojo', kanji: 'dojo' };

const main = document.getElementById('main');
const head = document.getElementById('top');
const nav = document.getElementById('tabs');

const app = {
  tab: (() => { try { const t = localStorage.getItem('nq-tab') || 'path'; return OLD_TABS[t] || t; } catch { return 'path'; } })(),
  pathScrolled: false,
  refresh(keep = false) {
    const y = main.scrollTop;
    if (!keep) app.pathScrolled = false;
    clear(main);
    const t = TABS.find(t => t[0] === app.tab) || TABS[0];
    const page = el('div.page.page-' + t[0]);
    main.append(page);
    try { t[3](page, app); } catch (e) { console.error(e); page.append(el('p.error', 'Fehler: ' + e.message)); }
    if (keep) main.scrollTop = y; else if (app.tab !== 'path') main.scrollTop = 0;
    renderNav(); renderHead();
  },
  go(tab) {
    if (tab === app.tab) { main.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    app.tab = tab; try { localStorage.setItem('nq-tab', tab); } catch {}
    sfx('click'); app.refresh();
  },
};

function renderNav() {
  clear(nav);
  TABS.forEach(([id, label, icon]) => nav.append(el('button.tab' + (app.tab === id ? '.on' : ''), { onclick: () => app.go(id) }, el('span.tab-ic', icon()), el('span.tab-l', label))));
}

function renderHead() {
  clear(head);
  const st = S.streak(), today = S.dayXp() > 0;
  head.append(
    el('div.brand', el('span.jp', '日本語'), el('b', 'QUEST')),
    el('div.hud',
      audioPaused() && el('button.hud-chip.mute', { onclick: async () => { if (await confirmBox(`Höraufgaben sind noch ${pauseMinutesLeft()} Min. pausiert. Jetzt wieder einschalten?`, 'Einschalten', 'Pause lassen')) resumeAudio(); } }, '🔇 ' + pauseMinutesLeft() + ' Min'),
      el('span.hud-chip', { title: 'Streak' }, spr(today ? 'flame' : 'flameOff', 3), String(st)),
      el('span.hud-chip', { title: 'Münzen' }, spr('coin', 3), String(S.coins())),
      el('button.hud-chip.lv', { onclick: () => app.go('profile') }, 'Lv ' + S.level())));
}

S.onChange(renderHead);
onAudioPause(renderHead);
setInterval(() => { if (audioPaused() || document.querySelector('.hud-chip.mute')) renderHead(); }, 30000);
onStatus(s => { if (s.state === 'ok' && s.changed && !document.body.classList.contains('in-session')) app.refresh(true); });

document.addEventListener('pointerdown', () => { unlockAudio(); startMusic(); }, { once: true, capture: true });
document.addEventListener('gesturestart', e => e.preventDefault());
document.addEventListener('visibilitychange', () => { if (getConfig()?.token) autoSync(); if (document.visibilityState === 'visible' && !document.body.classList.contains('in-session')) renderHead(); });

if (location.search.includes('debug')) window.__nq = { S, app };

app.refresh();
setTimeout(autoSync, 800);

// Offline-Fähigkeit + Update-Hinweis
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  const had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js').catch(() => {});
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (had) toast('✨ Neue Version geladen – hier tippen zum Neustarten', { ms: 15000, onclick: () => location.reload() });
  });
}
