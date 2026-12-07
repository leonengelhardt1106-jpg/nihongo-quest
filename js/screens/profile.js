// Profil: Level, Statistik, Erfolge, Einstellungen, Sync, Backup
import { KANA } from '../data/kana.js';
import { LESSONS } from '../data/course.js';
import * as S from '../store.js';
import { sfx, speak, hasJapaneseVoice } from '../audio.js';
import { getConfig, setConfig, sync, status, onStatus, defaultOwner } from '../sync.js';
import { el, spr, bar, toast, confirmBox } from '../ui.js';
import { ACH, checkAchievements, announce } from '../achieve.js';

let unsub = null;

export function renderProfile(root, app) {
  const p = S.levelProgress();
  const items = Object.keys(S.state.items);
  const kanaSeen = items.filter(id => KANA[id]).length;
  const kanaMast = items.filter(id => KANA[id] && S.mastery(id) === 3).length;
  const words = items.filter(id => id.startsWith('w:')).length;
  const lessons = LESSONS.filter(l => S.lessonDone(l.id)).length;

  root.append(el('div.card.prof-head',
    spr('tama', 6, 'bob'),
    el('div.prof-main',
      el('input.name', { value: S.state.profile.name, maxlength: 24, 'aria-label': 'Name', onchange: e => { S.state.profile.name = e.target.value.trim() || 'Reisende/r'; S.state.profile.updatedAt = Date.now(); S.save(); } }),
      el('div.lv', `Level ${p.L}`), bar(p.pct, 'blue'),
      el('small', `${p.cur} / ${p.need} XP bis Level ${p.L + 1} · gesamt ${S.totalXp()} XP`))));

  root.append(el('div.stats',
    stat('flame', S.streak(), 'Tage Streak'), stat('coin', S.coins(), 'Münzen'),
    stat('star', `${lessons}/${LESSONS.length}`, 'Lektionen'), stat('torii', `${kanaSeen}`, `Kana geübt (${kanaMast} gemeistert)`),
    stat('check', words, 'Wörter gelernt'), stat('tama', items.filter(id => id.startsWith('s:')).length, 'Sätze gelernt')));

  // Letzte 7 Tage
  const days = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return d; });
  const max = Math.max(S.state.settings.goal, ...days.map(d => S.dayXp(S.today(d))));
  root.append(el('h3.tbl-title', 'Letzte 7 Tage'), el('div.week', days.map(d => {
    const xp = S.dayXp(S.today(d));
    return el('div.wday', el('div.wbar-box', el('div.wbar' + (xp >= S.state.settings.goal ? '.goal' : ''), { style: { height: Math.round(100 * xp / max) + '%' } })),
      el('small', ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'][d.getDay()]), el('small.xp', xp || ''));
  })));

  root.append(el('h3.tbl-title', `Erfolge (${ACH.filter(a => S.state.achievements[a.id]).length}/${ACH.length})`),
    el('div.achs', ACH.map(a => el('div.ach' + (S.state.achievements[a.id] ? '.got' : ''), spr(a.icon, 3), el('b', a.title), el('small', a.desc)))));

  // Einstellungen
  const st = S.state.settings;
  const seg = (key, opts) => el('div.seg.small', opts.map(([v, l]) => el('button' + (st[key] === v ? '.on' : ''), { onclick: () => { S.setSetting(key, v); sfx('click'); app.refresh(true); } }, l)));
  root.append(el('h3.tbl-title', 'Einstellungen'), el('div.card.settings',
    setRow('Romaji (Lautschrift)', seg('romaji', [['auto', 'Auto'], ['on', 'An'], ['off', 'Aus']]), 'Auto: in den ersten Abschnitten sichtbar, später aus.'),
    setRow('Tastatur', seg('kbd', [['jp', 'Japanisch'], ['romaji', 'Romaji']]), 'Romaji: ohne japanische Tastatur lernen – du tippst z. B. „kakkoii“ statt かっこいい. Aufgaben, bei denen es um die Schreibweise geht, werden dann zur Auswahl. Romaji werden aber immer akzeptiert.'),
    setRow('Tagesziel', seg('goal', [[10, '10'], [20, '20'], [30, '30'], [50, '50 XP']])),
    setRow('Soundeffekte', seg('sound', [[true, 'An'], [false, 'Aus']])),
    setRow('Pixel-Umrandung', seg('outline', [[true, 'An'], [false, 'Aus']]), 'Dünne schwarze Kontur um alle Figuren.'),
    setRow('Musik', seg('music', [[false, 'Aus'], ['low', 'Leise'], [true, 'An']]), 'Eigene Chiptune-Stücke in japanischen Tonleitern + gemeinfreie Lieder (Sakura Sakura, Kōjō no Tsuki). Jede Gegend klingt anders; in Lektionen leiser, beim Vorlesen wird sie gedämpft.'),
    setRow('Sprechtempo', el('div.row', seg('rate', [[0.6, 'Langsam'], [0.85, 'Normal'], [1, 'Schnell']]),
      el('button.btn.ghost.small', { onclick: () => speak('こんにちは。にほんごを べんきょう しましょう。') }, 'Test')),
    hasJapaneseVoice() ? null : '⚠️ Keine japanische Stimme gefunden. iPad: Einstellungen → Bedienungshilfen → Gesprochene Inhalte → Stimmen → Japanisch → z. B. „Kyoko“ laden.')));

  root.append(el('h3.tbl-title', 'Geräte-Sync'), syncCard(app));

  // Backup
  const file = el('input', { type: 'file', accept: 'application/json,.json', style: { display: 'none' }, onchange: e => importFile(e.target.files[0], app) });
  root.append(el('h3.tbl-title', 'Backup'), el('div.card.settings',
    el('p.small', 'Sicherheitskopie deines Spielstands als Datei – zusätzlich zum Sync.'),
    el('div.row', el('button.btn.blue.small', { onclick: exportFile }, 'Exportieren'), el('button.btn.ghost.small', { onclick: () => file.click() }, 'Importieren'), file),
    el('div.row', el('button.btn.red.small', { onclick: () => resetAll(app) }, 'Alles zurücksetzen'))));
  root.append(el('h3.tbl-title', 'Quellen & Lizenzen'), el('div.card.settings.credits',
    el('p.small', 'Strichfolgen der Kana & Kanji: KanjiVG von Ulrich Apel (kanjivg.tagaini.net), Lizenz CC BY-SA 3.0 – für die App in Punktlisten umgewandelt.'),
    el('p.small', 'Karte: Natural Earth (gemeinfrei) · Schrift: DotGothic16 (SIL Open Font License) · Musik & Sounds: live erzeugt.')));
  root.append(el('p.small.center.ver', 'Nihongo Quest · がんばって！'));
}

const stat = (icon, val, label) => el('div.stat', spr(icon, 3), el('b', String(val)), el('small', label));
const setRow = (label, control, note) => el('div.set-row', el('div.set-label', el('b', label), note && el('small', note)), control);

function syncCard(app) {
  unsub?.();
  const cfg = getConfig();
  const line = el('p.sync-status');
  const show = s => {
    const t = { off: 'Nicht verbunden', idle: 'Verbunden', busy: '⏳ Synchronisiere …', ok: '✅ Synchron', offline: '📴 Offline', error: '❌ ' + s.msg }[s.state] || '';
    const last = getConfig()?.last;
    line.textContent = t + (last && s.state !== 'error' ? ` · zuletzt ${new Date(last).toLocaleString('de-DE', { dateStyle: 'short', timeStyle: 'short' })}` : '');
    line.className = 'sync-status ' + s.state;
  };
  show(status);
  unsub = onStatus(show);
  if (cfg?.token) {
    return el('div.card.settings', el('p.small', `Repo: ${cfg.owner}/${cfg.repo} (privat). Dein Fortschritt wird automatisch beim Öffnen, nach jeder Lektion und beim Schließen abgeglichen.`), line,
      el('div.row',
        el('button.btn.blue.small', { onclick: () => sync() }, 'Jetzt synchronisieren'),
        el('button.btn.ghost.small', { onclick: async () => { if (await confirmBox('Sync auf diesem Gerät trennen? Der Spielstand bleibt erhalten.', 'Trennen')) { setConfig(null); app.refresh(true); } } }, 'Trennen')));
  }
  const owner = el('input.txt', { value: defaultOwner(), placeholder: 'GitHub-Name', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false' });
  const repo = el('input.txt', { value: 'nihongo-save', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false' });
  const token = el('input.txt', { type: 'password', placeholder: 'github_pat_…', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false' });
  return el('div.card.settings',
    el('p.small', 'Ein Spielstand auf allen Geräten: Er wird in einem PRIVATEN GitHub-Repo gespeichert. Der Token bleibt nur auf diesem Gerät.'),
    el('details', el('summary', 'Anleitung (einmalig, ca. 3 Minuten)'), el('ol.small',
      el('li', 'github.com → „New repository“ → Name: nihongo-save → Private → Create.'),
      el('li', 'Profilbild → Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token.'),
      el('li', 'Repository access: „Only select repositories“ → nihongo-save.'),
      el('li', 'Permissions → Repository permissions → Contents: „Read and write“.'),
      el('li', 'Ablaufdatum wählen (z. B. 1 Jahr), Token erzeugen, kopieren und hier einfügen.'),
      el('li', 'Auf jedem Gerät (iPad, iPhone …) einmal denselben Token eintragen.'))),
    el('label.fld', el('small', 'GitHub-Name'), owner),
    el('label.fld', el('small', 'Privates Repo'), repo),
    el('label.fld', el('small', 'Token'), token),
    line,
    el('button.btn.green.wide', { onclick: async () => {
      if (!owner.value.trim() || !token.value.trim()) { toast('Bitte Name und Token eintragen.'); return; }
      setConfig({ owner: owner.value.trim(), repo: repo.value.trim() || 'nihongo-save', token: token.value.trim() });
      if (await sync()) { toast('Sync eingerichtet! 🎉'); announce(checkAchievements({ sync: true })); S.save(); app.refresh(true); }
      else { const msg = status.msg; setConfig(null); show({ state: 'error', msg }); }
    } }, 'Verbinden'));
}

async function exportFile() {
  const name = `nihongo-quest-backup-${S.today()}.json`;
  const blob = new Blob([JSON.stringify(S.state)], { type: 'application/json' });
  const f = new File([blob], name, { type: 'application/json' });
  try {
    if (navigator.canShare?.({ files: [f] })) { await navigator.share({ files: [f], title: 'Nihongo Quest Backup' }); return; }
  } catch (e) { if (e.name === 'AbortError') return; }
  const a = el('a', { href: URL.createObjectURL(blob), download: name });
  document.body.append(a); a.click(); a.remove();
}

async function importFile(f, app) {
  if (!f) return;
  try {
    const data = JSON.parse(await f.text());
    if (!data || !data.counters || !data.lessons) throw new Error('Keine Backup-Datei');
    if (!(await confirmBox('Backup mit dem aktuellen Spielstand zusammenführen? (Es geht nichts verloren.)', 'Zusammenführen'))) return;
    S.replaceState(S.merge(S.state, data));
    toast('Backup geladen ✅'); app.refresh(true);
  } catch (e) { toast('Import fehlgeschlagen: ' + e.message); }
}

async function resetAll(app) {
  if (!(await confirmBox('Wirklich ALLES zurücksetzen? Level, XP, Münzen und Fortschritt gehen auf diesem Gerät verloren.', 'Ja, zurücksetzen'))) return;
  if (!(await confirmBox('Ganz sicher? Das kann nicht rückgängig gemacht werden (außer mit Backup/Sync).', 'Endgültig löschen'))) return;
  S.resetAll(); app.refresh();
}
