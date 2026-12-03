// Alle Kana mit Romaji (Hepburn), Merkhilfen (Deutsch) und Gruppen.
// id-Schema: "h:あ" / "k:ア"

// [kana, romaji, Merkhilfe]
const H_BASIC = [
  ['あ','a','Ein Akrobat mit Stab und Schwung-Bogen – „A wie Akrobat“.'],
  ['い','i','Zwei Igel-Stacheln nebeneinander – „I wie Igel“.'],
  ['う','u','Jemand mit Bauchweh krümmt sich: „Uuuh!“'],
  ['え','e','Eine Ente mit Hals-Knick, die losschwimmt – „E wie Ente“.'],
  ['お','o','Ein Golfer mit Ball daneben: „Ohh, guter Schlag!“'],
  ['か','ka','Ein Karate-Kämpfer mit Schwert und Kampfschrei: „Ka!“'],
  ['き','ki','Sieht aus wie ein Schlüssel – „Key“ → ki.'],
  ['く','ku','Ein offener Kuckucks-Schnabel – „Ku-ku!“'],
  ['け','ke','Ein Kegel neben einem Stock – „Ke wie Kegel“.'],
  ['こ','ko','Zwei Koi-Fische schwimmen übereinander – „Ko wie Koi“.'],
  ['さ','sa','Ein Samurai mit Stirnband von der Seite – „Sa“. (Gespiegelt zu ち!)'],
  ['し','shi','Die Spitze eines Skis (Schi!) – „shi“.'],
  ['す','su','Eine Nudel dreht sich in der Suppe – „Su wie Suppe“.'],
  ['せ','se','Ein Segelboot mit Mast – „Se wie Segel“.'],
  ['そ','so','Eine Zickzack-Naht: „So wird genäht!“'],
  ['た','ta','Sieht aus wie die Buchstaben „t“ und „a“ – ta!'],
  ['ち','chi','Ein grinsender Mund mit Nase: „Cheese!“ – chi. (Gespiegelt zu さ!)'],
  ['つ','tsu','Eine Welle – „Tsu wie Tsunami“.'],
  ['て','te','Ein schwungvolles T – „te“.'],
  ['と','to','Ein Dorn steckt in einem Zeh – „To(e)!“'],
  ['な','na','Eine Nonne betet vor einem Kreuz – „Na“.'],
  ['に','ni','Ein Knie (Ni) mit zwei Strichen daneben.'],
  ['ぬ','nu','Nudeln mit Stäbchen und Schlaufe am Ende – „Nu wie Nudel“. (Ohne Schlaufe: め)'],
  ['ね','ne','Eine Katze (neko) mit eingerolltem Schwanz – „ne“.'],
  ['の','no','Ein Verbotsschild: „No!“'],
  ['は','ha','Ein „H“ und ein „a“ nebeneinander – ha!'],
  ['ひ','hi','Ein breites Grinsen: „Hi hi!“'],
  ['ふ','fu','Der Berg Fuji mit Wolken drumherum – „Fu wie Fuji“.'],
  ['へ','he','Ein kleiner Hügel: „He, ein Hügel!“'],
  ['ほ','ho','Wie は mit Extra-Strich oben – der Weihnachtsmann ruft „Ho ho!“'],
  ['ま','ma','Mama mit zwei Gürteln und Schleife – „Ma“.'],
  ['み','mi','Sieht aus wie eine geschwungene 21 – „Mi“.'],
  ['む','mu','Eine Kuh mit Horn macht „Muh!“'],
  ['め','me','Ein Auge – und „me“ (目) heißt auf Japanisch Auge! (Mit Schlaufe: ぬ)'],
  ['も','mo','Ein Angelhaken mit zwei Würmern: „Mo(re) Würmer!“'],
  ['や','ya','Ein Yak mit Horn – „Ya“.'],
  ['ゆ','yu','Ein Fisch in einer Glaskugel: „Yu-hu!“'],
  ['よ','yo','Ein Yo-Yo an der Schnur – „yo“.'],
  ['ら','ra','Eine Rakete beim Start – „Ra“.'],
  ['り','ri','Zwei Grashalme am Fluss (River) – „ri“.'],
  ['る','ru','Mit Schlaufe am Ende – „Ru wie Rund-Schlaufe“. (Ohne Schlaufe: ろ)'],
  ['れ','re','Ein Mann rennt mit gestrecktem Bein – „Re wie rennen“.'],
  ['ろ','ro','Wie る, aber ohne Schlaufe – eine offene Straße (Road) – „ro“.'],
  ['わ','wa','Ein Wal mit rundem Bauch – „Wa“. (Mit Schlaufe: ね, mit Knick: れ)'],
  ['を','o','Spricht man „o“ (alt: wo). Wird fast nur als Grammatik-Partikel benutzt.'],
  ['ん','n','Sieht aus wie ein „n“ in Schreibschrift – n.'],
];

const K_BASIC = [
  ['ア','a','Eine Axt – „A wie Axt“.'],
  ['イ','i','Ein Igel-Stachel, der sich an eine Wand lehnt – „I“.'],
  ['ウ','u','Wie う mit Dach – „U“.'],
  ['エ','e','Ein Eisenträger (I-Träger) aus der Werkstatt – „E“.'],
  ['オ','o','Ein Opa mit Gehstock – „O“.'],
  ['カ','ka','Wie das Hiragana か, nur ohne Extra-Strich – „ka“.'],
  ['キ','ki','Ein Schlüssel (Key) mit zwei Zacken – „ki“.'],
  ['ク','ku','Ein Kuckucks-Schnabel mit Dach – „ku“.'],
  ['ケ','ke','Ein schiefes K – „ke“.'],
  ['コ','ko','Eine Ecke einer Kiste (Ko-ffer) – „ko“.'],
  ['サ','sa','Eine Salatgabel mit zwei Zinken – „sa“.'],
  ['シ','shi','Ein Smiley, der nach OBEN schaut; Striche liegen flach – „shi“. (Vgl. ツ)'],
  ['ス','su','Ein Strichmännchen läuft weg: „Schnell, su!“'],
  ['セ','se','Wie das Hiragana せ, nur kantig – „se“.'],
  ['ソ','so','Zwei Striche fallen von OBEN nach unten – „so“. (Vgl. ン)'],
  ['タ','ta','Eine Tasche mit Strich drin – „ta“.'],
  ['チ','chi','Ein Cheerleader mit Armen – „chi“.'],
  ['ツ','tsu','Ein Smiley, der nach RECHTS schaut; Striche stehen senkrecht – „tsu“. (Vgl. シ)'],
  ['テ','te','Ein Telegrafenmast – „te“.'],
  ['ト','to','Ein Totempfahl mit Ast – „to“.'],
  ['ナ','na','Ein Kreuz mit Schlag – „Na!“'],
  ['ニ','ni','Zwei Striche = 二 = „zwei“ = ni!'],
  ['ヌ','nu','Nudeln mit Stäbchen (Kreuz) – „nu“. (Vgl. ス)'],
  ['ネ','ne','Ein Netz mit Mast – „ne“.'],
  ['ノ','no','Ein einziger Strich: „No, nur einer!“'],
  ['ハ','ha','Zwei Lachfalten: „Ha ha!“'],
  ['ヒ','hi','Eine Ferse mit Haken – „hi“.'],
  ['フ','fu','Ein Fu-ji-Hang von der Seite – „fu“.'],
  ['ヘ','he','Genau wie das Hiragana へ – „he“.'],
  ['ホ','ho','Ein Holzkreuz mit zwei Ästen – „ho“.'],
  ['マ','ma','Ein Mantel-Kragen – „ma“.'],
  ['ミ','mi','Drei Striche – „mi-mi-mi“.'],
  ['ム','mu','Eine Kuh-Nase: „Muh!“'],
  ['メ','me','Ein X wie ein zugekniffenes Auge (me) – „me“.'],
  ['モ','mo','Wie も ohne Haken unten – „mo“.'],
  ['ヤ','ya','Wie das Hiragana や – „ya“.'],
  ['ユ','yu','Ein U-Rohr / U-Profil – „yu“.'],
  ['ヨ','yo','Ein E rückwärts, wie ein Yo-Yo-Ständer – „yo“.'],
  ['ラ','ra','Eine Rakete mit Deckel – „ra“.'],
  ['リ','ri','Wie das Hiragana り, nur kantig – „ri“.'],
  ['ル','ru','Zwei Beine, eins knickt – „ru“.'],
  ['レ','re','Ein Haken nach rechts – „re“.'],
  ['ロ','ro','Ein Robo-Mund, eckig – „ro“. (Vgl. Kanji 口 „Mund“)'],
  ['ワ','wa','Eine Wanne von der Seite – „wa“.'],
  ['ヲ','o','Spricht man „o“ (alt: wo). Extrem selten.'],
  ['ン','n','Striche liegen eher flach und gehen von UNTEN nach oben – „n“. (Vgl. ソ)'],
];

// Dakuten / Handakuten
const DAKU = [
  ['が','ga'],['ぎ','gi'],['ぐ','gu'],['げ','ge'],['ご','go'],
  ['ざ','za'],['じ','ji'],['ず','zu'],['ぜ','ze'],['ぞ','zo'],
  ['だ','da'],['ぢ','ji'],['づ','zu'],['で','de'],['ど','do'],
  ['ば','ba'],['び','bi'],['ぶ','bu'],['べ','be'],['ぼ','bo'],
  ['ぱ','pa'],['ぴ','pi'],['ぷ','pu'],['ぺ','pe'],['ぽ','po'],
];

const YOON_BASE = [
  ['き','k'],['し','sh'],['ち','ch'],['に','n'],['ひ','h'],['み','m'],['り','r'],
  ['ぎ','g'],['じ','j'],['び','b'],['ぴ','p'],
];

const K_EXT = [
  ['ファ','fa'],['フィ','fi'],['フェ','fe'],['フォ','fo'],
  ['ティ','ti'],['ディ','di'],['トゥ','tu'],['ドゥ','du'],
  ['ウィ','wi'],['ウェ','we'],['ウォ','wo'],
  ['シェ','she'],['ジェ','je'],['チェ','che'],['ヴ','vu'],
];

export const toKatakana = s => s.replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 0x60));
export const toHiragana = s => s.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));

function yoonRomaji(cons, v) {
  if (cons === 'sh' || cons === 'ch' || cons === 'j') return cons + v;
  return cons + 'y' + v;
}

export const KANA = {}; // id -> {id, char, romaji, script, group, hint}

function add(script, char, romaji, group, hint) {
  const id = (script === 'hira' ? 'h:' : 'k:') + char;
  KANA[id] = { id, char, romaji, script, group, hint: hint || '' };
}

H_BASIC.forEach(([c, r, m]) => add('hira', c, r, 'basic', m));
K_BASIC.forEach(([c, r, m]) => add('kata', c, r, 'basic', m));
DAKU.forEach(([c, r]) => {
  add('hira', c, r, 'daku', '');
  add('kata', toKatakana(c), r, 'daku', '');
});
YOON_BASE.forEach(([c, cons]) => {
  [['ゃ', 'a'], ['ゅ', 'u'], ['ょ', 'o']].forEach(([s, v]) => {
    add('hira', c + s, yoonRomaji(cons, v), 'yoon', '');
    add('kata', toKatakana(c + s), yoonRomaji(cons, v), 'yoon', '');
  });
});
K_EXT.forEach(([c, r]) => add('kata', c, r, 'ext', ''));

// Merkhilfen für Dakuten/Yōon automatisch erzeugen
const DAKU_RULE = { g: 'k → g', z: 's → z', j: 's/t → j', d: 't → d', b: 'h → b', p: 'h → p (Kreis ゜)' };
Object.values(KANA).forEach(k => {
  if (k.group === 'daku' && !k.hint) {
    const base = k.char.normalize('NFD')[0];
    const rule = DAKU_RULE[k.romaji[0]] || '';
    k.hint = `${base} + ${k.romaji[0] === 'p' ? '゜(Maru)' : '゛(Dakuten)'} → ${k.romaji}. Regel: ${rule}.` +
      (k.char === 'ぢ' || k.char === 'ヂ' ? ' Selten – meist schreibt man じ.' : '') +
      (k.char === 'づ' || k.char === 'ヅ' ? ' Selten – meist schreibt man ず.' : '');
  }
  if (k.group === 'yoon' && !k.hint) {
    k.hint = `${k.char[0]} + kleines ${k.char[1]} verschmelzen zu EINER Silbe: ${k.romaji}.`;
  }
  if (k.group === 'ext' && !k.hint) {
    k.hint = `Spezial-Katakana für Fremdwörter: ${k.char} = ${k.romaji}.`;
  }
});

// Ähnlich aussehende Zeichen → Erklärung bei Verwechslung
export const CONFUSABLE = [
  ['あ', 'お', 'あ hat einen geraden Querstrich + Kreuz; お hat links einen Haken und rechts einen kleinen Strich.'],
  ['ぬ', 'め', 'ぬ hat unten eine Schlaufe, め nicht.'],
  ['ね', 'れ', 'ね endet mit Schlaufe, れ mit einem nach außen gezogenen Strich.'],
  ['ね', 'わ', 'ね endet mit Schlaufe, わ mit einem runden Bauch.'],
  ['れ', 'わ', 'れ endet mit nach außen gezogenem Strich, わ mit rundem Bauch.'],
  ['る', 'ろ', 'る hat unten eine Schlaufe, ろ ist offen.'],
  ['さ', 'ち', 'さ und ち sind gespiegelt: さ öffnet sich nach links, ち nach rechts.'],
  ['き', 'さ', 'き hat zwei Querstriche, さ nur einen.'],
  ['は', 'ほ', 'ほ hat oben einen zusätzlichen Querstrich.'],
  ['い', 'り', 'い: beide Striche ungefähr gleich kurz; り: rechter Strich lang nach unten.'],
  ['こ', 'に', 'に hat links einen senkrechten Strich, こ nicht.'],
  ['う', 'つ', 'う hat oben einen kleinen Strich, つ nicht.'],
  ['ま', 'も', 'ま hat unten eine Schlaufe und zwei Querstriche; も hat einen Haken nach rechts.'],
  ['シ', 'ツ', 'シ: Striche flach, langer Strich von UNTEN nach oben. ツ: Striche senkrecht, langer Strich von OBEN nach unten.'],
  ['ソ', 'ン', 'ソ: Strich fällt von oben. ン: Strich steigt von unten. (Wie bei シ/ツ)'],
  ['ク', 'ケ', 'ケ hat einen durchgehenden Querstrich, ク nicht.'],
  ['ク', 'タ', 'タ hat innen einen zusätzlichen Strich.'],
  ['ウ', 'ワ', 'ウ hat oben einen kleinen Strich, ワ nicht.'],
  ['ワ', 'フ', 'ワ hat links einen senkrechten Strich, フ nicht.'],
  ['チ', 'テ', 'チ: oben schräger Strich, Mitte gekreuzt. テ: zwei waagerechte Striche oben.'],
  ['コ', 'ユ', 'コ ist links offen; bei ユ ragt der untere Strich nach links heraus.'],
  ['コ', 'ロ', 'ロ ist ein geschlossenes Kästchen, コ ist links offen.'],
  ['ア', 'マ', 'ア hat einen senkrechten Strich nach unten links, マ einen kurzen Strich nach rechts.'],
  ['ヌ', 'ス', 'ヌ hat einen zusätzlichen kleinen Strich in der Mitte.'],
  ['ル', 'レ', 'ル hat zwei Striche (Beine), レ nur einen.'],
  ['ナ', 'メ', 'ナ: waagerechter + senkrechter Strich; メ: zwei schräge Striche wie ein X.'],
  ['カ', 'ケ', 'カ ist geschlossener mit Haken; ケ hat einen langen Strich nach unten.'],
];

export function confusionNote(a, b) {
  for (const [x, y, n] of CONFUSABLE) {
    if ((a.includes(x) && b.includes(y)) || (a.includes(y) && b.includes(x))) return n;
  }
  return '';
}

// Tabellen-Layouts für das Dojo
const GOJUON_ROWS = [
  ['あ','い','う','え','お'],
  ['か','き','く','け','こ'],
  ['さ','し','す','せ','そ'],
  ['た','ち','つ','て','と'],
  ['な','に','ぬ','ね','の'],
  ['は','ひ','ふ','へ','ほ'],
  ['ま','み','む','め','も'],
  ['や',null,'ゆ',null,'よ'],
  ['ら','り','る','れ','ろ'],
  ['わ',null,null,null,'を'],
  ['ん',null,null,null,null],
];
const DAKU_ROWS = [
  ['が','ぎ','ぐ','げ','ご'],['ざ','じ','ず','ぜ','ぞ'],['だ','ぢ','づ','で','ど'],
  ['ば','び','ぶ','べ','ぼ'],['ぱ','ぴ','ぷ','ぺ','ぽ'],
];
const YOON_ROWS = YOON_BASE.map(([c]) => [c + 'ゃ', c + 'ゅ', c + 'ょ']);
const EXT_ROWS = [
  ['ファ','フィ','フェ','フォ'],['ティ','ディ','トゥ','ドゥ'],['ウィ','ウェ','ウォ','ヴ'],['シェ','ジェ','チェ', null],
];

export function tables(script) {
  const conv = r => r.map(c => (c && script === 'kata') ? toKatakana(c) : c);
  const p = script === 'hira' ? 'h:' : 'k:';
  const mk = rows => rows.map(r => conv(r).map(c => c ? p + c : null));
  const t = [
    { key: 'basic', title: 'Grundzeichen', rows: mk(GOJUON_ROWS), cols: 5 },
    { key: 'daku', title: 'Dakuten ゛ & Maru ゜', rows: mk(DAKU_ROWS), cols: 5 },
    { key: 'yoon', title: 'Kombinationen (Yōon)', rows: mk(YOON_ROWS), cols: 3 },
  ];
  if (script === 'kata') t.push({ key: 'ext', title: 'Fremdwort-Laute', rows: EXT_ROWS.map(r => r.map(c => c ? 'k:' + c : null)), cols: 4 });
  return t;
}

// Zeilen (für Test-Auswahl im Dojo)
export function rowsFor(script) {
  return tables(script).flatMap(t => t.rows.map((r, i) => ({
    key: `${script}-${t.key}-${i}`,
    label: r.filter(Boolean).map(id => KANA[id].char).join(''),
    ids: r.filter(Boolean),
    group: t.key,
  })));
}

export const kanaChar = id => KANA[id].char;
