// Grammatik: Verb- und Adjektiv-Konjugation (automatisch), Übungen „conj“ (tippen) und Auswahl, mit Regel-Erklärung
import { el, shake } from './ui.js';
import { speak } from './audio.js';
import { addKind, shuffle, rand, norm, kanaToRomaji, speakBtn } from './engine.js';
import { canon } from './drill.js';
import { GVERBS, GADJ } from './data/grammar.js';

const I = { う: 'い', く: 'き', ぐ: 'ぎ', す: 'し', つ: 'ち', ぬ: 'に', ぶ: 'び', む: 'み', る: 'り' };
const A = { う: 'わ', く: 'か', ぐ: 'が', す: 'さ', つ: 'た', ぬ: 'な', ぶ: 'ば', む: 'ま', る: 'ら' };
const E = { う: 'え', く: 'け', ぐ: 'げ', す: 'せ', つ: 'て', ぬ: 'ね', ぶ: 'べ', む: 'め', る: 'れ' };
const O = { う: 'お', く: 'こ', ぐ: 'ご', す: 'そ', つ: 'と', ぬ: 'の', ぶ: 'ぼ', む: 'も', る: 'ろ' };
const TE = { う: 'って', つ: 'って', る: 'って', む: 'んで', ぶ: 'んで', ぬ: 'んで', く: 'いて', ぐ: 'いで', す: 'して' };

// Formen: Schlüssel → [Name, Beispiel/Erklärung]
export const VFORMS = {
  masu: ['höflich (〜ます)', 'Gegenwart/Zukunft, höflich'],
  masen: ['höflich verneint (〜ません)', 'nicht tun, höflich'],
  mashita: ['höflich Vergangenheit (〜ました)', 'hat getan, höflich'],
  masendeshita: ['höflich verneinte Vergangenheit (〜ませんでした)', 'hat nicht getan, höflich'],
  mashou: ['Vorschlag (〜ましょう)', 'Lass uns …!'],
  tai: ['Wunsch (〜たい)', 'möchte … tun'],
  te: ['て-Form (〜て)', 'verbindet Sätze; 〜てください = bitte …'],
  ta: ['た-Form (einfache Vergangenheit)', 'hat getan, locker'],
  dict: ['Wörterbuchform (einfach)', 'tut / wird tun, locker'],
  nai: ['ない-Form (einfach verneint)', 'tut nicht, locker'],
  nakatta: ['einfach verneinte Vergangenheit (〜なかった)', 'hat nicht getan, locker'],
  pot: ['Potential (kann …)', '〜える / 〜られる'],
  vol: ['Volitional (〜よう / 〜おう)', 'Lass uns … (locker) / ich will …'],
  ba: ['Konditional 〜ば', 'wenn …'],
  tara: ['Konditional 〜たら', 'wenn / nachdem …'],
  pass: ['Passiv (〜れる / 〜られる)', 'wird … (getan)'],
  caus: ['Kausativ (〜せる / 〜させる)', 'lässt / bringt jemanden dazu …'],
  nakereba: ['muss (〜なければ)', '〜なければ ならない = muss … tun'],
  naide: ['〜ないで', '〜ないで ください = bitte nicht …'],
  tari: ['〜たり', '〜たり 〜たり する = u. a. … und … tun'],
  temo: ['〜ても', 'auch wenn …; 〜ても いい = darf …'],
  nagara: ['〜ながら', 'während (gleichzeitig) …'],
  sugiru: ['〜すぎる', 'zu viel …'],
  takoto: ['〜たことがある', 'hat schon einmal … getan'],
  teshimau: ['〜てしまう', '… komplett / leider …'],
  teoku: ['〜ておく', 'im Voraus … (vorbereitend)'],
  temiru: ['〜てみる', '… (aus)probieren'],
  sou: ['〜そう (Verb)', 'sieht aus, als ob gleich …'],
  // N3
  teiru: ['〜ている', 'tut gerade / Zustand'],
  causpass: ['Passiv-Kausativ (〜させられる)', 'wird gezwungen, … zu tun'],
  tame: ['〜ために', 'um … zu (Zweck)'],
  youni: ['〜ように', 'damit … / so dass …'],
  naiyouni: ['〜ないように', 'damit nicht …'],
  hazu: ['〜はず', 'müsste eigentlich … (Erwartung)'],
  beki: ['〜べき', 'sollte … (Pflicht, Rat)'],
  zuni: ['〜ずに', 'ohne … zu tun'],
  yasui: ['〜やすい', 'leicht zu …'],
  nikui: ['〜にくい', 'schwer zu …'],
  hajimeru: ['〜はじめる', 'anfangen zu …'],
  owaru: ['〜おわる', 'fertig … (zu Ende tun)'],
  tsuzukeru: ['〜つづける', 'weiter / ununterbrochen …'],
  tehoshii: ['〜てほしい', 'möchte, dass (jemand) …'],
  tagaru: ['〜たがる', '(er/sie) möchte gern … (von außen gesehen)'],
  youtosuru: ['〜ようとする', 'versucht gerade / ist dabei …'],
  tabakari: ['〜たばかり', 'hat gerade erst …'],
  rutokoro: ['〜るところ', 'ist im Begriff zu …'],
  tatokoro: ['〜たところ', 'hat gerade eben …'],
  bahodo: ['〜ば〜ほど', 'je mehr …, desto …'],
  sonkei: ['Respektsprache (尊敬語)', 'Handlung einer höhergestellten Person'],
  kenjou: ['Bescheidenheitssprache (謙譲語)', 'eigene Handlung, bescheiden'],
};
// Abgeleitete Formen: [Grundform, Umwandlung, Regel]
const DERIVED = {
  nakereba: ['nai', s => s.replace(/ない$/, 'なければ'), 'ない-Form: ない → なければ (+ ならない / いけない = muss).'],
  naide: ['nai', s => s + 'で', 'ない-Form + で (+ ください = bitte nicht).'],
  tari: ['ta', s => s + 'り', 'た-Form + り (zwei oder mehr Beispiele, am Ende する).'],
  temo: ['te', s => s + 'も', 'て-Form + も.'],
  nagara: ['masu', s => s.replace(/ます$/, 'ながら'), 'ます-Stamm (ます weg) + ながら.'],
  sugiru: ['masu', s => s.replace(/ます$/, 'すぎる'), 'ます-Stamm (ます weg) + すぎる.'],
  takoto: ['ta', s => s + 'ことがある', 'た-Form + ことがある.'],
  teshimau: ['te', s => s + 'しまう', 'て-Form + しまう.'],
  teoku: ['te', s => s + 'おく', 'て-Form + おく.'],
  temiru: ['te', s => s + 'みる', 'て-Form + みる.'],
  sou: ['masu', s => s.replace(/ます$/, 'そう'), 'ます-Stamm (ます weg) + そう.'],
  teiru: ['te', s => s + 'いる', 'て-Form + いる.'],
  causpass: ['caus', s => s.replace(/る$/, 'られる'), 'Kausativ (〜せる/〜させる) → る weg + られる. Bei u-Verben hört man auch die Kurzform 〜される (のまされる).'],
  tame: ['dict', s => s + 'ために', 'Wörterbuchform + ために.'],
  youni: ['dict', s => s + 'ように', 'Wörterbuchform (oft Potential) + ように.'],
  naiyouni: ['nai', s => s + 'ように', 'ない-Form + ように.'],
  hazu: ['dict', s => s + 'はず', 'Einfache Form + はず (です).'],
  beki: ['dict', s => s + 'べき', 'Wörterbuchform + べき (です). する → するべき / すべき.'],
  zuni: ['nai', s => s.replace(/ない$/, 'ずに'), 'ない-Form: ない → ずに. Achtung: する → せずに!'],
  yasui: ['masu', s => s.replace(/ます$/, 'やすい'), 'ます-Stamm + やすい (wird ein い-Adjektiv).'],
  nikui: ['masu', s => s.replace(/ます$/, 'にくい'), 'ます-Stamm + にくい (wird ein い-Adjektiv).'],
  hajimeru: ['masu', s => s.replace(/ます$/, 'はじめる'), 'ます-Stamm + はじめる.'],
  owaru: ['masu', s => s.replace(/ます$/, 'おわる'), 'ます-Stamm + おわる.'],
  tsuzukeru: ['masu', s => s.replace(/ます$/, 'つづける'), 'ます-Stamm + つづける.'],
  tehoshii: ['te', s => s + 'ほしい', 'て-Form + ほしい (Person + に).'],
  tagaru: ['masu', s => s.replace(/ます$/, 'たがる'), 'ます-Stamm + たがる (nur für andere Personen).'],
  youtosuru: ['vol', s => s + 'とする', 'Volitional (〜よう/〜おう) + とする.'],
  tabakari: ['ta', s => s + 'ばかり', 'た-Form + ばかり.'],
  rutokoro: ['dict', s => s + 'ところ', 'Wörterbuchform + ところ (だ).'],
  tatokoro: ['ta', s => s + 'ところ', 'た-Form + ところ (だ).'],
};
// Sonderformen der Höflichkeitssprache (eigene Wörter statt Regel)
const KEIGO = {
  sonkei: { いく: 'いらっしゃる', くる: 'いらっしゃる', いる: 'いらっしゃる', たべる: 'めしあがる', のむ: 'めしあがる', いう: 'おっしゃる', みる: 'ごらんになる', する: 'なさる', しる: 'ごぞんじだ', くれる: 'くださる', ねる: 'おやすみになる' },
  kenjou: { いく: 'まいる', くる: 'まいる', いる: 'おる', たべる: 'いただく', のむ: 'いただく', もらう: 'いただく', いう: 'もうす', みる: 'はいけんする', する: 'いたす', しる: 'ぞんじる', あう: 'おめにかかる', きく: 'うかがう', あげる: 'さしあげる' },
};
const KEIGO_KJ = { いらっしゃる: null, めしあがる: '召し上がる', おっしゃる: null, ごらんになる: 'ご覧になる', なさる: null, ごぞんじだ: 'ご存じだ', くださる: '下さる', おやすみになる: 'お休みになる', まいる: '参る', おる: null, いただく: '頂く', もうす: '申す', はいけんする: '拝見する', いたす: '致す', ぞんじる: '存じる', おめにかかる: 'お目にかかる', うかがう: '伺う', さしあげる: '差し上げる' };
export const AFORMS = {
  aneg: ['verneint (〜くない / 〜じゃない)', 'ist nicht …'],
  apast: ['Vergangenheit (〜かった / 〜だった)', 'war …'],
  apastneg: ['verneinte Vergangenheit (〜くなかった / 〜じゃなかった)', 'war nicht …'],
  ate: ['て-Form (〜くて / 〜で)', 'verbindet: „… und …“'],
  adv: ['Adverb (〜く / 〜に)', 'z. B. はやく = schnell (Art und Weise)'],
  asou: ['〜そう (Adjektiv)', 'sieht … aus'],
  asugi: ['〜すぎる (Adjektiv)', 'zu …'],
  aba: ['〜ければ / 〜なら', 'wenn (es) … ist'],
};
export const CLASS_DE = { u: 'Gruppe 1 (u-Verb)', ru: 'Gruppe 2 (る-Verb)', suru: 'unregelmäßig (する)', kuru: 'unregelmäßig (くる)', iku: 'Gruppe 1 – Sonderfall いく', aru: 'Gruppe 1 – Sonderfall ある', i: 'い-Adjektiv', na: 'な-Adjektiv', ii: 'い-Adjektiv – Sonderfall いい' };

// Verb in Kana konjugieren
function conjKana(v, cls, f) {
  if (f === 'dict') return v;
  if (KEIGO[f]) {
    if (KEIGO[f][v]) return KEIGO[f][v];
    if (cls === 'suru') return v.slice(0, -2) + (f === 'sonkei' ? 'なさる' : 'いたす');
    return 'お' + conjKana(v, cls, 'masu').replace(/ます$/, f === 'sonkei' ? 'になる' : 'する');
  }
  if (f === 'zuni' && cls === 'suru') return v.slice(0, -2) + 'せずに';
  if (f === 'zuni' && cls === 'kuru') return v.slice(0, -2) + 'こずに';
  if (f === 'bahodo') return conjKana(v, cls, 'ba') + ' ' + v + 'ほど';
  if (DERIVED[f]) return DERIVED[f][1](conjKana(v, cls, DERIVED[f][0]));
  if (cls === 'suru' || cls === 'kuru') {
    const base = v.slice(0, -2), k = cls === 'kuru';
    const m = {
      masu: k ? 'きます' : 'します', masen: k ? 'きません' : 'しません', mashita: k ? 'きました' : 'しました', masendeshita: k ? 'きませんでした' : 'しませんでした',
      mashou: k ? 'きましょう' : 'しましょう', tai: k ? 'きたい' : 'したい', te: k ? 'きて' : 'して', ta: k ? 'きた' : 'した', nai: k ? 'こない' : 'しない', nakatta: k ? 'こなかった' : 'しなかった',
      pot: k ? 'こられる' : 'できる', vol: k ? 'こよう' : 'しよう', ba: k ? 'くれば' : 'すれば', tara: k ? 'きたら' : 'したら', pass: k ? 'こられる' : 'される', caus: k ? 'こさせる' : 'させる',
    };
    return base + m[f];
  }
  const last = v.slice(-1), st = v.slice(0, -1);
  if (cls === 'ru') {
    return st + { masu: 'ます', masen: 'ません', mashita: 'ました', masendeshita: 'ませんでした', mashou: 'ましょう', tai: 'たい', te: 'て', ta: 'た', nai: 'ない', nakatta: 'なかった', pot: 'られる', vol: 'よう', ba: 'れば', tara: 'たら', pass: 'られる', caus: 'させる' }[f];
  }
  const te = cls === 'iku' ? 'って' : TE[last];
  const ta = te.replace(/て$/, 'た').replace(/で$/, 'だ');
  const i = st + I[last], a = st + A[last];
  if (cls === 'aru' && (f === 'nai' || f === 'nakatta')) return f === 'nai' ? 'ない' : 'なかった';
  return {
    masu: i + 'ます', masen: i + 'ません', mashita: i + 'ました', masendeshita: i + 'ませんでした', mashou: i + 'ましょう', tai: i + 'たい',
    te: st + te, ta: st + ta, nai: a + 'ない', nakatta: a + 'なかった', pot: st + E[last] + 'る', vol: st + O[last] + 'う', ba: st + E[last] + 'ば', tara: st + ta + 'ら',
    pass: a + 'れる', caus: a + 'せる',
  }[f];
}
function conjAdjKana(a, cls, f) {
  if (cls === 'na') return a + { aneg: 'じゃない', apast: 'だった', apastneg: 'じゃなかった', ate: 'で', adv: 'に', asou: 'そう', asugi: 'すぎる', aba: 'なら' }[f];
  const st = cls === 'ii' ? a.slice(0, -2) + 'よ' : a.slice(0, -1);
  return st + { aneg: 'くない', apast: 'かった', apastneg: 'くなかった', ate: 'くて', adv: 'く', asou: cls === 'ii' ? 'さそう' : 'そう', asugi: 'すぎる', aba: 'ければ' }[f];
}
// Kana-Ergebnis in Kanji-Schreibweise übertragen (gemeinsames Okurigana-Ende)
function toKanji(kana, kanji, res, cls) {
  if (!kanji) return null;
  if (cls === 'ii') return null;
  let n = 0; while (n < kana.length && n < kanji.length && kana[kana.length - 1 - n] === kanji[kanji.length - 1 - n]) n++;
  const pre = kana.length - n;
  if (!res.startsWith(kana.slice(0, pre))) return null;
  return kanji.slice(0, kanji.length - n) + res.slice(pre);
}
export function conjugate(word, f) {
  const [kana, , , kanji, cls] = word;
  const isAdj = f in AFORMS;
  const res = isAdj ? conjAdjKana(kana, cls, f) : conjKana(kana, cls, f);
  let kj = null;
  if (KEIGO[f]?.[kana]) kj = KEIGO_KJ[res] ?? null;
  else if (KEIGO[f]) { const m = kanji && conjugate(word, 'masu').kanji; kj = !m ? null : cls === 'suru' ? m.replace(/します$/, f === 'sonkei' ? 'なさる' : '致す') : 'お' + m.replace(/ます$/, f === 'sonkei' ? 'になる' : 'する'); }
  else if (f === 'bahodo') { const b = conjugate(word, 'ba'); kj = b.kanji && kanji ? b.kanji + ' ' + kanji + 'ほど' : null; }
  else if (kanji) kj = cls === 'kuru' ? kanji.slice(0, -2) + '来' + res.slice(kana.length - 2 + 1) : toKanji(kana, kanji, res, cls);
  return { kana: res, kanji: kj };
}

// Regel in Worten (für Erklärung nach Fehlern)
function rule(word, f) {
  const [kana, , , , cls] = word, last = kana.slice(-1);
  const head = `${kana} = ${CLASS_DE[cls]}.`;
  if (f in AFORMS) {
    if (cls === 'na') return [head, 'な-Adjektive verhalten sich wie Nomen: きれい → きれいじゃない (nicht schön), きれいだった (war schön), きれいで (schön und …), きれいに (schön, Adverb).'];
    if (cls === 'ii') return [head, 'いい wird beim Konjugieren zu よ-: よくない, よかった, よくて, よく, よさそう, よければ.'];
    return [head, 'い-Adjektive: い weg + くない (nicht), かった (war), くなかった (war nicht), くて (und), く (Adverb), そう (sieht … aus), すぎる (zu …), ければ (wenn). Höflich einfach です anhängen.'];
  }
  if (KEIGO[f]) return KEIGO[f][kana] ? [head, `${kana} hat eine eigene ${f === 'sonkei' ? 'Respekt' : 'Bescheidenheits'}form: ${KEIGO[f][kana]}. Diese Sonderwörter muss man auswendig lernen.`]
    : [head, f === 'sonkei' ? 'Respekt: お + ます-Stamm + に なる (おまちに なる = (Sie) warten). する-Verben: 〜なさる.' : 'Bescheiden: お + ます-Stamm + する (おもちします = ich trage es für Sie). する-Verben: 〜いたす.'];
  if (f === 'bahodo') return [...rule(word, 'ba'), 'ば-Form + Wörterbuchform + ほど: のめば のむ ほど = je mehr man trinkt, desto …'];
  if (f === 'zuni' && cls === 'suru') return [head, 'Ausnahme: する → せずに (nicht しずに). Bedeutung wie 〜ないで.'];
  if (DERIVED[f]) return [...rule(word, DERIVED[f][0]), DERIVED[f][2]];
  if (cls === 'ru') return [head, 'る-Verben: る weg und Endung anhängen – たべる → たべます, たべない, たべて, たべた, たべられる.', 'Erkennen: endet auf -iru/-eru (aber Achtung, manche -iru/-eru sind u-Verben: かえる, はいる, はしる, しる, きる (schneiden)).'];
  if (cls === 'suru' || cls === 'kuru') return [head, 'Nur zwei Verben sind unregelmäßig: する (します, しない, して, した, できる) und くる (きます, こない, きて, きた, こられる).'];
  const lines = [head];
  if (['te', 'ta', 'tara'].includes(f)) lines.push(cls === 'iku' ? 'Sonderfall: いく → いって / いった (nicht いいて!).' : `て/た-Form bei u-Verben hängt von der Endung ab: う・つ・る → って, む・ぶ・ぬ → んで, く → いて, ぐ → いで, す → して. Hier: 〜${last} → 〜${TE[last]}.`);
  else if (['masu', 'masen', 'mashita', 'masendeshita', 'mashou', 'tai'].includes(f)) lines.push(`ます-Form: letzte Silbe auf i-Laut ändern: 〜${last} → 〜${I[last]} + ます.`);
  else if (['nai', 'nakatta', 'pass', 'caus'].includes(f)) lines.push(`ない-Form: letzte Silbe auf a-Laut: 〜${last} → 〜${A[last]} + ない${last === 'う' ? ' (う wird zu わ!)' : ''}.` + (cls === 'aru' ? ' Sonderfall ある → ない.' : ''));
  else if (['pot', 'ba'].includes(f)) lines.push(`e-Laut: 〜${last} → 〜${E[last]} + ${f === 'pot' ? 'る' : 'ば'}.`);
  else if (f === 'vol') lines.push(`o-Laut: 〜${last} → 〜${O[last]} + う.`);
  return lines;
}

// Übung bauen: word = [kana, romaji, de, kanji, cls], f = Form
export function exConj(word, f, mc = false) {
  const r = conjugate(word, f);
  const forms = f in AFORMS ? AFORMS : VFORMS;
  const goals = [r.kana, r.kanji].filter(Boolean);
  if (f in AFORMS && f !== 'ate' && f !== 'adv') { goals.push(...goals.map(g => g + 'です')); if (f === 'aneg' && word[4] !== 'na') goals.push(conjAdjKana(word[0], word[4], 'ate').replace(/くて$/, 'くありません')); }
  if (f === 'aneg' && word[4] === 'na') goals.push(word[0] + 'ではない', word[0] + 'じゃありません', word[0] + 'ではありません');
  if (f === 'apast' && word[4] === 'na') goals.push(word[0] + 'でした');
  const ex = { kind: 'conj', word, f, label: forms[f][0], hint: forms[f][1], answer: r.kana, kanji: r.kanji, goals, item: 'g:' + f };
  if (!mc) return ex;
  // Auswahl: typische Fehler als Ablenker (falsche Gruppe, falsche Form)
  const wrong = new Set();
  const altCls = { u: 'ru', ru: 'u', iku: 'u', aru: 'u', i: 'na', na: 'i', ii: 'i', suru: 'ru', kuru: 'ru' }[word[4]];
  try { const w2 = conjugate([word[0], '', '', null, altCls], f).kana; if (w2 && w2 !== r.kana) wrong.add(w2); } catch {}
  if (word[4] === 'iku' && ['te', 'ta'].includes(f)) wrong.add(f === 'te' ? 'いいて' : 'いいた');
  for (const g of shuffle(Object.keys(forms))) { if (wrong.size >= 3) break; const x = conjugate(word, g).kana; if (x !== r.kana) wrong.add(x); }
  return { ...ex, mc: true, opts: shuffle([r.kana, ...[...wrong].slice(0, 3)]) };
}

addKind('conj', (ex, api) => {
  const w = ex.word;
  const box = el('div.q.conj-q',
    el('div.conj-base', el('span.big.jp.word', w[3] || w[0]), w[3] && el('span.jp.conj-kana', w[0]), el('span.conj-de', '„' + w[2] + '“')),
    el('div.conj-arrow', '↓'),
    el('div.conj-form', el('b', ex.label), el('small', ex.hint)));
  api.body.append(el('h2.prompt', 'Bilde die Form:'), box);
  const done = (ok, typed) => {
    const sol = ex.kanji && ex.kanji !== ex.answer ? `${ex.answer}（${ex.kanji}）` : ex.answer;
    api.grade(ok, { items: [ex.item], solution: `${w[0]} → ${sol}`, lines: ok ? [] : [...(typed ? ['Deine Antwort: ' + typed] : []), ...rule(w, ex.f)], override: !ok && !ex.mc, say: ex.answer });
  };
  if (ex.mc) {
    const grid = el('div.opts.jpopts.list');
    ex.opts.forEach(o => { const b = el('button.opt.jp', { onclick: () => {
      if (api.locked) return; api.locked = true;
      [...grid.children].forEach(x => { x.disabled = true; });
      const ok = o === ex.answer; b.classList.add(ok ? 'right' : 'wrong');
      if (!ok) { grid.children[ex.opts.indexOf(ex.answer)].classList.add('right'); shake(b); }
      done(ok, ok ? '' : o);
    } }, o); grid.append(b); });
    api.body.append(grid);
    return;
  }
  const inp = el('input.jp-input.jp', { type: 'text', lang: 'ja', autocomplete: 'off', autocorrect: 'off', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'done', placeholder: 'ここに にゅうりょく / romaji' });
  const tip = el('p.small.kbd-tip', '🌐 Japanische Tastatur oder Romaji. Kanji und Kana zählen beide.');
  api.body.append(inp, tip);
  api.action('Prüfen', check);
  inp.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); check(); } });
  inp.focus();
  function check() {
    if (api.locked) return;
    const raw = inp.value.trim(), v = norm(raw);
    if (!v) { shake(inp); return; }
    api.locked = true; inp.disabled = true; inp.blur();
    const ok = /[a-z]/i.test(v) ? ex.goals.some(g => /^[぀-ヿー]+$/.test(g) && canon(v) === canon(kanaToRomaji(g))) : ex.goals.map(norm).includes(v);
    done(ok, ok ? '' : raw);
  }
});

// Alle Grammatik-Wörter (für Dojo-Training)
export const conjWords = (kind) => kind === 'adj' ? GADJ : GVERBS;
export { speakBtn, speak, rand };
