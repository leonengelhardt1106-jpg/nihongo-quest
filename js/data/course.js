// Lernpfad: Abschnitte → Kapitel → Lektionen
import { N5_PREFS, CULTURE2 } from './course2.js';
import { N4_PREFS, CULTURE3 } from './course3.js';
// Wort-Format: [kana, romaji, deutsch, kanji?]

const N = {
  schriften: {
    title: 'Drei Schriften',
    text: 'Japanisch benutzt drei Schriften gemischt:\n\n• ひらがな Hiragana – für japanische Wörter und Grammatik\n• カタカナ Katakana – für Fremdwörter (z. B. ホテル hoteru = Hotel)\n• 漢字 Kanji – chinesische Zeichen für Bedeutungen\n\nWir starten mit Hiragana. Jedes Zeichen ist eine Silbe – es gibt keine Buchstaben wie bei uns.',
  },
  vokale: {
    title: 'Die 5 Vokale',
    text: 'Japanisch hat nur 5 Vokale: a, i, u, e, o – fast wie im Deutschen ausgesprochen.\n\nAusnahme: Das „u“ ist entspannter, die Lippen werden nicht gerundet (eher wie ein kurzes „ü“ ohne Spitzmund).',
  },
  shi: {
    title: 'Aussprache-Tipp',
    text: 'し wird „schi“ gesprochen (Romaji: shi).\nす ist ein scharfes „s“ – nie wie das deutsche „s“ in „Sonne“.\nDas „u“ in す und das „i“ in し werden oft fast verschluckt: です klingt wie „dess“.',
  },
  tsu: {
    title: 'Aussprache-Tipp',
    text: 'ち = „tschi“ (chi)\nつ = „tsu“ wie in „Zunami“ – ein deutsches „z“ + u.\nて und と: das „t“ ist weicher als im Deutschen, ohne Hauch.',
  },
  fu: {
    title: 'Aussprache-Tipp',
    text: 'ふ liegt zwischen „fu“ und „hu“ – du pustest sanft wie beim Kerze-Ausblasen.\nは wird als Grammatik-Partikel „wa“ gesprochen (z. B. わたしは = watashi wa). Als normales Zeichen bleibt es „ha“.',
  },
  r: {
    title: 'Das japanische R',
    text: 'Das japanische R liegt zwischen R, L und D: Die Zungenspitze tippt einmal kurz hinter die oberen Zähne.\nNicht rollen, nicht im Hals sprechen!',
  },
  n: {
    title: 'ん und を',
    text: 'ん ist das einzige Zeichen, das nur aus einem Konsonanten besteht: „n“.\n\nを (o) ist ein Grammatik-Zeichen: Es markiert das Objekt.\nほんをよむ = „ein Buch lesen“ (wörtlich: Buch-を lesen).',
  },
  daku: {
    title: 'Dakuten ゛ und Maru ゜',
    text: 'Zwei kleine Striche ゛ machen den Laut „weich“:\nか ka → が ga\nさ sa → ざ za\nた ta → だ da\nは ha → ば ba\n\nEin kleiner Kreis ゜ macht aus h ein p:\nは ha → ぱ pa\n\nSo verdoppelst du dein Wissen ohne neue Formen!',
  },
  yoon: {
    title: 'Kombi-Laute (Yōon)',
    text: 'Ein Zeichen der i-Spalte + ein KLEINES ゃ ゅ ょ = eine einzige Silbe:\n\nき + ゃ = きゃ (kya)\nし + ょ = しょ (sho)\nち + ゅ = ちゅ (chu)\n\nAchtung: きや (ki-ya, groß) ist etwas anderes als きゃ (kya, klein)!',
  },
  tsuLong: {
    title: 'Kleines っ & lange Vokale',
    text: 'Ein kleines っ verdoppelt den nächsten Konsonanten – du machst eine kurze Pause:\nきって (kitte) = Briefmarke\nきて (kite) = komm!\n\nLange Vokale werden doppelt so lang gesprochen:\nおばさん (obasan) = Tante\nおばあさん (obāsan) = Oma\n\nLanges „o“ schreibt man meist mit う: とうきょう = Tōkyō.\nLanges „e“ oft mit い: せんせい = sensei (gesprochen: „sensē“).',
  },
  kata: {
    title: 'Katakana',
    text: 'Katakana sind die „eckigen Geschwister“ der Hiragana – gleiche Laute, andere Form.\n\nBenutzt für Fremdwörter, Namen und Lautmalerei. Auf Speisekarten, in Konbinis und Bahnhöfen siehst du sie überall!\n\nDer Strich ー verlängert den Vokal davor:\nケーキ (kēki) = Kuchen.',
  },
  ext: {
    title: 'Fremdwort-Laute',
    text: 'Für Laute, die es im Japanischen nicht gibt, werden kleine ァ ィ ゥ ェ ォ angehängt:\n\nフ + ァ = ファ (fa)\nテ + ィ = ティ (ti)\nウ + ィ = ウィ (wi)\n\nSo kann Japanisch auch Wörter wie „Party“ (パーティー) schreiben.',
  },
};

function kanaLesson(id, title, newChars, words, note) {
  return { id, type: 'kana', title, new: newChars, words: words || [], notes: note ? [].concat(note) : [] };
}
function mixLesson(id, title, words) {
  return { id, type: 'mix', title, words: words || [] };
}

// Abschnitt 3+: Wörter & Sätze. Satz-Format: ['token token|Kanji …', 'Deutsch', [Alternativen], 'Hinweis']
// Tokens durch Leerzeichen getrennt, Kanji-Schreibweise nach |. Zahlen-Übungen: nums (+ yen).
function wordLesson(id, title, words, sents, notes, extra) {
  return { id, type: 'words', title, words: words || [], sents: sents || [], notes: notes ? [].concat(notes) : [], ...(extra || {}) };
}
const N3 = {
  greet: { title: 'Grüßen in Japan', text: 'Beim Grüßen verbeugt man sich leicht – als Tourist reicht ein kleines Nicken.\n\nこんにちは und こんばんは schreibt man am Ende mit は, gesprochen wird es aber „wa“: konnichiwa.\n\nおはようございます sagt man bis etwa 10–11 Uhr.' },
  desu: { title: 'です – höflich sein', text: 'です (desu, gesprochen „dess“) macht einen Satz höflich und bedeutet ungefähr „ist / bin / sind“.\n\nだいじょうぶ です。= Das ist in Ordnung.\n\nMit Fremden sprichst du als Reisende/r immer in dieser höflichen Form.' },
  sumimasen: { title: 'すみません – dein Zauberwort', text: 'すみません heißt „Entschuldigung“, aber auch „Danke für die Mühe“ und „Hallo, Bedienung!“.\n\nIm Restaurant rufst du damit die Bedienung, im Zug sagst du es, wenn du vorbei musst, und wenn dir jemand hilft.' },
  decline: { title: 'Höflich annehmen & ablehnen', text: 'はい、おねがいします。= Ja, bitte. (etwas annehmen)\nいいえ、だいじょうぶです。= Nein danke, nicht nötig.\n\nDas brauchst du ständig – z. B. im Konbini, wenn gefragt wird, ob du eine Tüte möchtest.\n\nVor dem Essen: いただきます. Nach dem Essen: ごちそうさまでした.' },
  wa: { title: 'Die Partikel は (wa)', text: 'X は Y です = „X ist Y“ (wörtlich: „Was X betrifft: Y“).\n\nわたし は ドイツじん です。= Ich bin Deutsche/r.\n\nAls Partikel schreibt man „wa“ mit は – nicht mit わ!\n\nTipp: „わたしは“ lässt man oft weg, wenn klar ist, wer gemeint ist.' },
  noka: { title: 'の und か', text: 'の (no) verbindet Wörter wie „von“:\nわたし の なまえ = mein Name (Name von mir)\n\nか (ka) am Satzende macht eine Frage – ein gesprochenes Fragezeichen:\nにほんじん です か。= Sind Sie Japaner/in?\n\nから (kara) = „aus / von … her“.' },
  neg: { title: 'Verneinung & さん', text: 'Verneinung von です:\nじゃないです – normal höflich\nではありません – sehr höflich\n\nAndere spricht man mit Name + さん an: ケンさん = Ken (Herr/Frau).\nNie für dich selbst benutzen!\n\n„あなた“ (du/Sie) klingt oft zu direkt – lieber den Namen sagen.' },
  study: { title: 'Bonus: Dein Studium', text: 'Für dein Auslandssemester später:\n\nだいがく で きかいこうがく を べんきょう して います。\n= Ich studiere Maschinenbau an der Uni.\n\nで = Ort, an dem etwas passiert („an / in“)\nを = markiert, WAS man tut/lernt\nして います = „mache gerade / regelmäßig“\n\nDie Grammatik dahinter kommt später genauer – merk dir den Satz erstmal als Ganzes.' },
  num1: { title: 'Zahlen 1–10', text: '1 いち · 2 に · 3 さん · 4 よん · 5 ご\n6 ろく · 7 なな · 8 はち · 9 きゅう · 10 じゅう\n\n4, 7 und 9 haben zwei Lesungen:\n4 = よん / し · 7 = なな / しち · 9 = きゅう / く\n\nし (4) klingt wie „Tod“ – deshalb sagt man meist よん.' },
  num2: { title: 'Große Zahlen', text: 'Zahlen werden zusammengesetzt:\n11 = じゅういち (10+1) · 20 = にじゅう (2×10) · 35 = さんじゅうご\n\n100 ひゃく · 1.000 せん · 10.000 いちまん\n\nLautwandel – wichtig!\n300 さんびゃく · 600 ろっぴゃく · 800 はっぴゃく\n3.000 さんぜん · 8.000 はっせん\n\nJapanisch zählt in 10.000ern: 20.000 = にまん (2 × 10.000).' },
  kore: { title: 'これ・それ・あれ & ください', text: 'これ = das hier (bei mir)\nそれ = das da (bei dir)\nあれ = das dort drüben\n\nX を ください = Geben Sie mir bitte X.\nを (o) markiert das Ding, das du möchtest.\n\nいくら です か。= Wie viel kostet das?' },
  resto: { title: 'Im Restaurant', text: 'Beim Reinkommen ruft das Personal „いらっしゃいませ！“ (Willkommen!) – du musst nicht antworten.\n\nDann: なんめいさま です か。(Wie viele Personen?)\nAntwort: ひとり です (1) · ふたり です (2) · さんにん です (3)\n\nWasser oder Tee gibt es oft gratis. Trinkgeld gibt man in Japan NICHT.' },
  counter: { title: 'Bestellen: ひとつ, ふたつ', text: 'Für Bestellungen zählt man ひとつ (1 Stück), ふたつ (2), みっつ (3).\n\nラーメン を ひとつ ください。= Eine Ramen, bitte.\n\nDie Menge steht direkt vor dem Verb (ください / おねがいします).' },
  pay: { title: 'Bezahlen', text: 'Oft zahlt man vorne an der Kasse, nicht am Tisch.\n\nおかいけい おねがいします = Die Rechnung, bitte.\nカード で = mit Karte · げんきん で = bar\n\nで (de) heißt hier „mit / per“.\n\nUnd nach dem Essen: ごちそうさまでした – das freut jede Küche!' },
};

function testLesson(id) {
  return { id, type: 'test', title: 'Kapiteltest' };
}

const h = s => [...s].map(c => 'h:' + c);
const k = s => [...s].map(c => 'k:' + c);
const hy = arr => arr.map(c => 'h:' + c);
const ky = arr => arr.map(c => 'k:' + c);

const DAKU_H1 = 'がぎぐげござじずぜぞだぢづでど';
const DAKU_H2 = 'ばびぶべぼぱぴぷぺぽ';
const YOON_H = ['きゃ','きゅ','きょ','しゃ','しゅ','しょ','ちゃ','ちゅ','ちょ','にゃ','にゅ','にょ','ひゃ','ひゅ','ひょ','みゃ','みゅ','みょ','りゃ','りゅ','りょ','ぎゃ','ぎゅ','ぎょ','じゃ','じゅ','じょ','びゃ','びゅ','びょ','ぴゃ','ぴゅ','ぴょ'];
const toK = s => s.replace(/[\u3041-\u3096]/g, c => String.fromCharCode(c.charCodeAt(0) + 0x60));

const RAW = [
  {
    id: 's1', num: 1, title: 'Ankunft in Narita', jp: 'ひらがな', subtitle: 'Hiragana lernen',
    theme: 'sakura',
    chapters: [
      {
        id: 's1c1', title: 'Vokale & K', jp: 'あ・か',
        lessons: [
          kanaLesson('s1c1l1', 'Die Vokale', h('あいうえお'), [
            ['あい', 'ai', 'Liebe', '愛'], ['いい', 'ii', 'gut'], ['うえ', 'ue', 'oben', '上'], ['いえ', 'ie', 'Haus / nein', '家'], ['あお', 'ao', 'Blau', '青'],
          ], [N.schriften, N.vokale]),
          kanaLesson('s1c1l2', 'K-Reihe', h('かきくけこ'), [
            ['えき', 'eki', 'Bahnhof', '駅'], ['かお', 'kao', 'Gesicht', '顔'], ['あか', 'aka', 'Rot', '赤'], ['いく', 'iku', 'gehen', '行く'], ['ここ', 'koko', 'hier'], ['きく', 'kiku', 'hören / fragen', '聞く'],
          ]),
          mixLesson('s1c1l3', 'Erste Wörter', [
            ['こえ', 'koe', 'Stimme', '声'], ['かう', 'kau', 'kaufen', '買う'], ['いけ', 'ike', 'Teich', '池'], ['おおきい', 'ōkii', 'groß', '大きい'], ['あかい', 'akai', 'rot', '赤い'], ['えき', 'eki', 'Bahnhof', '駅'],
          ]),
          testLesson('s1c1t'),
        ],
      },
      {
        id: 's1c2', title: 'S & T', jp: 'さ・た',
        lessons: [
          kanaLesson('s1c2l1', 'S-Reihe', h('さしすせそ'), [
            ['すし', 'sushi', 'Sushi', '寿司'], ['さけ', 'sake', 'Lachs / Reiswein', '鮭'], ['あさ', 'asa', 'Morgen', '朝'], ['かさ', 'kasa', 'Regenschirm', '傘'], ['すき', 'suki', 'mögen'], ['しお', 'shio', 'Salz', '塩'], ['おかし', 'okashi', 'Süßigkeiten', 'お菓子'],
          ], N.shi),
          kanaLesson('s1c2l2', 'T-Reihe', h('たちつてと'), [
            ['たこ', 'tako', 'Oktopus', '蛸'], ['くつ', 'kutsu', 'Schuhe', '靴'], ['て', 'te', 'Hand', '手'], ['とけい', 'tokei', 'Uhr', '時計'], ['した', 'shita', 'unten', '下'], ['そと', 'soto', 'draußen', '外'], ['ちかてつ', 'chikatetsu', 'U-Bahn', '地下鉄'], ['あつい', 'atsui', 'heiß', '暑い'],
          ], N.tsu),
          mixLesson('s1c2l3', 'Unterwegs', [
            ['つくえ', 'tsukue', 'Tisch', '机'], ['たかい', 'takai', 'teuer / hoch', '高い'], ['ちいさい', 'chiisai', 'klein', '小さい'], ['いす', 'isu', 'Stuhl', '椅子'], ['そこ', 'soko', 'dort'], ['せかい', 'sekai', 'Welt', '世界'], ['あさ', 'asa', 'Morgen', '朝'],
          ]),
          testLesson('s1c2t'),
        ],
      },
      {
        id: 's1c3', title: 'N & H', jp: 'な・は',
        lessons: [
          kanaLesson('s1c3l1', 'N-Reihe', h('なにぬねの'), [
            ['いぬ', 'inu', 'Hund', '犬'], ['ねこ', 'neko', 'Katze', '猫'], ['なに', 'nani', 'was?', '何'], ['おかね', 'okane', 'Geld', 'お金'], ['あなた', 'anata', 'du / Sie'], ['にく', 'niku', 'Fleisch', '肉'], ['なつ', 'natsu', 'Sommer', '夏'],
          ]),
          kanaLesson('s1c3l2', 'H-Reihe', h('はひふへほ'), [
            ['はい', 'hai', 'ja'], ['ひと', 'hito', 'Mensch', '人'], ['はな', 'hana', 'Blume / Nase', '花'], ['ふね', 'fune', 'Schiff', '船'], ['ほし', 'hoshi', 'Stern', '星'], ['はし', 'hashi', 'Essstäbchen / Brücke', '箸'], ['ふく', 'fuku', 'Kleidung', '服'],
          ], N.fu),
          mixLesson('s1c3l3', 'Menschen & Tiere', [
            ['ひとつ', 'hitotsu', 'eins (Stück)', '一つ'], ['ふたつ', 'futatsu', 'zwei (Stück)', '二つ'], ['なか', 'naka', 'innen / Mitte', '中'], ['へた', 'heta', 'ungeschickt', '下手'], ['ねこ', 'neko', 'Katze', '猫'], ['いぬ', 'inu', 'Hund', '犬'], ['ひと', 'hito', 'Mensch', '人'],
          ]),
          testLesson('s1c3t'),
        ],
      },
      {
        id: 's1c4', title: 'M, Y & R', jp: 'ま・や・ら',
        lessons: [
          kanaLesson('s1c4l1', 'M-Reihe', h('まみむめも'), [
            ['みみ', 'mimi', 'Ohr', '耳'], ['め', 'me', 'Auge', '目'], ['まち', 'machi', 'Stadt', '町'], ['みせ', 'mise', 'Laden', '店'], ['のみもの', 'nomimono', 'Getränk', '飲み物'], ['さしみ', 'sashimi', 'Sashimi', '刺身'], ['あたま', 'atama', 'Kopf', '頭'], ['むし', 'mushi', 'Insekt', '虫'],
          ]),
          kanaLesson('s1c4l2', 'Y-Reihe', h('やゆよ'), [
            ['やま', 'yama', 'Berg', '山'], ['ゆき', 'yuki', 'Schnee', '雪'], ['ふゆ', 'fuyu', 'Winter', '冬'], ['やすい', 'yasui', 'billig', '安い'], ['よむ', 'yomu', 'lesen', '読む'], ['へや', 'heya', 'Zimmer', '部屋'], ['よやく', 'yoyaku', 'Reservierung', '予約'],
          ]),
          kanaLesson('s1c4l3', 'R-Reihe', h('らりるれろ'), [
            ['よる', 'yoru', 'Nacht / Abend', '夜'], ['くすり', 'kusuri', 'Medizin', '薬'], ['とり', 'tori', 'Vogel', '鳥'], ['さくら', 'sakura', 'Kirschblüte', '桜'], ['くるま', 'kuruma', 'Auto', '車'], ['これ', 'kore', 'dies (hier)'], ['いろ', 'iro', 'Farbe', '色'],
          ], N.r),
          mixLesson('s1c4l4', 'In der Stadt', [
            ['それ', 'sore', 'das (da)'], ['あれ', 'are', 'das (dort drüben)'], ['みる', 'miru', 'sehen', '見る'], ['ある', 'aru', 'es gibt (Dinge)'], ['あめ', 'ame', 'Regen', '雨'], ['はる', 'haru', 'Frühling', '春'], ['よやく', 'yoyaku', 'Reservierung', '予約'], ['みせ', 'mise', 'Laden', '店'],
          ]),
          testLesson('s1c4t'),
        ],
      },
      {
        id: 's1c5', title: 'W, N & Dakuten', jp: 'わ・ん・が',
        lessons: [
          kanaLesson('s1c5l1', 'わ, を, ん', h('わをん'), [
            ['わたし', 'watashi', 'ich', '私'], ['にほん', 'nihon', 'Japan', '日本'], ['ほん', 'hon', 'Buch', '本'], ['えん', 'en', 'Yen', '円'], ['すみません', 'sumimasen', 'Entschuldigung', ''], ['せんせい', 'sensei', 'Lehrer/in', '先生'], ['わかる', 'wakaru', 'verstehen', '分かる'], ['ほんをよむ', 'hon o yomu', 'ein Buch lesen', '本を読む'],
          ], N.n),
          kanaLesson('s1c5l2', 'G, Z, D', [...h(DAKU_H1)], [
            ['ありがとう', 'arigatō', 'danke'], ['ごはん', 'gohan', 'Reis / Mahlzeit', 'ご飯'], ['えいご', 'eigo', 'Englisch', '英語'], ['かぞく', 'kazoku', 'Familie', '家族'], ['でぐち', 'deguchi', 'Ausgang', '出口'], ['いりぐち', 'iriguchi', 'Eingang', '入口'], ['みぎ', 'migi', 'rechts', '右'], ['ひだり', 'hidari', 'links', '左'], ['だいがく', 'daigaku', 'Universität', '大学'],
          ], N.daku),
          kanaLesson('s1c5l3', 'B & P', [...h(DAKU_H2)], [
            ['かばん', 'kaban', 'Tasche', '鞄'], ['たべる', 'taberu', 'essen', '食べる'], ['ことば', 'kotoba', 'Wort / Sprache', '言葉'], ['ぜんぶ', 'zenbu', 'alles', '全部'], ['えんぴつ', 'enpitsu', 'Bleistift', '鉛筆'], ['さんぽ', 'sanpo', 'Spaziergang', '散歩'], ['てんぷら', 'tenpura', 'Tempura', '天ぷら'], ['べんとう', 'bentō', 'Bentō (Lunchbox)', '弁当'],
          ]),
          testLesson('s1c5t'),
        ],
      },
      {
        id: 's1c6', title: 'Kombi-Laute & っ', jp: 'きゃ・っ',
        lessons: [
          kanaLesson('s1c6l1', 'Kombi-Laute', hy(YOON_H), [
            ['おちゃ', 'ocha', 'grüner Tee', 'お茶'], ['でんしゃ', 'densha', 'Zug', '電車'], ['しゃしん', 'shashin', 'Foto', '写真'], ['じしょ', 'jisho', 'Wörterbuch', '辞書'], ['りょかん', 'ryokan', 'trad. Gasthaus', '旅館'], ['しょくじ', 'shokuji', 'Mahlzeit', '食事'], ['じゃあね', 'jā ne', 'Tschüss! (locker)'],
          ], N.yoon),
          mixLesson('s1c6l2', 'Kleines っ & lange Vokale', [
            ['きっぷ', 'kippu', 'Fahrkarte', '切符'], ['ちょっと', 'chotto', 'ein bisschen', ''], ['がっこう', 'gakkō', 'Schule', '学校'], ['きって', 'kitte', 'Briefmarke', '切手'], ['いっしょに', 'issho ni', 'zusammen', '一緒に'], ['とうきょう', 'tōkyō', 'Tokio', '東京'], ['きょうと', 'kyōto', 'Kyoto', '京都'], ['きょう', 'kyō', 'heute', '今日'], ['だいじょうぶ', 'daijōbu', 'alles okay', '大丈夫'], ['びょういん', 'byōin', 'Krankenhaus', '病院'],
          ]),
          mixLesson('s1c6l3', 'Hiragana-Meister', [
            ['ぎゅうにゅう', 'gyūnyū', 'Milch', '牛乳'], ['りょうり', 'ryōri', 'Gericht / Küche', '料理'], ['おかあさん', 'okāsan', 'Mutter', 'お母さん'], ['おとうさん', 'otōsan', 'Vater', 'お父さん'], ['おいしい', 'oishii', 'lecker', '美味しい'], ['おはよう', 'ohayō', 'Guten Morgen (locker)'], ['こんにちは', 'konnichiwa', 'Hallo / Guten Tag'], ['さようなら', 'sayōnara', 'Auf Wiedersehen'],
          ]),
          testLesson('s1c6t'),
        ],
      },
    ],
  },
  {
    id: 's2', num: 2, title: 'Neonlichter von Akihabara', jp: 'カタカナ', subtitle: 'Katakana lernen',
    theme: 'neon',
    chapters: [
      {
        id: 's2c1', title: 'Vokale & K', jp: 'ア・カ',
        lessons: [
          kanaLesson('s2c1l1', 'Die Vokale', k('アイウエオ'), [], N.kata),
          kanaLesson('s2c1l2', 'K-Reihe', k('カキクケコ'), [
            ['ケーキ', 'kēki', 'Kuchen'], ['ココア', 'kokoa', 'Kakao (Getränk)'], ['カカオ', 'kakao', 'Kakao(bohne)'], ['キウイ', 'kiui', 'Kiwi'],
          ]),
          testLesson('s2c1t'),
        ],
      },
      {
        id: 's2c2', title: 'S & T', jp: 'サ・タ',
        lessons: [
          kanaLesson('s2c2l1', 'S-Reihe', k('サシスセソ'), [
            ['アイス', 'aisu', 'Eis (Eiscreme)'], ['スキー', 'sukī', 'Ski'], ['ケース', 'kēsu', 'Hülle / Koffer'], ['ソース', 'sōsu', 'Soße'],
          ]),
          kanaLesson('s2c2l2', 'T-Reihe', k('タチツテト'), [
            ['タクシー', 'takushī', 'Taxi'], ['テスト', 'tesuto', 'Test'], ['スーツ', 'sūtsu', 'Anzug'], ['トースト', 'tōsuto', 'Toast'], ['セーター', 'sētā', 'Pullover'], ['ツアー', 'tsuā', 'Tour'],
          ]),
          testLesson('s2c2t'),
        ],
      },
      {
        id: 's2c3', title: 'N & H', jp: 'ナ・ハ',
        lessons: [
          kanaLesson('s2c3l1', 'N-Reihe', k('ナニヌネノ'), [
            ['ネクタイ', 'nekutai', 'Krawatte'], ['テニス', 'tenisu', 'Tennis'], ['ノート', 'nōto', 'Heft'], ['カヌー', 'kanū', 'Kanu'],
          ]),
          kanaLesson('s2c3l2', 'H-Reihe', k('ハヒフヘホ'), [
            ['コーヒー', 'kōhī', 'Kaffee'], ['ナイフ', 'naifu', 'Messer'], ['ハート', 'hāto', 'Herz (Symbol)'], ['ヒーター', 'hītā', 'Heizung'], ['ソフト', 'sofuto', 'Software / soft'],
          ]),
          testLesson('s2c3t'),
        ],
      },
      {
        id: 's2c4', title: 'M, Y & R', jp: 'マ・ヤ・ラ',
        lessons: [
          kanaLesson('s2c4l1', 'M-Reihe', k('マミムメモ'), [
            ['マスク', 'masuku', 'Maske'], ['メモ', 'memo', 'Notiz'], ['ハム', 'hamu', 'Schinken'], ['アイテム', 'aitemu', 'Item / Gegenstand'], ['ミス', 'misu', 'Fehler'],
          ]),
          kanaLesson('s2c4l2', 'Y & R', [...k('ヤユヨ'), ...k('ラリルレロ')], [
            ['ホテル', 'hoteru', 'Hotel'], ['トイレ', 'toire', 'Toilette'], ['カメラ', 'kamera', 'Kamera'], ['ミルク', 'miruku', 'Milch'], ['タオル', 'taoru', 'Handtuch'], ['ユーロ', 'yūro', 'Euro'], ['メール', 'mēru', 'E-Mail'], ['ルール', 'rūru', 'Regel'],
          ]),
          testLesson('s2c4t'),
        ],
      },
      {
        id: 's2c5', title: 'W, N & Dakuten', jp: 'ワ・ン・ガ',
        lessons: [
          kanaLesson('s2c5l1', 'ワ, ヲ, ン', k('ワヲン'), [
            ['ラーメン', 'rāmen', 'Ramen'], ['レストラン', 'resutoran', 'Restaurant'], ['ワイン', 'wain', 'Wein'], ['メロン', 'meron', 'Melone'], ['オンライン', 'onrain', 'online'],
          ]),
          kanaLesson('s2c5l2', 'Dakuten & Maru', [...k(toK(DAKU_H1)), ...k(toK(DAKU_H2))], [
            ['ビール', 'bīru', 'Bier'], ['バス', 'basu', 'Bus'], ['パン', 'pan', 'Brot'], ['コンビニ', 'konbini', 'Konbini (Mini-Supermarkt)'], ['デパート', 'depāto', 'Kaufhaus'], ['ゲーム', 'gēmu', 'Spiel (Game)'], ['ドイツ', 'doitsu', 'Deutschland'], ['テレビ', 'terebi', 'Fernseher'], ['ガイド', 'gaido', 'Reiseführer (Person)'],
          ], N.daku),
          testLesson('s2c5t'),
        ],
      },
      {
        id: 's2c6', title: 'Kombi & Fremdlaute', jp: 'キャ・ファ',
        lessons: [
          kanaLesson('s2c6l1', 'Kombi-Laute & ッ', ky(YOON_H.map(toK)), [
            ['メニュー', 'menyū', 'Speisekarte'], ['ジュース', 'jūsu', 'Saft'], ['チケット', 'chiketto', 'Ticket'], ['シャワー', 'shawā', 'Dusche'], ['チョコレート', 'chokorēto', 'Schokolade'], ['ベッド', 'beddo', 'Bett'], ['ヨーロッパ', 'yōroppa', 'Europa'], ['コンピューター', 'konpyūtā', 'Computer'],
          ], [N.yoon, N.tsuLong]),
          kanaLesson('s2c6l2', 'Fremdwort-Laute', ['k:ファ','k:フィ','k:フェ','k:フォ','k:ティ','k:ディ','k:ウィ','k:ウェ','k:シェ','k:ジェ','k:チェ','k:ヴ'], [
            ['フォーク', 'fōku', 'Gabel'], ['カフェ', 'kafe', 'Café'], ['パーティー', 'pātī', 'Party'], ['スマートフォン', 'sumātofon', 'Smartphone'], ['チェックイン', 'chekkuin', 'Check-in'], ['ウィーン', 'wīn', 'Wien'], ['シェフ', 'shefu', 'Chefkoch'], ['ディズニー', 'dizunī', 'Disney'],
          ], N.ext),
          mixLesson('s2c6l3', 'Katakana-Meister', [
            ['インターネット', 'intānetto', 'Internet'], ['エレベーター', 'erebētā', 'Aufzug'], ['エスカレーター', 'esukarētā', 'Rolltreppe'], ['アルバイト', 'arubaito', 'Nebenjob (von dt. „Arbeit“!)'], ['ドイツじん', 'doitsujin', 'Deutsche/r', 'ドイツ人'], ['ショッピング', 'shoppingu', 'Shopping'], ['アニメ', 'anime', 'Anime'], ['ロボット', 'robotto', 'Roboter'],
          ]),
          testLesson('s2c6t'),
        ],
      },
    ],
  },

  {
    id: 's3', num: 3, title: 'Tokio – Erste Schritte', jp: '東京', subtitle: 'Begrüßen, Vorstellen, Zahlen, Essen bestellen',
    theme: 'tokyo',
    chapters: [
      {
        id: 's3c1', title: 'Begrüßen & Danken', jp: 'あいさつ',
        lessons: [
          wordLesson('s3c1l1', 'Hallo!', [
            ['こんにちは', 'konnichiwa', 'Hallo / Guten Tag'], ['おはようございます', 'ohayō gozaimasu', 'Guten Morgen (höflich)'], ['こんばんは', 'konbanwa', 'Guten Abend'],
            ['おやすみなさい', 'oyasuminasai', 'Gute Nacht'], ['さようなら', 'sayōnara', 'Auf Wiedersehen (für länger)'], ['じゃあね', 'jā ne', 'Tschüss! (locker)'],
          ], [
            ['おはようございます たなかさん|田中さん', 'Guten Morgen, Herr/Frau Tanaka.', [], 'さん (san) = Herr/Frau – steht nach dem Namen.'],
            ['こんばんは たなかさん|田中さん', 'Guten Abend, Herr/Frau Tanaka.'],
          ], N3.greet),
          wordLesson('s3c1l2', 'Danke & Sorry', [
            ['ありがとうございます', 'arigatō gozaimasu', 'Vielen Dank (höflich)'], ['どうも', 'dōmo', 'Danke (kurz)'], ['すみません', 'sumimasen', 'Entschuldigung / Verzeihung'],
            ['ごめんなさい', 'gomennasai', 'Es tut mir leid'], ['どういたしまして', 'dō itashimashite', 'Gern geschehen'], ['だいじょうぶ', 'daijōbu', 'in Ordnung / kein Problem', '大丈夫'],
            ['です', 'desu', 'ist / bin / sind (höflich)'],
          ], [
            ['どうも ありがとうございます', 'Vielen herzlichen Dank.'],
            ['だいじょうぶ|大丈夫 です か', 'Ist alles in Ordnung?'],
            ['ごめんなさい だいじょうぶ|大丈夫 です か', 'Tut mir leid! Ist alles okay?'],
          ], [N3.desu, N3.sumimasen]),
          wordLesson('s3c1l3', 'Ja, nein & Essen', [
            ['はい', 'hai', 'Ja'], ['いいえ', 'iie', 'Nein'], ['おねがいします', 'onegaishimasu', 'Bitte (um etwas bitten)', 'お願いします'],
            ['いただきます', 'itadakimasu', 'Guten Appetit (vor dem Essen)'], ['ごちそうさまでした', 'gochisōsama deshita', 'Danke für das Essen (danach)'],
          ], [
            ['はい おねがいします|お願いします', 'Ja, bitte.', [], 'So nimmst du etwas Angebotenes an.'],
            ['いいえ だいじょうぶ|大丈夫 です', 'Nein danke, nicht nötig.', [], 'Höflich ablehnen – z. B. die Tüte im Konbini.'],
            ['はい だいじょうぶ|大丈夫 です', 'Ja, alles in Ordnung.'],
          ], N3.decline),
          testLesson('s3c1t'),
        ],
      },
      {
        id: 's3c2', title: 'Sich vorstellen', jp: 'じこしょうかい',
        lessons: [
          wordLesson('s3c2l1', 'Ich bin …', [
            ['はじめまして', 'hajimemashite', 'Freut mich (beim ersten Treffen)'], ['わたし', 'watashi', 'ich', '私'], ['なまえ', 'namae', 'Name', '名前'],
            ['ドイツ', 'doitsu', 'Deutschland'], ['ドイツじん', 'doitsujin', 'Deutsche/r', 'ドイツ人'], ['よろしくおねがいします', 'yoroshiku onegaishimasu', 'Freut mich / auf gute Zusammenarbeit', 'よろしくお願いします'],
          ], [
            ['はじめまして アンナ です', 'Freut mich! Ich bin Anna.'],
            ['わたし|私 は ドイツじん|ドイツ人 です', 'Ich bin Deutsche/r.', ['ドイツじん|ドイツ人 です']],
            ['よろしく おねがいします|お願いします', 'Freut mich, Sie kennenzulernen.', [], 'Sagt man am Ende jeder Vorstellung.'],
          ], N3.wa),
          wordLesson('s3c2l2', 'Woher kommst du?', [
            ['にほん', 'nihon', 'Japan', '日本'], ['にほんじん', 'nihonjin', 'Japaner/in', '日本人'], ['どこ', 'doko', 'wo / woher'],
            ['から', 'kara', 'aus / von … her'], ['きました', 'kimashita', 'bin gekommen', '来ました'], ['がくせい', 'gakusei', 'Schüler/in, Student/in', '学生'],
          ], [
            ['わたし|私 の なまえ|名前 は ケン です', 'Mein Name ist Ken.', ['なまえ|名前 は ケン です']],
            ['どこ から きました|来ました か', 'Woher kommen Sie?'],
            ['ドイツ から きました|来ました', 'Ich komme aus Deutschland.'],
            ['にほんじん|日本人 です か', 'Sind Sie Japaner/in?'],
          ], N3.noka),
          wordLesson('s3c2l3', 'Beruf & Nein', [
            ['だいがくせい', 'daigakusei', 'Student/in (Uni)', '大学生'], ['エンジニア', 'enjinia', 'Ingenieur/in'], ['かいしゃいん', 'kaishain', 'Angestellte/r', '会社員'],
            ['じゃないです', 'ja nai desu', 'ist/bin nicht'], ['そうです', 'sō desu', 'genau / so ist es'], ['ちがいます', 'chigaimasu', 'das stimmt nicht', '違います'],
          ], [
            ['わたし|私 は だいがくせい|大学生 です', 'Ich bin Student/in.', ['だいがくせい|大学生 です']],
            ['わたし|私 は がくせい|学生 じゃないです', 'Ich bin kein/e Schüler/in.', ['わたし|私 は がくせい|学生 では ありません', 'がくせい|学生 じゃないです']],
            ['ケンさん は エンジニア です か', 'Ist Ken Ingenieur?'],
            ['はい そう です', 'Ja, genau.', ['はい そうです']],
            ['いいえ ちがいます|違います', 'Nein, das stimmt nicht.'],
          ], N3.neg),
          wordLesson('s3c2l4', 'Studium & Hobbys', [
            ['だいがく', 'daigaku', 'Universität', '大学'], ['きかいこうがく', 'kikai kōgaku', 'Maschinenbau', '機械工学'], ['べんきょう', 'benkyō', 'Lernen / Studium', '勉強'],
            ['しゅみ', 'shumi', 'Hobby', '趣味'], ['なん', 'nan', 'was', '何'], ['サッカー', 'sakkā', 'Fußball'],
          ], [
            ['だいがく|大学 で きかいこうがく|機械工学 を べんきょう|勉強 して います', 'Ich studiere Maschinenbau an der Uni.', [], 'で = Ort („an“), を = was man lernt, して います = „mache gerade“.'],
            ['しゅみ|趣味 は なん|何 です か', 'Was ist dein Hobby?'],
            ['しゅみ|趣味 は サッカー です', 'Mein Hobby ist Fußball.'],
          ], N3.study),
          testLesson('s3c2t'),
        ],
      },
      {
        id: 's3c3', title: 'Zahlen & Preise', jp: 'かず',
        lessons: [
          wordLesson('s3c3l1', '1 bis 10', [
            ['いち', 'ichi', 'eins (1)', '一'], ['に', 'ni', 'zwei (2)', '二'], ['さん', 'san', 'drei (3)', '三'], ['よん', 'yon', 'vier (4)', '四'], ['ご', 'go', 'fünf (5)', '五'],
            ['ろく', 'roku', 'sechs (6)', '六'], ['なな', 'nana', 'sieben (7)', '七'], ['はち', 'hachi', 'acht (8)', '八'], ['きゅう', 'kyū', 'neun (9)', '九'], ['じゅう', 'jū', 'zehn (10)', '十'],
          ], [], N3.num1, { nums: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] }),
          wordLesson('s3c3l2', 'Große Zahlen', [
            ['ひゃく', 'hyaku', 'hundert', '百'], ['せん', 'sen', 'tausend', '千'], ['いちまん', 'ichiman', 'zehntausend', '一万'], ['えん', 'en', 'Yen (Währung)', '円'],
          ], [
            ['ひゃく|百 えん|円 です', 'Das macht 100 Yen.'],
          ], N3.num2, { nums: [11, 15, 20, 36, 48, 99, 100, 300, 600, 800, 1000, 3000, 8000, 10000, 25000] }),
          wordLesson('s3c3l3', 'Was kostet das?', [
            ['これ', 'kore', 'das hier'], ['それ', 'sore', 'das da (bei dir)'], ['あれ', 'are', 'das dort drüben'], ['いくら', 'ikura', 'wie viel (Preis)'],
            ['ください', 'kudasai', 'bitte geben Sie mir'], ['ちょっと', 'chotto', 'ein bisschen / etwas'], ['やすい', 'yasui', 'billig, günstig', '安い'],
          ], [
            ['これ は いくら です か', 'Wie viel kostet das hier?'],
            ['これ を ください', 'Das hier, bitte.'],
            ['ちょっと たかい|高い です', 'Das ist etwas teuer.'],
            ['あれ は なん|何 です か', 'Was ist das dort drüben?'],
            ['それ は やすい|安い です ね', 'Das ist aber günstig!', [], 'ね am Satzende = „…, nicht wahr? / aber!“'],
          ], N3.kore, { nums: [120, 380, 500, 650, 980, 1200, 3500, 8800], yen: true }),
          testLesson('s3c3t'),
        ],
      },
      {
        id: 's3c4', title: 'Im Restaurant', jp: 'レストラン',
        lessons: [
          wordLesson('s3c4l1', 'Willkommen!', [
            ['いらっしゃいませ', 'irasshaimase', 'Willkommen! (im Laden)'], ['なんめいさま', 'nanmei-sama', 'wie viele Personen? (höflich)', '何名様'],
            ['ひとり', 'hitori', 'eine Person', '一人'], ['ふたり', 'futari', 'zwei Personen', '二人'], ['さんにん', 'sannin', 'drei Personen', '三人'],
            ['メニュー', 'menyū', 'Speisekarte'], ['みず', 'mizu', 'Wasser', '水'],
          ], [
            ['なんめいさま|何名様 です か', 'Wie viele Personen sind Sie?'],
            ['ふたり|二人 です', 'Zwei Personen.'],
            ['メニュー を おねがいします|お願いします', 'Die Speisekarte, bitte.'],
            ['みず|水 を ください', 'Wasser, bitte.'],
          ], N3.resto),
          wordLesson('s3c4l2', 'Bestellen', [
            ['ラーメン', 'rāmen', 'Ramen (Nudelsuppe)'], ['てんぷら', 'tenpura', 'Tempura (Frittiertes)', '天ぷら'], ['ビール', 'bīru', 'Bier'], ['おちゃ', 'ocha', 'grüner Tee', 'お茶'],
            ['ひとつ', 'hitotsu', 'eins (ein Stück)', '一つ'], ['ふたつ', 'futatsu', 'zwei (Stück)', '二つ'], ['おすすめ', 'osusume', 'Empfehlung'],
          ], [
            ['ラーメン を ひとつ|一つ ください', 'Eine Ramen, bitte.'],
            ['ビール を ふたつ|二つ おねがいします|お願いします', 'Zwei Bier, bitte.'],
            ['おすすめ は なん|何 です か', 'Was empfehlen Sie?'],
            ['おちゃ|お茶 を ください', 'Grünen Tee, bitte.'],
          ], N3.counter),
          wordLesson('s3c4l3', 'Lecker & Bezahlen', [
            ['おいしい', 'oishii', 'lecker', '美味しい'], ['とても', 'totemo', 'sehr'], ['おかいけい', 'okaikei', 'Rechnung / Bezahlen', 'お会計'],
            ['カード', 'kādo', 'Karte (Kreditkarte)'], ['げんきん', 'genkin', 'Bargeld', '現金'],
          ], [
            ['とても おいしい|美味しい です', 'Das ist sehr lecker!'],
            ['おかいけい|お会計 おねがいします|お願いします', 'Die Rechnung, bitte.', ['おかいけい|お会計 を おねがいします|お願いします']],
            ['カード で だいじょうぶ|大丈夫 です か', 'Kann ich mit Karte zahlen?'],
            ['げんきん|現金 で おねがいします|お願いします', 'Bar, bitte.'],
          ], N3.pay),
          testLesson('s3c4t'),
        ],
      },
    ],
  },
];

function cultureLesson(id, title, facts, quiz) {
  return { id, type: 'culture', title, facts, quiz };
}
const N4 = {
  bahn: { title: 'Bahnfahren in Japan', text: 'X まで = bis X · X に いきます = fährt/geht nach X\n\nTipp: Mit einer IC-Karte (Suica / PASMO – auch im iPhone-Wallet) hältst du einfach das Gerät an die Schranke, ohne Fahrkarte.\n\nDurchsagen im Zug: つぎ は … です = „Nächster Halt: …“' },
  doko: { title: 'ここ・そこ・あそこ & あります', text: 'ここ = hier · そこ = da (bei dir) · あそこ = dort drüben\n\nX は どこ です か。= Wo ist X?\n\nあります = es gibt / ist vorhanden (für Dinge).\nコンビニ は あります か。= Gibt es einen Konbini?\n\nて-Form + ください = „Bitte tun Sie …“: いって ください = Bitte gehen Sie.' },
  jikan: { title: 'Uhrzeit', text: 'X じ = X Uhr · X ふん/ぷん = X Minuten · はん = halb (:30)\n\nAchtung, Sonderlesungen:\n4 Uhr = よじ · 7 Uhr = しちじ · 9 Uhr = くじ\n\nMinuten: 5 ごふん, 10 じゅっぷん, 15 じゅうごふん, 20 にじゅっぷん, 30 はん / さんじゅっぷん\n\nごぜん = vormittags, ごご = nachmittags. „Um“ eine Uhrzeit = に: しちじ に.' },
  kanko: { title: 'Tempel oder Schrein?', text: 'お寺 (otera) = buddhistischer Tempel – Räucherstäbchen, Buddha-Statuen, Namen enden oft auf -寺 (-ji).\n\n神社 (jinja) = Shintō-Schrein – erkennbar am roten Torii-Tor.\n\nAm Schrein betet man so: 2× verbeugen, 2× klatschen, 1× verbeugen.\n\n〜ても いいですか = „Darf ich …?“ – zum Beispiel fürs Foto.' },
};

const KANAGAWA = {
  id: 'p14', pref: 14, title: 'Kanagawa – Unterwegs', jp: '神奈川', subtitle: 'Bahn, Wege, Uhrzeit, Sehenswürdigkeiten', theme: 'wave',
  chapters: [
    {
      id: 'p14c1', title: 'Bahnhof & Fahrkarten', jp: 'えき',
      lessons: [
        wordLesson('p14c1l1', 'Mit der Bahn', [
          ['でんしゃ', 'densha', 'Zug (Bahn)', '電車'], ['きっぷ', 'kippu', 'Fahrkarte', '切符'], ['まで', 'made', 'bis (nach)'],
          ['いきます', 'ikimasu', 'gehen / fahren', '行きます'], ['この', 'kono', 'dieser / diese (hier)'],
        ], [
          ['よこはま|横浜 まで いくら です か', 'Was kostet es bis Yokohama?'],
          ['この でんしゃ|電車 は かまくら|鎌倉 に いきます|行きます か', 'Fährt dieser Zug nach Kamakura?', [], 'に = Richtung / Ziel („nach“).'],
        ], N4.bahn),
        wordLesson('p14c1l2', 'Umsteigen', [
          ['つぎ', 'tsugi', 'der/die nächste', '次'], ['のりかえます', 'norikaemasu', 'umsteigen', '乗り換えます'], ['ホーム', 'hōmu', 'Bahnsteig'],
          ['なんばんせん', 'nanbansen', 'welches Gleis?', '何番線'], ['しんかんせん', 'shinkansen', 'Shinkansen (Schnellzug)', '新幹線'],
        ], [
          ['つぎ|次 は よこはま|横浜 です', 'Nächster Halt: Yokohama.', [], 'So klingt die Durchsage im Zug.'],
          ['どこ で のりかえます|乗り換えます か', 'Wo muss ich umsteigen?', [], 'で = Ort, an dem etwas passiert.'],
          ['しんかんせん|新幹線 は なんばんせん|何番線 です か', 'Von welchem Gleis fährt der Shinkansen?'],
        ]),
        wordLesson('p14c1l3', 'Am Ticketautomaten', [
          ['おとな', 'otona', 'Erwachsene/r', '大人'], ['かたみち', 'katamichi', 'einfache Fahrt', '片道'], ['おうふく', 'ōfuku', 'Hin und zurück', '往復'],
          ['してせき', 'shiteiseki', 'reservierter Sitzplatz', '指定席'], ['じゆうせき', 'jiyūseki', 'nicht reservierter Platz', '自由席'],
        ], [
          ['おとな|大人 ふたり|二人 です', 'Zwei Erwachsene.'],
          ['おうふく|往復 で おねがいします|お願いします', 'Hin und zurück, bitte.'],
          ['してせき|指定席 を ください', 'Einen reservierten Platz, bitte.'],
        ], null, { nums: [140, 220, 310, 480, 1500, 2900], yen: true }),
        testLesson('p14c1t'),
      ],
    },
    {
      id: 'p14c2', title: 'Wo ist …?', jp: 'どこ',
      lessons: [
        wordLesson('p14c2l1', 'Toilette & Konbini', [
          ['トイレ', 'toire', 'Toilette'], ['コンビニ', 'konbini', 'Konbini (24-h-Laden)'], ['あそこ', 'asoko', 'dort drüben'],
          ['あります', 'arimasu', 'es gibt / ist da (Dinge)'], ['ちかく', 'chikaku', 'in der Nähe', '近く'],
        ], [
          ['トイレ は どこ です か', 'Wo ist die Toilette?'],
          ['あそこ です', 'Dort drüben.'],
          ['ちかく|近く に コンビニ は あります か', 'Gibt es in der Nähe einen Konbini?'],
        ], N4.doko),
        wordLesson('p14c2l2', 'Rechts, links, geradeaus', [
          ['みぎ', 'migi', 'rechts', '右'], ['ひだり', 'hidari', 'links', '左'], ['まっすぐ', 'massugu', 'geradeaus'],
          ['いって ください', 'itte kudasai', 'bitte gehen Sie', '行ってください'], ['かど', 'kado', 'Ecke', '角'],
        ].map(w => w[0] === 'いって ください' ? ['いってください', w[1], w[2], w[3]] : w), [
          ['みぎ|右 です か ひだり|左 です か', 'Ist es rechts oder links?'],
          ['まっすぐ いって|行って ください', 'Gehen Sie bitte geradeaus.'],
          ['かど|角 を みぎ|右 です', 'An der Ecke rechts.', [], 'を bei Bewegung: „die Ecke entlang / um die Ecke“.'],
        ]),
        wordLesson('p14c2l3', 'Ich habe mich verlaufen', [
          ['みち', 'michi', 'Weg / Straße', '道'], ['ちず', 'chizu', 'Karte (Stadtplan)', '地図'], ['わかりません', 'wakarimasen', 'ich verstehe (es) nicht', '分かりません'],
          ['もういちど', 'mō ichido', 'noch einmal', 'もう一度'], ['ゆっくり', 'yukkuri', 'langsam'],
        ], [
          ['すみません みち|道 が わかりません|分かりません', 'Entschuldigung, ich kenne den Weg nicht.'],
          ['もういちど|もう一度 おねがいします|お願いします', 'Noch einmal, bitte.'],
          ['ゆっくり おねがいします|お願いします', 'Langsamer, bitte.', [], 'Rettet dich in jedem Gespräch!'],
        ]),
        testLesson('p14c2t'),
      ],
    },
    {
      id: 'p14c3', title: 'Uhrzeit', jp: 'じかん',
      lessons: [
        wordLesson('p14c3l1', 'Wie spät ist es?', [
          ['いま', 'ima', 'jetzt', '今'], ['なんじ', 'nanji', 'wie viel Uhr?', '何時'], ['じ', 'ji', '… Uhr', '時'], ['はん', 'han', 'halb (:30)', '半'],
        ], [
          ['いま|今 なんじ|何時 です か', 'Wie spät ist es jetzt?'],
          ['さんじ|三時 はん|半 です', 'Es ist halb vier (3:30).'],
        ], N4.jikan, { times: [[1, 0], [3, 30], [4, 0], [7, 0], [9, 30], [10, 0], [12, 30], [6, 0]] }),
        wordLesson('p14c3l2', 'Minuten', [
          ['ふん', 'fun', 'Minute(n)', '分'], ['ごぜん', 'gozen', 'vormittags', '午前'], ['ごご', 'gogo', 'nachmittags', '午後'], ['ごろ', 'goro', 'ungefähr (Zeit)'],
        ], [
          ['でんしゃ|電車 は なんじ|何時 です か', 'Um wie viel Uhr fährt der Zug?'],
          ['ごご|午後 しちじ|七時 に いきます|行きます', 'Ich gehe um 19 Uhr hin.', [], 'に nach einer Uhrzeit = „um“.'],
        ], null, { times: [[7, 15], [9, 45], [1, 10], [12, 20], [6, 5], [8, 50], [2, 40], [11, 25]] }),
        testLesson('p14c3t'),
      ],
    },
    {
      id: 'p14c4', title: 'Sehenswürdigkeiten', jp: 'かんこう',
      lessons: [
        wordLesson('p14c4l1', 'Tempel & Schreine', [
          ['おてら', 'otera', 'buddhistischer Tempel', 'お寺'], ['じんじゃ', 'jinja', 'Shintō-Schrein', '神社'], ['だいぶつ', 'daibutsu', 'großer Buddha (Statue)', '大仏'],
          ['しゃしん', 'shashin', 'Foto', '写真'], ['とっても いいですか', 'tottemo ii desu ka', 'darf ich (es) machen?', '撮ってもいいですか'],
        ].map(w => w[0] === 'とっても いいですか' ? ['とってもいいですか', w[1], 'darf ich (ein Foto) machen?', w[3]] : w), [
          ['しゃしん|写真 を とって|撮って も いい です か', 'Darf ich ein Foto machen?', [], '〜ても いいですか = „Darf ich …?“ – super nützlich!'],
          ['じんじゃ|神社 は どこ です か', 'Wo ist der Schrein?'],
        ], N4.kanko),
        wordLesson('p14c4l2', 'Schön!', [
          ['うみ', 'umi', 'Meer', '海'], ['やま', 'yama', 'Berg', '山'], ['きれい', 'kirei', 'schön / sauber'], ['すごい', 'sugoi', 'toll / beeindruckend'], ['おんせん', 'onsen', 'heiße Quelle', '温泉'],
        ], [
          ['うみ|海 が きれい です ね', 'Das Meer ist schön, nicht wahr?', [], 'が markiert hier, WAS schön ist.'],
          ['だいぶつ|大仏 は すごい です ね', 'Der große Buddha ist beeindruckend!'],
          ['おんせん|温泉 は ちかく|近く に あります か', 'Gibt es in der Nähe ein Onsen?'],
        ]),
        testLesson('p14c4t'),
      ],
    },
  ],
};

// Kultur-Stationen (Abschluss jeder Präfektur). Quiz: [Frage, richtig, [falsch…], Erklärung]
const CULTURE = {
  12: cultureLesson('k12', 'Chiba entdecken', [
    { t: 'Willkommen in Chiba!', x: '千葉 bedeutet „tausend Blätter“ (千 = tausend, 葉 = Blatt).\n\nRund 6,3 Millionen Menschen leben hier – östlich von Tokio auf der Bōsō-Halbinsel zwischen der Bucht von Tokio und dem Pazifik.', s: 'tree' },
    { t: 'Narita – das Tor nach Japan', x: 'Der Flughafen Narita (成田国際空港) wurde 1978 eröffnet. Für die meisten Reisenden aus Europa ist er der erste Schritt auf japanischem Boden.\n\nMit dem Skyliner oder dem Narita Express bist du in etwa einer Stunde in Tokio.', s: 'torii' },
    { t: 'Naritasan Shinshō-ji', x: 'Dieser buddhistische Tempel wurde im Jahr 940 gegründet. Zu Neujahr (初詣 hatsumōde) kommen Millionen Besucher.\n\nDie Einkaufsstraße davor ist berühmt für gegrillten Aal (うなぎ unagi).', s: 'lantern' },
    { t: 'Überraschung!', x: 'Tokyo Disneyland und DisneySea liegen gar nicht in Tokio, sondern in Urayasu – in Chiba!\n\nDer Strand Kujūkuri-hama (九十九里浜) ist rund 66 km lang. 2021 fand in Chiba sogar das olympische Surfen statt.', s: 'star' },
    { t: 'Erdnuss-Land', x: 'Chiba erntet rund 80 % aller Erdnüsse Japans (落花生 rakkasei). Ein typisches Mitbringsel (おみやげ omiyage) aus Chiba!', s: 'coin' },
  ], [
    ['Was bedeutet der Name 千葉 (Chiba)?', 'Tausend Blätter', ['Tausend Berge', 'Großes Feld', 'Neues Land'], '千 = tausend, 葉 = Blatt.'],
    ['Welcher Freizeitpark liegt eigentlich in Chiba?', 'Tokyo Disneyland', ['Universal Studios Japan', 'Fuji-Q Highland', 'Legoland Japan'], 'Universal Studios ist in Osaka, Fuji-Q in Yamanashi, Legoland in Nagoya.'],
    ['Wofür ist Chiba landwirtschaftlich berühmt?', 'Erdnüsse', ['Wasabi', 'Äpfel', 'Grüner Tee'], 'Rund 80 % der japanischen Erdnüsse kommen aus Chiba.'],
    ['Wann wurde der Tempel Naritasan Shinshō-ji gegründet?', '940', ['1603', '1868', '1978'], '1978 ist das Eröffnungsjahr des Flughafens Narita.'],
  ]),
  13: cultureLesson('k13', 'Tokio entdecken', [
    { t: 'Von Edo zu Tokio', x: 'Früher hieß die Stadt 江戸 Edo. 1603 machte Tokugawa Ieyasu sie zum Sitz seines Shogunats.\n\n1868 zog der Kaiser von Kyoto hierher – die Stadt wurde 東京 genannt: „östliche Hauptstadt“ (東 Osten, 京 Hauptstadt).', s: 'torii' },
    { t: 'Mega-City', x: 'In Tokio leben rund 14 Millionen Menschen, im Großraum etwa 37 Millionen – die größte Metropolregion der Welt.\n\nDie Yamanote-Linie fährt im Kreis um das Zentrum und hält an 30 Bahnhöfen.', s: 'tower' },
    { t: 'Alt & neu', x: 'Der Sensō-ji in Asakusa ist Tokios ältester Tempel (der Legende nach von 628).\n\nDer Tokyo Skytree ist 634 m hoch (eröffnet 2012). 6-3-4 kann man „mu-sa-shi“ lesen – Musashi ist der alte Name der Region!', s: 'lantern' },
    { t: 'Der treue Hachikō', x: 'Der Akita-Hund Hachikō wartete fast 10 Jahre lang (1925–1935) jeden Tag am Bahnhof Shibuya auf sein verstorbenes Herrchen.\n\nSeine Statue ist heute ein beliebter Treffpunkt direkt an der berühmten Shibuya-Kreuzung.', s: 'tama' },
    { t: 'Legende: Masakado', x: 'Taira no Masakado war ein rebellischer Samurai (gest. 940). Sein Kopf-Grab (首塚) liegt mitten im Bankenviertel Ōtemachi.\n\nDer Legende nach bringt es Unglück, das Grab zu stören – darum steht es bis heute zwischen den Hochhäusern.', s: 'kappa' },
  ], [
    ['Wie hieß Tokio früher?', 'Edo', ['Nara', 'Kamakura', 'Heian'], 'Nara und Heian (Kyoto) waren frühere Hauptstädte, Kamakura der Sitz des ersten Shogunats.'],
    ['Was bedeutet 東京?', 'Östliche Hauptstadt', ['Große Stadt', 'Land der Sonne', 'Westliche Hauptstadt'], '東 = Osten, 京 = Hauptstadt – „östlich“ von der alten Hauptstadt Kyoto.'],
    ['Wie hoch ist der Tokyo Skytree?', '634 m', ['333 m', '828 m', '450 m'], '333 m ist der Tokyo Tower, 828 m der Burj Khalifa.'],
    ['Worauf wartete der Hund Hachikō in Shibuya?', 'Auf sein verstorbenes Herrchen', ['Auf Futter', 'Auf den letzten Zug', 'Auf seine Welpen'], 'Er kam fast 10 Jahre lang jeden Tag zum Bahnhof.'],
    ['Seit wann war Edo Sitz des Tokugawa-Shogunats?', '1603', ['1868', '1192', '1945'], '1868 kam der Kaiser nach Tokio, 1192 entstand das Kamakura-Shogunat.'],
  ]),
  14: cultureLesson('k14', 'Kanagawa entdecken', [
    { t: 'Das Tor zur Welt', x: 'Yokohama ist mit rund 3,7 Millionen Einwohnern die zweitgrößte Stadt Japans.\n\nIhr Hafen öffnete 1859 für den Außenhandel – nach über 200 Jahren Abschottung (鎖国 sakoku) eines der ersten Fenster Japans zur Welt.', s: 'wave' },
    { t: 'Chinatown & Ramen', x: 'In Yokohama liegt die größte Chinatown Japans.\n\nAußerdem gibt es hier das Cup-Noodles-Museum und das Ramen-Museum in Shin-Yokohama – perfekt für hungrige Reisende!', s: 'lantern' },
    { t: 'Kamakura & der große Buddha', x: 'Von 1185 bis 1333 regierten die Samurai Japan von Kamakura aus.\n\nDer große Buddha (大仏) ist eine Bronzestatue von 1252, gut 11 m hoch. Seine Halle wurde 1498 von einem Tsunami zerstört – seitdem sitzt er unter freiem Himmel.', s: 'torii' },
    { t: 'Die große Welle', x: 'Hokusais Holzschnitt „Die große Welle vor Kanagawa“ (神奈川沖浪裏, um 1831) zeigt eine riesige Welle, im Hintergrund der Fuji.\n\nEs ist eines der berühmtesten Kunstwerke der Welt.', s: 'fuji' },
    { t: 'Hakone', x: 'Hakone ist ein Bergort voller heißer Quellen (温泉 onsen). Vom Ashi-See sieht man bei klarem Wetter den Fuji.\n\nJedes Neujahr findet hier das berühmte Staffellauf-Rennen Hakone Ekiden statt.', s: 'fuji' },
  ], [
    ['Seit wann ist der Hafen von Yokohama für den Außenhandel offen?', '1859', ['1603', '1945', '1964'], 'Davor war Japan über 200 Jahre weitgehend abgeschottet (sakoku).'],
    ['Warum sitzt der große Buddha von Kamakura im Freien?', 'Ein Tsunami zerstörte 1498 seine Halle', ['Er sollte nie eine Halle haben', 'Die Halle brannte 1945 ab', 'Damit man ihn vom Meer aus sieht'], 'Die Bronzestatue selbst überstand die Welle.'],
    ['Welches Kunstwerk zeigt eine riesige Welle mit dem Fuji?', 'Hokusais „Große Welle vor Kanagawa“', ['Die Mona Lisa', 'Munchs „Der Schrei“', 'Van Goghs „Sternennacht“'], 'Hokusai schuf es um 1831 als Holzschnitt.'],
    ['Wofür ist Hakone bekannt?', 'Heiße Quellen (Onsen)', ['Seinen Hafen', 'Eine Chinatown', 'Den Kaiserpalast'], 'Der Hafen und Chinatown sind in Yokohama.'],
    ['Von wo aus regierten die Samurai 1185–1333 Japan?', 'Kamakura', ['Kyoto', 'Osaka', 'Edo'], 'Der Kaiserhof blieb in Kyoto, die Macht lag aber beim Shogun in Kamakura.'],
  ]),
};
Object.assign(CULTURE, CULTURE2, CULTURE3);
const cultureChapter = code => ({ id: 'k' + code + 'c', title: 'Kultur & Geschichte', jp: 'ぶんか', culture: true, lessons: [CULTURE[code]] });

// Präfekturen = Kapitel der Reise (Lektions-IDs bleiben stabil → Fortschritt bleibt erhalten)
export const SECTIONS = [
  { ...RAW[0], id: 'p12', pref: 12, jp: '千葉', title: 'Chiba – Ankunft in Narita', subtitle: 'Hiragana lernen', theme: 'sakura', chapters: [...RAW[0].chapters, cultureChapter(12)] },
  { id: 'p13', pref: 13, title: 'Tokio – Neonlichter & erste Schritte', jp: '東京', subtitle: 'Katakana, Begrüßen, Vorstellen, Zahlen, Restaurant', theme: 'tokyo',
    chapters: [...RAW[1].chapters, ...RAW[2].chapters, cultureChapter(13)] },
  { ...KANAGAWA, chapters: [...KANAGAWA.chapters, cultureChapter(14)] },
  ...[...N5_PREFS, ...N4_PREFS].map(p => ({ ...p, chapters: [...p.chapters, ...(CULTURE[p.pref] ? [cultureChapter(p.pref)] : [])] })),
];
SECTIONS.forEach((s, i) => { s.num = i + 1; });

// Flache Liste aller Lektionen in Reihenfolge + Hilfsfunktionen
// Vokabel-Checks: nach jeweils ≥ 10 neu gelernten Wörtern wird eine Abfrage (10–15 Wörter) eingeschoben.
// Kana-Lektionen führen max. 3 Wörter ein (siehe buildKana), der Rest zählt erst später.
(function addVocabChecks() {
  const seen = new Set();
  let acc = 0, n = 0;
  for (const s of SECTIONS) for (const c of s.chapters) {
    const out = [];
    for (const l of c.lessons) {
      out.push(l);
      const fresh = (l.words || []).filter(w => !seen.has(w[0]));
      fresh.forEach(w => seen.add(w[0]));
      acc += l.type === 'kana' ? Math.min(3, fresh.length) : fresh.length;
      if (acc >= 10 && (l.type === 'kana' || l.type === 'mix' || l.type === 'words')) {
        out.push({ id: 'v-' + l.id, type: 'vocab', title: 'Vokabel-Check ' + ++n, num: n });
        acc = 0;
      }
    }
    c.lessons = out;
  }
})();

export const LESSONS = [];
for (const s of SECTIONS) {
  for (const c of s.chapters) {
    c.section = s;
    for (const l of c.lessons) {
      l.chapter = c;
      l.section = s;
      l.index = LESSONS.length;
      LESSONS.push(l);
    }
  }
}
// Gleich gelesene Wörter mit anderer Schreibung (はる 春 / 貼る) bekommen eine eigene ID 'w:はる#貼る'.
// Das erste Vorkommen behält die einfache ID 'w:はる' → bestehender Fortschritt bleibt gültig.
const PRIMARY = new Map();
LESSONS.forEach(l => (l.words || []).forEach(w => { if (!PRIMARY.has(w[0])) PRIMARY.set(w[0], w[3] || ''); }));
// Vokabel-Check fragt Wörter aus den Lektionen seit dem letzten Check ab
{ let from = 0; LESSONS.forEach(l => { if (l.type === 'vocab') { l.from = from; from = l.index + 1; } }); }
export const lessonById = id => LESSONS.find(l => l.id === id);

// Kana, die bis einschließlich Lektion `idx` gelernt wurden
export function kanaUpTo(idx) {
  const set = [];
  for (let i = 0; i <= idx && i < LESSONS.length; i++) if (LESSONS[i].new) set.push(...LESSONS[i].new);
  return [...new Set(set)];
}
export function chapterKana(ch) {
  return [...new Set(ch.lessons.flatMap(l => l.new || []))];
}
export function chapterWords(ch) {
  const m = new Map();
  ch.lessons.forEach(l => (l.words || []).forEach(w => m.set(wordId(w), w)));
  return [...m.values()];
}
export function wordsUpTo(idx) {
  const m = new Map();
  for (let i = 0; i <= idx && i < LESSONS.length; i++) (LESSONS[i].words || []).forEach(w => m.set(wordId(w), w));
  return [...m.values()];
}
export const wordId = w => { const p = PRIMARY.get(w[0]); return p === undefined || !w[3] || w[3] === p ? 'w:' + w[0] : 'w:' + w[0] + '#' + w[3]; };

export function sentsUpTo(idx) {
  const out = [];
  for (let i = 0; i <= idx && i < LESSONS.length; i++) out.push(...(LESSONS[i].sents || []));
  return out;
}
export const chapterSents = ch => ch.lessons.flatMap(l => l.sents || []);
export const chapterTimes = ch => ch.lessons.flatMap(l => l.times || []);
export const chapterNums = ch => ch.lessons.flatMap(l => (l.nums || []).map(n => ({ n, yen: !!l.yen })));
