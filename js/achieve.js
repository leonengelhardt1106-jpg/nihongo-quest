// Erfolge
import * as S from './store.js';
import { LESSONS } from './data/course.js';
import { KANA } from './data/kana.js';
import { sfx } from './audio.js';
import { el, spr, toast } from './ui.js';

export const ACH = [
  { id: 'first', icon: 'star', title: 'Erster Schritt', desc: 'Erste Lektion abgeschlossen' },
  { id: 'perfect', icon: 'star', title: 'Fehlerlos', desc: 'Eine Lektion ohne einen Fehler' },
  { id: 'gate', icon: 'torii', title: 'Torwächter', desc: 'Ersten Kapiteltest bestanden' },
  { id: 'hira', icon: 'torii', title: 'Hiragana-Held', desc: 'Alle Hiragana-Etappen in Chiba geschafft' },
  { id: 'kata', icon: 'torii', title: 'Katakana-Kenner', desc: 'Alle Katakana-Etappen in Tokio geschafft' },
  { id: 'tokyo', icon: 'tower', title: 'Tokio-Tourist', desc: 'Begrüßen, Vorstellen, Zahlen & Restaurant gemeistert' },
  { id: 'kanagawa', icon: 'wave', title: 'Kanagawa-Wanderer', desc: 'Bahn, Wege, Uhrzeit & Sehenswürdigkeiten gemeistert' },
  { id: 'culture', icon: 'fuji', title: 'Japan-Kenner', desc: '3 Kultur-Etappen abgeschlossen' },
  { id: 'goal', icon: 'coin', title: 'Pflichtbewusst', desc: 'Tagesziel erreicht' },
  { id: 'streak3', icon: 'flame', title: 'Funke', desc: '3 Tage in Folge gelernt' },
  { id: 'streak7', icon: 'flame', title: 'Lagerfeuer', desc: '7 Tage in Folge gelernt' },
  { id: 'streak30', icon: 'flame', title: 'Fuji-Vulkan', desc: '30 Tage in Folge gelernt' },
  { id: 'lv5', icon: 'sword', title: 'Abenteurer', desc: 'Level 5 erreicht' },
  { id: 'lv10', icon: 'sword', title: 'Samurai', desc: 'Level 10 erreicht' },
  { id: 'kana50', icon: 'star', title: 'Kana-Sammler', desc: '50 Kana gemeistert' },
  { id: 'dojoS', icon: 'star', title: 'Sensei-Blick', desc: 'Rang S im Kana-Dojo' },
  { id: 'sync', icon: 'tama', title: 'Verbunden', desc: 'Geräte-Sync eingerichtet' },
];

// Lektionen mit ID-Präfix (s1 = Hiragana, s2 = Katakana, s3 = Tokio-Grundlagen, p14 = Kanagawa)
const sectionDone = pre => { const ls = LESSONS.filter(l => l.id.startsWith(pre + 'c')); return ls.length > 0 && ls.every(l => S.lessonDone(l.id)); };

// extra: { perfect, dojoS, sync }
export function checkAchievements(extra = {}) {
  const st = S.streak(), lv = S.level();
  const anyTest = Object.keys(S.state.lessons).some(id => id.endsWith('t') && S.state.lessons[id].done);
  const mastered = Object.keys(S.state.items).filter(id => KANA[id] && S.mastery(id) === 3).length;
  const cond = {
    first: Object.values(S.state.lessons).some(l => l.done),
    perfect: !!extra.perfect, gate: anyTest, hira: sectionDone('s1'), kata: sectionDone('s2'), tokyo: sectionDone('s3'), kanagawa: sectionDone('p14'),
    culture: LESSONS.filter(l => l.type === 'culture' && S.lessonDone(l.id)).length >= 3,
    goal: S.goalReachedToday(), streak3: st >= 3, streak7: st >= 7, streak30: st >= 30,
    lv5: lv >= 5, lv10: lv >= 10, kana50: mastered >= 50, dojoS: !!extra.dojoS, sync: !!extra.sync,
  };
  const fresh = ACH.filter(a => cond[a.id] && S.unlock(a.id));
  return fresh;
}

export function announce(list) {
  list.forEach((a, n) => setTimeout(() => {
    sfx('achievement');
    toast(el('div.ach-toast', spr(a.icon, 3), el('div', el('b', 'Erfolg: ' + a.title), el('small', a.desc))), { ms: 3500, kind: 'gold' });
  }, 600 + n * 900));
}
