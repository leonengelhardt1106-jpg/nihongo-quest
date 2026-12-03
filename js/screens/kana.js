// Kana-Dojo: Tabellen + Tests
import { KANA, tables, rowsFor, toHiragana, toKatakana } from '../data/kana.js';
import * as S from '../store.js';
import { sfx, speak, audioPaused, resumeAudio, pauseMinutesLeft } from '../audio.js';
import { el, spr, modal, toast, confetti, confirmBox } from '../ui.js';
import { runSession, resultScreen, levelUpFx, exKana, exTypeKana, shuffle, rand, soundOk, speakBtn } from '../engine.js';
import { reward, goalBlock } from './lesson.js';
import { announce } from '../achieve.js';

let script = 'hira', view = 'table', mode = 'k2r';
const selected = { hira: new Set(['hira-basic-0', 'hira-basic-1']), kata: new Set(['kata-basic-0', 'kata-basic-1']) };
const MLABEL = ['neu', 'lernend', 'sicher', 'gemeistert'];
const MODES = [
  ['k2r', 'Kana → Romaji'], ['r2k', 'Romaji → Kana'], ['listen', 'Hören'],
  ['type', 'Tippen'], ['time', 'Zeitangriff 60 s'], ['weak', 'Fehlertraining'],
];

export function renderKana(root, app) {
  const all = Object.values(KANA).filter(k => k.script === script);
  const mastered = all.filter(k => S.mastery(k.id) === 3).length, seen = all.filter(k => S.state.items[k.id]).length;
  root.append(el('h1.screen-title', '道場 Kana-Dojo'),
    el('div.seg', ['hira', 'kata'].map(s => el('button' + (script === s ? '.on' : ''), { onclick: () => { script = s; sfx('click'); app.refresh(true); } }, el('span.jp', s === 'hira' ? 'ひらがな' : 'カタカナ'), s === 'hira' ? ' Hiragana' : ' Katakana'))),
    el('div.seg', [['table', 'Tabellen'], ['test', 'Test']].map(([v, l]) => el('button' + (view === v ? '.on' : ''), { onclick: () => { view = v; sfx('click'); app.refresh(true); } }, l))),
    el('p.small.center', `Geübt: ${seen} / ${all.length} · Gemeistert: ${mastered}`));
  view === 'table' ? renderTables(root) : renderTest(root, app);
}

function renderTables(root) {
  root.append(el('div.legend', MLABEL.map((l, i) => el('span.lg.m' + i, l))));
  for (const t of tables(script)) {
    root.append(el('h3.tbl-title', t.title));
    const grid = el('div.ktable', { style: { gridTemplateColumns: `repeat(${t.cols}, 1fr)` } });
    t.rows.forEach(r => r.forEach(id => grid.append(id
      ? el('button.kcell.m' + S.mastery(id), { onclick: () => detail(id) }, el('span.jp', KANA[id].char), el('small', KANA[id].romaji))
      : el('div.kcell.empty'))));
    root.append(grid);
  }
}

function detail(id) {
  const k = KANA[id], it = S.state.items[id], m = S.mastery(id);
  const twin = k.group === 'ext' ? null : k.script === 'hira' ? toKatakana(k.char) : toHiragana(k.char);
  speak(k.char);
  modal(el('div.kdetail',
    el('div.big.jp', k.char), el('div.romaji', k.romaji), speakBtn(k.char),
    k.hint && el('p.hint', '💡 ' + k.hint),
    twin && el('p.small', k.script === 'hira' ? 'Katakana: ' : 'Hiragana: ', el('span.jp.twin', twin)),
    el('span.mtag.m' + m, MLABEL[m]),
    el('p.small', it ? `Gesehen ${it.seen}× · Fehler ${it.wrong}× · Stufe ${it.b}/7` : 'Noch nicht geübt')));
}

function renderTest(root, app) {
  root.append(el('h3.tbl-title', 'Modus'),
    el('div.modes', MODES.map(([m, l]) => {
      const hs = S.state.dojo[`${script}-${m}`];
      return el('button.mode' + (mode === m ? '.on' : ''), { onclick: async () => { if (m === 'listen' && !(await listenOk())) return; mode = m; sfx('click'); app.refresh(true); } }, el('b', l), el('small', hs ? `Rekord: ${hs.best}${m === 'time' ? ' richtig' : ' %'}` : '—'));
    })));
  if (mode === 'weak') {
    root.append(el('p.small.center', 'Fehlertraining übt automatisch deine 15 schwächsten Zeichen dieser Schrift.'));
  } else {
    const sel = selected[script];
    const rows = rowsFor(script);
    const groups = [...new Set(rows.map(r => r.group))];
    const GN = { basic: 'Grundzeichen', daku: 'Dakuten', yoon: 'Kombinationen', ext: 'Fremdwort-Laute' };
    root.append(el('h3.tbl-title', 'Zeilen wählen'),
      el('div.row-quick',
        el('button.chip', { onclick: () => { rows.forEach(r => sel.add(r.key)); app.refresh(true); } }, 'Alle'),
        el('button.chip', { onclick: () => { sel.clear(); app.refresh(true); } }, 'Keine')));
    groups.forEach(g => {
      const gr = rows.filter(r => r.group === g);
      const allOn = gr.every(r => sel.has(r.key));
      root.append(el('div.row-group',
        el('button.chip.gtitle' + (allOn ? '.on' : ''), { onclick: () => { gr.forEach(r => allOn ? sel.delete(r.key) : sel.add(r.key)); app.refresh(true); } }, GN[g]),
        el('div.row-chips', gr.map(r => el('button.chip.jp' + (sel.has(r.key) ? '.on' : ''), { onclick: () => { sel.has(r.key) ? sel.delete(r.key) : sel.add(r.key); sfx('select'); app.refresh(true); } }, r.label)))));
    });
  }
  const n = ids().length;
  root.append(el('button.btn.green.wide.start', { onclick: () => start(app) }, mode === 'weak' ? 'Fehlertraining starten' : `Test starten (${n} Zeichen)`));
}

function ids() {
  if (mode === 'weak') {
    return Object.keys(S.state.items).filter(id => KANA[id]?.script === script)
      .sort((a, b) => S.weakness(b) - S.weakness(a)).slice(0, 15);
  }
  const keys = selected[script];
  return [...new Set(rowsFor(script).filter(r => keys.has(r.key)).flatMap(r => r.ids))];
}

// Hörmodus während „Kann gerade nicht zuhören“-Pause → nachfragen
async function listenOk() {
  if (!audioPaused()) return true;
  if (!(await confirmBox(`🔇 Höraufgaben sind noch ${pauseMinutesLeft()} Min. pausiert. Pause jetzt beenden und den Hörmodus starten?`, 'Pause beenden', 'Abbrechen'))) return false;
  resumeAudio(); return true;
}

async function start(app) {
  if (mode === 'listen' && !(await listenOk())) return;
  const list = ids();
  if (mode === 'weak' && list.length < 4) { toast('Noch zu wenig Daten – mach erst ein paar Lektionen oder Tests.'); return; }
  if (!list.length) { toast('Wähle mindestens eine Zeile aus.'); return; }
  sfx('click');
  const pool = list.length >= 4 ? list : [...list, ...Object.keys(KANA).filter(id => KANA[id].script === script && KANA[id].group === 'basic')];
  const make = m => {
    const id = rand(list);
    if (m === 'type') return soundOk(id) ? exTypeKana(id) : exKana('k2r', id, pool);
    if (m === 'weak') return Math.random() < 0.3 && soundOk(id) ? exTypeKana(id) : exKana(rand(['k2r', 'r2k', 'listen']), id, pool);
    return exKana(m, id, pool);
  };
  const key = `${script}-${mode}`, m = mode;
  if (m === 'time') {
    runSession({ timeLimit: 60, requeue: false, gen: () => exKana(rand(['k2r', 'r2k']), rand(list), pool), onEnd: (res, ctl) => finish(res, ctl, key, m, app) });
    return;
  }
  const count = Math.min(20, Math.max(10, list.length * 2));
  const order = [];
  while (order.length < count) order.push(...shuffle(list));
  const queue = order.slice(0, count).map(id => {
    if (m === 'type') return soundOk(id) ? exTypeKana(id) : exKana('k2r', id, pool);
    if (m === 'weak') return make('weak');
    return exKana(m, id, pool);
  });
  runSession({ queue, requeue: false, onEnd: (res, ctl) => finish(res, ctl, key, m, app) });
}

function finish(res, ctl, key, m, app) {
  if (!res) { S.save(); ctl.close(); app.refresh(true); return; }
  const time = m === 'time';
  const acc = res.answered ? res.correct / res.answered : 0;
  const score = time ? res.correct : Math.round(100 * (res.graded ? res.firstTry / res.graded : 0));
  const rank = time
    ? (score >= 30 && acc >= 0.9 ? 'S' : score >= 20 ? 'A' : score >= 12 ? 'B' : 'C')
    : (score >= 95 ? 'S' : score >= 85 ? 'A' : score >= 70 ? 'B' : 'C');
  const old = S.state.dojo[key]?.best ?? -1;
  const record = score > old;
  if (record) S.state.dojo[key] = { best: score, at: Date.now() };
  const r = reward(Math.max(2, Math.round((time ? res.correct : res.firstTry) / 2)), { S: 8, A: 5, B: 3, C: 1 }[rank], { dojoS: rank === 'S' });
  if (rank === 'C') sfx('fail'); else if (rank === 'B') sfx('done');
  resultScreen(ctl, {
    title: time ? `${score} richtig in 60 s` : `${score} % richtig`,
    sub: record && old >= 0 ? '🏆 Neuer Rekord!' : null,
    sprite: rank === 'S' || rank === 'A' ? 'star' : rank === 'C' ? 'tamaSad' : 'tama', win: rank === 'S' || rank === 'A', perfect: rank === 'S',
    stats: [['Rang', rank, 'rank-' + rank], ['XP', '+' + r.xp, 'blue'], ['Münzen', '+' + r.coins, 'gold']],
    extra: [goalBlock(r), res.wrongItems.length ? el('div.r-mist', el('small', 'Verwechselt:'), el('div.chips', [...new Set(res.wrongItems)].map(id => el('span.chip.jp', `${KANA[id].char} ${KANA[id].romaji}`)))) : null],
    buttons: [['Nochmal', () => { ctl.close(); start(app); }, 'blue'], ['Fertig', () => { ctl.close(); app.refresh(true); }]],
  });
  if (r.levelUp) setTimeout(() => levelUpFx(r.levelUp), 700);
  announce(r.ach);
}
