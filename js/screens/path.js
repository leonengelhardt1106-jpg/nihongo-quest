// Lernpfad: Reisekarte + Abschnitte → Kapitel → Felder
import { KANA } from '../data/kana.js';
import { SECTIONS, UPCOMING, LESSONS } from '../data/course.js';
import { MAP, STOPS } from '../data/japan.js';
import * as S from '../store.js';
import { sfx } from '../audio.js';
import { el, spr, modal, bar } from '../ui.js';
import { startLesson, startReview, currentIndex, dueItems } from './lesson.js';

const OFFSETS = [0, 70, 110, 70, 0, -70, -110, -70];
const TYPE_INFO = {
  kana: ['Neue Zeichen', 'Lerne neue Zeichen mit Merkhilfen, Hören, Tippen und ersten Wörtern.'],
  mix: ['Wörter & Wiederholung', 'Neue Wörter aus dem Reisealltag + Wiederholung deiner schwächsten Zeichen.'],
  words: ['Wörter & Sätze', 'Neue Wörter und Sätze für deine Reise – mit Hören, Satzbau und Tippen.'],
  test: ['Kapiteltest', 'Zeig, was du kannst: mind. 70 % zum Bestehen. Danach ist der Arena-Boss des Kapitels bereit.'],
};
const DECO = { sakura: ['tree', 'tree', 'lantern'], neon: ['lantern', 'lantern', 'tree'], tokyo: ['tower', 'lantern', 'tree'] };

const secDone = sec => sec.chapters.every(c => c.lessons.every(l => S.lessonDone(l.id)));

export function renderPath(root, app) {
  const cur = currentIndex();
  const allDone = LESSONS.every(l => S.lessonDone(l.id));
  const g = S.state.settings.goal, d = S.dayXp(), due = dueItems().length;

  root.append(el('div.daily',
    el('div.daily-tama', spr('tama', 4, 'bob')),
    el('div.daily-info',
      el('b', S.goalReachedToday() ? 'Tagesziel geschafft! おつかれさま！' : greeting()),
      el('small', `Tagesziel: ${Math.min(d, g)} / ${g} XP`), bar(d / g, 'gold')),
    due > 0 && el('button.btn.blue.small', { onclick: () => { sfx('click'); startReview(() => app.refresh()); } }, `Wiederholen (${due})`)));

  root.append(mapCard(LESSONS[cur].section.id, allDone));

  let n = 0, curNode = null;
  for (const sec of SECTIONS) {
    const secLessons = sec.chapters.flatMap(c => c.lessons);
    const doneCount = secLessons.filter(l => S.lessonDone(l.id)).length;
    root.append(el('div.sec-banner.theme-' + sec.theme, { id: 'sec-' + sec.id },
      scenery(sec.theme),
      el('div.sec-num', 'Abschnitt ' + sec.num),
      el('div.sec-jp.jp', sec.jp),
      el('h2', sec.title), el('p', sec.subtitle),
      el('div.sec-prog', bar(doneCount / secLessons.length), el('small', `${doneCount} / ${secLessons.length}`))));
    sec.chapters.forEach((ch, ci) => {
      const chDone = ch.lessons.every(l => S.lessonDone(l.id));
      root.append(el('div.chap-head', el('span.chap-n', `Kapitel ${ci + 1}`), el('b', ch.title), el('span.jp.chap-jp', ch.jp), chDone && spr('check', 3)));
      const track = el('div.track.theme-' + sec.theme);
      ch.lessons.forEach(l => {
        const done = S.lessonDone(l.id), open = l.index <= cur, isCur = l.index === cur && !allDone;
        const state = done ? 'done' : isCur ? 'current' : open ? 'open' : 'locked';
        const face = !open ? spr('lock', 4)
          : l.type === 'test' ? spr('torii', 3)
          : l.type === 'mix' ? spr('star', 4)
          : el('span.jp.node-ch', glyph(l));
        const perfect = done && S.state.lessons[l.id]?.best === 100;
        const btn = el(`button.node.${state}.t-${l.type}`, { onclick: () => popup(l, state, app), 'aria-label': l.title }, face);
        const off = OFFSETS[n % OFFSETS.length];
        const row = el('div.node-row', { style: { transform: `translateX(${off}px)` } },
          isCur && el('div.start-bubble', 'START'), btn, perfect && el('span.crown', spr('star', 2)),
          n % 3 === 1 && el('span.deco', { style: { marginLeft: `${(off >= 0 ? -190 : 130) - off}px` } }, spr(DECO[sec.theme][n % 9 === 1 ? 0 : n % 9 === 4 ? 1 : 2], 4)));
        if (isCur) curNode = row;
        track.append(row);
        n++;
      });
      track.append(el('div.boss-row' + (chDone ? '.ready' : ''), spr('kappa', 3), el('small', chDone ? 'Arena-Boss bereit' : 'Arena-Boss: Kapiteltest bestehen')));
      root.append(track);
    });
  }
  for (const u of UPCOMING) {
    root.append(el('div.sec-banner.locked', spr('lock', 4), el('div.sec-num', 'Abschnitt ' + u.num + ' · bald'),
      el('div.sec-jp.jp', u.jp), el('h2', u.title), el('p', u.subtitle)));
  }
  root.append(el('p.path-end', 'Weitere Abschnitte (Kyoto, Osaka …) werden in den nächsten Phasen freigeschaltet.'));

  if (curNode && !app.pathScrolled) {
    app.pathScrolled = true;
    requestAnimationFrame(() => curNode.scrollIntoView({ block: 'center' }));
  }
}

const glyph = l => l.type === 'kana' ? KANA[l.new[0]].char : (l.words[0]?.[3] || l.words[0]?.[0] || '★')[0];

function scenery(theme) {
  const box = el('div.scenery');
  if (theme === 'sakura') { box.append(spr('fuji', 5), spr('tree', 4), spr('tree', 3)); for (let i = 0; i < 7; i++) box.append(el('i.petal', { style: { left: (8 + i * 13) + '%', animationDelay: (i * 0.9) + 's', animationDuration: (5 + (i % 3)) + 's' } })); }
  if (theme === 'neon') box.append(spr('lantern', 4), spr('lantern', 4), spr('lantern', 4));
  if (theme === 'tokyo') box.append(spr('tower', 5), spr('lantern', 4), spr('fuji', 3));
  return box;
}

function greeting() {
  const h = new Date().getHours();
  return h < 11 ? 'おはよう！ Guten Morgen!' : h < 18 ? 'こんにちは！ Bereit für Japan?' : 'こんばんは！ Noch eine Lektion?';
}

// ---------- Reisekarte ----------
let landSvg = null;
function landRects() {
  if (landSvg) return landSvg;
  const H = MAP.length, W = MAP[0].length;
  const land = (x, y) => MAP[y]?.[x] === 'l';
  let r = '';
  for (let y = 0; y < H; y++) {
    let x = 0;
    while (x < W) {
      if (!land(x, y)) { x++; continue; }
      const coast = c => !land(c - 1, y) || !land(c + 1, y) || !land(c, y - 1) || !land(c, y + 1);
      const col = coast(x) ? '#a7f070' : '#38b764';
      let e = x; while (e < W && land(e, y) && (coast(e) ? '#a7f070' : '#38b764') === col) e++;
      r += `<rect x="${x}" y="${y}" width="${e - x}" height="1" fill="${col}"/>`;
      x = e;
    }
  }
  return (landSvg = r);
}
function line(a, b, col) {
  let r = '', x0 = a.x, y0 = a.y; const dx = Math.abs(b.x - x0), dy = -Math.abs(b.y - y0), sx = x0 < b.x ? 1 : -1, sy = y0 < b.y ? 1 : -1;
  let err = dx + dy, i = 0;
  for (;;) {
    if (i++ % 2 === 0) r += `<rect x="${x0}" y="${y0}" width="1" height="1" fill="${col}"/>`;
    if (x0 === b.x && y0 === b.y) break;
    const e2 = 2 * err; if (e2 >= dy) { err += dy; x0 += sx; } if (e2 <= dx) { err += dx; y0 += sy; }
  }
  return r;
}
function mapCard(curSec, allDone) {
  const W = MAP[0].length, H = MAP.length;
  const status = st => {
    const sec = SECTIONS.find(s => s.id === st.id);
    if (!sec) return UPCOMING.some(u => 's' + u.num === st.id) ? 'soon' : 'later';
    if (secDone(sec)) return 'done';
    return sec.id === curSec ? 'current' : 'open';
  };
  const COL = { done: '#ffcd75', current: '#ef7d57', open: '#f4f4f4', soon: '#94b0c2', later: '#566c86' };
  let svg = `<rect width="${W}" height="${H}" fill="#29366f"/>` + landRects();
  for (let i = 1; i < STOPS.length; i++) svg += line(STOPS[i - 1], STOPS[i], status(STOPS[i - 1]) === 'done' ? '#ffcd75' : '#566c86');
  STOPS.forEach(st => { svg += `<rect x="${st.x - 1}" y="${st.y - 1}" width="3" height="3" fill="#1a1c2c"/><rect x="${st.x - 1}" y="${st.y - 1}" width="2" height="2" fill="${COL[status(st)]}"/>`; });
  const wrap = el('div.map-wrap', { html: `<svg class="map" viewBox="0 0 ${W} ${H}" shape-rendering="crispEdges" preserveAspectRatio="xMidYMid meet">${svg}</svg>` });
  const curStop = STOPS.find(st => status(st) === 'current') || (allDone ? STOPS.find(st => st.id === SECTIONS[SECTIONS.length - 1].id) : null);
  if (curStop) wrap.append(el('div.map-me', { style: { left: (100 * (curStop.x + 0.5) / W) + '%', top: (100 * curStop.y / H) + '%' } }, spr('tama', 2, 'bob'), el('span.map-label.jp', curStop.jp)));
  const idx = STOPS.findIndex(st => st === curStop) + 1;
  return el('div.card.mapcard',
    el('div.map-head', el('b', '旅 Deine Reise durch Japan'), el('small', `Station ${idx || 1} von ${STOPS.length}`)),
    wrap,
    el('div.map-legend', STOPS.map((st, i) => {
      const s = status(st);
      return el('button.stop.' + s, { onclick: () => document.getElementById('sec-' + st.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }) },
        el('span.stop-n', String(i + 1)), el('span.jp', st.jp), el('small', st.de + (s === 'done' ? ' ✓' : s === 'soon' ? ' · bald' : s === 'later' ? ' · später' : '')));
    })));
}

function popup(l, state, app) {
  sfx('click');
  const [kind, desc] = TYPE_INFO[l.type];
  const best = S.state.lessons[l.id]?.best;
  const pos = l.chapter.lessons.indexOf(l) + 1;
  let close;
  const go = () => { close(); startLesson(l, () => app.refresh()); };
  const chips = l.new ? l.new.map(id => KANA[id].char) : (l.words || []).map(w => w[0]);
  const body = el('div.lesson-pop.theme-' + l.section.theme,
    el('small', `${l.section.jp} · ${l.chapter.title} · Feld ${pos}/${l.chapter.lessons.length}`),
    el('h2', l.title),
    el('div.tag', kind),
    el('p', desc),
    chips.length > 0 && el('div.chips', chips.slice(0, 16).map(c => el('span.chip.jp', c)), chips.length > 16 && el('span.chip', `+${chips.length - 16}`)),
    best != null && el('p.small', `Bestes Ergebnis: ${best} %`),
    state === 'locked'
      ? el('p.locked-note', '🔒 Schließe zuerst die vorherigen Felder ab.')
      : el('button.btn.wide.' + (state === 'done' ? 'blue' : 'green'), { onclick: go }, state === 'done' ? 'Wiederholen (+XP)' : 'Los!'));
  close = modal(body, { sheet: true });
}
