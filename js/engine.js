// Übungs-Engine: Aufgaben erzeugen, anzeigen, prüfen und JEDEN Fehler erklären
import { KANA, confusionNote, toHiragana, toKatakana } from './data/kana.js';
import { LESSONS, wordId } from './data/course.js';
import { DOJO_WORDS } from './data/dojo.js';
import * as S from './store.js';
import { sfx, speak, say, audioPaused, pauseAudio } from './audio.js';
import { el, clear, spr, sprite, shake, flash, confirmBox, confetti, toast } from './ui.js';
import { sparksAt, celebrate, calmFx, lightRays } from './fx.js';
import { musicMode } from './music.js';

// ---------- Hilfsfunktionen ----------
export const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const pick = (a, n) => shuffle(a).slice(0, n);
export const rand = a => a[Math.floor(Math.random() * a.length)];

// Alle Wörter: id → { w, section, index (erste Lektion) }
export const WORDS = new Map();
LESSONS.forEach(l => (l.words || []).forEach(w => { const id = wordId(w); if (!WORDS.has(id)) WORDS.set(id, { w, section: l.section, index: l.index }); }));
// Extra-Wörter aus dem Dojo (nicht im Kurs) – erscheinen im Wörterbuch erst, wenn geübt
DOJO_WORDS.forEach(w => { const id = wordId(w); if (!WORDS.has(id)) WORDS.set(id, { w, dojo: true }); });
export const W = id => WORDS.get(id).w;

export const romajiOn = sec => { const m = S.state.settings.romaji; return m === 'on' || (m === 'auto' && (sec?.num ?? 1) < 4); };
export const isKata = s => /[ァ-ヺ]/.test(s);
const SMALL = 'ゃゅょぁぃぅぇぉャュョァィゥェォ';
export function morae(s) { const o = []; for (const c of s) { if (SMALL.includes(c) && o.length) o[o.length - 1] += c; else o.push(c); } return o; }
const findKana = ch => KANA['h:' + ch] || KANA['k:' + ch];
const NO_SOUND = new Set(['h:ぢ', 'h:づ', 'h:を', 'k:ヂ', 'k:ヅ', 'k:ヲ']); // klingen wie じ/ず/お → nur lesen üben
export const soundOk = id => !NO_SOUND.has(id);
export const norm = s => s.normalize('NFKC').replace(/[\s　。、．，.,!！?？「」]/g, '');
export const itemLabel = id => KANA[id] ? `${KANA[id].char} ${KANA[id].romaji}` : id.startsWith('s:') ? `${sentJp(SE(id))} = ${SE(id).de}` : WORDS.has(id) ? `${W(id)[0]} = ${W(id)[2]}` : id;
export const wordSol = id => { const w = W(id); return `${w[0]}${w[3] ? '（' + w[3] + '）' : ''} · ${w[1]} · ${w[2]}`; };

// ---------- Ablenker (falsche Antwortoptionen) ----------
function kanaOptions(id, pool, n = 3) {
  const k = KANA[id], seen = new Set([k.romaji]), out = [];
  const add = x => { const q = KANA[x]; if (!q || x === id || q.script !== k.script || seen.has(q.romaji) || out.length >= n) return; seen.add(q.romaji); out.push(x); };
  const cands = pool.filter(x => KANA[x]?.script === k.script);
  shuffle(cands.filter(x => confusionNote(KANA[x].char, k.char))).slice(0, 1).forEach(add);
  shuffle(cands.filter(x => KANA[x].group === k.group)).forEach(add);
  shuffle(cands).forEach(add);
  if (out.length < n) shuffle(Object.keys(KANA).filter(x => KANA[x].group === k.group)).forEach(add);
  return out;
}
function wordOptions(id, wpool, n = 3) {
  const t = W(id), out = [], de = new Set([t[2]]), jp = new Set([t[0]]);
  const add = x => { const w = WORDS.get(x)?.w; if (!w || out.length >= n || de.has(w[2]) || jp.has(w[0])) return; de.add(w[2]); jp.add(w[0]); out.push(x); };
  const kata = isKata(t[0]);
  shuffle(wpool.filter(x => WORDS.has(x) && isKata(W(x)[0]) === kata)).forEach(add);
  shuffle(wpool).forEach(add);
  shuffle([...WORDS.keys()].filter(x => !WORDS.get(x).dojo)).forEach(add);
  return out;
}

// ---------- Aufgaben-Fabriken ----------
export function exKana(q, id, pool) {
  if (q !== 'k2r' && !soundOk(id)) q = 'k2r';
  return { kind: 'mc', q, item: id, answer: id, opts: shuffle([id, ...kanaOptions(id, pool)]) };
}
export function exTypeKana(id) {
  return { kind: 'type', item: id, target: KANA[id].char, alts: [], kata: KANA[id].script === 'kata' };
}
export function wordKinds(id, typing = true) {
  const k = ['meaning', 'reverse', 'listenWord'];
  if (morae(W(id)[0]).length >= 2) k.push('build');
  if (typing) k.push('type');
  return k;
}
export function exWord(q, id, wpool, kpool) {
  const w = W(id);
  if (q === 'type') return { kind: 'type', item: id, target: w[0], alts: w[3] ? [w[3]] : [], kata: isKata(w[0]) };
  if (q === 'build') {
    const m = morae(w[0]), script = isKata(w[0]) ? 'kata' : 'hira';
    const extra = pick([...new Set(kpool.filter(x => KANA[x].script === script && KANA[x].group !== 'yoon').map(x => KANA[x].char))].filter(c => !m.includes(c)), m.length <= 2 ? 2 : 3);
    return { kind: 'build', item: id, tiles: shuffle([...m, ...extra]) };
  }
  return { kind: 'mc', q, item: id, answer: id, opts: shuffle([id, ...wordOptions(id, wpool)]) };
}

// ---------- Erklärungen ----------
function explainKana(chosen, answer) {
  const a = KANA[answer], c = KANA[chosen], out = [];
  if (c && c.id !== a.id) out.push(`Du hast „${c.char}“ gewählt – das ist „${c.romaji}“.`);
  const conf = c ? confusionNote(c.char, a.char) : '';
  if (conf) out.push('Achtung, Verwechslungsgefahr: ' + conf);
  if (a.hint) out.push(`Merkhilfe ${a.char}: ${a.hint}`);
  return out;
}
function explainWord(chosen, answer) {
  const a = W(answer), c = WORDS.get(chosen)?.w, out = [];
  out.push(`${a[0]} (${a[1]}) bedeutet „${a[2]}“.`);
  if (c && chosen !== answer) out.push(`${c[0]} (${c[1]}) – deine Wahl – bedeutet „${c[2]}“.`);
  return out;
}
export function diffExplain(typed, target) {
  const a = morae(typed), b = morae(target);
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    if (a[i] === b[i]) continue;
    if (a[i] == null) return [`Es fehlt etwas am Ende: „${b.slice(i).join('')}“.`];
    if (b[i] == null) return [`Am Ende ist zu viel: „${a.slice(i).join('')}“.`];
    const PW = { わ: 'は', え: 'へ', お: 'を' };
    if (PW[a[i]] === b[i]) return [`Zeichen ${i + 1}: Die Partikel „${KANA['h:' + b[i]] && ({ は: 'wa', へ: 'e', を: 'o' })[b[i]]}“ schreibt man mit ${b[i]}, nicht mit ${a[i]} (auch in こんにちは / こんばんは).`];
    if (/[っッ]/.test(a[i] + b[i])) return ['Achte auf das kleine っ/ッ – es verdoppelt den folgenden Konsonanten (kurze Pause).'];
    if (/[ーうい]/.test(b[i]) && a[i + 1] === b[i + 1]) return [`An Stelle ${i + 1} fehlt die Vokal-Verlängerung „${b[i]}“ – lange Vokale ändern die Bedeutung!`];
    const ka = findKana(a[i]), kb = findKana(b[i]);
    const out = [`Zeichen ${i + 1}: Du hast „${a[i]}“${ka ? ` (${ka.romaji})` : ''} geschrieben, richtig ist „${b[i]}“${kb ? ` (${kb.romaji})` : ''}.`];
    const c = confusionNote(a[i], b[i]);
    if (c) out.push('Verwechslungsgefahr: ' + c);
    else if (kb?.hint) out.push(`Merkhilfe ${b[i]}: ${kb.hint}`);
    if (ka && kb && ka.romaji === kb.romaji) out.push('Gleicher Laut, aber anderes Zeichen – hier wird die gezeigte Schreibweise erwartet.');
    return out;
  }
  return [];
}

export function speakBtn(text, big = false) {
  return el('button.speak' + (big ? '.big-speak' : ''), { onclick: e => { e.stopPropagation(); speak(text); }, 'aria-label': 'Anhören' }, spr('speaker', big ? 8 : 4));
}

// ---------- Neue Wörter (blau) & Nachschlagen per Antippen ----------
export const isNewWord = id => { const it = S.state.items[id]; return !it || it.seen < 3; };
let popEl = null;
function closePop() { popEl?.remove(); popEl = null; }
export function wordPop(anchor, w, note) {
  closePop();
  const r = anchor.getBoundingClientRect();
  popEl = el('div.wpop', { onclick: e => e.stopPropagation() },
    w ? [el('div.wp-top', el('b.jp', w[0]), w[3] && el('span.jp.wp-kj', w[3]), speakBtn(w[0])), el('div.wp-ro', w[1]), el('div.wp-de', w[2])] : el('div.wp-de', note));
  document.body.append(popEl);
  const pw = popEl.offsetWidth;
  popEl.style.left = Math.max(8, Math.min(innerWidth - pw - 8, r.left + r.width / 2 - pw / 2)) + 'px';
  popEl.style.top = (r.bottom + 8) + 'px';
  setTimeout(() => addEventListener('pointerdown', closePop, { once: true }), 0);
}
// Satz als antippbare Wörter: neue Wörter blau, Partikel mit Erklärung
export function sentLine(t) {
  const line = el('div.sent.jp.tokline');
  t.toks.forEach((x, k) => {
    const hid = x[1] && 'w:' + x[0] + '#' + x[1], id = hid && WORDS.has(hid) ? hid : 'w:' + x[0], w = WORDS.get(id)?.w, part = PART[x[0]];
    const sp = el('span.tk' + (w ? '.tw' : part ? '.tp' : '') + (w && isNewWord(id) ? '.nw' : ''), x[0]);
    if (w || part) sp.addEventListener('click', e => { e.stopPropagation(); sfx('select'); wordPop(sp, w, part); });
    line.append(sp, k < t.toks.length - 1 ? ' ' : '');
  });
  line.append(endMark(t));
  return line;
}

const PRAISE = ['すごい！ Super!', 'せいかい！ Richtig!', 'いいね！ Gut so!', 'かんぺき！ Perfekt!', 'そのとおり！ Genau!'];
const OOPS = ['ざんねん… Nicht ganz.', 'おしい！ Knapp daneben.', 'あれ？ Fast!'];


// ---------- Sätze ----------
export const SENTS = new Map();
export function parseSent(arr, extra = {}) {
  const [tok, de, alts = [], note = ''] = arr;
  const split = t => t.trim().split(/\s+/).map(x => x.split('|'));
  const toks = split(tok);
  return { id: 's:' + toks.map(t => t[0]).join(''), toks, de, note, variants: [toks, ...alts.map(split)], ...extra };
}
LESSONS.forEach(l => (l.sents || []).forEach(a => { const t = parseSent(a, { section: l.section, index: l.index }); if (!SENTS.has(t.id)) SENTS.set(t.id, t); }));
export const SE = id => SENTS.get(id);
const endMark = t => /\?\s*$/.test(t.de) ? '？' : '。';
export const sentJp = t => t.toks.map(x => x[0]).join(' ') + endMark(t);
export const sentKanji = t => t.toks.map(x => x[1] || x[0]).join('') + endMark(t);
export const sentKana = t => t.toks.map(x => x[0]).join('');
const sentSol = id => `${sentJp(SE(id))}  ·  ${SE(id).de}`;
const ROMA = new Map([...WORDS.values()].map(({ w }) => [w[0], w[1]]));
const PARTICLE_R = { は: 'wa', へ: 'e', を: 'o' };
export function kanaToRomaji(str) {
  let out = '';
  for (let i = 0; i < str.length;) {
    const c = str[i];
    if (c === 'っ' || c === 'ッ') { const nx = findKana(str.slice(i + 1, i + 3)) || findKana(str[i + 1]); if (nx) out += nx.romaji[0] === 'c' ? 't' : nx.romaji[0]; i++; continue; }
    if (c === 'ー') { const v = out.slice(-1); out = out.slice(0, -1) + ({ a: 'ā', i: 'ī', u: 'ū', e: 'ē', o: 'ō' }[v] || v); i++; continue; }
    const k2 = i + 1 < str.length ? findKana(str.slice(i, i + 2)) : null;
    if (k2) { out += k2.romaji; i += 2; continue; }
    const k1 = findKana(c); out += k1 ? k1.romaji : c; i++;
  }
  return out;
}
export const sentRomaji = t => t.toks.map(x => PARTICLE_R[x[0]] || ROMA.get(x[0]) || kanaToRomaji(x[0])).join(' ');

// ---------- Romaji-Eingabe (ohne japanische Tastatur) ----------
// Normalisiert Lautschrift: Hepburn/Kunrei, Makrons, ou/oo, ee/ei, nn … zählen gleich
export function canon(s) {
  s = s.toLowerCase().normalize('NFC').replace(/[\s\-'’.・,。、!?！？]/g, '');
  s = s.replace(/[āâ]/g, 'aa').replace(/[īî]/g, 'ii').replace(/[ūû]/g, 'uu').replace(/[ēê]/g, 'ee').replace(/[ōô]/g, 'ou');
  s = s.replace(/tch/g, 'cch').replace(/jy/g, 'j').replace(/chy/g, 'ch');
  s = s.replace(/shi/g, 'si').replace(/sh/g, 'sy').replace(/chi/g, 'ti').replace(/ch/g, 'ty').replace(/c/g, 't');
  s = s.replace(/tsu/g, 'tu').replace(/fu/g, 'hu').replace(/ji/g, 'zi').replace(/j/g, 'zy').replace(/du/g, 'zu').replace(/di/g, 'zi');
  s = s.replace(/m(?=[bpm])/g, 'n').replace(/oo/g, 'ou').replace(/ee/g, 'ei').replace(/nn(?=[^aiueoy]|$)/g, 'n');
  return s;
}
export const hasLatin = v => /[a-zāīūēōâîûêô]/i.test(v);
export const kbdRomaji = () => S.state.settings.kbd === 'romaji';
// Stimmt eine Romaji-Eingabe mit einer der Kana-Lösungen (oder Romaji-Formen) überein?
export function romajiOk(v, kana = [], roma = []) {
  const c = canon(v);
  return kana.some(k => k && !/[一-龯々]/.test(k) && canon(kanaToRomaji(k)) === c) || roma.some(r => r && canon(r) === c);
}
// Romaji-Formen eines Satzes: Partikel gesprochen (wa/e/o) und geschrieben (ha/he/wo)
export const sentRomajiForms = t => t.variants.flatMap(vt => {
  const kana = vt.map(x => x.find(a => !/[一-龯々]/.test(a)) || x[0]);
  return [kana.map(k => PARTICLE_R[k] || ROMA.get(k) || kanaToRomaji(k)).join(''), kanaToRomaji(kana.join(''))];
});
const longless = s => s.replace(/([aiueo])\1/g, '$1').replace(/ou/g, 'o').replace(/ei/g, 'e');
export function romajiLines(typed, kana) {
  const a = canon(typed), b = canon(kanaToRomaji(kana)), out = [];
  if (longless(a) === longless(b)) out.push('Fast! Achte auf die langen Vokale (ā/aa, ō/ou, ū/uu, ē/ei, ī/ii) – lang und kurz sind verschiedene Wörter.');
  else if (a.replace(/(.)\1/g, '$1') === b.replace(/(.)\1/g, '$1')) out.push('Fast! Achte auf das kleine っ/ッ – es verdoppelt den Konsonanten (z. B. kitte, gakkō).');
  out.push('Silbe für Silbe: ' + morae(kana).map(m => `${m} ${m === 'ー' ? '(lang)' : /[っッ]/.test(m) ? '(doppelt)' : kanaToRomaji(m) || m}`).join(' · '));
  return out;
}
const KBD_TIP ='⌨️ Ohne japanische Tastatur? Romaji zählen auch – z. B. „kakkoii“ für かっこいい.';
// Tippaufgaben, bei denen Romaji die Lösung verraten würden, werden zu Auswahlaufgaben
export const NOKBD = {};
export function noKbd(ex) {
  if (ex.kind === 'type' && KANA[ex.item]) return { ...exKana('r2k', ex.item, Object.keys(KANA).filter(x => KANA[x].script === KANA[ex.item].script)), retry: ex.retry, tries: ex.tries };
  return NOKBD[ex.kind]?.(ex) || ex;
}
// Knopf, um eine Tippaufgabe ohne japanische Tastatur als Auswahl zu lösen
const swapBtn = (ex, api) => el('button.btn.ghost.small.hintbtn', { onclick: () => api.swap(noKbd(ex)) }, '⌨️ Keine japanische Tastatur? Stattdessen auswählen');
const PART = {
  'は': 'は (wa) markiert das Thema: „Was X betrifft …“', 'を': 'を (o) markiert das Objekt – das, was man möchte/tut',
  'の': 'の (no) verbindet wie „von“: わたし の なまえ = mein Name', 'か': 'か am Satzende macht eine Frage',
  'から': 'から = „aus / von … her“', 'で': 'で = „mit / per“ oder Ort einer Handlung', 'ね': 'ね = „…, nicht wahr?“', 'です': 'です steht am Satzende („ist / bin“)',
};
function explainSentChoice(chosen, answer) {
  const a = SE(answer), c = SE(chosen), out = [`„${sentJp(a)}“ bedeutet: „${a.de}“`];
  if (c && chosen !== answer) out.push(`Deine Wahl „${sentJp(c)}“ bedeutet: „${c.de}“`);
  if (a.note) out.push('💡 ' + a.note);
  return out;
}
function explainSentParts(parts, t) {
  const tgt = t.toks.map(x => x[0]), out = [];
  const same = [...parts].sort().join() === [...tgt].sort().join();
  if (same) out.push('Die Wörter stimmen – nur die Reihenfolge nicht. Faustregel: Thema は … Objekt を … am Ende Verb / です.');
  else for (let i = 0; i < Math.max(parts.length, tgt.length); i++) {
    if (parts[i] === tgt[i]) continue;
    if (parts[i] == null) { out.push(`Es fehlt noch: „${tgt.slice(i).join(' ')}“.`); break; }
    if (tgt[i] == null) { out.push(`Zu viel: „${parts.slice(i).join(' ')}“ gehört nicht in den Satz.`); break; }
    out.push(`Baustein ${i + 1}: „${parts[i]}“ statt „${tgt[i]}“.`);
    if (PART[tgt[i]]) out.push('Partikel ' + PART[tgt[i]] + '.');
    else if (PART[parts[i]]) out.push(PART[parts[i]] + ' – passt hier aber nicht.');
    break;
  }
  if (t.note) out.push('💡 ' + t.note);
  return out;
}
const reEsc = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const variantRe = v => new RegExp('^' + v.map(alts => '(?:' + alts.map(a => reEsc(norm(a))).join('|') + ')').join('') + '$');
function sentOptions(id, spool, n = 3) {
  const t = SE(id), out = [], de = new Set([t.de]), jp = new Set([sentKana(t)]);
  const add = x => { const o = SENTS.get(x); if (!o || out.length >= n || de.has(o.de) || jp.has(sentKana(o))) return; de.add(o.de); jp.add(sentKana(o)); out.push(x); };
  shuffle(spool).forEach(add); shuffle([...SENTS.keys()]).forEach(add);
  return out;
}
export function exSent(q, id, spool) {
  const t = SE(id);
  if (q === 'sentBuild' || q === 'sentListen') {
    const mine = t.toks.map(x => x[0]);
    const others = [...new Set(spool.filter(x => x !== id && SENTS.has(x)).flatMap(x => SE(x).toks.map(y => y[0])))].filter(y => !mine.includes(y));
    const extra = pick(others.length >= 2 ? others : [...others, 'を', 'は', 'か', 'の'].filter(y => !mine.includes(y)), mine.length <= 2 ? 2 : 3);
    return { kind: q, item: id, tiles: shuffle([...mine, ...extra]) };
  }
  if (q === 'sentType') return { kind: 'sentType', item: id };
  return { kind: 'mc', q, item: id, answer: id, opts: shuffle([id, ...sentOptions(id, spool)]) };
}

// ---------- Zahlen ----------
const ND = ['', 'いち', 'に', 'さん', 'よん', 'ご', 'ろく', 'なな', 'はち', 'きゅう'];
const NH = ['', 'ひゃく', 'にひゃく', 'さんびゃく', 'よんひゃく', 'ごひゃく', 'ろっぴゃく', 'ななひゃく', 'はっぴゃく', 'きゅうひゃく'];
const NS = ['', 'せん', 'にせん', 'さんぜん', 'よんせん', 'ごせん', 'ろくせん', 'ななせん', 'はっせん', 'きゅうせん'];
const KD = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
function parts4(n, naive) {
  const th = Math.floor(n / 1000), h = Math.floor(n / 100) % 10, t = Math.floor(n / 10) % 10, o = n % 10, r = [];
  if (th) r.push([naive ? (th > 1 ? ND[th] : '') + 'せん' : NS[th], th * 1000]);
  if (h) r.push([naive ? (h > 1 ? ND[h] : '') + 'ひゃく' : NH[h], h * 100]);
  if (t) r.push([(t > 1 ? ND[t] : '') + 'じゅう', t * 10]);
  if (o) r.push([ND[o], o]);
  return r;
}
export function numParts(n, naive = false) {
  const man = Math.floor(n / 10000), r = [];
  if (man) r.push([parts4(man, naive).map(p => p[0]).join('') + 'まん', man * 10000]);
  r.push(...parts4(n % 10000, naive));
  return r.length ? r : [['ゼロ', 0]];
}
export const numKana = (n, naive) => numParts(n, naive).map(p => p[0]).join('');
const kanji4 = n => { const th = Math.floor(n / 1000), h = Math.floor(n / 100) % 10, t = Math.floor(n / 10) % 10, o = n % 10;
  return (th ? (th > 1 ? KD[th] : '') + '千' : '') + (h ? (h > 1 ? KD[h] : '') + '百' : '') + (t ? (t > 1 ? KD[t] : '') + '十' : '') + (o ? KD[o] : ''); };
export const numKanji = n => (n >= 10000 ? kanji4(Math.floor(n / 10000)) + '万' : '') + kanji4(n % 10000);
const numDigits = (n, yen) => n.toLocaleString('ja-JP') + (yen ? '円' : '');
const numRead = (n, yen) => numKana(n) + (yen ? 'えん' : '');
function numExplain(n) {
  const out = [`${n.toLocaleString('de-DE')} = ` + numParts(n).map(([r, v]) => `${r} (${v.toLocaleString('de-DE')})`).join(' + ')];
  const naive = numKana(n, true);
  if (naive !== numKana(n)) out.push(`Lautwandel beachten: nicht „${naive}“, sondern „${numKana(n)}“ (300 さんびゃく, 600 ろっぴゃく, 800 はっぴゃく, 3000 さんぜん, 8000 はっせん).`);
  return out;
}
export function exNum(q, n, yen) {
  const near = [n + 10, n - 10, n + 100, n - 100, n * 10, Math.floor(n / 10), n + 1, n - 1, Number(String(n).split('').reverse().join(''))]
    .filter(x => x > 0 && x !== n && x < 100000);
  const others = pick([...new Set(near)], 3);
  return { kind: 'num', q, n, yen: !!yen, others };
}

// ---------- Uhrzeit ----------
const HR = ['', 'いち', 'に', 'さん', 'よ', 'ご', 'ろく', 'しち', 'はち', 'く', 'じゅう', 'じゅういち', 'じゅうに'];
const HR_NAIVE = { 4: 'よん', 7: 'なな', 9: 'きゅう' };
const MIN1 = ['', 'いっぷん', 'にふん', 'さんぷん', 'よんぷん', 'ごふん', 'ろっぷん', 'ななふん', 'はっぷん', 'きゅうふん'];
const ONE = ['', 'いち', 'に', 'さん', 'よん', 'ご', 'ろく', 'なな', 'はち', 'きゅう'];
const TENS = ['', 'じゅう', 'にじゅう', 'さんじゅう', 'よんじゅう', 'ごじゅう'];
function minKana(m, naive) {
  if (!m) return '';
  if (m === 30 && !naive) return 'はん';
  const t = Math.floor(m / 10), o = m % 10;
  if (naive) return (t ? TENS[t] : '') + ONE[o] + 'ふん';
  return o ? (t ? TENS[t] : '') + MIN1[o] : (t > 1 ? ONE[t] : '') + 'じゅっぷん';
}
export const timeKana = (h, m, naive) => (naive && HR_NAIVE[h] || HR[h]) + 'じ' + minKana(m, naive);
const timeDigits = (h, m) => h + ':' + String(m).padStart(2, '0');
const timeKanji = (h, m) => numKanji(h) + '時' + (m ? (m === 30 ? '半' : numKanji(m) + '分') : '');
function timeExplain(h, m, picked) {
  const out = [`${timeDigits(h, m)} = ${HR[h]}じ (${h} Uhr)` + (m ? ` + ${minKana(m)} (${m === 30 ? 'halb' : m + ' Min.'})` : '')];
  if (HR_NAIVE[h]) out.push(`Achtung: ${h} Uhr heißt ${HR[h]}じ – nicht ${HR_NAIVE[h]}じ!`);
  if (m === 30) out.push('はん (半) = halb: :30 sagt man meist はん – さんじゅっぷん ist auch richtig.');
  else if (m && minKana(m) !== minKana(m, true)) out.push('Minuten: 1, 3, 4, 6, 8, 10 → いっぷん, さんぷん, よんぷん, ろっぷん, はっぷん, じゅっぷん – sonst ふん (にふん, ごふん, ななふん, きゅうふん).');
  if (picked) out.push('Deine Wahl: ' + picked);
  return out;
}
export function exTime(q, h, m) {
  const near = [[h, m + 5], [h, m - 5], [h + 1, m], [h - 1, m], [h, (m + 30) % 60], [h + 2, m], [h, m + 10]]
    .filter(([a, b]) => a >= 1 && a <= 12 && b >= 0 && b < 60 && !(a === h && b === m));
  const seen = new Set(), others = [];
  for (const t of shuffle(near)) { const k = t.join(':'); if (!seen.has(k) && others.length < 3) { seen.add(k); others.push(t); } }
  return { kind: 'time', q, h, m, others };
}

// ---------- Höraufgaben pausieren ----------
const sayAuto = t => say(t);
const LISTEN = { listen: 'r2k', listenWord: 'reverse' };
export const typeInput = (ph = 'ここに にゅうりょく') => el('input.jp-input.jp', { type: 'text', lang: kbdRomaji() ? 'en' : 'ja', autocomplete: 'off', autocorrect: 'off', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'done', placeholder: kbdRomaji() ? 'Romaji oder かな' : ph });
export const listenQ = q => q in LISTEN;
// Wandelt eine Höraufgabe in eine gleichwertige Leseaufgabe um (bei Pause)
export function noAudio(ex) {
  if (ex.listen && ex.alt) return ex.alt;
  if (ex.kind === 'mc' && listenQ(ex.q)) return { ...ex, q: LISTEN[ex.q] };
  if (ex.kind === 'sentListen') return { ...ex, kind: 'sentBuild' };
  if (ex.kind === 'num' && ex.q === 'numListen') return { ...ex, q: 'numRead' };
  if (ex.kind === 'time' && ex.q === 'timeListen') return { ...ex, q: 'timeRead' };
  return ex;
}
export function noListenBtn(api) {
  return el('button.btn.ghost.small.nolisten', { onclick: () => { pauseAudio(15); api.rerender(); } }, '🔇 Kann gerade nicht zuhören (15 Min.)');
}

// ---------- Darstellung der Aufgaben ----------
const R = {};
export const addKind = (name, fn) => { R[name] = fn; };

R.intro = (ex, api) => {
  const k = KANA[ex.item];
  const twin = k.script === 'kata' ? toHiragana(k.char) : null;
  api.body.append(el('div.card.intro',
    el('div.tag', k.script === 'hira' ? 'Neues Hiragana' : 'Neues Katakana'),
    el('div.big.jp', k.char),
    el('div.romaji', k.romaji),
    speakBtn(k.char),
    k.hint && el('p.hint', '💡 ' + k.hint),
    twin && twin !== k.char && el('p.small', 'Hiragana-Gegenstück: ', el('span.jp', twin))));
  say(k.char);
  api.next();
};

R.word = (ex, api) => {
  const w = W(ex.item);
  api.body.append(el('div.card.intro.wordcard',
    el('div.tag.tag-new', '✦ Neues Wort'),
    el('div.big.jp.word.nw', w[0]),
    w[3] && el('div.kanji.jp', 'Kanji: ' + w[3]),
    el('div.romaji', w[1]),
    el('div.meaning', w[2]),
    speakBtn(w[0])));
  say(w[0]);
  api.next();
};

R.note = (ex, api) => {
  api.body.append(el('div.card.note', el('div.tag', ex.tag || 'Wissen'), el('h2', ex.title), el('p.pre', ex.text)));
  api.next('Verstanden');
};

R.grid = (ex, api) => {
  api.body.append(el('div.card.note', el('h2', ex.title), ex.text && el('p', ex.text),
    el('div.kgrid', ex.items.map(id => el('button.kcell', { onclick: () => speak(KANA[id].char) }, el('span.jp', KANA[id].char), el('small', KANA[id].romaji))))));
  api.next();
};

R.mc = (ex, api) => {
  const q = ex.q, isK = !!KANA[ex.answer], isS = q.startsWith('sent');
  const prompt = { k2r: 'Wie liest man das?', r2k: 'Welches Zeichen ist das?', listen: 'Welches Zeichen hörst du?', meaning: 'Was bedeutet das?', reverse: 'Wie sagt man das auf Japanisch?', listenWord: 'Welches Wort hörst du?', sentMeaning: 'Was bedeutet der Satz?', sentReverse: 'Wie sagt man das auf Japanisch?' }[q];
  const box = el('div.q');
  let snd = null;
  if (q === 'k2r') box.append(el('div.big.jp', KANA[ex.answer].char));
  if (q === 'r2k') box.append(el('div.big.latin', KANA[ex.answer].romaji));
  if (q === 'listen') { snd = KANA[ex.answer].char; box.append(speakBtn(snd, true)); }
  if (q === 'listenWord') { snd = W(ex.answer)[0]; box.append(speakBtn(snd, true)); }
  if (q === 'meaning') { const w = W(ex.answer); snd = w[0]; box.append(...[isNewWord(ex.answer) && el('div.newbadge', 'NEU'), el('div.big.jp.word' + (isNewWord(ex.answer) ? '.nw' : ''), w[0]), api.romaji && el('div.romaji', w[1]), speakBtn(w[0])].filter(Boolean)); }
  if (q === 'reverse') box.append(el('div.big.de', '„' + W(ex.answer)[2] + '“'));
  if (q === 'sentMeaning') { const t = SE(ex.answer); snd = sentKanji(t); box.append(...[sentLine(t), api.romaji && el('div.romaji', sentRomaji(t)), speakBtn(snd)].filter(Boolean)); }
  if (q === 'sentReverse') box.append(el('div.big.de.sentde', '„' + SE(ex.answer).de + '“'));
  const label = id => q === 'k2r' ? KANA[id].romaji : (q === 'r2k' || q === 'listen') ? KANA[id].char : q === 'meaning' ? W(id)[2]
    : q === 'sentMeaning' ? SE(id).de : q === 'sentReverse' ? sentJp(SE(id)) : W(id)[0];
  const jp = !['k2r', 'meaning', 'sentMeaning'].includes(q);
  const opts = el('div.opts' + (jp ? '.jpopts' : '') + (isS ? '.list' : ''));
  ex.opts.forEach(id => {
    const b = el('button.opt' + (jp ? '.jp' : ''), { onclick: () => choose(id, b) }, label(id));
    opts.append(b);
  });
  api.body.append(el('h2.prompt', prompt), box, opts);
  if (snd) (listenQ(q) ? speak : sayAuto)(snd);
  if (listenQ(q)) api.body.append(noListenBtn(api));
  function choose(id, b) {
    if (api.locked) return;
    api.locked = true;
    [...opts.children].forEach(x => { x.disabled = true; });
    const ok = id === ex.answer;
    b.classList.add(ok ? 'right' : 'wrong');
    if (!ok) { opts.children[ex.opts.indexOf(ex.answer)].classList.add('right'); shake(b); }
    api.grade(ok, {
      items: [ex.item],
      solution: isK ? `${KANA[ex.answer].char} = ${KANA[ex.answer].romaji}` : isS ? sentSol(ex.answer) : wordSol(ex.answer),
      lines: ok ? [] : isK ? explainKana(id, ex.answer) : isS ? explainSentChoice(id, ex.answer) : explainWord(id, ex.answer),
      say: isK ? KANA[ex.answer].char : isS ? sentKanji(SE(ex.answer)) : W(ex.answer)[0],
    });
  }
};

R.pairs = (ex, api) => {
  const isK = !!KANA[ex.items[0]];
  const left = id => isK ? KANA[id].char : W(id)[0];
  const right = id => isK ? KANA[id].romaji : W(id)[2];
  let sel = null, matched = 0;
  const bad = new Set(), conf = [];
  const colL = el('div.pcol'), colR = el('div.pcol');
  shuffle(ex.items).forEach(id => colL.append(mk('L', id, left(id), true)));
  shuffle(ex.items).forEach(id => colR.append(mk('R', id, right(id), false)));
  api.body.append(el('h2.prompt', 'Finde die Paare'), el('div.pairs', colL, colR));
  function mk(side, id, text, jp) { const b = el('button.opt.pair' + (jp ? '.jp' : ''), { onclick: () => tap(side, id, b) }, text); return b; }
  function tap(side, id, b) {
    if (b.disabled) return;
    if (!sel || sel.side === side) {
      sel?.b.classList.remove('sel');
      sel = { side, id, b }; b.classList.add('sel');
      if (side === 'L') say(left(id)); else sfx('select');
      return;
    }
    const a = sel; sel = null; a.b.classList.remove('sel');
    if (a.id === id) {
      a.b.disabled = b.disabled = true; a.b.classList.add('done'); b.classList.add('done');
      sfx('match'); matched++;
      if (matched === ex.items.length) setTimeout(end, 250);
    } else {
      const l = a.side === 'L' ? a.id : id, r = a.side === 'L' ? id : a.id;
      bad.add(l); bad.add(r); conf.push([l, r]);
      sfx('wrong'); shake(a.b); shake(b); flash();
    }
  }
  function end() {
    const lines = conf.slice(0, 3).map(([l, r]) => isK
      ? `„${KANA[l].char}“ ist ${KANA[l].romaji} – nicht ${KANA[r].romaji} (das wäre „${KANA[r].char}“). ${confusionNote(KANA[l].char, KANA[r].char)}`.trim()
      : `${W(l)[0]} heißt „${W(l)[2]}“ – nicht „${W(r)[2]}“ (das wäre ${W(r)[0]}).`);
    api.grade(bad.size === 0, { items: ex.items, itemOk: id => !bad.has(id), lines, solution: bad.size ? '' : 'Alle Paare gefunden!', quiet: true });
  }
};

R.type = (ex, api) => {
  const isK = !!KANA[ex.item];
  let prompt, box;
  if (isK) {
    prompt = `Tippe in ${ex.kata ? 'Katakana' : 'Hiragana'}:`;
    box = el('div.q', el('div.big.latin', KANA[ex.item].romaji));
  } else {
    const w = W(ex.item);
    prompt = `Schreibe auf Japanisch${ex.kata ? ' (Katakana)' : ''}:`;
    box = el('div.q', el('div.big.de', '„' + w[2] + '“'), api.romaji && !kbdRomaji() && el('div.romaji', w[1]));
  }
  const inp = typeInput();
  const tip = el('p.small.kbd-tip', isK ? '🌐 Mit der japanischen Tastatur tippen („ka“ wird automatisch zu か).' : kbdRomaji() ? KBD_TIP : '🌐 Japanische Tastatur (Kana) – oder einfach Romaji tippen, z. B. „kakkoii“.');
  api.body.append(el('h2.prompt', prompt), box, inp, tip, isK ? swapBtn(ex, api) : '');
  api.action('Prüfen', check);
  inp.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); check(); } });
  inp.focus();
  function check() {
    if (api.locked) return;
    const v = norm(inp.value);
    if (!v) { shake(inp); return; }
    const latin = hasLatin(v);
    if (latin && isK) {
      tip.textContent = '⚠️ Das sind lateinische Buchstaben – hier geht es ums Kana-Zeichen. Wechsle mit 🌐 zur japanischen Tastatur oder tippe unten auf „Stattdessen auswählen“.';
      tip.classList.add('warn'); shake(inp); return;
    }
    api.locked = true; inp.disabled = true; inp.blur();
    const goals = [ex.target, ...ex.alts].map(norm);
    const ok = latin ? romajiOk(v, [ex.target], [W(ex.item)[1]]) : goals.includes(v);
    const lines = [];
    if (!ok && latin) lines.push(...romajiLines(v, ex.target), 'Deine Eingabe: ' + v);
    else if (!ok) {
      if (ex.kata && toKatakana(v) === norm(ex.target)) lines.push('Das ist Hiragana – hier brauchst du Katakana (Fremdwort / Katakana-Übung).');
      else if (!ex.kata && toHiragana(v) === norm(ex.target)) lines.push('Das ist Katakana – hier ist Hiragana gefragt.');
      else lines.push(...diffExplain(v, ex.target));
      lines.push('Deine Eingabe: ' + v);
      if (ex.alts.length) lines.push('Auch richtig wäre: ' + ex.alts.join(', '));
    }
    api.grade(ok, { items: [ex.item], solution: isK ? `${KANA[ex.item].char} = ${KANA[ex.item].romaji}` : wordSol(ex.item), lines, override: !ok, say: ex.target });
  }
};

R.build = (ex, api) => {
  const w = W(ex.item);
  const line = el('div.build-line'), bank = el('div.bank');
  ex.tiles.forEach(t => {
    const slot = el('span.slot');
    const b = el('button.tile.jp', { onclick: () => { if (api.locked) return; sfx('select'); (b.parentNode === slot ? line : slot).append(b); } }, t);
    slot.append(b); bank.append(slot);
  });
  api.body.append(el('h2.prompt', 'Baue das Wort:'), el('div.q', el('div.big.de', '„' + w[2] + '“'), api.romaji && el('div.romaji', w[1])), line, bank);
  api.action('Prüfen', () => {
    if (api.locked) return;
    const v = [...line.children].map(b => b.textContent).join('');
    if (!v) { shake(line); return; }
    api.locked = true;
    const ok = v === w[0];
    api.grade(ok, { items: [ex.item], solution: wordSol(ex.item), lines: ok ? [] : [...diffExplain(v, w[0]), 'Deine Lösung: ' + v], override: false, say: w[0] });
  });
};


R.sent = (ex, api) => {
  const t = SE(ex.item);
  const kj = sentKanji(t);
  api.body.append(el('div.card.intro.sentcard',
    el('div.tag', 'Neuer Satz'),
    sentLine(t),
    el('p.small.tip-tap', '👆 Tippe auf ein Wort für seine Bedeutung'),
    kj.replace(/\s/g, '') !== sentJp(t).replace(/\s/g, '') && el('div.kanji.jp', 'Mit Kanji: ' + kj),
    api.romaji && el('div.romaji', sentRomaji(t)),
    el('div.meaning', t.de),
    speakBtn(kj),
    t.note && el('p.hint', '💡 ' + t.note)));
  say(kj);
  api.next();
};

function sentTiles(ex, api, head) {
  const t = SE(ex.item);
  const line = el('div.build-line.sentline'), bank = el('div.bank');
  ex.tiles.forEach(x => {
    const slot = el('span.slot');
    const b = el('button.tile.jp.wtile', { onclick: () => { if (api.locked) return; sfx('select'); (b.parentNode === slot ? line : slot).append(b); } }, x);
    slot.append(b); bank.append(slot);
  });
  api.body.append(...head, line, bank);
  api.action('Prüfen', () => {
    if (api.locked) return;
    const parts = [...line.children].map(b => b.textContent);
    if (!parts.length) { shake(line); return; }
    api.locked = true;
    const v = parts.join('');
    const ok = t.variants.some(vt => vt.map(x => x[0]).join('') === v);
    api.grade(ok, { items: [ex.item], solution: sentSol(ex.item), lines: ok ? [] : explainSentParts(parts, t), say: sentKanji(t) });
  });
}
R.sentBuild = (ex, api) => sentTiles(ex, api, [el('h2.prompt', 'Übersetze ins Japanische:'), el('div.q', el('div.big.de.sentde', '„' + SE(ex.item).de + '“'))]);
R.sentListen = (ex, api) => {
  const kj = sentKanji(SE(ex.item));
  sentTiles(ex, api, [el('h2.prompt', 'Was hörst du? Baue den Satz:'), el('div.q', speakBtn(kj, true), el('button.speak.slow', { onclick: () => speak(kj, 0.55), 'aria-label': 'Langsam' }, '🐢'))]);
  api.body.append(noListenBtn(api));
  speak(kj);
};
R.sentType = (ex, api) => {
  const t = SE(ex.item);
  const hint = el('div.romaji');
  const inp = typeInput();
  const tip = el('p.small.kbd-tip', kbdRomaji() ? '⌨️ Ganzen Satz in Romaji (oder Kana) tippen, z. B. „watashi wa gakusei desu“.' : '🌐 Ganzen Satz mit der japanischen Tastatur tippen. Kanji und Kana zählen beide – Romaji auch.');
  // Tipp: mit Romaji-Tastatur nur die Wörter (gemischt) zeigen, sonst wäre es die Lösung
  const words = () => shuffle(t.toks.map(x => PARTICLE_R[x[0]] || ROMA.get(x[0]) || kanaToRomaji(x[0]))).join(' · ');
  api.body.append(el('h2.prompt', 'Schreibe auf Japanisch:'), el('div.q', el('div.big.de.sentde', '„' + t.de + '“'), hint), inp, tip,
    el('button.btn.ghost.small.hintbtn', { onclick: () => { hint.textContent = kbdRomaji() ? 'Wörter: ' + words() : sentRomaji(t); } }, kbdRomaji() ? '💡 Tipp: Wörter zeigen' : '💡 Tipp: Romaji zeigen'));
  api.action('Prüfen', check);
  inp.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); check(); } });
  inp.focus();
  function check() {
    if (api.locked) return;
    const v = norm(inp.value);
    if (!v) { shake(inp); return; }
    const latin = hasLatin(v);
    api.locked = true; inp.disabled = true; inp.blur();
    const ok = latin ? romajiOk(v, [], sentRomajiForms(t)) : t.variants.some(vt => variantRe(vt).test(v));
    const lines = [];
    if (!ok) {
      if (latin) lines.push('In Romaji: ' + sentRomaji(t), 'Partikel: は → wa, を → o, へ → e.');
      else if (/^[぀-ヿ]+$/.test(v)) lines.push(...diffExplain(v, sentKana(t)));
      lines.push('Deine Eingabe: ' + inp.value.trim(), 'Mit Kanji: ' + sentKanji(t));
      if (t.note) lines.push('💡 ' + t.note);
    }
    api.grade(ok, { items: [ex.item], solution: sentSol(ex.item), lines, override: !ok, say: sentKanji(t) });
  }
};

R.num = (ex, api) => {
  const { n, yen } = ex;
  let q = ex.q;
  const read = numRead(n, yen);
  if (q === 'numType') {
    const inp = typeInput();
    const tip = el('p.small.kbd-tip', kbdRomaji() ? '⌨️ Lesung in Romaji tippen, z. B. „sanbyaku“ – keine Ziffern.' : '🌐 In Hiragana tippen (oder Romaji) – keine Ziffern.');
    api.body.append(el('h2.prompt', 'Schreibe die Zahl auf Japanisch:'), el('div.q', el('div.big.latin', numDigits(n, yen))), inp, tip);
    api.action('Prüfen', check);
    inp.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); check(); } });
    inp.focus();
    function check() {
      if (api.locked) return;
      const v = norm(inp.value);
      if (!v) { shake(inp); return; }
      if (/[0-9０-９]/.test(v)) { tip.textContent = '⚠️ Bitte die Lesung schreiben (z. B. さんびゃく / sanbyaku), keine Ziffern.'; tip.classList.add('warn'); shake(inp); return; }
      api.locked = true; inp.disabled = true; inp.blur();
      const latin = hasLatin(v);
      const goals = [read, numKana(n), numKanji(n) + (yen ? '円' : ''), numKanji(n), numKana(n) + (yen ? '円' : '')].map(norm);
      const ok = latin ? romajiOk(v, [read, numKana(n)]) : goals.includes(v);
      api.grade(ok, { items: [], solution: `${numDigits(n, yen)} = ${read} (${kanaToRomaji(read)})`, lines: ok ? [] : [...numExplain(n), 'Deine Eingabe: ' + v], override: !ok, say: read });
    }
    return;
  }
  const listen = q === 'numListen';
  const naive = numKana(n, true) + (yen ? 'えん' : '');
  const opts = listen
    ? shuffle([n, ...ex.others]).map(x => ({ x, label: numDigits(x, yen) }))
    : shuffle([{ x: n, label: read }, ...(naive !== read ? [{ x: -1, label: naive }] : []), ...ex.others.map(x => ({ x, label: numRead(x, yen) }))].slice(0, 4));
  const box = el('div.q', listen ? speakBtn(read, true) : el('div.big.latin', numDigits(n, yen)));
  const grid = el('div.opts' + (listen ? '' : '.jpopts.list'));
  opts.forEach(o => { const b = el('button.opt' + (listen ? '' : '.jp'), { onclick: () => choose(o, b) }, o.label); grid.append(b); });
  api.body.append(el('h2.prompt', listen ? 'Welche Zahl hörst du?' : 'Wie liest man das?'), box, grid);
  if (listen) { speak(read); api.body.append(noListenBtn(api)); }
  function choose(o, b) {
    if (api.locked) return;
    api.locked = true;
    [...grid.children].forEach(x => { x.disabled = true; });
    const ok = o.x === n;
    b.classList.add(ok ? 'right' : 'wrong');
    if (!ok) { grid.children[opts.findIndex(p => p.x === n)].classList.add('right'); shake(b); }
    const lines = ok ? [] : [...numExplain(n), o.x > 0 ? `Deine Wahl wäre ${numDigits(o.x, yen)} = ${numRead(o.x, yen)}.` : ''];
    api.grade(ok, { items: [], solution: `${numDigits(n, yen)} = ${read}`, lines, say: read });
  }
};

R.time = (ex, api) => {
  const { h, m, q } = ex, read = timeKana(h, m), clock = el('div.clock.latin', el('span', timeDigits(h, m)), el('small', 'Uhr'));
  if (q === 'timeType') {
    const inp = typeInput(), tip = el('p.small.kbd-tip', kbdRomaji() ? '⌨️ In Romaji tippen, z. B. „shichiji han“' : '🌐 In Hiragana tippen, z. B. しちじ はん (Romaji gehen auch)');
    api.body.append(el('h2.prompt', 'Wie spät ist es? Schreibe auf Japanisch:'), el('div.q', clock), inp, tip);
    api.action('Prüfen', check);
    inp.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); check(); } });
    inp.focus();
    function check() {
      if (api.locked) return;
      const v = norm(inp.value).replace(/です$/, '');
      if (!v) { shake(inp); return; }
      if (/[0-9０-９]/.test(v)) { tip.textContent = '⚠️ Bitte die Uhrzeit ausschreiben (z. B. くじ / kuji), keine Ziffern.'; tip.classList.add('warn'); shake(inp); return; }
      api.locked = true; inp.disabled = true; inp.blur();
      const goals = [read, timeKanji(h, m), m === 30 && HR[h] + 'じさんじゅっぷん', m % 10 === 0 && m && read.replace('じゅっぷん', 'じっぷん')].filter(Boolean).map(norm);
      const ok = hasLatin(v) ? romajiOk(v.replace(/desu$/i, ''), goals) : goals.includes(v);
      api.grade(ok, { items: [], solution: `${timeDigits(h, m)} = ${read} (${kanaToRomaji(read)})`, lines: ok ? [] : [...timeExplain(h, m), 'Deine Eingabe: ' + v], override: !ok, say: read });
    }
    return;
  }
  const listen = q === 'timeListen', naive = timeKana(h, m, true);
  const opts = listen
    ? shuffle([[h, m], ...ex.others]).map(([a, b]) => ({ t: [a, b], label: timeDigits(a, b) }))
    : shuffle([{ t: [h, m], label: read }, ...(naive !== read ? [{ t: null, label: naive }] : []), ...ex.others.map(([a, b]) => ({ t: [a, b], label: timeKana(a, b) }))].slice(0, 4));
  const grid = el('div.opts' + (listen ? '' : '.jpopts.list'));
  opts.forEach(o => { const b = el('button.opt' + (listen ? '.latin' : '.jp'), { onclick: () => choose(o, b) }, o.label); grid.append(b); });
  api.body.append(el('h2.prompt', listen ? 'Welche Uhrzeit hörst du?' : 'Wie sagt man diese Uhrzeit?'), el('div.q', listen ? speakBtn(read, true) : clock), grid);
  if (listen) { speak(read); api.body.append(noListenBtn(api)); }
  function choose(o, b) {
    if (api.locked) return;
    api.locked = true;
    [...grid.children].forEach(x => { x.disabled = true; });
    const ok = !!o.t && o.t[0] === h && o.t[1] === m;
    b.classList.add(ok ? 'right' : 'wrong');
    if (!ok) { grid.children[opts.findIndex(p => p.t && p.t[0] === h && p.t[1] === m)].classList.add('right'); shake(b); }
    api.grade(ok, { items: [], solution: `${timeDigits(h, m)} = ${read}`, lines: ok ? [] : timeExplain(h, m, o.t ? `${o.label}${listen ? '' : ' = ' + timeDigits(...o.t)}` : `${o.label} (falsche Lesung)`), say: read });
  }
};

// ---------- Kultur-Etappe: Faktenkarten & Quiz ----------
R.card = (ex, api) => {
  api.body.append(el('div.card.culture',
    el('div.c-art', spr(ex.s || 'torii', 6)),
    el('div.tag', `Kultur · ${ex.where} · ${ex.n}/${ex.total}`),
    el('h2', ex.t), el('p.pre', ex.x)));
  api.next(ex.n === ex.total ? 'Zum Quiz!' : 'Weiter');
};
R.quiz = (ex, api) => {
  const opts = shuffle([ex.a, ...ex.wrong]);
  const grid = el('div.opts.list');
  opts.forEach(o => { const b = el('button.opt', { onclick: () => choose(o, b) }, o); grid.append(b); });
  api.body.append(el('div.tag.quiz-tag', '🏯 Kultur-Quiz'), el('h2.prompt', ex.q), grid);
  function choose(o, b) {
    if (api.locked) return;
    api.locked = true;
    [...grid.children].forEach(x => { x.disabled = true; });
    const ok = o === ex.a;
    b.classList.add(ok ? 'right' : 'wrong');
    if (!ok) { grid.children[opts.indexOf(ex.a)].classList.add('right'); shake(b); }
    api.grade(ok, { items: [], solution: ok ? null : ex.a, lines: [ex.why] });
  }
};

// ---------- Sitzung (Lektion, Test, Dojo) ----------
// opts: { queue, requeue, timeLimit (s), gen (für Zeitangriff), section, onEnd(res, ctl) }
export function runSession(opts) {
  const { requeue = true, timeLimit = 0, gen = null, section = null, onEnd } = opts;
  const queue = [...(opts.queue || [])];
  const fast = !!timeLimit;
  const root = el('div.session' + (fast ? '.fast' : ''));
  const top = el('div.s-top'), body = el('div.s-body'), foot = el('div.s-foot');
  const fill = el('div.pfill'), timerEl = fast ? el('div.timer', timeLimit + 's') : null;
  const runner = fast ? null : el('span.runner', spr('tama', 2));
  if (fast) fill.style.transform = 'scaleX(1)';
  const comboEl = el('div.combo');
  top.append(el('button.x', { onclick: quit, 'aria-label': 'Beenden' }, '✕'), el('div.sbar-wrap', el('div.pbar.sbar', fill), runner), comboEl, timerEl || '');
  root.append(top, body, foot);
  document.body.append(root);
  document.body.classList.add('in-session');
  musicMode('lesson');

  const res = { graded: 0, firstTry: 0, mistakes: 0, wrongItems: [], answered: 0, correct: 0 };
  let i = 0, ended = false, pending = null, endAt = 0, tick = null, combo = 0, best = 0;
  const ctl = {
    root,
    close() { root.remove(); document.body.classList.remove('in-session'); musicMode('map'); },
  };

  if (fast) {
    endAt = Date.now() + timeLimit * 1000;
    tick = setInterval(() => {
      const left = Math.max(0, endAt - Date.now());
      timerEl.textContent = Math.ceil(left / 1000) + 's';
      fill.style.transform = `scaleX(${left / (timeLimit * 1000)})`;
      if (left <= 10000) timerEl.classList.add('low');
      if (left <= 0) finish();
    }, 200);
  }

  function next() {
    if (ended) return;
    if (gen && i >= queue.length) queue.push(gen());
    if (i >= queue.length) return finish();
    if (audioPaused()) queue[i] = noAudio(queue[i]);
    if (kbdRomaji()) queue[i] = noKbd(queue[i]);
    const ex = queue[i];
    if (!fast) { const f = i / queue.length; fill.style.transform = `scaleX(${f})`; runner.style.transform = `translateX(${Math.round(f * (runner.parentNode.clientWidth - 8))}px)`; }
    closePop();
    clear(body); clear(foot); body.scrollTop = 0;
    const api = {
      body, foot, section, romaji: romajiOn(section), locked: false,
      next(label = 'Weiter') { foot.append(el('button.btn.blue.wide', { onclick: advance }, label)); },
      action(label, fn) { const b = el('button.btn.green.wide', { onclick: fn }, label); foot.append(b); return b; },
      grade: (ok, info) => grade(ex, ok, info),
      rerender: () => { toast('🔇 15 Minuten keine Höraufgaben – stattdessen Lesen.'); next(); },
      swap: nx => { if (api.locked || nx === ex) return; queue[i] = nx; toast('Tipp: Im Profil kannst du „Tastatur: Romaji“ einstellen.'); next(); },
    };
    if (window.__nq) window.__nq.ex = ex;
    if (ex.warm) body.append(el('div.warm-chip', '↻ Aufwärmen – ein Wort von früher'));
    R[ex.kind](ex, api);
  }

  function grade(ex, ok, info) {
    const first = !ex.retry;
    res.answered++; if (ok) res.correct++;
    if (first) { res.graded++; if (ok) res.firstTry++; else { res.mistakes++; res.wrongItems.push(...info.items.filter(id => !info.itemOk || !info.itemOk(id))); } }
    let requeued = null;
    if (!ok && requeue && !fast && ex.kind !== 'pairs' && (ex.tries || 0) < 2) {
      requeued = { ...ex, retry: true, tries: (ex.tries || 0) + 1, opts: ex.opts && shuffle(ex.opts), tiles: ex.tiles && shuffle(ex.tiles) };
      queue.push(requeued);
    }
    pending = { ex, ok, info, first, requeued };
    if (first || ok) { combo = ok ? combo + 1 : 0; best = Math.max(best, combo); res.bestCombo = best; }
    if (ok) { sfx('correct', combo - 1); cheer(); } else if (!info.quiet) { sfx('wrong'); flash(); }
    comboEl.textContent = combo >= 2 ? '🔥' + combo : '';
    comboEl.classList.toggle('on', combo >= 2);
    if (fast) { setTimeout(() => { if (!ended) advance(); }, ok ? 180 : 800); return; }
    if (info.say) say(info.say);
    showFeedback(ok, info);
  }

  // Belohnung für richtige Antworten: Funken, grüner Lichtschein, Tama hüpft, Serien
  function cheer() {
    const tgt = body.querySelector('.opt.right, .tile.right, .jp-input, .kgrid .right') || body.querySelector('.q') || body;
    sparksAt(tgt, fast ? { n: 8, boltsN: 0 } : combo >= 5 ? { n: 26, boltsN: 7 } : undefined);
    root.classList.remove('glow-ok'); void root.offsetWidth; root.classList.add('glow-ok');
    if (runner) { runner.classList.remove('hop'); void runner.offsetWidth; runner.classList.add('hop'); }
    try { navigator.vibrate?.(20); } catch (e) { /* iPad: kein Vibrationsmotor */ }
    if (!fast && [3, 5, 10, 15, 20].includes(combo)) {
      setTimeout(() => sfx('combo'), 160);
      const pop = el('div.combo-pop', combo + 'er-Serie! ', el('span.jp', ['', '', '', 'いいね！', '', 'すごい！'][combo] || 'さいこう！'));
      root.append(pop); setTimeout(() => pop.remove(), 1500);
    }
  }

  function showFeedback(ok, info) {
    clear(foot);
    foot.append(el('div.fb.' + (ok ? 'ok' : 'bad'),
      el('div.fb-head', spr(ok ? 'tama' : 'tamaSad', 3, ok ? 'hop' : 'droop'),
        el('div.fb-title', ok ? (combo >= 3 ? `${rand(PRAISE)} 🔥${combo}` : rand(PRAISE)) : rand(OOPS))),
      info.solution && el('div.fb-sol', ok ? '' : 'Lösung: ', el('span.jp', info.solution)),
      (info.lines || []).filter(Boolean).map(t => el('p.fb-line', t)),
      el('div.fb-btns',
        !ok && info.override && el('button.btn.ghost', { onclick: override }, 'Ich hatte recht'),
        el('button.btn.wide.' + (ok ? 'green' : 'red'), { onclick: advance }, 'Weiter'))));
  }

  function override() {
    const p = pending; if (!p || p.ok) return;
    p.ok = true; res.correct++;
    if (p.first) { res.firstTry++; res.mistakes--; res.wrongItems = res.wrongItems.filter(x => !p.info.items.includes(x)); }
    if (p.requeued) { const k = queue.indexOf(p.requeued); if (k >= 0) queue.splice(k, 1); }
    advance();
  }

  function applyPending() {
    const p = pending; pending = null;
    if (!p || !p.first) return;
    p.info.items.forEach(id => S.review(id, p.ok || (p.info.itemOk ? p.info.itemOk(id) : false)));
  }

  function advance() {
    if (ended) return;
    applyPending();
    i++;
    next();
  }

  async function quit() {
    if (ended) return;
    if (!fast && i > 0 && !(await confirmBox('Wirklich beenden? Der Fortschritt dieser Lektion geht verloren.', 'Beenden', 'Weiterlernen'))) return;
    ended = true; clearInterval(tick);
    onEnd(null, ctl);
  }

  function finish() {
    if (ended) return;
    ended = true; clearInterval(tick);
    applyPending();
    fill.style.transform = 'scaleX(1)';
    clear(body); clear(foot);
    onEnd(res, ctl);
  }

  next();
  return ctl;
}

// ---------- Ergebnis-Bildschirm & Level-Up ----------
// win = bestanden → Lichtstrahlen, Feuerwerk, Titel fällt Buchstabe für Buchstabe, Werte zählen hoch
export function resultScreen(ctl, { title, sub, sprite = 'tama', stats = [], extra = [], buttons = [], win = false, perfect = false }) {
  const root = ctl.root;
  clear(root);
  root.classList.add('result-mode');
  root.classList.toggle('win', win);
  const light = win ? el('div.r-light') : '';
  const hero = el('div.r-hero', spr(sprite, 7, win ? 'jump' : 'bob'), perfect && el('div.stamp', 'PERFEKT!'));
  const statEls = stats.map(([label, value, cls], k) => el('div.r-stat' + (cls ? '.' + cls : ''), { style: { animationDelay: (win ? 0.55 + k * 0.18 : 0) + 's' } }, el('small', label), el('b', value)));
  root.append(light, el('div.result',
    hero,
    el('h1.r-title', win ? [...title].map((ch, k) => el('span', { style: { animationDelay: 0.15 + k * 0.035 + 's' } }, ch)) : title),
    sub && el('p.r-sub', sub),
    el('div.r-stats', statEls),
    extra,
    el('div.r-btns', buttons.map(([label, fn, cls]) => el('button.btn.wide.' + (cls || 'green'), { onclick: () => { root.classList.remove('win'); calmFx(); fn(); } }, label)))));
  if (!win) return;
  flash('rgba(255,255,255,.55)');
  setTimeout(() => sfx('fanfare'), 120);
  requestAnimationFrame(() => {
    const r = hero.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    light.style.setProperty('--cx', cx + 'px'); light.style.setProperty('--cy', cy + 'px');
    light.append(lightRays(cx, cy));
    celebrate(hero, { perfect });
  });
  // Zahlen hochzählen (z. B. „+15“, „92%“)
  statEls.forEach((s, k) => {
    const b = s.querySelector('b'), m = /^([+]?)(\d+)(%?)$/.exec(b.textContent);
    if (!m) return;
    const to = +m[2], t0 = performance.now() + 550 + k * 180;
    b.textContent = m[1] + 0 + m[3];
    const step = now => {
      const f = Math.min(1, Math.max(0, (now - t0) / 600));
      b.textContent = m[1] + Math.round(to * (1 - Math.pow(1 - f, 3))) + m[3];
      if (f < 1) requestAnimationFrame(step); else if (to) sfx('tick');
    };
    requestAnimationFrame(step);
  });
}

export function levelUpFx(level) {
  sfx('levelup');
  confetti(70);
  const box = el('div.levelup', { onclick: () => box.remove() },
    el('div.lu-inner', spr('star', 6, 'spin'), el('div.lu-title', 'LEVEL UP!'), el('div.lu-num', 'Level ' + level),
      el('p', 'Du wirst stärker – neue Herausforderungen warten im Dojo.'), el('small', 'Tippen zum Schließen')));
  document.body.append(box);
}
