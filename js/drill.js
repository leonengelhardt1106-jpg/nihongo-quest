// Dojo-Übungen: Kanji, Wörter in jeder Schrift, Umschreiben (Hiragana ↔ Katakana ↔ Kanji), Romaji-Eingabe
import { KANA, toHiragana, toKatakana } from './data/kana.js';
import { KANJI, kunPlain, kunShow } from './data/dojo.js';
import { wordId } from './data/course.js';
import * as S from './store.js';
import { speak, say } from './audio.js';
import { el, shake } from './ui.js';
import { addKind, WORDS, W, shuffle, pick, rand, morae, norm, kanaToRomaji, diffExplain, speakBtn, noListenBtn, canon, romajiLines, romajiOk, hasLatin, kbdRomaji, NOKBD } from './engine.js';

export const SCRIPTS = { hira: 'Hiragana', kata: 'Katakana', kanji: 'Kanji' };
export const SCRIPT_JP = { hira: 'ひらがな', kata: 'カタカナ', kanji: '漢字' };
const isHira = s => /^[ぁ-ゖー]+$/.test(s);
const isKataStr = s => /^[ァ-ヺー]+$/.test(s);
const hasKanji = s => /[一-龯々]/.test(s);
export const kanjiOf = s => [...s].filter(c => KANJI[c]);

export { canon };

// ---------- Schreibweisen eines Wortes ----------
const VOW = { a: 'あ', i: 'い', u: 'う', e: 'え', o: 'お' };
const lastVowel = ch => { const r = kanaToRomaji(toHiragana(ch)); return r.slice(-1); };
// ー ↔ ausgeschriebener Vokal: こーひー ⇄ こおひい, ガッコウ ⇄ ガッコー
function longAlts(kana) {
  const h = toHiragana(kana), out = new Set([h]);
  let ex = '', ex2 = '';
  for (const c of h) {
    if (c === 'ー') { const v = lastVowel(ex.slice(-1)); ex += VOW[v] || 'ー'; ex2 += v === 'o' ? 'う' : v === 'e' ? 'い' : VOW[v] || 'ー'; } else { ex += c; ex2 += c; }
  }
  out.add(ex); out.add(ex2);
  // umgekehrt: ou/ei/aa/ii/uu → ー
  let sh = '';
  for (const c of h) {
    const v = lastVowel(sh.slice(-1));
    if (sh && ((c === 'う' && (v === 'o' || v === 'u')) || (c === 'い' && (v === 'e' || v === 'i')) || (c === 'あ' && v === 'a') || (c === 'え' && v === 'e') || (c === 'お' && v === 'o'))) sh += 'ー'; else sh += c;
  }
  out.add(sh);
  return [...out];
}
export function goalsFor(w, s) {
  if (s === 'kanji') return [w[3]];
  const alts = longAlts(w[0]);
  return s === 'kata' ? [toKatakana(w[0]), ...alts.map(toKatakana)] : [toHiragana(w[0]), ...alts];
}
export const form = (w, s) => s === 'kanji' ? w[3] : s === 'kata' ? toKatakana(w[0]) : toHiragana(w[0]);

// ---------- Wort-Pools je Schrift ----------
// hira: reine Hiragana-Wörter (auch Kanji-Wörter, die man in Kana schreiben kann), kata: Katakana-Wörter, kanji: Wörter mit Kanji
export function wordPool(script, { kanjiFilter = null, charsOk = null, learned = false } = {}) {
  const out = [];
  for (const [id, { w }] of WORDS) {
    if (learned && !S.state.items[id]) continue;
    if (script === 'hira' && !isHira(w[0])) continue;
    if (script === 'kata' && !isKataStr(w[0])) continue;
    if (script === 'kanji' && !(w[3] && hasKanji(w[3]))) continue;
    if (script === 'kanji' && kanjiFilter && !kanjiOf(w[3]).some(c => kanjiFilter.has(c))) continue;
    if (script !== 'kanji' && charsOk && ![...w[0]].every(c => charsOk.has(c) || 'ーっッ'.includes(c))) continue;
    out.push(id);
  }
  return out;
}

// ---------- Kanji-Hilfen ----------
export const kid = k => 'j:' + k;
const readingsOf = k => [...KANJI[k].on.map(toHiragana), ...KANJI[k].kun.map(kunPlain)];
const readShow = k => [KANJI[k].on.join('・'), KANJI[k].kun.map(kunShow).join('・')].filter(Boolean).join('  /  ');
export const examples = k => [...WORDS.values()].map(x => x.w).filter(w => w[3]?.includes(k));
function kanjiLines(k) {
  const K = KANJI[k], ex = examples(k).slice(0, 2);
  return [
    `${k} = „${K.de}“` + (K.on.length ? ` · On: ${K.on.join('・')}` : '') + (K.kun.length ? ` · Kun: ${K.kun.map(kunShow).join('・')}` : ''),
    ex.length && 'Beispiel: ' + ex.map(w => `${w[3]} (${w[0]}) = ${w[2]}`).join(' · '),
  ].filter(Boolean);
}
function kanjiOthers(k, pool, n = 3, ok = () => true) {
  const de = new Set([KANJI[k].de]), out = [];
  const add = c => { if (out.length >= n || c === k || !KANJI[c] || de.has(KANJI[c].de) || !ok(c)) return; de.add(KANJI[c].de); out.push(c); };
  shuffle(pool.filter(c => KANJI[c]?.group === KANJI[k].group)).forEach(add);
  shuffle(pool).forEach(add);
  shuffle(Object.keys(KANJI)).forEach(add);
  return out;
}

// ---------- Aufgaben-Fabriken ----------
// Kanji → Bedeutung
export function exKanjiMeaning(k, pool) {
  const opts = shuffle([k, ...kanjiOthers(k, pool)]).map(c => ({ l: KANJI[c].de, ok: c === k, why: c !== k && `${c} bedeutet „${KANJI[c].de}“.` }));
  return { kind: 'dmc', prompt: 'Was bedeutet dieses Kanji?', show: { text: k, cls: 'jp kanji-big' }, opts, items: [kid(k)], solution: `${k} = ${KANJI[k].de}`, lines: kanjiLines(k), say: readingsOf(k)[0] };
}
// Bedeutung → Kanji wählen
export function exKanjiPick(k, pool) {
  const opts = shuffle([k, ...kanjiOthers(k, pool)]).map(c => ({ l: c, jp: true, ok: c === k, why: c !== k && `${c} bedeutet „${KANJI[c].de}“.` }));
  return { kind: 'dmc', prompt: 'Welches Kanji bedeutet das?', show: { text: '„' + KANJI[k].de + '“', cls: 'de' }, opts, items: [kid(k)], solution: `${k} = ${KANJI[k].de}`, lines: kanjiLines(k), say: readingsOf(k)[0] };
}
// Kanji → eine seiner Lesungen wählen
export function exKanjiReading(k, pool) {
  const K = KANJI[k], all = new Set(readingsOf(k));
  const right = rand([...K.on.map(r => ({ l: r, plain: toHiragana(r) })), ...K.kun.map(r => ({ l: kunShow(r), plain: kunPlain(r) }))]);
  const wrong = [];
  for (const c of shuffle([...pool, ...Object.keys(KANJI)])) {
    if (wrong.length >= 3 || c === k) continue;
    const r = rand([...KANJI[c].on.map(x => ({ l: x, plain: toHiragana(x), c })), ...KANJI[c].kun.map(x => ({ l: kunShow(x), plain: kunPlain(x), c }))]);
    if (!r || all.has(r.plain) || wrong.some(x => x.plain === r.plain)) continue;
    wrong.push(r);
  }
  const opts = shuffle([{ ...right, ok: true }, ...wrong]).map(o => ({ l: o.l, jp: true, ok: !!o.ok, why: !o.ok && `${o.l} ist eine Lesung von ${o.c} („${KANJI[o.c].de}“).` }));
  return { kind: 'dmc', prompt: 'Welche Lesung gehört zu diesem Kanji?', show: { text: k, cls: 'jp kanji-big', sub: '„' + K.de + '“' }, opts, items: [kid(k)], solution: `${k}: ${readShow(k)}`, lines: [...kanjiLines(k), 'Katakana = On-Lesung (chinesisch), Hiragana = Kun-Lesung (japanisch).'], say: right.plain };
}
// Lesung hören → Kanji wählen (ohne Kanji mit gleicher Lesung)
export function exKanjiListen(k, pool) {
  const r = readingsOf(k).filter(x => x.length > 1)[0] || readingsOf(k)[0];
  const others = kanjiOthers(k, pool, 3, c => !readingsOf(c).includes(r));
  const opts = shuffle([k, ...others]).map(c => ({ l: c, jp: true, ok: c === k, why: c !== k && `${c} liest man ${readingsOf(c).slice(0, 2).join(' / ')} („${KANJI[c].de}“).` }));
  const base = { kind: 'dmc', opts, items: [kid(k)], solution: `${k} = ${r} („${KANJI[k].de}“)`, lines: kanjiLines(k), say: r };
  return { ...base, prompt: 'Welches Kanji hörst du?', listen: r, alt: { ...base, prompt: 'Welches Kanji hat diese Lesung?', show: { text: r, cls: 'jp' } } };
}
// Lesung eines Kanji eintippen (On in Katakana, Kun in Hiragana, oder beliebig)
export function exKanjiType(k, want) {
  const K = KANJI[k];
  let goals, prompt;
  if (want === 'kata' && K.on.length) { goals = K.on; prompt = 'Schreibe eine On-Lesung in Katakana:'; }
  else if (want === 'hira' && K.kun.length) { goals = K.kun.map(kunPlain); prompt = 'Schreibe eine Kun-Lesung in Hiragana:'; }
  else { goals = readingsOf(k); prompt = 'Schreibe eine Lesung (Hiragana):'; want = 'hira'; }
  return { kind: 'dtype', input: 'jp', script: want, prompt, show: { text: k, cls: 'jp kanji-big', sub: '„' + K.de + '“' }, goals, anyReading: true,
    items: [kid(k)], solution: `${k}: ${readShow(k)}`, lines: kanjiLines(k), say: goals[0] };
}

// Kana-Zeichen: Hiragana ↔ Katakana-Zwilling
export function exKanaTwin(id, pool) {
  const k = KANA[id], to = k.script === 'hira' ? 'kata' : 'hira', conv = to === 'kata' ? toKatakana : toHiragana;
  const twin = conv(k.char), seen = new Set([k.romaji]), others = [];
  for (const x of shuffle([...pool.filter(p => KANA[p]?.group === k.group), ...pool, ...Object.keys(KANA).filter(p => KANA[p].group === k.group)])) {
    const q = KANA[x];
    if (!q || others.length >= 3 || seen.has(q.romaji) || q.group === 'ext') continue;
    seen.add(q.romaji); others.push(q);
  }
  const opts = shuffle([{ l: twin, ok: true }, ...others.map(q => ({ l: conv(q.char), why: `${conv(q.char)} ist „${q.romaji}“.` }))]).map(o => ({ ...o, jp: true }));
  return { kind: 'dmc', prompt: `Welches ${to === 'kata' ? 'Katakana' : 'Hiragana'} ist dasselbe?`, show: { text: k.char, cls: 'jp' }, opts, items: [id],
    solution: `${k.char} = ${twin} = ${k.romaji}`, lines: [k.hint && 'Merkhilfe: ' + k.hint].filter(Boolean), say: k.char };
}

// ----- Wörter -----
const wLines = w => [`${w[3] ? w[3] + ' · ' : ''}${w[0]} · ${w[1]} = „${w[2]}“`];
export const wSol = (id, s) => { const w = W(id); return `${form(w, s)}${s !== 'hira' && s !== 'kata' ? '' : w[3] ? '（' + w[3] + '）' : ''} · ${w[1]} · ${w[2]}`; };
// Lesen: Wort in Schrift s → Romaji (Kana-Wörter) bzw. Lesung (Kanji-Wörter, Kana oder Romaji)
export function exWordRead(id, s) {
  const w = W(id);
  return { kind: 'dtype', input: s === 'kanji' ? 'reading' : 'romaji', prompt: s === 'kanji' ? 'Wie liest man das? (Hiragana oder Romaji)' : 'Wie liest man das? Schreibe in Romaji:',
    show: { text: form(w, s), cls: 'jp' }, reveal: '„' + w[2] + '“', kana: w[0], romaji: w[1], goals: [toHiragana(w[0]), ...longAlts(w[0])],
    items: [id], solution: wSol(id, s), say: w[0], lines: wLines(w) };
}
// Schreiben: Romaji + Deutsch → in Schrift s tippen
export function exWordWrite(id, s) {
  const w = W(id);
  return { kind: 'dtype', input: 'jp', script: s, prompt: `Schreibe in ${SCRIPTS[s]}:`, noRomaji: true,
    show: { text: s === 'kanji' ? w[0] : w[1], cls: s === 'kanji' ? 'jp' : 'latin', sub: '„' + w[2] + '“' },
    goals: goalsFor(w, s), items: [id], solution: wSol(id, s), say: w[0], lines: s === 'kanji' ? [...wLines(w), 'Tipp: Lesung tippen und mit der Leertaste/Kandidatenleiste in Kanji umwandeln.'] : wLines(w) };
}
// Hören: Kana-Wörter tippen, Kanji-Wörter auswählen
export function exWordListen(id, s, pool) {
  const w = W(id);
  if (s === 'kanji') {
    const others = wordOthers(id, pool, 'kanji');
    const opts = shuffle([id, ...others]).map(x => ({ l: W(x)[3], jp: true, ok: x === id, why: x !== id && `${W(x)[3]} liest man ${W(x)[0]} („${W(x)[2]}“).` }));
    const base = { kind: 'dmc', opts, items: [id], solution: wSol(id, s), say: w[0], lines: wLines(w) };
    return { ...base, prompt: 'Welches Wort hörst du?', listen: w[0], alt: { ...base, prompt: 'Welches Wort ist das?', show: { text: w[0], cls: 'jp', sub: '„' + w[2] + '“' } } };
  }
  const write = exWordWrite(id, s);
  return { ...write, prompt: `Was hörst du? Schreibe in ${SCRIPTS[s]}:`, show: null, listen: w[0], alt: write, noRomaji: false, kana: w[0], romaji: w[1] };
}
// Umschreiben: Form in Schrift a zeigen → in Schrift b tippen
export function exWordConvert(id, a, b) {
  const w = W(id);
  return { kind: 'dtype', input: 'jp', script: b, prompt: `Schreibe in ${SCRIPTS[b]}:`, noRomaji: true, show: { text: form(w, a), cls: 'jp', sub: '„' + w[2] + '“' },
    peek: a === 'kanji' ? w[0] : null, goals: goalsFor(w, b), items: [id], solution: wSol(id, b), say: w[0],
    lines: [...wLines(w), b === 'kata' && a !== 'kata' ? 'Katakana: gleiche Laute, eckige Form – lange Vokale oft mit ー.' : b === 'hira' && a === 'kata' ? 'In Hiragana schreibt man ー meist als Vokal aus (コーヒー → こーひー oder こおひい).' : ''].filter(Boolean) };
}
// Bedeutung wählen (Zeitangriff)
export function exWordMeaning(id, s, pool) {
  const w = W(id), others = wordOthers(id, pool, null);
  const opts = shuffle([id, ...others]).map(x => ({ l: W(x)[2], ok: x === id, why: x !== id && `${form(W(x), s === 'kanji' && W(x)[3] ? 'kanji' : s === 'kanji' ? 'hira' : s)} = „${W(x)[2]}“` }));
  return { kind: 'dmc', prompt: 'Was bedeutet das?', show: { text: form(w, s), cls: 'jp' }, opts, items: [id], solution: wSol(id, s), say: w[0], lines: wLines(w) };
}
// Lesung eines Kanji-Worts wählen
export function exWordReadingMc(id, pool) {
  const w = W(id), ks = kanjiOf(w[3]);
  const sharing = pool.filter(x => x !== id && kanjiOf(W(x)[3] || '').some(c => ks.includes(c)));
  const out = [], seen = new Set([w[0]]);
  for (const x of [...shuffle(sharing), ...shuffle(pool), ...shuffle(wordPool('kanji'))]) { const v = W(x); if (out.length >= 3 || seen.has(v[0])) continue; seen.add(v[0]); out.push(x); }
  const opts = shuffle([id, ...out]).map(x => ({ l: W(x)[0], jp: true, ok: x === id, why: x !== id && `${W(x)[0]} ist ${W(x)[3] || W(x)[0]} („${W(x)[2]}“).` }));
  return { kind: 'dmc', prompt: 'Wie liest man das?', show: { text: w[3], cls: 'jp' }, opts, items: [id], solution: wSol(id, 'kanji'), say: w[0], lines: wLines(w) };
}
function wordOthers(id, pool, script, n = 3) {
  const t = W(id), out = [], de = new Set([t[2]]), jp = new Set([t[0]]);
  const add = x => { const w = WORDS.get(x)?.w; if (!w || out.length >= n || de.has(w[2]) || jp.has(w[0]) || (script === 'kanji' && !w[3])) return; de.add(w[2]); jp.add(w[0]); out.push(x); };
  shuffle(pool).forEach(add); shuffle(wordPool(script || 'hira')).forEach(add); shuffle([...WORDS.keys()]).forEach(add);
  return out;
}

// ---------- Darstellung: Multiple Choice ----------
addKind('dmc', (ex, api) => {
  const box = el('div.q');
  if (ex.show) box.append(...[el('div.big.' + ex.show.cls.split(' ').join('.'), ex.show.text), ex.show.sub && el('div.romaji', ex.show.sub)].filter(Boolean));
  if (ex.listen) box.append(speakBtn(ex.listen, true));
  const jp = ex.opts.some(o => o.jp);
  const long = ex.opts.some(o => o.l.length > 14);
  const grid = el('div.opts' + (jp ? '.jpopts' : '') + (long ? '.list' : ''));
  ex.opts.forEach(o => { const b = el('button.opt' + (o.jp ? '.jp' : ''), { onclick: () => choose(o, b) }, o.l); grid.append(b); });
  api.body.append(el('h2.prompt', ex.prompt), box, grid);
  if (ex.listen) { speak(ex.listen); api.body.append(noListenBtn(api)); }
  function choose(o, b) {
    if (api.locked) return;
    api.locked = true;
    [...grid.children].forEach(x => { x.disabled = true; });
    b.classList.add(o.ok ? 'right' : 'wrong');
    if (!o.ok) { grid.children[ex.opts.findIndex(p => p.ok)].classList.add('right'); shake(b); }
    api.grade(o.ok, { items: ex.items, solution: ex.solution, lines: o.ok ? [] : [o.why, ...(ex.lines || [])], say: ex.say });
  }
});

// ---------- Ohne japanische Tastatur: Schreibaufgabe → Auswahl der richtigen Schreibweise ----------
const DAKU = { か: 'が', き: 'ぎ', く: 'ぐ', け: 'げ', こ: 'ご', さ: 'ざ', し: 'じ', す: 'ず', せ: 'ぜ', そ: 'ぞ', た: 'だ', ち: 'ぢ', つ: 'づ', て: 'で', と: 'ど', は: 'ば', ひ: 'び', ふ: 'ぶ', へ: 'べ', ほ: 'ぼ' };
const SIMILAR = ['ぬめ', 'われね', 'るろ', 'さちき', 'はほ', 'いり', 'あお', 'シツ', 'ソン', 'クタ', 'アマ', 'ウワ', 'ヌス', 'コユ', 'チテ', 'ルレ', 'フワ', 'ノメ'];
const SMALLBIG = { ゃ: 'や', ゅ: 'ゆ', ょ: 'よ', ャ: 'ヤ', ュ: 'ユ', ョ: 'ヨ' };
function nearMisses(word, bad) {
  const ch = [...word], out = new Set();
  const put = arr => { const x = arr.join(''); if (x && !bad.has(x)) out.add(x); };
  ch.forEach((c, i) => {
    const h = toHiragana(c), isK = c !== h, conv = isK ? toKatakana : x => x;
    const d = DAKU[h] || Object.keys(DAKU).find(k => DAKU[k] === h);
    if (d) put([...ch.slice(0, i), conv(d), ...ch.slice(i + 1)]);
    const sim = SIMILAR.find(g => g.includes(c));
    if (sim) for (const o of sim) if (o !== c) put([...ch.slice(0, i), o, ...ch.slice(i + 1)]);
    if ('っッー'.includes(c)) put([...ch.slice(0, i), ...ch.slice(i + 1)]);
    if (SMALLBIG[c]) put([...ch.slice(0, i), SMALLBIG[c], ...ch.slice(i + 1)]);
    if (i > 0 && 'うい'.includes(c) && !'っッ'.includes(ch[i - 1])) put([...ch.slice(0, i), ...ch.slice(i + 1)]);
  });
  if (!/[っッ]/.test(word) && ch.length > 2) { const i = 1 + Math.floor(Math.random() * (ch.length - 2)); put([...ch.slice(0, i), /[ァ-ヺ]/.test(word) ? 'ッ' : 'っ', ...ch.slice(i)]); }
  return shuffle([...out]);
}
function kanjiMisses(word, bad) {
  const out = new Set(), ks = kanjiOf(word);
  for (const k of shuffle(ks)) {
    const sib = shuffle(Object.keys(KANJI).filter(c => c !== k && (KANJI[c].group === KANJI[k].group || readingsOf(c).some(r => readingsOf(k).includes(r)))));
    for (const c of sib.slice(0, 3)) { const x = word.replace(k, c); if (!bad.has(x)) out.add(x); }
  }
  for (const id of shuffle(wordPool('kanji'))) { if (out.size >= 6) break; const x = W(id)[3]; if (!bad.has(x) && kanjiOf(x).some(c => ks.includes(c))) out.add(x); }
  return shuffle([...out]);
}
export function dtypeMc(ex) {
  const right = ex.goals[0], bad = new Set(ex.goals.map(norm));
  let wrong = (ex.script === 'kanji' ? kanjiMisses(right, bad) : nearMisses(right, bad)).slice(0, 3);
  if (wrong.length < 3) {
    const conv = ex.script === 'kata' ? toKatakana : x => x;
    for (const id of shuffle(wordPool(ex.script === 'kanji' ? 'kanji' : 'hira'))) { if (wrong.length >= 3) break; const x = ex.script === 'kanji' ? W(id)[3] : conv(W(id)[0]); if (!bad.has(x) && !wrong.includes(x)) wrong.push(x); }
  }
  const why = x => ex.script === 'kanji' ? `${x} ist eine falsche Schreibweise – richtig: ${right}.` : (diffExplain(x, right)[0] || `${x} ist falsch geschrieben.`);
  const opts = shuffle([{ l: right, ok: true }, ...wrong.map(x => ({ l: x, why: why(x) }))]).map(o => ({ ...o, jp: true }));
  const mc = { kind: 'dmc', prompt: ex.prompt.replace(/^(Was hörst du\? )?Schreibe in (.+):$/, (m, l, s) => `${l ? 'Was hörst du? ' : ''}Welche Schreibweise in ${s} ist richtig?`), show: ex.show, listen: ex.listen, opts,
    items: ex.items, solution: ex.solution, lines: ex.lines, say: ex.say, retry: ex.retry, tries: ex.tries };
  if (ex.alt) mc.alt = dtypeMc(ex.alt);
  return mc;
}
NOKBD.dtype = ex => ex.input === 'jp' && ex.noRomaji ? dtypeMc(ex) : ex;

// ---------- Darstellung: Eintippen (Romaji, Lesung oder japanisch) ----------
const JP_PH = { hira: 'ひらがな で', kata: 'カタカナ で', kanji: 'かんじ で' };
addKind('dtype', (ex, api) => {
  const box = el('div.q');
  if (ex.show) box.append(...[el('div.big.' + ex.show.cls.split(' ').join('.'), ex.show.text), ex.show.sub && el('div.romaji', ex.show.sub)].filter(Boolean));
  if (ex.listen) box.append(speakBtn(ex.listen, true), el('button.speak.slow', { onclick: () => speak(ex.listen, 0.55), 'aria-label': 'Langsam' }, '🐢'));
  const roma = ex.input === 'romaji';
  const inp = el('input.jp-input' + (roma ? '.latin.romaji-input' : '.jp'), { type: 'text', lang: roma ? 'en' : 'ja', autocomplete: 'off', autocorrect: 'off', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'done',
    placeholder: roma ? 'z. B. sushi' : ex.input === 'reading' ? 'よみかた / romaji' : JP_PH[ex.script] || 'ここに にゅうりょく' });
  const romaOk = ex.input === 'jp' && !ex.noRomaji;
  if (romaOk && kbdRomaji()) inp.placeholder = 'Romaji oder かな';
  const tip = el('p.small.kbd-tip', roma ? '⌨️ Mit der normalen (lateinischen) Tastatur tippen. Lange Vokale: ō oder ou, ū oder uu.'
    : ex.input === 'reading' ? '⌨️ Lesung in Hiragana (japanische Tastatur) oder in Romaji tippen.'
    : romaOk ? `🌐 In ${SCRIPTS[ex.script] || 'Kana'} tippen – ohne japanische Tastatur gehen auch Romaji.`
    : ex.script === 'kanji' ? '🌐 Japanische Tastatur: Lesung tippen und in Kanji umwandeln.' : `🌐 Japanische Tastatur – in ${SCRIPTS[ex.script] || 'Kana'} schreiben.`);
  const swap = ex.input === 'jp' && ex.noRomaji && el('button.btn.ghost.small.hintbtn', { onclick: () => api.swap(dtypeMc(ex)) }, '⌨️ Keine japanische Tastatur? Stattdessen auswählen');
  const extra = el('div.romaji');
  const helpers = [];
  if (ex.reveal) helpers.push(el('button.btn.ghost.small.hintbtn', { onclick: e => { extra.textContent = ex.reveal; e.target.remove(); } }, '💡 Bedeutung zeigen'));
  if (ex.peek) helpers.push(el('button.btn.ghost.small.hintbtn', { onclick: e => { extra.textContent = 'Lesung: ' + ex.peek; e.target.remove(); } }, '💡 Lesung zeigen'));
  api.body.append(el('h2.prompt', ex.prompt), box, extra, inp, tip, ...helpers, swap || '');
  if (ex.listen) { speak(ex.listen); api.body.append(noListenBtn(api)); }
  api.action('Prüfen', check);
  inp.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); check(); } });
  inp.focus();
  function warn(t) { tip.textContent = t; tip.classList.add('warn'); shake(inp); }
  function check() {
    if (api.locked) return;
    const raw = inp.value.trim(), v = norm(raw);
    if (!v) { shake(inp); return; }
    const latin = /[a-zāīūēō]/i.test(v), kana = /[぀-ヿ一-龯]/.test(v);
    if (roma && kana) return warn('⚠️ Hier bitte Romaji (lateinische Buchstaben) tippen – wechsle mit 🌐 zur normalen Tastatur.');
    if (ex.input === 'jp' && latin && ex.noRomaji) return warn('⚠️ Das sind lateinische Buchstaben – hier geht es um die Schreibweise. Wechsle mit 🌐 zur japanischen Tastatur oder tippe auf „Stattdessen auswählen“.');
    api.locked = true; inp.disabled = true; inp.blur();
    let ok, lines = [];
    if (romaOk && latin) {
      ok = romajiOk(v, ex.goals, [ex.romaji]);
      if (!ok) lines = romajiLines(v, ex.kana || ex.goals[0]);
    } else if (roma || (ex.input === 'reading' && latin)) {
      const c = canon(v);
      ok = c === canon(ex.romaji) || c === canon(kanaToRomaji(ex.kana));
      if (!ok) lines = romajiLines(v, ex.kana);
    } else if (ex.input === 'reading') {
      const h = toHiragana(v);
      ok = ex.goals.map(norm).includes(h);
      if (!ok) lines = diffExplain(h, toHiragana(ex.kana));
    } else {
      const goals = ex.goals.map(norm);
      ok = goals.includes(v);
      if (!ok) {
        const want = ex.script;
        if (want === 'kata' && goals.includes(toKatakana(v))) lines.push('Das ist Hiragana – hier ist Katakana gefragt.');
        else if (want === 'hira' && goals.includes(toHiragana(v))) lines.push('Das ist Katakana – hier ist Hiragana gefragt.');
        else if (want === 'kanji' && !/[一-龯]/.test(v)) lines.push('Das ist nur die Lesung – wandle sie mit der Tastatur in Kanji um (Leertaste oder Vorschlagsleiste).');
        else if (!ex.anyReading && /^[぀-ヿー]+$/.test(v)) lines.push(...diffExplain(v, ex.goals[0]));
      }
    }
    if (!ok) lines.push('Deine Eingabe: ' + raw);
    api.grade(ok, { items: ex.items, solution: ex.solution, lines: ok ? [] : [...lines, ...(ex.lines || [])], override: !ok, say: ex.say });
  }
});

// ---------- Neues Kanji vorstellen ----------
addKind('kintro', (ex, api) => {
  const K = KANJI[ex.k], exs = examples(ex.k).slice(0, 3), r0 = K.kun[0] ? kunPlain(K.kun[0]) : readingsOf(ex.k)[0];
  api.body.append(el('div.card.intro.kintro',
    el('div.tag.tag-new', '✦ Neues Kanji'),
    el('div.big.jp.kanji-big', ex.k),
    el('div.meaning', K.de),
    el('div.kj-reads',
      K.on.length && el('div', el('small', 'On '), el('b.jp', K.on.join('・'))),
      K.kun.length && el('div', el('small', 'Kun '), el('b.jp', K.kun.map(kunShow).join('・')))),
    exs.length && el('div.kj-ex', exs.map(w => el('button.kj-exw', { onclick: () => speak(w[0]) }, el('b.jp', w[3]), el('span.jp', w[0]), el('small', w[2])))),
    speakBtn(r0)));
  say(r0);
  api.next();
});

export { kunShow, readShow, readingsOf };
