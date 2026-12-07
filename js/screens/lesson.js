// Lektionen: Aufgaben zusammenstellen, Belohnungen, Ergebnis
import { KANA } from '../data/kana.js';
import { LESSONS, kanaUpTo, wordsUpTo, sentsUpTo, chapterKana, chapterWords, chapterSents, chapterNums, chapterTimes, wordId } from '../data/course.js';
import * as S from '../store.js';
import { sfx } from '../audio.js';
import { scheduleSync } from '../sync.js';
import { el, bar, confetti } from '../ui.js';
import { runSession, resultScreen, levelUpFx, exKana, exTypeKana, exWord, wordKinds, exSent, exNum, exTime, parseSent, WORDS, SENTS, W, itemLabel, shuffle, pick, rand, soundOk } from '../engine.js';
import { checkAchievements, announce } from '../achieve.js';
import { KANJI } from '../data/dojo.js';
import { GALL, GVERBS, GADJ } from '../data/grammar.js';
import * as D from '../drill.js';
import { exDraw, hasStrokes } from '../draw.js';
import { exConj, VFORMS, AFORMS } from '../grammar.js';

const KQ = ['k2r', 'r2k', 'listen'];

function buildKana(l) {
  const pool = kanaUpTo(l.index), wpool = wordsUpTo(l.index).map(wordId);
  const q = (l.notes || []).map(n => ({ kind: 'note', title: n.title, text: n.text }));
  const news = l.new, many = news.length > 8;
  const intro = many ? [...Array(6)].map((_, i) => news[Math.floor(i * news.length / 6)]) : news;
  intro.forEach((id, i) => {
    q.push({ kind: 'intro', item: id });
    if (!many && hasStrokes(KANA[id].char)) q.push(exDraw(KANA[id].char, id, 'trace'));
    if (i % 2 === 1) q.push(exKana('k2r', intro[i - (Math.random() < 0.5 ? 0 : 1)], pool));
  });
  if (intro.length % 2 === 1) q.push(exKana(intro.length > 1 ? 'r2k' : 'k2r', intro[intro.length - 1], pool));
  if (many) q.push({ kind: 'grid', title: 'Alle neuen Zeichen', items: news, text: 'Tippe ein Zeichen an, um es zu hören. Das Muster ist immer gleich – du musst nicht alle sofort können, das Wiederholen kommt von selbst.' });
  const focus = many ? [...new Set([...intro, ...pick(news, 6)])] : news;
  const rest = [];
  const pairPool = focus.length >= 3 ? focus : [...new Set([...focus, ...pick(pool, 4)])];
  if (pairPool.length >= 3) rest.push({ kind: 'pairs', items: pick(pairPool, Math.min(5, pairPool.length)) });
  shuffle(focus).slice(0, 6).forEach(id => rest.push(exKana(rand(KQ), id, pool)));
  pick(focus.filter(soundOk), 2).forEach(id => rest.push(exTypeKana(id)));
  const lw = (l.words || []).map(wordId);
  const words = [...lw.filter(id => !S.state.items[id]), ...lw.filter(id => S.state.items[id])].slice(0, 3);
  const wq = [];
  words.forEach((id, n) => {
    if (!S.state.items[id]) wq.push({ kind: 'word', item: id });
    const kinds = wordKinds(id);
    wq.push(exWord(n === 0 ? 'meaning' : n === 1 ? (kinds.includes('build') ? 'build' : 'reverse') : 'type', id, wpool, pool));
  });
  return [...warmUp(l), ...q, rest[0], ...shuffle(rest.slice(1)), ...wq].filter(Boolean);
}

function buildMix(l) {
  const pool = kanaUpTo(l.index), wpool = wordsUpTo(l.index).map(wordId);
  const words = (l.words || []).map(wordId);
  const q = [], rest = [];
  words.forEach(id => {
    if (!S.state.items[id]) { q.push({ kind: 'word', item: id }); q.push(exWord('meaning', id, wpool, pool)); }
    else rest.push(exWord(rand(['meaning', 'reverse', 'listenWord']), id, wpool, pool));
  });
  if (words.length >= 4) q.push({ kind: 'pairs', items: pick(words, Math.min(5, words.length)) });
  shuffle(words).forEach((id, n) => rest.push(exWord(n % 3 === 0 ? 'type' : rand(wordKinds(id, false)), id, wpool, pool)));
  const weak = [...pool].sort((a, b) => S.weakness(b) - S.weakness(a)).slice(0, 4);
  weak.forEach(id => rest.push(exKana(rand(KQ), id, pool)));
  return [...warmUp(l, 2), ...q, ...shuffle(rest).slice(0, Math.max(6, 16 - q.length))];
}

// Bereits gelernte Wörter (vor dieser Lektion), schwächste zuerst
const learnedBefore = idx => wordsUpTo(Math.max(0, idx - 1)).map(wordId).filter(id => S.state.items[id]);
// Aufwärmen: 2–3 alte Wörter zu Beginn jeder Lektion, damit nichts verloren geht
function warmUp(l, n = 3) {
  const own = new Set((l.words || []).map(wordId));
  const old = learnedBefore(l.index).filter(id => !own.has(id));
  if (old.length < 5) return [];
  const pool = kanaUpTo(l.index), wpool = wordsUpTo(l.index).map(wordId);
  const weak = old.sort((a, b) => S.weakness(b) - S.weakness(a)).slice(0, 8);
  return pick(weak, n).map(id => ({ ...exWord(rand(['meaning', 'reverse', 'listenWord']), id, wpool, pool), warm: true }));
}

// Vokabel-Check: Wörter seit dem letzten Check, zufällig, 10–15 Stück
function buildVocab(l) {
  const pool = kanaUpTo(l.index), wpool = wordsUpTo(l.index).map(wordId);
  const range = [...new Set(LESSONS.slice(l.from, l.index).flatMap(x => (x.words || []).map(wordId)))];
  let fresh = range.filter(id => S.state.items[id]);
  if (fresh.length < 6) fresh = range.filter(id => !fresh.includes(id)).slice(0, 10 - fresh.length).concat(fresh);
  let ids = shuffle(fresh).slice(0, 13);
  const extra = l.num > 2 ? 3 : 0;
  const older = learnedBefore(l.from).filter(id => !ids.includes(id)).sort((a, b) => S.weakness(b) - S.weakness(a));
  ids.push(...older.slice(0, Math.max(extra, 10 - ids.length)));
  ids = ids.slice(0, 15);
  const q = shuffle(ids).map((id, k) => {
    const kinds = wordKinds(id, k % 3 === 2);
    return exWord(k % 4 === 0 ? 'meaning' : k % 4 === 1 ? 'reverse' : rand(kinds), id, wpool, pool);
  });
  return [{ kind: 'note', tag: 'Vokabel-Check', title: l.title, text: `${q.length} Wörter, zufällig abgefragt – ${extra ? 'vor allem die, die du zuletzt gelernt hast, plus ein paar ältere' : 'genau die, die du zuletzt neu gelernt hast'}.\nZum Bestehen brauchst du 70 % beim ersten Versuch. Jeder Fehler wird erklärt.\n\n💡 Alle Wörter findest du jederzeit im Tab „Wörter“.` }, ...q];
}

const SQ = ['sentMeaning', 'sentBuild', 'sentListen', 'sentType', 'sentReverse'];
const NQ = ['numRead', 'numListen', 'numType'];
const TQ = ['timeRead', 'timeListen', 'timeType', 'timeRead'];
const sid = a => parseSent(a).id;

// Konjugation: spec 'たべる のむ:masu masen' → n Übungen (erste als Auswahl, dann tippen)
const conjPairs = spec => { if (!spec) return []; const [vs, fs] = spec.split(':'); return vs.split(' ').filter(v => GALL.has(v)).flatMap(v => fs.split(' ').map(f => [v, f])); };
function conjEx(spec, n, mcShare = 0.4) {
  const combos = shuffle(conjPairs(spec)).slice(0, n);
  return combos.map(([v, f], k) => exConj(GALL.get(v), f, k < Math.round(combos.length * mcShare)));
}
const chapterConj = ch => ch.lessons.map(l => l.conj).filter(Boolean);
const chapterKanji = ch => [...new Set(ch.lessons.filter(l => l.type === 'kanji').flatMap(l => [...l.kanji]))].filter(k => KANJI[k]);
const kanjiUpTo = idx => [...new Set(LESSONS.slice(0, idx + 1).filter(l => l.type === 'kanji').flatMap(l => [...l.kanji]))].filter(k => KANJI[k]);
const kanjiQ = (k, pool) => rand([D.exKanjiMeaning, D.exKanjiPick, D.exKanjiReading])(k, pool.length >= 4 ? pool : Object.keys(KANJI));
const FIRST_KANJI = () => LESSONS.find(l => l.type === 'kanji');
const KANJI_NOTE = { title: 'Kanji: Bedeutung & zwei Lesungen', text: 'Ein Kanji steht für eine BEDEUTUNG – und hat meist mehrere Lesungen:\n\n• Kun-Lesung (訓, japanisch) – steht oft allein oder mit Hiragana dahinter: 山 やま (Berg), 食べる たべる\n• On-Lesung (音, chinesisch) – meist in Zusammensetzungen aus mehreren Kanji: 富士山 ふじさん, 食事 しょくじ\n\nIn der App: On in カタカナ, Kun in ひらがな. Der Teil in Klammern – た(べる) – wird mit Hiragana geschrieben (Okurigana).\n\nStrichfolge: von oben nach unten, von links nach rechts, waagerecht vor senkrecht. Fahr die Striche nach – so prägt sich das Zeichen ein!' };

// Kanji-Lektion: Vorstellen, Strichfolge nachfahren, Bedeutung/Lesung üben, Beispielwörter, am Ende frei schreiben
function buildKanji(l) {
  const ks = [...l.kanji].filter(k => KANJI[k]);
  const kpool = ks.length >= 4 ? ks : [...new Set([...ks, ...kanjiUpTo(l.index)])];
  const q = l === FIRST_KANJI() ? [{ kind: 'note', tag: 'Neu: Kanji', ...KANJI_NOTE }] : [];
  const big = ks.length > 7;
  ks.forEach((k, i) => {
    q.push({ kind: 'kintro', k });
    if (hasStrokes(k) && (!big || i % 2 === 0)) q.push(exDraw(k, 'j:' + k, 'trace'));
    if (i % 2 === 1) q.push(D.exKanjiMeaning(ks[i - (Math.random() < 0.5 ? 0 : 1)], kpool));
  });
  const rest = shuffle(ks).slice(0, 8).map((k, i) => [D.exKanjiPick, D.exKanjiReading, D.exKanjiMeaning][i % 3](k, kpool));
  const words = (l.words || []).map(wordId).filter(id => WORDS.has(id) && W(id)[3]);
  const wq = [];
  words.forEach(id => { if (!S.state.items[id]) wq.push({ kind: 'word', item: id }); wq.push(D.exWordReadingMc(id, words)); });
  pick(ks.filter(hasStrokes), 2).forEach(k => wq.push(exDraw(k, 'j:' + k, 'free')));
  return [...q, ...shuffle(rest), ...wq];
}

// Große Prüfung (N5-Probeprüfung, Einstufungstest beim Springen): Stoff aus allen Lektionen bis idx
// from > 0: nur Stoff NACH Lektion `from` abfragen (z. B. N4-Prüfung ohne N5-Stoff); Antwortoptionen dürfen alles nutzen
export function buildExam(idx, n = 30, from = -1) {
  const pool = kanaUpTo(idx), wall = wordsUpTo(idx).map(wordId), sall = sentsUpTo(idx).map(sid), kall = kanjiUpTo(idx);
  const after = (all, before) => { if (from < 0) return all; const b = new Set(before); const r = all.filter(x => !b.has(x)); return r.length >= 8 ? r : all; };
  const wpool = after(wall, wordsUpTo(from).map(wordId)), spool = after(sall, sentsUpTo(from).map(sid)), kj = after(kall, kanjiUpTo(from));
  const specs = LESSONS.slice(from + 1, idx + 1).map(l => l.conj).filter(Boolean);
  const q = [];
  const share = { kana: pool.length && from < 0 ? 0.2 : 0, words: 0.3, sents: spool.length ? 0.2 : 0, kanji: kj.length ? 0.15 : 0, conj: specs.length ? 0.15 : 0 };
  const tot = Object.values(share).reduce((a, b) => a + b, 0);
  const cnt = k => Math.round(n * share[k] / tot);
  pick(pool, cnt('kana')).forEach(id => q.push(exKana(rand(KQ), id, pool)));
  pick(wpool, cnt('words')).forEach(id => q.push(exWord(rand(wordKinds(id)), id, wall, pool)));
  pick(spool, cnt('sents')).forEach((id, k) => q.push(exSent(SQ[k % SQ.length], id, sall)));
  pick(kj, cnt('kanji')).forEach(k => q.push(kanjiQ(k, kall)));
  for (let k = 0; k < cnt('conj'); k++) { const sp = rand(specs); const [pair] = shuffle(conjPairs(sp)); if (pair) q.push(exConj(GALL.get(pair[0]), pair[1], k % 2 === 0)); }
  return shuffle(q);
}
// Stufenprüfungen: jede fragt den Stoff seit der vorherigen Prüfung ab (N5 = alles bis dahin)
function buildExamLesson(l) {
  const notes = (l.notes || []).map(x => ({ kind: 'note', title: x.title, text: x.text }));
  const prev = LESSONS.slice(0, l.index).filter(x => x.type === 'exam').pop();
  const what = prev ? `alles seit der ${prev.level}-Prüfung: Wörter, Sätze, Kanji und Grammatik` : 'allem, was du bisher gelernt hast: Kana, Wörter, Sätze, Kanji und Grammatik';
  return [{ kind: 'note', tag: 'Prüfung', title: l.title, text: `30 gemischte Aufgaben aus ${what}.\nZum Bestehen brauchst du 70 % beim ersten Versuch.\n\nがんばって！` }, ...buildExam(l.index - 1, 30, prev ? prev.index : -1), ...notes];
}

function buildWords(l) {
  const pool = kanaUpTo(l.index), wpool = wordsUpTo(l.index).map(wordId), spool = sentsUpTo(l.index).map(sid);
  const q = (l.notes || []).map(n => ({ kind: 'note', title: n.title, text: n.text }));
  const words = (l.words || []).map(wordId), sents = (l.sents || []).map(sid);
  const fresh = words.filter(id => !S.state.items[id]);
  fresh.forEach((id, n) => {
    q.push({ kind: 'word', item: id });
    if (fresh.length <= 6 || n % 2 === 1) q.push(exWord(n % 2 ? 'reverse' : 'meaning', id, wpool, pool));
  });
  const rest = [];
  if (words.length >= 4) rest.push({ kind: 'pairs', items: pick(words, Math.min(5, words.length)) });
  pick(words, fresh.length ? 2 : 5).forEach(id => rest.push(exWord(rand(wordKinds(id).filter(k => k !== 'meaning')), id, wpool, pool)));
  pick(l.nums || [], 4).forEach((n, k) => rest.push(exNum(NQ[k % 3], n, l.yen)));
  pick(l.times || [], 5).forEach(([h, m], k) => rest.push(exTime(TQ[k % 4], h, m)));
  const sq = [];
  sents.forEach((id, n) => {
    if (!S.state.items[id]) sq.push({ kind: 'sent', item: id });
    sq.push(exSent(SQ[n % 4], id, spool));
  });
  if (sents.length >= 2) sq.push(exSent('sentType', rand(sents), spool));
  const cq = conjEx(l.conj, Math.min(6, conjPairs(l.conj).length));
  return [...warmUp(l), ...q, ...shuffle(rest), ...cq, ...sq];
}

// Tests fragen nur Wörter ab, die wirklich schon vorkamen
const taught = ids => { const t = ids.filter(id => S.state.items[id]); return t.length >= 4 ? t : ids; };

function buildTest(l) {
  if (!chapterKana(l.chapter).length) return buildWordTest(l);
  const ch = l.chapter, pool = kanaUpTo(l.index), wpool = wordsUpTo(l.index).map(wordId);
  const kana = chapterKana(ch), words = taught(chapterWords(ch).map(wordId));
  const q = [];
  pick(kana, 8).forEach(id => q.push(exKana(rand(KQ), id, pool)));
  pick(kana.filter(soundOk), 2).forEach(id => q.push(exTypeKana(id)));
  pick(words, 5).forEach(id => q.push(exWord(rand(wordKinds(id)), id, wpool, pool)));
  return [{ kind: 'note', tag: 'Kapiteltest', title: ch.title + ' – Test', text: '15 Aufgaben aus dem ganzen Kapitel.\nZum Bestehen brauchst du mindestens 70 % beim ersten Versuch.\n\nKeine Sorge: Auch hier wird jeder Fehler erklärt. がんばって！ (Viel Erfolg!)' }, ...shuffle(q)];
}

function buildWordTest(l) {
  const ch = l.chapter, pool = kanaUpTo(l.index), wpool = wordsUpTo(l.index).map(wordId), spool = sentsUpTo(l.index).map(sid);
  const words = taught(chapterWords(ch).map(wordId)), sents = chapterSents(ch).map(sid), nums = chapterNums(ch);
  const q = [];
  const nW = nums.length ? 6 : sents.length ? 7 : 12;
  pick(words, nW).forEach(id => q.push(exWord(rand(wordKinds(id)), id, wpool, pool)));
  pick(sents, nums.length ? 5 : 8).forEach((id, k) => q.push(exSent(SQ[k % SQ.length], id, spool)));
  pick(nums, 4).forEach((o, k) => q.push(exNum(NQ[k % 3], o.n, o.yen)));
  pick(chapterTimes(ch), 4).forEach(([h, m], k) => q.push(exTime(TQ[k % 4], h, m)));
  const cs = chapterConj(ch);
  if (cs.length) for (let k = 0; k < 3; k++) { const [pair] = shuffle(conjPairs(rand(cs))); if (pair) q.push(exConj(GALL.get(pair[0]), pair[1], k === 0)); }
  const kj = chapterKanji(ch);
  pick(kj, 4).forEach(k => q.push(kanjiQ(k, kj)));
  return [{ kind: 'note', tag: 'Kapiteltest', title: ch.title + ' – Test', text: `${q.length} Aufgaben aus dem ganzen Kapitel – Wörter, Sätze${nums.length ? ' und Zahlen' : ''}.\nZum Bestehen brauchst du mindestens 70 % beim ersten Versuch.\n\nJeder Fehler wird erklärt. がんばって！` }, ...shuffle(q)];
}

export const currentIndex = () => { const i = LESSONS.findIndex(l => !S.lessonDone(l.id)); return i < 0 ? LESSONS.length - 1 : i; };
export const dueItems = () => Object.keys(S.state.items).filter(id => S.isDue(id) && (KANA[id] || WORDS.has(id) || SENTS.has(id) || (id.startsWith('j:') && KANJI[id.slice(2)]) || (id.startsWith('g:') && (VFORMS[id.slice(2)] || AFORMS[id.slice(2)]))));

function buildReview() {
  const idx = Math.max(0, currentIndex() - 1);
  const pool = kanaUpTo(idx), wpool = wordsUpTo(idx).map(wordId);
  const due = dueItems().sort((a, b) => S.weakness(b) - S.weakness(a)).slice(0, 15);
  const spool = sentsUpTo(idx).map(sid);
  const known = new Set(wordsUpTo(idx).map(w => w[0]));
  const conjFor = f => { const list = (AFORMS[f] ? GADJ : GVERBS).filter(w => known.has(w[0]) && !(w[4] === 'aru' && !['masu', 'masen', 'mashita', 'masendeshita', 'te', 'ta', 'nai', 'nakatta', 'dict'].includes(f))); return exConj(rand(list.length ? list : (AFORMS[f] ? GADJ : GVERBS).slice(0, 20)), f, Math.random() < 0.3); };
  const kj = kanjiUpTo(idx);
  return shuffle(due.map(id => KANA[id]
    ? (soundOk(id) && Math.random() < 0.25 ? exTypeKana(id) : exKana(rand(KQ), id, [...new Set([...pool, id])]))
    : id.startsWith('j:') ? kanjiQ(id.slice(2), kj)
    : id.startsWith('g:') ? conjFor(id.slice(2))
    : SENTS.has(id) ? exSent(rand(SQ), id, spool)
    : exWord(rand(wordKinds(id)), id, wpool, pool)));
}

// Belohnung verbuchen → { xp, coins, levelUp, goalBonus, achievements }
export function reward(xp, coins, extra = {}) {
  const goalBefore = S.goalReachedToday();
  const lv = S.addXp(xp);
  S.addCoins(coins);
  let goalBonus = false;
  if (!goalBefore && S.goalReachedToday()) { S.addCoins(10); goalBonus = true; }
  const ach = checkAchievements(extra);
  S.save();
  scheduleSync();
  return { xp, coins: coins + (goalBonus ? 10 : 0), levelUp: lv.levelUp ? lv.level : 0, goalBonus, ach };
}

export function goalBlock(r) {
  const g = S.state.settings.goal, d = S.dayXp();
  return el('div.r-goal', el('small', `Tagesziel: ${Math.min(d, g)} / ${g} XP`), bar(d / g, 'gold'),
    r.goalBonus && el('p.gold-text', '🎉 Tagesziel erreicht! +10 Münzen'));
}
function afterFx(r) {
  if (r.levelUp) setTimeout(() => levelUpFx(r.levelUp), 700);
  announce(r.ach);
}
function mistakesBlock(res) {
  const ids = [...new Set(res.wrongItems)];
  if (!ids.length) return null;
  return el('div.r-mist', el('small', 'Das wiederholen wir bald nochmal:'),
    el('div.chips', ids.slice(0, 12).map(id => el('span.chip.jp', itemLabel(id)))));
}

// Kultur-Etappe: Faktenkarten, dazwischen Quizfragen
function buildCulture(l) {
  const where = l.section.title.split(' – ')[0];
  const cards = l.facts.map((f, k) => ({ kind: 'card', ...f, where, n: k + 1, total: l.facts.length }));
  const quiz = shuffle(l.quiz).map(([q, a, wrong, why]) => ({ kind: 'quiz', q, a, wrong, why }));
  return [cards[0], cards[1], quiz[0], cards[2], quiz[1], cards[3], cards[4], ...quiz.slice(2)].filter(Boolean);
}

export function startLesson(lesson, done) {
  const build = { kana: buildKana, mix: buildMix, test: buildTest, words: buildWords, culture: buildCulture, vocab: buildVocab, kanji: buildKanji, exam: buildExamLesson }[lesson.type];
  const isTest = lesson.type === 'test' || lesson.type === 'vocab' || lesson.type === 'exam', isVocab = lesson.type === 'vocab';
  runSession({
    queue: build(lesson), requeue: !isTest, section: lesson.section,
    onEnd(res, ctl) {
      if (!res) { S.save(); ctl.close(); done(); return; }
      const acc = res.graded ? res.firstTry / res.graded : 1;
      const passed = !isTest || acc >= 0.7;
      const perfect = res.mistakes === 0;
      const replay = S.lessonDone(lesson.id);
      S.recordLesson(lesson.id, Math.round(acc * 100), passed);
      const xp = isTest ? (passed ? (isVocab ? 15 : 20) : 5) : 10 + (perfect ? 5 : 0);
      const coins = isTest ? (passed ? (replay ? 3 : isVocab ? 8 : 15) : 0) : (replay ? 2 : 5 + (perfect ? 5 : 0));
      const r = reward(xp, coins, { perfect: perfect && res.graded >= 5 });
      if (!passed) sfx('fail');
      const chapterDone = isTest && !isVocab && passed && !replay;
      resultScreen(ctl, {
        title: isTest ? (passed ? (isVocab ? 'Vokabeln sitzen!' : 'Test bestanden!') : 'Noch nicht bestanden') : perfect ? 'Perfekte Lektion!' : 'Lektion geschafft!',
        sub: isTest && !passed ? `Du brauchst 70 % – du hattest ${Math.round(acc * 100)} %. Die Fehler unten nochmal ansehen und dann neu versuchen!`
          : chapterDone ? `Etappe „${lesson.chapter.title}“ abgeschlossen! Im Dojo kannst du alles frei weiterüben.` : null,
        sprite: !passed ? 'tamaSad' : isTest ? 'torii' : 'tama', win: passed, perfect: perfect && res.graded >= 5,
        stats: [['Genauigkeit', Math.round(acc * 100) + '%', perfect ? 'gold' : ''], ['XP', '+' + r.xp, 'blue'], ['Münzen', '+' + r.coins, 'gold']],
        extra: [goalBlock(r), mistakesBlock(res)],
        buttons: [
          isTest && !passed && ['Nochmal versuchen', () => { ctl.close(); startLesson(lesson, done); }, 'blue'],
          ['Weiter', () => { ctl.close(); done(); }, 'green'],
        ].filter(Boolean),
      });
      afterFx(r);
    },
  });
}

// Einstufungstest zum Springen: Stoff aller Lektionen vor dem Ziel, mind. 80 % → Nachfrage → Sprung
export function startPlacement(target, skip, onJump, done) {
  const n = Math.min(40, 20 + Math.floor(skip.length / 6));
  const place = target.section.title.split(' – ')[0];
  const intro = { kind: 'note', tag: 'Einstufungstest', title: `✈️ Sprung nach ${place}`, text: `${n} gemischte Aufgaben aus allem vor „${target.chapter.title}“ – Kana, Wörter, Sätze, Kanji und Grammatik.\nMit mindestens 80 % beim ersten Versuch darfst du springen.\n\nTipp: Nicht raten! Wenn du etwas nicht weißt, ist der Sprung (noch) zu früh – das ist völlig okay.` };
  runSession({
    queue: [intro, ...buildExam(target.index - 1, n)], requeue: false, section: target.section,
    onEnd(res, ctl) {
      if (!res) { S.save(); ctl.close(); done(); return; }
      const acc = res.graded ? res.firstTry / res.graded : 1, pct = Math.round(acc * 100), passed = acc >= 0.8;
      const r = reward(passed ? 20 : 5, passed ? 10 : 0);
      if (!passed) sfx('fail');
      resultScreen(ctl, {
        title: passed ? 'Einstufung bestanden!' : 'Noch nicht ganz',
        sub: passed ? `Willst du wirklich nach ${place} („${target.chapter.title}“) springen? ${skip.length} Lektionen davor werden übersprungen – du kannst sie jederzeit nachholen.`
          : `Für den Sprung brauchst du 80 % – du hattest ${pct} %. Lerne noch ein Stück weiter und versuche es später nochmal.`,
        sprite: passed ? 'plane' : 'tamaSad', win: passed,
        stats: [['Genauigkeit', pct + '%', passed ? 'gold' : ''], ['XP', '+' + r.xp, 'blue'], ['Münzen', '+' + r.coins, 'gold']],
        extra: [mistakesBlock(res)],
        buttons: passed
          ? [['✈️ Ja, wirklich springen!', () => { ctl.close(); onJump(); }, 'green'], ['Nein, doch nicht', () => { ctl.close(); done(); }, 'ghost']]
          : [['Weiter', () => { ctl.close(); done(); }, 'green']],
      });
      afterFx(r);
    },
  });
}

export function startReview(done) {
  const queue = buildReview();
  if (!queue.length) { done(); return; }
  runSession({
    queue, requeue: true, section: LESSONS[currentIndex()].section,
    onEnd(res, ctl) {
      if (!res) { S.save(); ctl.close(); done(); return; }
      const acc = res.graded ? res.firstTry / res.graded : 1;
      const r = reward(5 + Math.round(res.firstTry / 3), 3, { perfect: res.mistakes === 0 && res.graded >= 5 });
      resultScreen(ctl, {
        win: true, perfect: res.mistakes === 0 && res.graded >= 5,
        title: 'Wiederholung fertig!', sub: 'Regelmäßiges Wiederholen bringt Wörter ins Langzeitgedächtnis.',
        stats: [['Genauigkeit', Math.round(acc * 100) + '%'], ['XP', '+' + r.xp, 'blue'], ['Münzen', '+' + r.coins, 'gold']],
        extra: [goalBlock(r), mistakesBlock(res)],
        buttons: [['Weiter', () => { ctl.close(); done(); }]],
      });
      afterFx(r);
    },
  });
}

// Freies Vokabeltraining (aus dem Wörterbuch): gelernte Wörter, schwache bevorzugt
export function startVocabPractice(ids, done) {
  const idx = currentIndex(), pool = kanaUpTo(idx), wpool = wordsUpTo(idx).map(wordId);
  const q = ids.map((id, k) => exWord(k % 4 === 0 ? 'meaning' : k % 4 === 1 ? 'reverse' : rand(wordKinds(id, k % 3 === 2)), id, wpool, pool));
  runSession({
    queue: q, requeue: true, section: LESSONS[idx].section,
    onEnd(res, ctl) {
      if (!res) { S.save(); ctl.close(); done(); return; }
      const acc = res.graded ? res.firstTry / res.graded : 1;
      const r = reward(4 + Math.round(res.firstTry / 3), 2, { perfect: res.mistakes === 0 && res.graded >= 8 });
      resultScreen(ctl, {
        win: acc >= 0.7, perfect: res.mistakes === 0, sprite: acc >= 0.7 ? 'tama' : 'tamaSad',
        title: acc >= 0.7 ? 'Vokabeltraining geschafft!' : 'Gut geübt!',
        sub: acc >= 0.7 ? null : 'Die falschen Wörter kommen bald wieder – so bleiben sie hängen.',
        stats: [['Genauigkeit', Math.round(acc * 100) + '%', acc === 1 ? 'gold' : ''], ['XP', '+' + r.xp, 'blue'], ['Münzen', '+' + r.coins, 'gold']],
        extra: [goalBlock(r), mistakesBlock(res)],
        buttons: [['Weiter', () => { ctl.close(); done(); }]],
      });
      afterFx(r);
    },
  });
}
