// Platzhalter für Arena (Phase 4) und Kanji-Dojo (Phase 3)
import { SECTIONS } from '../data/course.js';
import * as S from '../store.js';
import { el, spr } from '../ui.js';

export function renderArena(root) {
  const L = S.level();
  const chapters = SECTIONS.flatMap(s => s.chapters.map(c => ({ ...c, label: `${s.jp} · ${c.title}` })));
  root.append(el('h1.screen-title', '闘技場 Arena'),
    el('div.card.teaser.theme-arena', spr('kappa', 8, 'bob'),
      el('h2', 'Die Yōkai warten …'),
      el('p', 'Hier kämpfst du bald mit deinem Japanisch gegen Kappa, Tengu, Oni, Kitsune und andere Gestalten aus japanischen Sagen. Richtige Antworten = Angriffe, Fehler kosten HP.'),
      el('p.small', 'Kommt in Phase 4: Waffen, Tränke, Shop, Bosse pro Kapitel.')),
    el('div.stats',
      el('div.stat', spr('sword', 3), el('b', 'Lv ' + L), el('small', 'Spieler-Level')),
      el('div.stat', spr('heart', 4), el('b', String(40 + L * 10)), el('small', 'Max. HP')),
      el('div.stat', spr('coin', 3), el('b', String(S.coins())), el('small', 'Münzen für den Shop'))),
    el('h3.tbl-title', 'Kapitel-Bosse'),
    el('div.boss-list', chapters.map(c => {
      const ok = c.lessons.every(l => S.lessonDone(l.id));
      return el('div.boss' + (ok ? '.ready' : ''), spr(ok ? 'kappa' : 'lock', 3), el('b.jp', c.label), el('small', ok ? 'Bereit (Phase 4)' : 'Kapiteltest bestehen'));
    })));
}

export function renderKanji(root) {
  const preview = [['日', 'Tag, Sonne', 'にち / ひ'], ['本', 'Buch, Ursprung', 'ほん'], ['人', 'Mensch', 'じん / ひと'], ['山', 'Berg', 'さん / やま'], ['川', 'Fluss', 'かわ'], ['口', 'Mund, Eingang', 'くち']];
  root.append(el('h1.screen-title', '漢字 Kanji-Dojo'),
    el('div.card.teaser',
      el('div.kanji-big.jp', '漢'),
      el('h2', 'Kommt in Phase 3'),
      el('p', 'Alle Kanji für JLPT N5 und N4 (~250) mit Bedeutung, Lesungen, Beispielwörtern, Tests – und Zeichnen mit Finger oder Apple Pencil.')),
    el('h3.tbl-title', 'Vorgeschmack'),
    el('div.kpreview', preview.map(([k, de, yomi]) => el('div.kp', el('span.jp', k), el('b', de), el('small.jp', yomi)))));
}
