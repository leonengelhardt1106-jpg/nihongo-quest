// Lernpfad: Abschnitte → Kapitel → Lektionen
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

export const SECTIONS = [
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
];

// Vorschau kommender Abschnitte (gesperrt)
export const UPCOMING = [
  { num: 3, title: 'Tokio – Erste Schritte', jp: '東京', subtitle: 'Begrüßen, Vorstellen, Zahlen, Essen bestellen' },
  { num: 4, title: 'Kyoto – Unterwegs', jp: '京都', subtitle: 'Wege, Bahn, Einkaufen, Uhrzeit, Hotel' },
  { num: 5, title: 'Osaka – Essen & Smalltalk', jp: '大阪', subtitle: 'Restaurants, Gespräche, mehr Grammatik' },
];

// Flache Liste aller Lektionen in Reihenfolge + Hilfsfunktionen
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
  ch.lessons.forEach(l => (l.words || []).forEach(w => m.set(w[0], w)));
  return [...m.values()];
}
export function wordsUpTo(idx) {
  const m = new Map();
  for (let i = 0; i <= idx && i < LESSONS.length; i++) (LESSONS[i].words || []).forEach(w => m.set(w[0], w));
  return [...m.values()];
}
export const wordId = w => 'w:' + w[0];
