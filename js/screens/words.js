// Wörterbuch: alle gelernten Wörter nachschlagen, neue in Blau, Beispielsätze, Vokabeltraining
import { LESSONS } from '../data/course.js';
import * as S from '../store.js';
import { sfx } from '../audio.js';
import { el, spr, modal, clear } from '../ui.js';
import { WORDS, SENTS, isNewWord, speakBtn, sentLine, sentKanji, shuffle } from '../engine.js';
import { startVocabPractice } from './lesson.js';

const FILTERS = [['all', 'Alle'], ['new', 'Neu'], ['weak', 'Üben'], ['sure', 'Sicher'], ['soon', 'Kommend']];
let filter = 'all', query = '';
const plain = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ou/g, 'o').replace(/uu/g, 'u');
const learned = id => !!S.state.items[id];
const where = ({ index, dojo }) => { if (dojo) return 'Dojo · Extra-Wörter · aus dem Training'; const l = LESSONS[index]; return `Kapitel ${l.section.num} · ${l.section.title.split(' – ')[0]} · ${l.chapter.title}`; };

export function renderWords(root, app) {
  const all = [...WORDS.entries()].map(([id, v]) => ({ id, ...v })).filter(x => !x.dojo || learned(x.id));
  const got = all.filter(x => learned(x.id));
  const fresh = got.filter(x => isNewWord(x.id)).length;
  root.append(el('div.card.dict-head',
    el('div.dh-title', el('span.jp', '辞書'), el('b', ' Wörterbuch')),
    el('div.dh-stats', el('span', el('b', String(got.length)), ' gelernt'), el('span.nwc', el('b', String(fresh)), ' neu'), el('span', el('b', String(all.length - got.length)), ' kommen noch')),
    el('button.btn.green.wide', { disabled: got.length < 4, onclick: () => practice(app, got) }, got.length < 4 ? 'Lerne erst ein paar Wörter im Lernpfad' : `🎯 Vokabeltraining (${Math.min(15, got.length)} Wörter)`)));
  const list = el('div.dict-list');
  const search = el('input.dict-search', { type: 'search', placeholder: 'Suchen: Deutsch, Kana, Romaji, Kanji …', value: query, autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false',
    oninput: e => { query = e.target.value; draw(); } });
  const segs = el('div.seg.small.dict-filter', FILTERS.map(([v, t]) => el('button' + (filter === v ? '.on' : ''), { onclick: e => { filter = v; sfx('click'); [...segs.children].forEach(b => b.classList.toggle('on', b === e.currentTarget)); draw(); } }, t)));
  root.append(el('div.dict-tools', search, segs), list);

  function draw() {
    clear(list);
    const q = plain(query.trim());
    let rows = all.filter(x => {
      const ok = learned(x.id);
      if (filter === 'soon') { if (ok) return false; } else if (!ok) return false;
      if (filter === 'new' && !isNewWord(x.id)) return false;
      if (filter === 'weak' && !(S.mastery(x.id) <= 1 || S.weakness(x.id) > 0.45)) return false;
      if (filter === 'sure' && S.mastery(x.id) < 3) return false;
      if (!q) return true;
      const w = x.w;
      return w[0].includes(query.trim()) || (w[3] || '').includes(query.trim()) || plain(w[1]).includes(q) || plain(w[2]).includes(q);
    });
    if (!rows.length) { list.append(el('p.dict-empty', filter === 'soon' ? 'Alle Wörter bis hier gelernt – stark!' : query ? 'Nichts gefunden.' : 'Hier ist noch nichts – spiel ein paar Lektionen!')); return; }
    let last = null;
    for (const x of rows) {
      const g = where(x).split(' · ').slice(0, 2).join(' · ');
      if (!q && g !== last) { list.append(el('div.dict-group', g)); last = g; }
      list.append(row(x));
    }
  }
  draw();
}

function pips(id) {
  const m = S.mastery(id);
  return el('span.pips', { title: ['neu', 'gesehen', 'gut', 'sicher'][m] }, [1, 2, 3].map(k => el('i' + (k <= m ? '.on' : ''))));
}
function row(x) {
  const w = x.w, ok = learned(x.id), nw = ok && isNewWord(x.id);
  return el('button.wrow' + (ok ? '' : '.locked'), { onclick: () => detail(x) },
    el('div.wr-jp', el('span.jp' + (nw ? '.nw' : ''), w[0]), w[3] && el('small.jp', w[3])),
    el('div.wr-de', el('b', ok ? w[2] : '???'), el('small', ok ? w[1] : 'kommt noch')),
    nw && el('span.newbadge', 'NEU'), ok ? pips(x.id) : spr('lock', 2));
}
function detail(x) {
  sfx('click');
  const w = x.w, ok = learned(x.id), it = S.state.items[x.id];
  const ex = [...SENTS.values()].filter(t => t.toks.some(k => k[0] === w[0])).slice(0, 4);
  const days = it ? Math.max(0, Math.ceil((it.due - Date.now()) / 864e5)) : 0;
  modal(el('div.wdetail',
    el('small', where(x)),
    el('div.wd-word', el('span.big.jp' + (ok && isNewWord(x.id) ? '.nw' : ''), w[0]), speakBtn(w[0])),
    w[3] && el('div.kanji.jp', 'Kanji: ' + w[3]),
    el('div.romaji', w[1]),
    el('div.wd-de', ok ? w[2] : '🔒 ' + w[2] + ' (kommt noch)'),
    it && el('div.wd-stats', pips(x.id), el('small', `${it.seen}× gesehen · ${it.wrong}× falsch · ${days ? `nächste Wiederholung in ${days} Tag${days > 1 ? 'en' : ''}` : 'heute wiederholen'}`)),
    ex.length > 0 && el('div.wd-ex', el('b', 'Beispielsätze'), ex.map(t => el('div.wd-sent', sentLine(t), el('small', t.de), speakBtn(sentKanji(t)))))), { sheet: true });
}
function practice(app, got) {
  sfx('click');
  const weak = [...got].sort((a, b) => S.weakness(b.id) - S.weakness(a.id));
  const ids = shuffle([...weak.slice(0, 9), ...shuffle(weak.slice(9)).slice(0, 6)].map(x => x.id)).slice(0, 15);
  startVocabPractice(ids, () => app.refresh(true));
}
