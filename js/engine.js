// Übungs-Engine: Aufgaben erzeugen, anzeigen, prüfen und JEDEN Fehler erklären
import { KANA, confusionNote, toHiragana, toKatakana } from './data/kana.js';
import { LESSONS, wordId } from './data/course.js';
import * as S from './store.js';
import { sfx, speak } from './audio.js';
import { el, clear, spr, shake, flash, confirmBox, confetti } from './ui.js';

// ---------- Hilfsfunktionen ----------
export const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const pick = (a, n) => shuffle(a).slice(0, n);
export const rand = a => a[Math.floor(Math.random() * a.length)];

// Alle Wörter: id → { w, section, index (erste Lektion) }
export const WORDS = new Map();
LESSONS.forEach(l => (l.words || []).forEach(w => { const id = wordId(w); if (!WORDS.has(id)) WORDS.set(id, { w, section: l.section, index: l.index }); }));
export const W = id => WORDS.get(id).w;

export const romajiOn = sec => { const m = S.state.settings.romaji; return m === 'on' || (m === 'auto' && (sec?.num ?? 1) < 4); };
export const isKata = s => /[ァ-ヺ]/.test(s);
const SMALL = 'ゃゅょぁぃぅぇぉャュョァィゥェォ';
export function morae(s) { const o = []; for (const c of s) { if (SMALL.includes(c) && o.length) o[o.length - 1] += c; else o.push(c); } return o; }
const findKana = ch => KANA['h:' + ch] || KANA['k:' + ch];
const NO_SOUND = new Set(['h:ぢ', 'h:づ', 'h:を', 'k:ヂ', 'k:ヅ', 'k:ヲ']); // klingen wie じ/ず/お → nur lesen üben
export const soundOk = id => !NO_SOUND.has(id);
export const norm = s => s.normalize('NFKC').replace(/[\s　。、．，.,!！?？「」]/g, '');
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
  shuffle([...WORDS.keys()]).forEach(add);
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

const PRAISE = ['すごい！ Super!', 'せいかい！ Richtig!', 'いいね！ Gut so!', 'かんぺき！ Perfekt!', 'そのとおり！ Genau!'];
const OOPS = ['ざんねん… Nicht ganz.', 'おしい！ Knapp daneben.', 'あれ？ Fast!'];

// ---------- Darstellung der Aufgaben ----------
const R = {};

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
  speak(k.char);
  api.next();
};

R.word = (ex, api) => {
  const w = W(ex.item);
  api.body.append(el('div.card.intro.wordcard',
    el('div.tag', 'Neues Wort'),
    el('div.big.jp.word', w[0]),
    w[3] && el('div.kanji.jp', 'Kanji: ' + w[3]),
    el('div.romaji', w[1]),
    el('div.meaning', w[2]),
    speakBtn(w[0])));
  speak(w[0]);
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
  const q = ex.q, isK = !!KANA[ex.answer];
  const prompt = { k2r: 'Wie liest man das?', r2k: 'Welches Zeichen ist das?', listen: 'Welches Zeichen hörst du?', meaning: 'Was bedeutet das?', reverse: 'Wie sagt man das auf Japanisch?', listenWord: 'Welches Wort hörst du?' }[q];
  const box = el('div.q');
  let say = null;
  if (q === 'k2r') box.append(el('div.big.jp', KANA[ex.answer].char));
  if (q === 'r2k') box.append(el('div.big.latin', KANA[ex.answer].romaji));
  if (q === 'listen') { say = KANA[ex.answer].char; box.append(speakBtn(say, true)); }
  if (q === 'listenWord') { say = W(ex.answer)[0]; box.append(speakBtn(say, true)); }
  if (q === 'meaning') { const w = W(ex.answer); say = w[0]; box.append(el('div.big.jp.word', w[0]), api.romaji && el('div.romaji', w[1]), speakBtn(w[0])); }
  if (q === 'reverse') box.append(el('div.big.de', '„' + W(ex.answer)[2] + '“'));
  const label = id => q === 'k2r' ? KANA[id].romaji : (q === 'r2k' || q === 'listen') ? KANA[id].char : q === 'meaning' ? W(id)[2] : W(id)[0];
  const jp = q !== 'k2r' && q !== 'meaning';
  const opts = el('div.opts' + (jp ? '.jpopts' : ''));
  ex.opts.forEach(id => {
    const b = el('button.opt' + (jp ? '.jp' : ''), { onclick: () => choose(id, b) }, label(id));
    opts.append(b);
  });
  api.body.append(el('h2.prompt', prompt), box, opts);
  if (say) speak(say);
  function choose(id, b) {
    if (api.locked) return;
    api.locked = true;
    [...opts.children].forEach(x => { x.disabled = true; });
    const ok = id === ex.answer;
    b.classList.add(ok ? 'right' : 'wrong');
    if (!ok) { opts.children[ex.opts.indexOf(ex.answer)].classList.add('right'); shake(b); }
    api.grade(ok, {
      items: [ex.item],
      solution: isK ? `${KANA[ex.answer].char} = ${KANA[ex.answer].romaji}` : wordSol(ex.answer),
      lines: ok ? [] : isK ? explainKana(id, ex.answer) : explainWord(id, ex.answer),
      say: isK ? KANA[ex.answer].char : W(ex.answer)[0],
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
      if (side === 'L') speak(left(id)); else sfx('select');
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
    box = el('div.q', el('div.big.de', '„' + w[2] + '“'), api.romaji && el('div.romaji', w[1]));
  }
  const inp = el('input.jp-input.jp', { type: 'text', lang: 'ja', autocomplete: 'off', autocorrect: 'off', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'done', placeholder: 'ここに にゅうりょく' });
  const tip = el('p.small.kbd-tip', '🌐 Mit der japanischen Tastatur tippen (Kana oder Romaji – „ka“ wird automatisch zu か).');
  api.body.append(el('h2.prompt', prompt), box, inp, tip);
  api.action('Prüfen', check);
  inp.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); check(); } });
  inp.focus();
  function check() {
    if (api.locked) return;
    const v = norm(inp.value);
    if (!v) { shake(inp); return; }
    if (/[a-z]/i.test(v)) {
      tip.textContent = '⚠️ Das sind lateinische Buchstaben. Wechsle mit 🌐 zur japanischen Tastatur (Einstellungen → Allgemein → Tastatur → Tastaturen → Japanisch hinzufügen).';
      tip.classList.add('warn'); shake(inp); return;
    }
    api.locked = true; inp.disabled = true; inp.blur();
    const goals = [ex.target, ...ex.alts].map(norm);
    const ok = goals.includes(v);
    const lines = [];
    if (!ok) {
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

// ---------- Sitzung (Lektion, Test, Dojo) ----------
// opts: { queue, requeue, timeLimit (s), gen (für Zeitangriff), section, onEnd(res, ctl) }
export function runSession(opts) {
  const { requeue = true, timeLimit = 0, gen = null, section = null, onEnd } = opts;
  const queue = [...(opts.queue || [])];
  const fast = !!timeLimit;
  const root = el('div.session' + (fast ? '.fast' : ''));
  const top = el('div.s-top'), body = el('div.s-body'), foot = el('div.s-foot');
  const fill = el('div.pfill'), timerEl = fast ? el('div.timer', timeLimit + 's') : null;
  top.append(el('button.x', { onclick: quit, 'aria-label': 'Beenden' }, '✕'), el('div.pbar.sbar', fill), timerEl || '');
  root.append(top, body, foot);
  document.body.append(root);
  document.body.classList.add('in-session');

  const res = { graded: 0, firstTry: 0, mistakes: 0, wrongItems: [], answered: 0, correct: 0 };
  let i = 0, ended = false, pending = null, endAt = 0, tick = null;
  const ctl = {
    root,
    close() { root.remove(); document.body.classList.remove('in-session'); },
  };

  if (fast) {
    endAt = Date.now() + timeLimit * 1000;
    tick = setInterval(() => {
      const left = Math.max(0, endAt - Date.now());
      timerEl.textContent = Math.ceil(left / 1000) + 's';
      fill.style.width = (100 * left / (timeLimit * 1000)) + '%';
      if (left <= 10000) timerEl.classList.add('low');
      if (left <= 0) finish();
    }, 200);
  }

  function next() {
    if (ended) return;
    if (gen && i >= queue.length) queue.push(gen());
    if (i >= queue.length) return finish();
    const ex = queue[i];
    if (!fast) fill.style.width = (100 * i / queue.length) + '%';
    clear(body); clear(foot); body.scrollTop = 0;
    const api = {
      body, foot, section, romaji: romajiOn(section), locked: false,
      next(label = 'Weiter') { foot.append(el('button.btn.blue.wide', { onclick: advance }, label)); },
      action(label, fn) { const b = el('button.btn.green.wide', { onclick: fn }, label); foot.append(b); return b; },
      grade: (ok, info) => grade(ex, ok, info),
    };
    if (window.__nq) window.__nq.ex = ex;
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
    if (ok) sfx('correct'); else if (!info.quiet) { sfx('wrong'); flash(); }
    if (fast) { setTimeout(() => { if (!ended) advance(); }, ok ? 180 : 800); return; }
    if (info.say) speak(info.say);
    showFeedback(ok, info);
  }

  function showFeedback(ok, info) {
    clear(foot);
    foot.append(el('div.fb.' + (ok ? 'ok' : 'bad'),
      el('div.fb-title', ok ? rand(PRAISE) : rand(OOPS)),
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
    fill.style.width = '100%';
    clear(body); clear(foot);
    onEnd(res, ctl);
  }

  next();
  return ctl;
}

// ---------- Ergebnis-Bildschirm & Level-Up ----------
export function resultScreen(ctl, { title, sub, sprite = 'tama', stats = [], extra = [], buttons = [] }) {
  const root = ctl.root;
  clear(root);
  root.classList.add('result-mode');
  root.append(el('div.result',
    spr(sprite, 7, 'bob'),
    el('h1.r-title', title),
    sub && el('p.r-sub', sub),
    el('div.r-stats', stats.map(([label, value, cls]) => el('div.r-stat' + (cls ? '.' + cls : ''), el('small', label), el('b', value)))),
    extra,
    el('div.r-btns', buttons.map(([label, fn, cls]) => el('button.btn.wide.' + (cls || 'green'), { onclick: fn }, label)))));
}

export function levelUpFx(level) {
  sfx('levelup');
  confetti(70);
  const box = el('div.levelup', { onclick: () => box.remove() },
    el('div.lu-inner', spr('star', 6, 'spin'), el('div.lu-title', 'LEVEL UP!'), el('div.lu-num', 'Level ' + level),
      el('p', 'Du wirst stärker – in der Arena warten neue Gegner.'), el('small', 'Tippen zum Schließen')));
  document.body.append(box);
}
