// Lernpfad: Reise durch die Präfekturen – von unten (Chiba/Narita) nach oben (Hokkaidō + Endboss)
import { KANA } from '../data/kana.js';
import { SECTIONS, LESSONS } from '../data/course.js';
import { PREFS } from '../data/prefs.js';
import * as S from '../store.js';
import { sfx } from '../audio.js';
import { el, spr, modal, bar } from '../ui.js';
import { startLesson, startReview, currentIndex, dueItems } from './lesson.js';
import { PREF, regionOf, prefShape, openMap } from './map.js';
import { sceneBg } from './scene.js';

const OFFSETS = [0, 70, 110, 70, 0, -70, -110, -70];
const TYPE_INFO = {
  kana: ['Neue Zeichen', 'Lerne neue Zeichen mit Merkhilfen, Hören, Tippen und ersten Wörtern.'],
  mix: ['Wörter & Wiederholung', 'Neue Wörter aus dem Reisealltag + Wiederholung deiner schwächsten Zeichen.'],
  words: ['Wörter & Sätze', 'Neue Wörter und Sätze für deine Reise – mit Hören, Satzbau und Tippen.'],
  vocab: ['Vokabel-Check', '10–15 Wörter, die du zuletzt gelernt hast – zufällig abgefragt. Mind. 70 % zum Bestehen. So bleiben die Wörter wirklich hängen.'],
  test: ['Etappentest', 'Zeig, was du kannst: mind. 70 % zum Bestehen. Danach ist die Etappe geschafft.'],
  kanji: ['Kanji', 'Neue Kanji: Bedeutung, On-/Kun-Lesung, Strichfolge nachfahren, Beispielwörter – und am Ende frei schreiben.'],
  exam: ['Große Prüfung', '30 gemischte Aufgaben aus allem bisher Gelernten. Mind. 70 % zum Bestehen.'],
  culture: ['Kultur & Geschichte', 'Lerne die Präfektur kennen: Geschichte, Sehenswürdigkeiten und Kurioses – mit Quiz.'],
};
const DECO = { sakura: ['tree', 'tree', 'lantern'], neon: ['lantern', 'lantern', 'tree'], tokyo: ['tower', 'lantern', 'tree'], wave: ['wave', 'tree', 'lantern'], fuji: ['fuji', 'tree', 'lantern'], temple: ['torii', 'lantern', 'tree'], beach: ['wave', 'tree', 'star'] };
const SEC = Object.fromEntries(SECTIONS.map(s => [s.pref, s]));

const secDone = sec => sec.chapters.every(c => c.lessons.every(l => S.lessonDone(l.id)));

export function renderPath(root, app) {
  const cur = currentIndex();
  const allDone = LESSONS.every(l => S.lessonDone(l.id));
  const curSec = LESSONS[cur].section;
  const statusOf = code => {
    const s = SEC[code];
    if (!s) return 'later';
    if (secDone(s) && (s !== curSec || allDone)) return 'done';
    return s === curSec ? 'current' : 'ready';
  };
  const info = code => {
    const s = SEC[code], st = statusOf(code);
    const go = s && (() => document.getElementById('sec-' + s.id)?.scrollIntoView({ behavior: 'smooth', block: 'center' }));
    return st === 'later' ? { text: 'Noch nicht erreicht – diese Präfektur kommt in einem späteren Update.' }
      : st === 'done' ? { text: 'Geschafft! Hier kannst du jederzeit wiederholen.', go }
      : st === 'current' ? { text: 'Du bist gerade hier. Weiter so!', go }
      : { text: 'Bereit – schalte vorher die Präfekturen davor frei.', go };
  };
  const showMap = () => openMap({ statusOf, info, curCode: curSec.pref });

  // Landschaft im Hintergrund – wechselt mit der Präfektur, die gerade im Blick ist
  root.classList.add('path-page');
  const bg = sceneBg();
  root.append(bg.el);
  bg.el.style.top = (document.getElementById('top')?.offsetHeight || 0) + 'px';
  bg.el.style.bottom = (document.getElementById('tabs')?.offsetHeight || 0) + 'px';
  bg.set(curSec.theme);
  watchScene(bg);

  // Leiste oben (bleibt beim Scrollen sichtbar)
  const g = S.state.settings.goal, d = S.dayXp(), due = dueItems().length;
  root.append(el('div.path-bar',
    el('div.pb-goal', spr(S.goalReachedToday() ? 'star' : 'tama', 2), el('div', el('small', S.goalReachedToday() ? 'Tagesziel ✓ おつかれさま！' : `${greeting()} · ${Math.min(d, g)}/${g} XP`), bar(d / g, 'gold'))),
    el('button.btn.small.blue', { onclick: showMap }, '🗺 Karte'),
    due > 0 && el('button.btn.small.green', { onclick: () => { sfx('click'); startReview(() => app.refresh()); } }, `↻ ${due}`)));

  // Blöcke in Reihenfolge der Reise (unten → oben) sammeln, dann umgekehrt anhängen
  const blocks = [];
  let n = 0, curNode = null, lastRegion = null;
  blocks.push(el('div.trip-start', { 'data-theme': 'sakura' }, spr('plane', 3), el('div', el('b', 'Start: 成田空港 Narita'), el('small', 'Hier landet dein Flug – deine Reise führt nach oben bis Hokkaidō.'))));
  for (const p of PREFS) {
    const { n: num, region } = PREF[p.code];
    if (region !== lastRegion) { blocks.push(regionDivider(region, lastRegion === null)); lastRegion = region; }
    const sec = SEC[p.code];
    if (!sec) { blocks.push(lockedPref(p, num)); continue; }
    const secLessons = sec.chapters.flatMap(c => c.lessons);
    const doneCount = secLessons.filter(l => S.lessonDone(l.id)).length;
    const st = statusOf(p.code);
    blocks.push(el('div.sec-banner.theme-' + sec.theme + '.st-' + st, { id: 'sec-' + sec.id, onclick: showMap, 'data-theme': sec.theme },
      scenery(sec.theme),
      el('div.sec-shape', prefShape(p.code, st === 'later' ? 'ready' : st, 2)),
      el('div.sec-num', `Kapitel ${num} · ${regionOf(region).de}`),
      el('div.sec-jp.jp', sec.jp),
      el('h2', sec.title), el('p', sec.subtitle),
      el('div.sec-prog', bar(doneCount / secLessons.length), el('small', `${doneCount} / ${secLessons.length}`))));
    sec.chapters.forEach((ch, ci) => {
      const chDone = ch.lessons.every(l => S.lessonDone(l.id));
      blocks.push(el('div.chap-head' + (ch.culture ? '.culture' : ''), { 'data-theme': sec.theme }, el('span.chap-n', ch.culture ? '📜' : `Etappe ${ci + 1}`), el('b', ch.title), el('span.jp.chap-jp', ch.jp), chDone && spr('check', 3)));
      const rows = [];
      ch.lessons.forEach(l => {
        const done = S.lessonDone(l.id), open = l.index <= cur, isCur = l.index === cur && !allDone;
        const state = done ? 'done' : isCur ? 'current' : open ? 'open' : 'locked';
        const face = !open ? spr('lock', 4)
          : l.type === 'test' ? spr('torii', 3)
          : l.type === 'mix' ? spr('star', 4)
          : l.type === 'culture' ? spr('fuji', 3)
          : l.type === 'vocab' ? el('span.jp.node-ch', '単')
          : l.type === 'exam' ? el('span.jp.node-ch', '試')
          : el('span.jp.node-ch', glyph(l));
        const perfect = done && S.state.lessons[l.id]?.best === 100;
        const btn = el(`button.node.${state}.t-${l.type}`, { onclick: () => popup(l, state, app, num), 'aria-label': l.title }, face);
        const off = OFFSETS[n % OFFSETS.length];
        const row = el('div.node-row', { style: { transform: `translateX(${off}px)` } },
          isCur && el('div.start-bubble', 'START'), isCur && el('div.node-glow'), btn, perfect && el('span.crown', spr('star', 2)),
          n % 3 === 1 && el('span.deco', { style: { marginLeft: `${(off >= 0 ? -190 : 130) - off}px` } }, spr(DECO[sec.theme][n % 9 === 1 ? 0 : n % 9 === 4 ? 1 : 2], 4)));
        if (isCur) curNode = row;
        rows.push(row);
        n++;
      });
      if (!ch.culture && chDone) rows.push(el('div.boss-row.ready', spr('star', 2), el('small', 'Etappe geschafft!')));
      blocks.push(el('div.track.theme-' + sec.theme, { 'data-theme': sec.theme }, rows.reverse()));
    });
  }
  blocks.push(endBoss());
  root.append(...blocks.reverse());

  if (!app.pathScrolled) {
    app.pathScrolled = true;
    requestAnimationFrame(() => (curNode || root.lastElementChild)?.scrollIntoView({ block: 'center' }));
  }
}

// Beim Scrollen die passende Landschaft einblenden (über die Mitte des sichtbaren Bereichs)
let sceneRef = null, sceneBound = false, sceneTick = false;
function watchScene(bg) {
  sceneRef = bg;
  const main = document.getElementById('main');
  if (sceneBound || !main) return;
  sceneBound = true;
  main.addEventListener('scroll', () => {
    if (sceneTick) return;
    sceneTick = true;
    requestAnimationFrame(() => {
      sceneTick = false;
      if (!sceneRef?.el.isConnected) return;
      const r = main.getBoundingClientRect();
      for (const f of [0.5, 0.4, 0.62, 0.3, 0.75]) {
        const t = document.elementFromPoint(r.left + r.width / 2, r.top + r.height * f)?.closest('[data-theme]');
        if (t) { sceneRef.set(t.dataset.theme); break; }
      }
    });
  }, { passive: true });
}

const glyph = l => l.type === 'kana' ? KANA[l.new[0]].char : l.type === 'kanji' ? l.kanji[0] : (l.words?.[0]?.[3] || l.words?.[0]?.[0] || '★')[0];

function regionDivider(id, first) {
  const r = regionOf(id);
  return el('div.region-div', el('span.jp', r.jp), el('b', first ? `Region ${r.de}` : `Neue Region: ${r.de}`));
}
function lockedPref(p, num) {
  return el('div.pref-lock', { 'data-theme': 'night' }, prefShape(p.code, 'later', 1),
    el('div', el('small', `Kapitel ${num}`), el('b', el('span.jp', p.jp), ' ' + p.de)), spr('lock', 3));
}
function endBoss() {
  return el('div.endboss', { 'data-theme': 'boss' },
    el('div.eb-glow'), spr('kappa', 6, 'bob'),
    el('div.eb-tag', '最終試験 · ENDBOSS'),
    el('h2', 'JLPT N1 – Die letzte Prüfung'),
    el('p', 'Ganz oben im Norden wartet die ultimative Prüfung: über 2.000 Kanji, Zeitungsjapanisch und Hörverstehen in Lichtgeschwindigkeit.'),
    el('small', 'Jede Lektion bringt dich ein Stück näher. 🔒'));
}

function scenery(theme) {
  const box = el('div.scenery');
  if (theme === 'sakura') { box.append(spr('fuji', 5), spr('tree', 4, 'bloom-p'), spr('tree', 3, 'bloom-p')); for (let i = 0; i < 7; i++) box.append(el('i.petal', { style: { left: (8 + i * 13) + '%', animationDelay: (i * 0.9) + 's', animationDuration: (5 + (i % 3)) + 's' } })); }
  if (theme === 'neon') box.append(spr('lantern', 4, 'bloom-w'), spr('lantern', 4, 'bloom-w'), spr('lantern', 4, 'bloom-w'));
  if (theme === 'tokyo') box.append(spr('tower', 5, 'bloom-r'), spr('lantern', 4, 'bloom-w'), spr('fuji', 3));
  if (theme === 'wave') box.append(spr('fuji', 4), spr('wave', 4, 'bloom-c'), spr('wave', 3, 'bloom-c'));
  if (theme === 'fuji') box.append(spr('fuji', 5), spr('tree', 3), spr('tree', 3));
  if (theme === 'temple') box.append(spr('torii', 5, 'bloom-r'), spr('lantern', 4, 'bloom-w'), spr('tree', 3, 'bloom-r'));
  if (theme === 'beach') box.append(spr('wave', 4, 'bloom-c'), spr('tree', 4), spr('star', 3, 'bloom-w'));
  return box;
}

function greeting() {
  const h = new Date().getHours();
  return h < 11 ? 'おはよう！' : h < 18 ? 'こんにちは！' : 'こんばんは！';
}

function popup(l, state, app, num) {
  sfx('click');
  const [kind, desc] = TYPE_INFO[l.type];
  const best = S.state.lessons[l.id]?.best;
  const pos = l.chapter.lessons.indexOf(l) + 1;
  let close;
  const go = () => { close(); startLesson(l, () => app.refresh()); };
  const chips = l.new ? l.new.map(id => KANA[id].char) : l.type === 'kanji' ? [...l.kanji] : (l.words || []).map(w => w[0]);
  const body = el('div.lesson-pop.theme-' + l.section.theme,
    el('small', `Kapitel ${num} · ${l.section.jp} · ${l.chapter.title} · Feld ${pos}/${l.chapter.lessons.length}`),
    el('h2', l.title),
    el('div.tag', kind),
    el('p', desc),
    chips.length > 0 && el('div.chips', chips.slice(0, 16).map(c => el('span.chip.jp', c)), chips.length > 16 && el('span.chip', `+${chips.length - 16}`)),
    best != null && el('p.small', `Bestes Ergebnis: ${best} %`),
    state === 'locked'
      ? el('p.locked-note', '🔒 Schließe zuerst die Felder darunter ab.')
      : el('button.btn.wide.' + (state === 'done' ? 'blue' : 'green'), { onclick: go }, state === 'done' ? 'Wiederholen (+XP)' : 'Los!'));
  close = modal(body, { sheet: true });
}
