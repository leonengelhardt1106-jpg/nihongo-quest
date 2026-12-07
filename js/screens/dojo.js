// 道場 Dojo: Hiragana, Katakana und Kanji frei kombinierbar – Zeichen und Wörter, Lesen, Schreiben, Hören, Umschreiben
import { KANA, tables, rowsFor } from '../data/kana.js';
import { KANJI, KANJI_GROUPS, kunShow } from '../data/dojo.js';
import * as S from '../store.js';
import { playTheme } from '../music.js';
import { sfx, speak, audioPaused, resumeAudio, pauseMinutesLeft } from '../audio.js';
import { el, modal, toast, confirmBox } from '../ui.js';
import { runSession, resultScreen, levelUpFx, exKana, exTypeKana, shuffle, rand, soundOk, speakBtn, W, WORDS } from '../engine.js';
import { reward, goalBlock } from './lesson.js';
import { announce } from '../achieve.js';
import * as D from '../drill.js';
import { hasStrokes, exDraw, strokeCount } from '../draw.js';

const LS = 'nq-dojo';
const ORDER = ['hira', 'kata', 'kanji'];
const ui = Object.assign({ sel: ['hira'], view: 'over', content: 'chars', fresh: true, mode: 'read', rows: {}, groups: null },
  (() => { try { return JSON.parse(localStorage.getItem(LS)) || {}; } catch { return {}; } })());
const keep = () => { try { localStorage.setItem(LS, JSON.stringify(ui)); } catch {} };
const MLABEL = ['neu', 'lernend', 'sicher', 'gemeistert'];
const MODES = [
  ['read', 'Lesen', 'Zeichen & Wörter erkennen, Romaji/Lesung tippen'],
  ['write', 'Schreiben', 'Romaji oder Bedeutung → in der Schrift tippen'],
  ['listen', 'Hören', 'Hören → wählen oder tippen'],
  ['convert', 'Umschreiben', 'z. B. Kanji → Katakana, Hiragana ↔ Katakana'],
  ['draw', 'Zeichnen', 'Mit Finger/Stift in Strichfolge schreiben'],
  ['test', 'Test', '20 gemischte Fragen, mit Rekord'],
  ['time', 'Zeitangriff', '60 Sekunden – so viele wie möglich'],
  ['weak', 'Fehlertraining', 'Deine 15 schwächsten im Bereich'],
];

export function renderDojo(root, app) {
  playTheme('dojo');
  const refresh = () => { keep(); app.refresh(true); };
  root.append(el('h1.screen-title', '道場 Dojo'),
    el('p.small.center.dojo-sub', 'Wähle eine oder mehrere Schriften – alles lässt sich mischen.'),
    el('div.script-chips', ORDER.map(s => el('button.schip' + (ui.sel.includes(s) ? '.on' : ''), {
      onclick: () => {
        if (ui.sel.includes(s)) { if (ui.sel.length === 1) { toast('Mindestens eine Schrift auswählen.'); return; } ui.sel = ui.sel.filter(x => x !== s); }
        else ui.sel = ORDER.filter(x => x === s || ui.sel.includes(x));
        sfx('select'); refresh();
      } }, el('span.jp.sc-glyph', { hira: 'ひ', kata: 'カ', kanji: '漢' }[s]), el('span', D.SCRIPTS[s])))),
    el('div.seg', [['over', 'Übersicht'], ['train', 'Training']].map(([v, l]) => el('button' + (ui.view === v ? '.on' : ''), { onclick: () => { ui.view = v; sfx('click'); refresh(); } }, l))));
  ui.view === 'over' ? overview(root) : training(root, app, refresh);
}

// ---------- Übersicht ----------
function overview(root) {
  root.append(el('div.legend', MLABEL.map((l, i) => el('span.lg.m' + i, l))));
  for (const s of ui.sel) {
    const ids = s === 'kanji' ? Object.keys(KANJI).map(D.kid) : Object.values(KANA).filter(k => k.script === s).map(k => k.id);
    const seen = ids.filter(id => S.state.items[id]).length, mastered = ids.filter(id => S.mastery(id) === 3).length;
    root.append(el('h2.dojo-h', el('span.jp', D.SCRIPT_JP[s]), ' ' + D.SCRIPTS[s], el('small', `  geübt ${seen}/${ids.length} · gemeistert ${mastered}`)));
    if (s === 'kanji') kanjiGrid(root); else kanaTables(root, s);
  }
}
function kanaTables(root, script) {
  for (const t of tables(script)) {
    root.append(el('h3.tbl-title', t.title));
    const grid = el('div.ktable', { style: { gridTemplateColumns: `repeat(${t.cols}, 1fr)` } });
    t.rows.forEach(r => r.forEach(id => grid.append(id
      ? el('button.kcell.m' + S.mastery(id), { onclick: () => kanaDetail(id) }, el('span.jp', KANA[id].char), el('small', KANA[id].romaji))
      : el('div.kcell.empty'))));
    root.append(grid);
  }
}
function kanaDetail(id) {
  const k = KANA[id], it = S.state.items[id], m = S.mastery(id);
  const twin = k.group === 'ext' ? null : k.script === 'hira' ? toKata(k.char) : toHira(k.char);
  speak(k.char);
  const close = modal(el('div.kdetail',
    el('div.big.jp', k.char), el('div.romaji', k.romaji), speakBtn(k.char),
    k.hint && el('p.hint', '💡 ' + k.hint),
    twin && el('p.small', k.script === 'hira' ? 'Katakana: ' : 'Hiragana: ', el('span.jp.twin', twin)),
    el('span.mtag.m' + m, MLABEL[m]),
    el('p.small', it ? `Gesehen ${it.seen}× · Fehler ${it.wrong}× · Stufe ${it.b}/7` : 'Noch nicht geübt'),
    hasStrokes(k.char) && el('button.btn.blue', { onclick: () => { close(); drawOne(id); } }, `✍️ Schreiben üben (${strokeCount(k.char)} Striche)`)));
}
const toKata = s => s.replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 0x60));
const toHira = s => s.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));

function kanjiGrid(root) {
  for (const g of KANJI_GROUPS) {
    root.append(el('h3.tbl-title', g));
    root.append(el('div.kjgrid', Object.values(KANJI).filter(K => K.group === g).map(K =>
      el('button.kjcell.m' + S.mastery(D.kid(K.k)), { onclick: () => kanjiDetail(K.k) }, el('span.jp', K.k), el('small', K.de.split(';')[0])))));
  }
}
export function kanjiDetail(k) {
  const K = KANJI[k], id = D.kid(k), it = S.state.items[id], m = S.mastery(id);
  const ex = D.examples(k).slice(0, 8);
  const r0 = D.readingsOf(k)[0];
  speak(K.kun[0] ? K.kun[0].replace('.', '') : r0);
  const close = modal(el('div.kdetail.kjdetail',
    el('div.big.jp.kanji-big', k), el('div.meaning', K.de), speakBtn(r0),
    el('div.kj-reads',
      K.on.length && el('div', el('small', 'On (音, chinesisch) '), el('b.jp', K.on.join('・'))),
      K.kun.length && el('div', el('small', 'Kun (訓, japanisch) '), el('b.jp', K.kun.map(kunShow).join('・')))),
    ex.length && el('div.kj-ex', el('small', 'Beispielwörter (antippen zum Anhören)'), ex.map(w =>
      el('button.kj-exw', { onclick: () => speak(w[0]) }, el('b.jp', w[3]), el('span.jp', w[0]), el('small', w[2])))),
    el('span.mtag.m' + m, MLABEL[m]),
    el('p.small', it ? `Gesehen ${it.seen}× · Fehler ${it.wrong}× · Stufe ${it.b}/7` : 'Noch nicht geübt'),
    hasStrokes(k) && el('button.btn.blue', { onclick: () => { close(); drawOne(id); } }, `✍️ Schreiben üben (${strokeCount(k)} Striche)`)));
}

// ---------- Training ----------
const rowKeys = s => new Set(ui.rows[s] ?? rowsFor(s).map(r => r.key));
const groupSet = () => new Set(ui.groups ?? KANJI_GROUPS);
const convertOk = () => ui.sel.length >= 2 || ui.sel.includes('kanji');

function scope() {
  const chars = [], words = [], wantC = ui.content !== 'words', wantW = ui.content !== 'chars';
  for (const s of ui.sel) {
    if (s === 'kanji') {
      const ks = Object.keys(KANJI).filter(k => groupSet().has(KANJI[k].group));
      if (wantC) chars.push(...ks.map(D.kid));
      if (wantW) D.wordPool('kanji', { kanjiFilter: new Set(ks), learned: !ui.fresh }).forEach(id => words.push({ id, s }));
    } else {
      const keys = rowKeys(s), ids = rowsFor(s).filter(r => keys.has(r.key)).flatMap(r => r.ids);
      if (wantC) chars.push(...ids);
      const okChars = new Set(ids.flatMap(id => [...KANA[id].char]));
      if (wantW) D.wordPool(s, { charsOk: okChars, learned: !ui.fresh }).forEach(id => words.push({ id, s }));
    }
  }
  return { chars: [...new Set(chars)].map(id => ({ id })), words };
}

function training(root, app, refresh) {
  root.append(el('h3.tbl-title', 'Inhalt'),
    el('div.seg', [['chars', 'Zeichen'], ['words', 'Wörter'], ['both', 'Beides']].map(([v, l]) => el('button' + (ui.content === v ? '.on' : ''), { onclick: () => { ui.content = v; sfx('click'); refresh(); } }, l))));
  if (ui.content !== 'chars') root.append(el('div.seg.small', [[true, 'Auch neue Wörter'], [false, 'Nur schon gelernte']].map(([v, l]) => el('button' + (ui.fresh === v ? '.on' : ''), { onclick: () => { ui.fresh = v; sfx('click'); refresh(); } }, l))));

  let mode = ui.mode;
  if ((mode === 'convert' && !convertOk()) || (mode === 'draw' && ui.content === 'words')) mode = ui.mode = 'read';
  const recKey = m => `${[...ui.sel].sort().join('+')}-${ui.content}-${m}`;
  root.append(el('h3.tbl-title', 'Modus'),
    el('div.modes', MODES.map(([m, l, d]) => {
      const off = (m === 'convert' && !convertOk()) || (m === 'draw' && ui.content === 'words');
      const hs = S.state.dojo[recKey(m)];
      return el('button.mode' + (mode === m ? '.on' : '') + (off ? '.off' : ''), {
        onclick: async () => {
          if (off) { toast(m === 'draw' ? 'Zeichnen gibt es für Zeichen – stelle „Zeichen“ oder „Beides“ ein.' : 'Umschreiben braucht zwei Schriften (z. B. Hiragana + Katakana) oder Kanji.'); return; }
          if (m === 'listen' && !(await listenOk())) return;
          ui.mode = m; sfx('click'); refresh();
        } }, el('b', l), el('small', off ? (m === 'draw' ? 'nur für Zeichen' : 'ab 2 Schriften oder mit Kanji') : d), hs && el('small.rec', `🏆 ${hs.best}${m === 'time' ? ' richtig' : ' %'}`));
    })));

  if (mode === 'weak') root.append(el('p.small.center', 'Fehlertraining übt automatisch deine 15 schwächsten Zeichen/Wörter aus den gewählten Schriften.'));
  else {
    for (const s of ui.sel) {
      if (s === 'kanji') {
        const gs = groupSet();
        root.append(el('h3.tbl-title', 'Kanji-Gruppen'),
          el('div.row-quick', el('button.chip', { onclick: () => { ui.groups = null; refresh(); } }, 'Alle'), el('button.chip', { onclick: () => { ui.groups = []; refresh(); } }, 'Keine')),
          el('div.row-chips', KANJI_GROUPS.map(g => el('button.chip' + (gs.has(g) ? '.on' : ''), { onclick: () => { gs.has(g) ? gs.delete(g) : gs.add(g); ui.groups = [...gs]; sfx('select'); refresh(); } },
            g, el('small', ' ' + Object.values(KANJI).filter(K => K.group === g).map(K => K.k).slice(0, 4).join(''))))));
      } else rowPicker(root, s, refresh);
    }
  }
  const sc = scope(), n = sc.chars.length, nw = sc.words.length;
  const what = [n && `${n} Zeichen`, nw && `${nw} Wörter`].filter(Boolean).join(' + ') || 'nichts gewählt';
  root.append(el('button.btn.green.wide.start', { onclick: () => start(app) },
    mode === 'weak' ? 'Fehlertraining starten' : `${MODES.find(x => x[0] === mode)[1]} starten (${what})`));
}

function rowPicker(root, s, refresh) {
  const sel = rowKeys(s), rows = rowsFor(s), set = () => { ui.rows[s] = [...sel]; refresh(); };
  const GN = { basic: 'Grundzeichen', daku: 'Dakuten', yoon: 'Kombinationen', ext: 'Fremdwort-Laute' };
  root.append(el('h3.tbl-title', D.SCRIPTS[s] + '-Zeilen'),
    el('div.row-quick',
      el('button.chip', { onclick: () => { rows.forEach(r => sel.add(r.key)); set(); } }, 'Alle'),
      el('button.chip', { onclick: () => { sel.clear(); set(); } }, 'Keine')));
  [...new Set(rows.map(r => r.group))].forEach(g => {
    const gr = rows.filter(r => r.group === g), allOn = gr.every(r => sel.has(r.key));
    root.append(el('div.row-group',
      el('button.chip.gtitle' + (allOn ? '.on' : ''), { onclick: () => { gr.forEach(r => allOn ? sel.delete(r.key) : sel.add(r.key)); set(); } }, GN[g]),
      el('div.row-chips', gr.map(r => el('button.chip.jp' + (sel.has(r.key) ? '.on' : ''), { onclick: () => { sel.has(r.key) ? sel.delete(r.key) : sel.add(r.key); sfx('select'); set(); } }, r.label)))));
  });
}

// Hörmodus während „Kann gerade nicht zuhören“-Pause → nachfragen
async function listenOk() {
  if (!audioPaused()) return true;
  if (!(await confirmBox(`🔇 Höraufgaben sind noch ${pauseMinutesLeft()} Min. pausiert. Pause jetzt beenden?`, 'Pause beenden', 'Abbrechen'))) return false;
  resumeAudio(); return true;
}

// ---------- Aufgaben bauen ----------
function makeEx(item, mode, ctx) {
  const { id } = item;
  if (!item.s) { // Zeichen
    if (KANA[id]) {
      const pool = ctx.kanaPool;
      if (mode === 'draw') return hasStrokes(KANA[id].char) ? exDraw(KANA[id].char, id) : exKana('k2r', id, pool);
      if (mode === 'read') return exKana('k2r', id, pool);
      if (mode === 'write') return soundOk(id) ? exTypeKana(id) : exKana('r2k', id, pool);
      if (mode === 'listen') return exKana('listen', id, pool);
      if (mode === 'convert') return ui.sel.includes('hira') && ui.sel.includes('kata') && KANA[id].group !== 'ext' ? D.exKanaTwin(id, pool) : soundOk(id) ? exTypeKana(id) : exKana('k2r', id, pool);
      return exKana(rand(['k2r', 'r2k']), id, pool);
    }
    const k = id.slice(2), pool = ctx.kanjiPool;
    if (mode === 'draw') return hasStrokes(k) ? exDraw(k, id) : D.exKanjiMeaning(k, pool);
    if (mode === 'read') return rand([D.exKanjiMeaning, D.exKanjiReading])(k, pool);
    if (mode === 'write') return D.exKanjiPick(k, pool);
    if (mode === 'listen') return D.exKanjiListen(k, pool);
    if (mode === 'convert') {
      const t = ui.sel.includes('kata') && ui.sel.includes('hira') ? rand(['kata', 'hira']) : ui.sel.includes('kata') ? 'kata' : ui.sel.includes('hira') ? 'hira' : 'any';
      return D.exKanjiType(k, t);
    }
    return rand([D.exKanjiMeaning, D.exKanjiPick])(k, pool);
  }
  const s = item.s, w = W(id);
  if (mode === 'read') return s === 'kanji' && Math.random() < 0.5 ? D.exWordReadingMc(id, ctx.kanjiWords) : D.exWordRead(id, s);
  if (mode === 'write') return D.exWordWrite(id, s);
  if (mode === 'listen') return D.exWordListen(id, s, s === 'kanji' ? ctx.kanjiWords : ctx.wordIds);
  if (mode === 'convert') {
    const targets = ui.sel.filter(b => b !== s && (b !== 'kanji' || w[3]));
    if (!targets.length) return D.exWordConvert(id, s, 'hira'); // nur Kanji: Kanji-Wort in Hiragana schreiben
    return D.exWordConvert(id, s, rand(targets));
  }
  return s === 'kanji' && Math.random() < 0.5 ? D.exWordReadingMc(id, ctx.kanjiWords) : D.exWordMeaning(id, s, ctx.wordIds);
}

function context(sc) {
  const kanaPool = sc.chars.map(x => x.id).filter(id => KANA[id]);
  const kanjiPool = sc.chars.map(x => x.id).filter(id => id.startsWith('j:')).map(id => id.slice(2));
  return {
    kanaPool: kanaPool.length >= 4 ? kanaPool : [...kanaPool, ...Object.keys(KANA).filter(id => KANA[id].group === 'basic')],
    kanjiPool: kanjiPool.length >= 4 ? kanjiPool : Object.keys(KANJI),
    wordIds: sc.words.map(x => x.id), kanjiWords: sc.words.filter(x => x.s === 'kanji').map(x => x.id),
  };
}

function pickItems(sc, n) {
  const both = ui.content === 'both' && sc.chars.length && sc.words.length;
  const draw = (list, k) => { const out = []; while (list.length && out.length < k) out.push(...shuffle(list)); return out.slice(0, k); };
  if (both) { const a = Math.ceil(n / 2); return shuffle([...draw(sc.chars, a), ...draw(sc.words, n - a)]); }
  return draw([...sc.chars, ...sc.words], n);
}

export async function start(app) {
  const mode = ui.mode;
  if (mode === 'listen' && !(await listenOk())) return;
  const sc = scope(), ctx = context(sc);
  let items;
  if (mode === 'weak') {
    const all = [...sc.chars, ...sc.words].filter(x => S.state.items[x.id]);
    items = all.sort((a, b) => S.weakness(b.id) - S.weakness(a.id)).slice(0, 15);
    if (items.length < 4) { toast('Noch zu wenig Daten – übe erst ein paar Runden in diesem Bereich.'); return; }
  } else {
    if (!sc.chars.length && !sc.words.length) { toast(ui.content === 'chars' ? 'Wähle mindestens eine Zeile/Gruppe aus.' : 'Keine passenden Wörter – wähle mehr Zeilen oder „Auch neue Wörter“.'); return; }
    if (mode === 'draw' && !sc.chars.length) { toast('Zum Zeichnen „Zeichen“ oder „Beides“ wählen.'); return; }
  }
  sfx('click');
  const mixModes = () => ['read', 'write', 'listen', ...(convertOk() ? ['convert'] : [])];
  const key = `${[...ui.sel].sort().join('+')}-${ui.content}-${mode}`;
  const onEnd = (res, ctl) => finish(res, ctl, key, mode, app);
  if (mode === 'time') {
    const list = [...sc.chars, ...sc.words];
    runSession({ timeLimit: 60, requeue: false, gen: () => makeEx(rand(list), 'mc', ctx), onEnd });
    return;
  }
  if (mode === 'draw') {
    const chars = pickItems({ chars: sc.chars.filter(x => hasStrokes(KANA[x.id]?.char || x.id.slice(2))), words: [] }, 8);
    if (!chars.length) { toast('Für diese Zeichen gibt es noch keine Strichfolge.'); return; }
    runSession({ queue: chars.map(it => makeEx(it, 'draw', ctx)), requeue: false, onEnd });
    return;
  }
  const n = mode === 'test' ? 20 : 15;
  if (mode !== 'weak') items = pickItems(sc, n);
  const queue = items.map(it => makeEx(it, mode === 'test' || mode === 'weak' ? rand(mixModes()) : mode, ctx));
  runSession({ queue, requeue: mode !== 'test', onEnd });
}

function drawOne(id) {
  const ch = KANA[id]?.char || id.slice(2);
  const queue = [exDraw(ch, id, 'watch'), exDraw(ch, id, 'trace'), exDraw(ch, id, 'free')];
  runSession({ queue, requeue: false, onEnd: (res, ctl) => { S.save(); ctl.close(); if (res) toast('✍️ Gut geschrieben!'); } });
}

const label = id => KANA[id] ? `${KANA[id].char} ${KANA[id].romaji}` : id.startsWith('j:') ? `${id.slice(2)} ${KANJI[id.slice(2)].de.split(';')[0]}` : WORDS.has(id) ? `${W(id)[3] || W(id)[0]} ${W(id)[2]}` : id;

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
  const r = reward(Math.max(2, Math.round((time ? res.correct : res.firstTry) / 2)), { S: 8, A: 5, B: 3, C: 1 }[rank], { dojoS: rank === 'S', draw: m === 'draw' });
  if (rank === 'C') sfx('fail'); else if (rank === 'B') sfx('done');
  const wrong = [...new Set(res.wrongItems)];
  resultScreen(ctl, {
    title: time ? `${score} richtig in 60 s` : `${score} % richtig`,
    sub: record && old >= 0 ? '🏆 Neuer Rekord!' : null,
    sprite: rank === 'S' || rank === 'A' ? 'star' : rank === 'C' ? 'tamaSad' : 'tama', win: rank === 'S' || rank === 'A', perfect: rank === 'S',
    stats: [['Rang', rank, 'rank-' + rank], ['XP', '+' + r.xp, 'blue'], ['Münzen', '+' + r.coins, 'gold']],
    extra: [goalBlock(r), wrong.length ? el('div.r-mist', el('small', 'Das kommt bald nochmal:'), el('div.chips', wrong.slice(0, 14).map(id => el('span.chip.jp', label(id))))) : null],
    buttons: [['Nochmal', () => { ctl.close(); start(app); }, 'blue'], ['Fertig', () => { ctl.close(); app.refresh(true); }]],
  });
  if (r.levelUp) setTimeout(() => levelUpFx(r.levelUp), 700);
  announce(r.ach);
}

