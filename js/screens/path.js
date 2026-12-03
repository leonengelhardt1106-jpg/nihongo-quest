// Lernpfad: Karte mit Abschnitten, Kapiteln und Feldern
import { KANA } from '../data/kana.js';
import { SECTIONS, UPCOMING, LESSONS } from '../data/course.js';
import * as S from '../store.js';
import { sfx } from '../audio.js';
import { el, spr, modal, bar } from '../ui.js';
import { startLesson, startReview, currentIndex, dueItems } from './lesson.js';

const OFFSETS = [0, 70, 110, 70, 0, -70, -110, -70];
const TYPE_INFO = {
  kana: ['Neue Zeichen', 'Lerne neue Zeichen mit Merkhilfen, Hören, Tippen und ersten Wörtern.'],
  mix: ['Wörter & Wiederholung', 'Neue Wörter aus dem Reisealltag + Wiederholung deiner schwächsten Zeichen.'],
  test: ['Kapiteltest', 'Zeig, was du kannst: mind. 70 % zum Bestehen. Danach ist der Arena-Boss des Kapitels bereit.'],
};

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

  let n = 0, curNode = null;
  for (const sec of SECTIONS) {
    const secLessons = sec.chapters.flatMap(c => c.lessons);
    const doneCount = secLessons.filter(l => S.lessonDone(l.id)).length;
    root.append(el('div.sec-banner.theme-' + sec.theme,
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
          : el('span.jp.node-ch', KANA[l.new[0]].char);
        const btn = el(`button.node.${state}.t-${l.type}`, { onclick: () => popup(l, state, app), 'aria-label': l.title }, face);
        const row = el('div.node-row', { style: { transform: `translateX(${OFFSETS[n % OFFSETS.length]}px)` } },
          isCur && el('div.start-bubble', done ? 'Nochmal' : 'START'), btn);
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
  root.append(el('p.path-end', 'Weitere Abschnitte (Tokio, Kyoto, Osaka …) werden in den nächsten Phasen freigeschaltet.'));

  if (curNode && !app.pathScrolled) {
    app.pathScrolled = true;
    requestAnimationFrame(() => curNode.scrollIntoView({ block: 'center' }));
  }
}

function greeting() {
  const h = new Date().getHours();
  return h < 11 ? 'おはよう！ Guten Morgen!' : h < 18 ? 'こんにちは！ Bereit für Japan?' : 'こんばんは！ Noch eine Lektion?';
}

function popup(l, state, app) {
  sfx('click');
  const [kind, desc] = TYPE_INFO[l.type];
  const best = S.state.lessons[l.id]?.best;
  const pos = l.chapter.lessons.indexOf(l) + 1;
  let close;
  const go = () => { close(); startLesson(l, () => app.refresh()); };
  const body = el('div.lesson-pop.theme-' + l.section.theme,
    el('small', `${l.section.jp} · ${l.chapter.title} · Feld ${pos}/${l.chapter.lessons.length}`),
    el('h2', l.title),
    el('div.tag', kind),
    el('p', desc),
    l.new && el('div.chips', l.new.slice(0, 16).map(id => el('span.chip.jp', KANA[id].char)), l.new.length > 16 && el('span.chip', `+${l.new.length - 16}`)),
    best != null && el('p.small', `Bestes Ergebnis: ${best} %`),
    state === 'locked'
      ? el('p.locked-note', '🔒 Schließe zuerst die vorherigen Felder ab.')
      : el('button.btn.wide.' + (state === 'done' ? 'blue' : 'green'), { onclick: go }, state === 'done' ? 'Wiederholen (+XP)' : 'Los!'));
  close = modal(body, { sheet: true });
}
