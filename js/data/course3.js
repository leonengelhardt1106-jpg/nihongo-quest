// Lernpfad Teil 3: Präfekturen 9–18 (JLPT N4 komplett) – Osaka bis Okinawa
// Gleiches Format wie course2.js: Wörter 'kana|romaji|deutsch|kanji', Sätze ['tok|kanji tok …', 'Deutsch', [Alternativen], 'Hinweis']
// conj: 'verb verb:form form' (Formen siehe js/grammar.js), KL = Kanji-Lektion
import { L, KL, T, C } from './course2.js';

const G = {};

// ================= 9 · Osaka =================
Object.assign(G, {
  kuidaore: { title: '食い倒れ – Essen bis zum Umfallen', text: 'Osaka nennt man „Japans Küche“ (天下の台所). Das Motto der Stadt: くいだおれ – sich arm (und umfallend satt) essen.\n\nAn jeder Ecke gibt es Streetfood: たこやき (Oktopus-Bällchen), おこのみやき (herzhafter Pfannkuchen „nach Belieben“), くしかつ (frittierte Spieße).\n\nRegel beim Kushikatsu: Die Soße ist für alle – nur EINMAL eintunken (二度づけ禁止)!' },
  omou: { title: '〜と おもいます – ich glaube, dass …', text: 'Meinung äußern: einfache Form + と おもいます\n\nおいしい と おもいます。= Ich glaube, es ist lecker.\nかれ は こない と おもいます。= Ich glaube, er kommt nicht.\n\nNomen und な-Adjektive brauchen ein だ:\nあめ だ と おもいます。= Ich glaube, es regnet.\nしずか だ と おもいます。\n\nFragen: どう おもいます か。= Was meinst du?' },
  ndesu: { title: '〜んです – erklären & nachfragen', text: '〜んです (locker: 〜んだ) gibt einer Aussage einen Erklär-Ton: „…, weißt du / nämlich“.\n\nどう した ん です か。= Was ist denn los?\nあたま が いたい ん です。= Ich habe nämlich Kopfschmerzen.\n\nVor んです steht die einfache Form. Nomen/な-Adj.: な + んです (がくせい な ん です).\n\nSehr häufig! Aber nicht übertreiben – zu viel んです klingt aufdringlich.' },
  compare: { title: 'Vergleichen', text: 'A は B より + Adjektiv = A ist …er als B\nおおさか は きょうと より にぎやか です。\n\nA の ほう が + Adjektiv = A ist …er (im Vergleich)\nこっち の ほう が やすい です。\n\nFrage: A と B と どちら が 〜 です か。\n\nam …sten: X の なか で Y が いちばん 〜\nくだもの の なか で もも が いちばん すき です。' },
  kansai: { title: 'Kansai-ben – der Osaka-Dialekt', text: 'In Osaka spricht man 関西弁 (Kansai-ben) – lebhaft, direkt und lustig:\n\nありがとう → おおきに\nとても → めっちゃ\nだめ → あかん\nほんとう → ほんま\nです → や (そうや！= そうだ！)\nなんで やねん！= Wieso das denn?! (der klassische Comedy-Konter)\n\nDu musst es nicht sprechen – aber verstehen hilft enorm. Und die Leute freuen sich, wenn du ein おおきに wagst!' },
  toiu: { title: '〜と いいました – Zitieren', text: 'Jemand sagt etwas: Satz + と いいました\nてんいん は セール だ と いいました。= Der Verkäufer sagte, es ist Sale.\n\nWörtlich zitieren mit 「 」:\n「おおきに」と いいました。\n\nBedeutung erklären:\nX は Y と いう いみ です。= X bedeutet Y.\n\nNamen: たなか と いいます。= Ich heiße Tanaka.' },
  toki: { title: '〜とき – wenn / als', text: 'とき (時) = Zeitpunkt. Davor steht die einfache Form:\n\nひま な とき = wenn ich Zeit habe (な-Adj. + な)\nこども の とき = als ich Kind war (Nomen + の)\nさむい とき = wenn es kalt ist\nにほん に いく とき = wenn ich nach Japan fahre (vorher)\nにほん に いった とき = als ich in Japan war (danach)\n\nDie Form vor とき zeigt, ob das andere vorher oder nachher passiert.' },
  maeato: { title: 'Vorher & nachher', text: 'Wörterbuchform + まえに = bevor\nねる まえに はを みがきます。\n\nた-Form + あとで = nachdem\nたべた あとで さんぽ します。\n\nMit Nomen: の まえに / の あとで\nしごと の あとで = nach der Arbeit\n\nZweck mit いく/くる: ます-Stamm + に いく\nのみ に いきます = trinken gehen · かいもの に いきます = einkaufen gehen' },
});
export const OSAKA = {
  id: 'p27', pref: 27, title: 'Osaka – Küche der Nation', jp: '大阪', subtitle: 'ich glaube …, 〜んです, Vergleiche, Kansai-ben, とき', theme: 'tokyo',
  chapters: [
    C('p27c1', 'Kuidaore', 'くいだおれ', [
      L('p27c1l1', 'Takoyaki & Okonomiyaki', `たこやき|takoyaki|Takoyaki (Oktopus-Bällchen)|たこ焼き
おこのみやき|okonomiyaki|Okonomiyaki (herzhafter Pfannkuchen)|お好み焼き
めいぶつ|meibutsu|Spezialität (eines Ortes)|名物
やたい|yatai|Imbissstand|屋台
ならぶ|narabu|Schlange stehen, sich anstellen|並ぶ`, [
        ['たこやき|たこ焼き は おおさか|大阪 の めいぶつ|名物 です', 'Takoyaki sind die Spezialität von Osaka.'],
        ['みせ|店 の まえ|前 に ひと|人 が ならんで|並んで います', 'Vor dem Laden stehen Leute Schlange.'],
        ['もう ひとつ たべたい|食べたい です', 'Ich möchte noch eins essen.'],
      ], G.kuidaore, { conj: 'ならぶ たべる のむ:te' }),
      L('p27c1l2', 'Ich glaube, dass …', `おもう|omou|denken, glauben|思う
たぶん|tabun|wahrscheinlich|多分
きっと|kitto|bestimmt
かれ|kare|er|彼
かのじょ|kanojo|sie|彼女`, [
        ['この みせ|店 は おいしい と おもいます|思います', 'Ich glaube, dieser Laden ist lecker.'],
        ['あした|明日 は あめ|雨 だ と おもいます|思います', 'Ich glaube, morgen regnet es.', [], 'Nomen und な-Adjektive brauchen vor と おもう ein だ.'],
        ['かれ|彼 は こない|来ない と おもいます|思います', 'Ich glaube, er kommt nicht.'],
        ['どう おもいます|思います か', 'Was meinst du?'],
      ], G.omou, { conj: 'くる いく たべる ある:nai' }),
      L('p27c1l3', 'Erklären mit 〜んです', `さいふ|saifu|Geldbeutel|財布
なくす|nakusu|verlieren|無くす
こまる|komaru|in Schwierigkeiten sein|困る
じつは|jitsu wa|ehrlich gesagt, eigentlich|実は
いたい|itai|schmerzhaft, tut weh|痛い`, [
        ['どう した ん です か', 'Was ist denn los?'],
        ['さいふ|財布 を なくした|無くした ん です', 'Ich habe nämlich meinen Geldbeutel verloren.'],
        ['あたま|頭 が いたい|痛い ん です', 'Ich habe nämlich Kopfschmerzen.'],
        ['じつは|実は にほんご|日本語 が すき|好き な ん です', 'Ehrlich gesagt mag ich Japanisch sehr.', [], 'な-Adjektive und Nomen: な + んです.'],
      ], G.ndesu, { conj: 'なくす こまる わすれる:ta' }),
      KL('p27c1k', 'Kanji: Essen', '飯肉魚牛茶味', `ごはん|gohan|Reis; Mahlzeit|ご飯
ぎゅうにく|gyūniku|Rindfleisch|牛肉
さかな|sakana|Fisch|魚
こうちゃ|kōcha|schwarzer Tee|紅茶
あじ|aji|Geschmack|味`),
      T('p27c1t'),
    ]),
    C('p27c2', 'Einkaufen in Namba', 'なんば', [
      L('p27c2l1', 'Billiger, größer, am besten', `より|yori|als (Vergleich)
ほう|hō|Seite (beim Vergleich)|方
いちばん|ichiban|am …sten, Nr. 1|一番
どちら|dochira|welche/r (von zweien)
もっと|motto|mehr, noch …er`, [
        ['おおさか|大阪 は きょうと|京都 より にぎやか です', 'Osaka ist lebhafter als Kyoto.'],
        ['こっち の ほう|方 が やすい|安い です', 'Das hier ist billiger.'],
        ['どちら が いい です か', 'Welches (von beiden) ist besser?'],
        ['たこやき|たこ焼き が いちばん|一番 すき|好き です', 'Takoyaki mag ich am liebsten.'],
      ], G.compare, { conj: 'やすい おおきい ちかい:aneg apast' }),
      L('p27c2l2', 'Kansai-ben', `おおきに|ōkini|danke (Kansai)
めっちゃ|meccha|sehr, mega (Kansai)
あかん|akan|geht nicht, schlecht (Kansai)
ほんま|honma|wirklich (Kansai)
なんでやねん|nande yanen|Wieso das denn?! (Kansai)`, [
        ['めっちゃ おいしい', 'Mega lecker! (Kansai)'],
        ['ほんま に おおきに', 'Wirklich vielen Dank! (Kansai)'],
        ['それ は あかん', 'Das geht gar nicht! (Kansai)'],
      ], G.kansai),
      L('p27c2l3', 'Er sagt, dass …', `いう|iu|sagen|言う
てんいん|ten'in|Verkäufer/in|店員
いみ|imi|Bedeutung|意味
わりびき|waribiki|Rabatt|割引
セール|sēru|Sale, Ausverkauf`, [
        ['てんいん|店員 さん は セール だ と いいました|言いました', 'Der Verkäufer sagte, es ist Sale.'],
        ['おおきに は ありがとう と いう|言う いみ|意味 です', '„Ōkini“ bedeutet „danke“.'],
        ['なん|何 と いいました|言いました か', 'Was hat er/sie gesagt?'],
        ['もういちど|もう一度 いって|言って ください', 'Sagen Sie es bitte noch einmal.'],
      ], G.toiu, { conj: 'いう:ta te' }),
      KL('p27c2k', 'Kanji: Handel', '売品物料計銀', `うりば|uriba|Verkaufsabteilung|売り場
しなもの|shinamono|Ware|品物
にもつ|nimotsu|Gepäck|荷物
りょうり|ryōri|Kochen, Gericht|料理
とけい|tokei|Uhr|時計
ぎんこう|ginkō|Bank|銀行`),
      T('p27c2t'),
    ]),
    C('p27c3', 'Burg & Neonlichter', 'おおさかじょう', [
      L('p27c3l1', 'Wenn / als: 〜とき', `とき|toki|wenn, als (Zeitpunkt)|時
こども|kodomo|Kind|子供
しろ|shiro|Burg|城
むかし|mukashi|früher|昔
けしき|keshiki|Aussicht, Landschaft|景色`, [
        ['こども|子供 の とき|時 おおさか|大阪 に すんで|住んで いました', 'Als Kind habe ich in Osaka gewohnt.'],
        ['ひま|暇 な とき|時 なに|何 を します か', 'Was machst du, wenn du Zeit hast?'],
        ['しろ|城 から の けしき|景色 が きれい です', 'Die Aussicht von der Burg ist schön.'],
      ], G.toki),
      L('p27c3l2', 'Vorher & nachher', `まえに|mae ni|bevor|前に
あとで|ato de|nachdem; später|後で
ねる|neru|schlafen|寝る
みがく|migaku|putzen (Zähne), polieren|磨く
は|ha|Zahn|歯`, [
        ['ねる|寝る まえ|前 に は|歯 を みがきます|磨きます', 'Vor dem Schlafen putze ich die Zähne.', [], 'まえに steht nach der Wörterbuchform.'],
        ['ごはん|ご飯 の あと|後 で さんぽ|散歩 します', 'Nach dem Essen gehe ich spazieren.'],
        ['しごと|仕事 が おわった|終わった あと|後 で のみ|飲み に いきます|行きます', 'Nach der Arbeit gehe ich was trinken.', [], 'あとで nach der た-Form. ます-Stamm + に いく = (um zu …) gehen.'],
      ], G.maeato, { conj: 'ねる おわる みがく:ta' }),
      L('p27c3l3', 'Neon & Comedy', `ひかる|hikaru|leuchten|光る
かんばん|kanban|Schild, Reklametafel|看板
まんざい|manzai|Manzai (Comedy-Duo)|漫才
わらう|warau|lachen|笑う
にんき|ninki|Beliebtheit|人気`, [
        ['かんばん|看板 が ひかって|光って います', 'Die Schilder leuchten.'],
        ['まんざい|漫才 は おもしろかった|面白かった です', 'Das Manzai war lustig.'],
        ['おおさか|大阪 の ひと|人 は よく わらいます|笑います', 'Die Leute in Osaka lachen viel.'],
        ['この みせ|店 は にんき|人気 が あります', 'Dieser Laden ist beliebt.'],
      ], null, { conj: 'ひかる わらう:te' }),
      KL('p27c3k', 'Kanji: Tageszeiten', '朝昼夕夜早曜', `ちょうしょく|chōshoku|Frühstück|朝食
ひるやすみ|hiruyasumi|Mittagspause|昼休み
ゆうがた|yūgata|früher Abend|夕方
こんや|kon'ya|heute Abend|今夜
はやい|hayai|früh|早い
どようび|doyōbi|Samstag|土曜日`),
      T('p27c3t'),
    ]),
  ],
};

// ================= 10 · Hyōgo =================
Object.assign(G, {
  takoto: { title: '〜たことが あります – Erfahrung', text: 'た-Form + ことが あります = „habe schon einmal … (getan)“\n\nすし を たべた ことが あります。= Ich habe schon mal Sushi gegessen.\nふじさん に のぼった ことが ありません。= Ich war noch nie auf dem Fuji.\n\nFrage: 〜た ことが あります か。\nAntwort: はい、あります。/ いいえ、ありません。\n\nいちど = einmal · なんど も = mehrmals · まだ いちど も 〜ない = noch kein einziges Mal' },
  tari: { title: '〜たり 〜たり します', text: 'Beispiele aufzählen (u. a., mal … mal …):\nた-Form + り, am Ende する:\n\nやすみ に えいが を みたり、ほん を よんだり します。\n= Im Urlaub schaue ich u. a. Filme und lese Bücher.\n\nAuch mit nur einem Beispiel: かいもの を したり します (u. a. einkaufen).\n\nIm Unterschied zu 〜て、〜て: Reihenfolge und Vollständigkeit sind egal.' },
  nagara: { title: '〜ながら – gleichzeitig', text: 'ます-Stamm + ながら = während (gleichzeitig dieselbe Person)\n\nおんがく を ききながら べんきょう します。\n= Ich lerne, während ich Musik höre.\n\nDie Haupthandlung steht am Ende, ながら ist die Nebenhandlung.\n\nあるきながら たべる の は マナー が わるい と いわれます。\n= Im Gehen zu essen gilt als schlechtes Benehmen.' },
  sugiru: { title: '〜すぎる – zu viel', text: 'Verb: ます-Stamm + すぎる → のみすぎる (zu viel trinken)\nい-Adj.: い weg + すぎる → たかすぎる (zu teuer)\nな-Adj.: + すぎる → しずかすぎる (zu ruhig)\nいい → よすぎる\n\nたべすぎました。= Ich habe zu viel gegessen.\nこの ステーキ は たかすぎます。= Dieses Steak ist zu teuer.\n\nすぎる ist ein る-Verb: すぎます, すぎた, すぎて …' },
  kobe: { title: 'Kobe – Hafen zur Welt', text: 'Kobe öffnete 1868 seinen Hafen für den Handel mit dem Westen. Bis heute sieht man das in den 異人館 (Ijinkan) – alten Häusern westlicher Kaufleute im Viertel Kitano.\n\n1995 zerstörte das Große Hanshin-Erdbeben weite Teile der Stadt; über 6.000 Menschen starben. Der Wiederaufbau gilt als Vorbild für Erdbebensicherheit – ein spannendes Thema für Bauingenieure.' },
});
export const HYOGO = {
  id: 'p28', pref: 28, title: 'Hyōgo – Kobe & Himeji', jp: '兵庫', subtitle: 'Erfahrungen, 〜たり, 〜ながら, 〜すぎる, Onsen', theme: 'wave',
  chapters: [
    C('p28c1', 'Hafenstadt Kobe', 'みなとまち', [
      L('p28c1l1', 'Schon mal …?', `みなと|minato|Hafen|港
こうべ|kōbe|Kobe|神戸
いちど|ichido|einmal|一度
なんど|nando|wie oft; mehrmals|何度
ステーキ|sutēki|Steak`, [
        ['こうべ|神戸 ビーフ を たべた|食べた ことが あります か', 'Hast du schon mal Kobe-Rind gegessen?'],
        ['いいえ まだ ありません', 'Nein, noch nicht.'],
        ['いちど|一度 こうべ|神戸 に いった|行った ことが あります', 'Ich war schon einmal in Kobe.'],
      ], G.takoto, { conj: 'たべる いく のぼる みる:takoto' }),
      L('p28c1l2', 'Am Wochenende u. a. …', `ドライブ|doraibu|Spazierfahrt (mit dem Auto)
ゲーム|gēmu|Spiel, Videospiel
そうじ|sōji|Putzen|掃除
せんたく|sentaku|Wäsche (waschen)|洗濯
ゆっくり|yukkuri|gemütlich, langsam`, [
        ['しゅうまつ|週末 は そうじ|掃除 を したり せんたく|洗濯 を したり します', 'Am Wochenende putze ich u. a. und wasche Wäsche.'],
        ['ゲーム を したり えいが|映画 を みたり|見たり しました', 'Ich habe u. a. gespielt und Filme geschaut.'],
        ['きょう|今日 は ゆっくり やすみます|休みます', 'Heute ruhe ich mich gemütlich aus.'],
      ], G.tari, { conj: 'する みる よむ いく:tari' }),
      L('p28c1l3', 'Abends am Hafen', `よる|yoru|Nacht, Abend|夜
やけい|yakei|nächtliche Aussicht|夜景
ふね|fune|Schiff|船
ちゅうかがい|chūkagai|Chinatown|中華街
けいたい|keitai|Handy|携帯`, [
        ['こうべ|神戸 の やけい|夜景 は きれい です', 'Kobes Nachtpanorama ist schön.'],
        ['けいたい|携帯 を みながら|見ながら あるかないで|歩かないで ください', 'Bitte nicht gehen, während du aufs Handy schaust.'],
        ['おんがく|音楽 を ききながら|聞きながら べんきょう|勉強 します', 'Ich lerne, während ich Musik höre.'],
      ], G.nagara, { conj: 'みる きく たべる あるく:nagara' }),
      KL('p28c1k', 'Kanji: Meer & Stadt', '海洋光風町市', `うみ|umi|Meer|海
せいよう|seiyō|der Westen (Europa/Amerika)|西洋
かんこう|kankō|Tourismus, Besichtigung|観光
かぜ|kaze|Wind|風
まち|machi|Stadt|町
こうべし|kōbe-shi|Stadt Kobe|神戸市`),
      T('p28c1t'),
    ]),
    C('p28c2', 'Burg Himeji', 'ひめじじょう', [
      L('p28c2l1', 'Die weiße Reiherburg', `しろい|shiroi|weiß|白い
さぎ|sagi|Reiher|鷺
たてもの|tatemono|Gebäude|建物
せかいいさん|sekai isan|Welterbe|世界遺産
こくほう|kokuhō|Nationalschatz|国宝`, [
        ['ひめじじょう|姫路城 は せかいいさん|世界遺産 です', 'Die Burg Himeji ist Welterbe.'],
        ['しろくて|白くて とても きれい です', 'Sie ist weiß und wunderschön.'],
        ['この たてもの|建物 は こくほう|国宝 です', 'Dieses Gebäude ist ein Nationalschatz.'],
      ], G.kobe),
      L('p28c2l2', 'Zu viel!', `かいだん|kaidan|Treppe|階段
のぼる|noboru|hinaufsteigen|登る
きゅう|kyū|steil; plötzlich|急
つかれる|tsukareru|müde werden|疲れる
たりる|tariru|ausreichen|足りる`, [
        ['かいだん|階段 が きゅう|急 すぎます', 'Die Treppe ist zu steil.'],
        ['きのう|昨日 は のみすぎました|飲みすぎました', 'Gestern habe ich zu viel getrunken.'],
        ['この ステーキ は たかすぎます|高すぎます', 'Dieses Steak ist zu teuer.'],
      ], G.sugiru, { conj: 'のむ たべる する:sugiru' }),
      L('p28c2l3', 'Burg-Begriffe', `てんしゅかく|tenshukaku|Burgturm, Hauptturm|天守閣
もん|mon|Tor|門
いし|ishi|Stein|石
かべ|kabe|Wand, Mauer|壁
さむらい|samurai|Samurai|侍`, [
        ['てんしゅかく|天守閣 まで あるいて|歩いて いきましょう|行きましょう', 'Lass uns zum Burgturm laufen.'],
        ['いし|石 の かべ|壁 が たかい|高い です ね', 'Die Steinmauern sind hoch, nicht wahr?'],
        ['むかし|昔 ここ に さむらい|侍 が すんで|住んで いました', 'Früher wohnten hier Samurai.'],
      ], null, { conj: 'すむ あるく:te' }),
      KL('p28c2k', 'Kanji: Bauen & Land', '建台公京田野', `たてる|tateru|bauen|建てる
だいどころ|daidokoro|Küche|台所
こうえん|kōen|Park|公園
とうきょう|tōkyō|Tokio|東京
たんぼ|tanbo|Reisfeld|田んぼ
やさい|yasai|Gemüse|野菜`),
      T('p28c2t'),
    ]),
    C('p28c3', 'Onsen Arima', 'ありまおんせん', [
      L('p28c3l1', 'Ankommen & abreisen', `つく|tsuku|ankommen|着く
しゅっぱつ|shuppatsu|Abfahrt|出発
とうちゃく|tōchaku|Ankunft|到着
バス|basu|Bus
おくれる|okureru|sich verspäten|遅れる`, [
        ['バス は なんじ|何時 に つきます|着きます か', 'Um wie viel Uhr kommt der Bus an?'],
        ['でんしゃ|電車 が おくれて|遅れて います', 'Der Zug hat Verspätung.'],
        ['じゅうじ|十時 に しゅっぱつ|出発 します', 'Wir fahren um 10 Uhr ab.'],
      ], null, { conj: 'つく おくれる:ta te' }),
      L('p28c3l2', 'Gepäck schicken', `おくる|okuru|schicken|送る
はこぶ|hakobu|tragen, transportieren|運ぶ
たっきゅうびん|takkyūbin|Gepäck-Lieferdienst|宅急便
いそぐ|isogu|sich beeilen|急ぐ
とどく|todoku|ankommen (Paket)|届く`, [
        ['にもつ|荷物 を ホテル に おくりたい|送りたい です', 'Ich möchte mein Gepäck zum Hotel schicken.'],
        ['あした|明日 とどきます|届きます か', 'Kommt es morgen an?'],
        ['いそいで|急いで ください', 'Bitte beeilen Sie sich.'],
      ], null, { conj: 'おくる はこぶ いそぐ:te tai' }),
      L('p28c3l3', 'Goldenes & silbernes Wasser', `きんせん|kinsen|„Goldquelle“ (eisenhaltig)|金泉
ぎんせん|ginsen|„Silberquelle“ (klar)|銀泉
はいる|hairu|hineingehen; (Bad) nehmen|入る
あつすぎる|atsusugiru|zu heiß|熱すぎる
タオル|taoru|Handtuch`, [
        ['おんせん|温泉 に はいった|入った ことが あります か', 'Warst du schon mal in einem Onsen?'],
        ['おゆ|お湯 が あつすぎます|熱すぎます', 'Das Wasser ist zu heiß.'],
        ['タオル を おゆ|お湯 に いれないで|入れないで ください', 'Bitte das Handtuch nicht ins Wasser tun.'],
      ], null, { conj: 'はいる いれる:takoto naide' }),
      KL('p28c3k', 'Kanji: Unterwegs', '旅着去運送急', `りょかん|ryokan|Ryokan (Gasthaus)|旅館
きもの|kimono|Kimono|着物
きょねん|kyonen|letztes Jahr|去年
うんてん|unten|Fahren (Auto)|運転
そうりょう|sōryō|Versandkosten|送料
きゅうこう|kyūkō|Eilzug|急行`),
      T('p28c3t'),
    ]),
  ],
};

// ================= 11 · Hiroshima =================
Object.assign(G, {
  node: { title: 'ので & のに', text: 'ので = weil (sachlicher, höflicher als から):\nあめ な ので、いきません。= Weil es regnet, gehe ich nicht.\nつかれた ので、やすみます。\nNomen/な-Adj.: な + ので.\n\nのに = obwohl (mit Enttäuschung/Überraschung):\nべんきょう した のに、わかりません。= Obwohl ich gelernt habe, verstehe ich es nicht.\nNomen/な-Adj.: な + のに.' },
  temo: { title: '〜ても – auch wenn', text: 'て-Form + も = auch wenn / selbst wenn\n\nあめ が ふっても、いきます。= Auch wenn es regnet, gehe ich.\nたかくても、かいます。= Auch wenn es teuer ist, kaufe ich es. (い-Adj.: くて + も)\nしずか でも = auch wenn es ruhig ist (な-Adj./Nomen: でも)\n\nMit Fragewort = egal …:\nなに を たべても おいしい。= Egal was ich esse, es ist lecker.\nいつ でも = jederzeit · だれ でも = jeder' },
  kamo: { title: 'Vermutungen: でしょう & かもしれない', text: 'でしょう = wahrscheinlich (ziemlich sicher):\nあした は はれる でしょう。= Morgen wird es wohl sonnig. (Wetterbericht!)\n\nかもしれません = vielleicht (eher unsicher):\nあめ が ふる かもしれません。= Es regnet vielleicht.\n\nBeide nach der einfachen Form. Nomen/な-Adj. direkt: びょうき かもしれません.\n\nLocker: だろう / かもしれない (oder kurz かも).' },
  peace: { title: 'Hiroshima – Stadt des Friedens', text: 'Am 6. August 1945 um 8:15 Uhr fiel die erste Atombombe auf Hiroshima. Bis Ende 1945 starben rund 140.000 Menschen.\n\nDie Ruine der Industrie-Ausstellungshalle – der 原爆ドーム (Atombombenkuppel) – blieb als Mahnmal stehen und ist UNESCO-Welterbe.\n\nIm Friedenspark hängen Tausende bunter Papierkraniche (折り鶴). Sie gehen auf Sadako Sasaki zurück, die als Kind an Leukämie erkrankte und Kraniche faltete – in der Hoffnung auf Genesung.' },
  orizuru: { title: 'Höflich fragen & bitten', text: '〜て いただけません か = Könnten Sie bitte …? (sehr höflich)\nしゃしん を とって いただけません か。\n\n〜て もらえません か = Könntest du …? (etwas lockerer)\n\nNoch höflicher einleiten: すみません が、… / もし よかったら …\n\nAntwort: いい です よ。/ もちろん。(Natürlich.)' },
});
export const HIROSHIMA = {
  id: 'p34', pref: 34, title: 'Hiroshima – Frieden & Miyajima', jp: '広島', subtitle: 'ので, のに, 〜ても, vielleicht, höflich bitten', theme: 'temple',
  chapters: [
    C('p34c1', 'Der Friedenspark', 'へいわ', [
      L('p34c1l1', 'Frieden & Erinnerung', `へいわ|heiwa|Frieden|平和
せんそう|sensō|Krieg|戦争
きねん|kinen|Gedenken, Erinnerung|記念
いのる|inoru|beten, wünschen|祈る
わすれる|wasureru|vergessen|忘れる`, [
        ['へいわ|平和 を いのります|祈ります', 'Ich bete für den Frieden.'],
        ['せんそう|戦争 を わすれて|忘れて は いけません', 'Man darf den Krieg nicht vergessen.'],
        ['ここ は へいわ|平和 きねん|記念 こうえん|公園 です', 'Das hier ist der Friedensgedächtnispark.'],
      ], G.peace),
      L('p34c1l2', 'Weil & obwohl', `おりづる|orizuru|Papierkranich|折り鶴
おる|oru|falten|折る
ねつ|netsu|Fieber|熱
かぜ|kaze|Erkältung|風邪
がんばる|ganbaru|sich anstrengen|頑張る`, [
        ['かぜ|風邪 を ひいた ので やすみます|休みます', 'Weil ich erkältet bin, ruhe ich mich aus.'],
        ['ねつ|熱 が ある ので かえります|帰ります', 'Weil ich Fieber habe, gehe ich nach Hause.'],
        ['がんばった|頑張った のに だめ でした', 'Obwohl ich mich angestrengt habe, hat es nicht geklappt.'],
        ['にちようび|日曜日 な のに しごと|仕事 です', 'Obwohl Sonntag ist, muss ich arbeiten.'],
      ], G.node, { conj: 'おる がんばる ひく:ta' }),
      L('p34c1l3', 'Auch wenn …', `ふる|furu|fallen (Regen)|降る
かさ|kasa|Schirm|傘
だいじょうぶ|daijōbu|in Ordnung|大丈夫
いつでも|itsu demo|jederzeit|何時でも
だれでも|dare demo|jeder|誰でも`, [
        ['あめ|雨 が ふっても|降っても いきます|行きます', 'Auch wenn es regnet, gehe ich.'],
        ['たかくても|高くても かいます|買います', 'Auch wenn es teuer ist, kaufe ich es.'],
        ['だれでも|誰でも はいれます|入れます', 'Jeder kann hinein.'],
      ], G.temo, { conj: 'ふる いく たべる みる:temo' }),
      KL('p34c1k', 'Kanji: Welt & Herz', '世界不同心意', `せかい|sekai|Welt|世界
ふべん|fuben|unpraktisch|不便
おなじ|onaji|gleich|同じ
あんしん|anshin|beruhigt sein|安心
いみ|imi|Bedeutung|意味`),
      T('p34c1t'),
    ]),
    C('p34c2', 'Insel Miyajima', 'みやじま', [
      L('p34c2l1', 'Das Tor im Meer', `とりい|torii|Torii (Schreintor)|鳥居
しま|shima|Insel|島
しお|shio|Gezeiten|潮
みちる|michiru|steigen (Flut)|満ちる
フェリー|ferī|Fähre`, [
        ['うみ|海 の なか|中 に とりい|鳥居 が あります', 'Im Meer steht ein Torii.'],
        ['フェリー で しま|島 に いきます|行きます', 'Ich fahre mit der Fähre zur Insel.'],
        ['しお|潮 が みちる|満ちる と とりい|鳥居 が うかびます|浮かびます', 'Bei Flut schwimmt das Torii scheinbar auf dem Wasser.'],
      ]),
      L('p34c2l2', 'Vielleicht …', `はれ|hare|sonnig|晴れ
くもり|kumori|bewölkt|曇り
てんきよほう|tenki yohō|Wettervorhersage|天気予報
はれる|hareru|sonnig werden|晴れる
しんぱい|shinpai|Sorge|心配`, [
        ['あした|明日 は はれる|晴れる でしょう', 'Morgen wird es wohl sonnig.'],
        ['あめ|雨 が ふる|降る かもしれません', 'Es regnet vielleicht.'],
        ['かれ|彼 は びょうき|病気 かもしれません', 'Er ist vielleicht krank.'],
        ['しんぱい|心配 しないで ください', 'Mach dir keine Sorgen.'],
      ], G.kamo, { conj: 'はれる ふる する:nai naide' }),
      L('p34c2l3', 'Könnten Sie bitte …?', `とる|toru|(Foto) machen|撮る
もし|moshi|falls
もちろん|mochiron|natürlich
すこし|sukoshi|ein bisschen|少し
ゆっくり|yukkuri|langsam`, [
        ['しゃしん|写真 を とって|撮って いただけません か', 'Könnten Sie bitte ein Foto machen?'],
        ['もう すこし|少し ゆっくり はなして|話して もらえません か', 'Könnten Sie etwas langsamer sprechen?'],
        ['もちろん いい です よ', 'Natürlich, gern.'],
      ], G.orizuru, { conj: 'とる はなす まつ:te' }),
      KL('p34c2k', 'Kanji: Gebäude', '地場院館堂屋室', `ちかてつ|chikatetsu|U-Bahn|地下鉄
ばしょ|basho|Ort|場所
びょういん|byōin|Krankenhaus|病院
びじゅつかん|bijutsukan|Kunstmuseum|美術館
しょくどう|shokudō|Kantine, Speisesaal|食堂
へや|heya|Zimmer|部屋
きょうしつ|kyōshitsu|Klassenzimmer|教室`),
      T('p34c2t'),
    ]),
    C('p34c3', 'Hiroshima-Okonomiyaki', 'ひろしまやき', [
      L('p34c3l1', 'Schichtweise', `やきそば|yakisoba|gebratene Nudeln|焼きそば
キャベツ|kyabetsu|Kohl
たまご|tamago|Ei|卵
かさねる|kasaneru|aufschichten|重ねる
やく|yaku|braten, grillen|焼く`, [
        ['ひろしま|広島 の おこのみやき|お好み焼き に は やきそば|焼きそば が はいって|入って います', 'Im Hiroshima-Okonomiyaki sind Nudeln drin.'],
        ['キャベツ を たくさん かさねます|重ねます', 'Man schichtet viel Kohl auf.'],
        ['おおさか|大阪 の と ちがいます|違います', 'Es ist anders als das aus Osaka.'],
      ], null, { conj: 'やく かさねる:te' }),
      L('p34c3l2', 'Oder lieber …?', `それとも|soretomo|oder (in Fragen)
または|mata wa|oder (Auswahl)|又は
べつ|betsu|getrennt, anders|別
いっしょ|issho|zusammen|一緒
わける|wakeru|teilen|分ける`, [
        ['おおさか|大阪 ふう|風 です か それとも ひろしま|広島 ふう|風 です か', 'Osaka-Art oder Hiroshima-Art?'],
        ['おかいけい|お会計 は べつべつ|別々 で おねがいします|お願いします', 'Getrennt zahlen, bitte.'],
        ['みんな で わけましょう|分けましょう', 'Lass uns alles teilen.'],
      ], null, { conj: 'わける:mashou te' }),
      L('p34c3l3', 'Warum genau?', `りゆう|riyū|Grund|理由
げんいん|gen'in|Ursache|原因
ほうほう|hōhō|Methode, Weg|方法
いじょう|ijō|mehr als, über|以上
いっかい|ikkai|einmal|一回`, [
        ['りゆう|理由 を おしえて|教えて ください', 'Bitte sag mir den Grund.'],
        ['いい ほうほう|方法 が あります', 'Es gibt eine gute Methode.'],
        ['ひとり|一人 せんえん|千円 いじょう|以上 です', 'Es kostet über 1000 Yen pro Person.'],
      ]),
      KL('p34c3k', 'Kanji: Grund & Weise', '理元度以方別', `りょうり|ryōri|Gericht, Kochen|料理
げんき|genki|munter, gesund|元気
いちど|ichido|einmal|一度
いじょう|ijō|mehr als|以上
ゆうがた|yūgata|früher Abend|夕方
とくべつ|tokubetsu|besonders|特別`),
      T('p34c3t'),
    ]),
  ],
};

// ================= 12 · Okayama =================
Object.assign(G, {
  ageru: { title: 'Geben & bekommen', text: 'Japanisch hat drei Verben fürs Geben – je nach Richtung:\n\nあげる – ICH gebe jemandem (oder: jemand gibt jemand anderem)\nわたし は ともだち に ほん を あげました。\n\nくれる – jemand gibt MIR (oder meiner Familie/Gruppe)\nともだち が わたし に ほん を くれました。\n\nもらう – ICH bekomme von jemandem (に oder から)\nわたし は ともだち に ほん を もらいました。\n\nMerke: くれる kommt immer zu mir hin.' },
  tekureru: { title: 'Gefallen tun: 〜て あげる / くれる / もらう', text: 'Mit der て-Form gibt man nicht Dinge, sondern Gefallen:\n\nて あげる – ich tue jemandem einen Gefallen\nにもつ を もって あげました。= Ich habe (ihm) das Gepäck getragen.\n\nて くれる – jemand tut mir einen Gefallen\nみち を おしえて くれました。= Er hat mir (netterweise) den Weg gezeigt.\n\nて もらう – ich lasse mir etwas tun / bekomme den Gefallen\nにほんじん に なおして もらいました。= Ich habe es von einem Japaner korrigieren lassen.\n\nTipp: て あげる direkt zu Höhergestellten klingt herablassend – lieber anbieten: もちましょう か。' },
  momotaro: { title: 'Momotarō – der Pfirsichjunge', text: 'Das bekannteste japanische Märchen spielt in Okayama:\n\nEine alte Frau findet am Fluss einen riesigen Pfirsich (もも). Darin: ein Junge – ももたろう!\n\nAls er groß ist, zieht er los, um die Dämonen (おに) auf der Insel Onigashima zu besiegen. Unterwegs gibt er einem Hund (いぬ), einem Affen (さる) und einem Fasan (きじ) je einen きびだんご (Hirseklößchen) – und sie helfen ihm.\n\nKibi-dango sind bis heute DAS Mitbringsel aus Okayama.' },
});
export const OKAYAMA = {
  id: 'p33', pref: 33, title: 'Okayama – Momotarō & Jeans', jp: '岡山', subtitle: 'Geben & bekommen, Gefallen tun, Familie', theme: 'sakura',
  chapters: [
    C('p33c1', 'Momotarō', 'ももたろう', [
      L('p33c1l1', 'Das Märchen', `もも|momo|Pfirsich|桃
おに|oni|Dämon|鬼
いぬ|inu|Hund|犬
さる|saru|Affe|猿
きじ|kiji|Fasan|雉`, [
        ['おおきな|大きな もも|桃 が ながれて|流れて きました', 'Ein großer Pfirsich kam (den Fluss) heruntergeschwommen.'],
        ['ももたろう|桃太郎 は おに|鬼 を たいじ|退治 しました', 'Momotarō hat die Dämonen besiegt.'],
        ['いぬ|犬 と さる|猿 と きじ|雉 が てつだいました|手伝いました', 'Hund, Affe und Fasan haben geholfen.'],
      ], G.momotaro),
      L('p33c1l2', 'Geben & bekommen', `あげる|ageru|geben (ich → andere)
くれる|kureru|geben (andere → mir)
もらう|morau|bekommen
プレゼント|purezento|Geschenk
たんじょうび|tanjōbi|Geburtstag|誕生日`, [
        ['ともだち|友達 に プレゼント を あげました', 'Ich habe meinem Freund ein Geschenk gegeben.'],
        ['はは|母 が わたし に とけい|時計 を くれました', 'Meine Mutter hat mir eine Uhr geschenkt.'],
        ['たんじょうび|誕生日 に ほん|本 を もらいました', 'Zum Geburtstag habe ich ein Buch bekommen.'],
      ], G.ageru, { conj: 'あげる くれる もらう:mashita' }),
      L('p33c1l3', 'Kibi-dango', `きびだんご|kibidango|Kibi-Dango (Hirseklößchen)|吉備団子
あまい|amai|süß|甘い
はこ|hako|Schachtel|箱
くばる|kubaru|verteilen|配る
かいしゃ|kaisha|Firma|会社`, [
        ['かいしゃ|会社 の ひと|人 に おみやげ|お土産 を くばります|配ります', 'Ich verteile Mitbringsel an die Leute in der Firma.'],
        ['これ を ひとつ もらっても|貰っても いい です か', 'Darf ich eins davon nehmen?'],
        ['あまくて|甘くて おいしい です', 'Süß und lecker.'],
      ], null, { conj: 'くばる もらう:temo' }),
      KL('p33c1k', 'Kanji: Tiere & Familie', '犬鳥家族親', `いぬ|inu|Hund|犬
とり|tori|Vogel|鳥
かぞく|kazoku|Familie|家族
いえ|ie|Haus|家
りょうしん|ryōshin|Eltern|両親`),
      T('p33c1t'),
    ]),
    C('p33c2', 'Gefallen tun', 'てつだい', [
      L('p33c2l1', 'Er hat mir geholfen', `みち|michi|Weg, Straße|道
しんせつ|shinsetsu|freundlich, hilfsbereit|親切
なおす|naosu|korrigieren, reparieren|直す
あんない|annai|Führung|案内
たすける|tasukeru|helfen, retten|助ける`, [
        ['えき|駅 の ひと|人 が みち|道 を おしえて|教えて くれました', 'Jemand am Bahnhof hat mir (netterweise) den Weg gezeigt.'],
        ['ともだち|友達 に にほんご|日本語 を なおして|直して もらいました', 'Ich habe meinen Freund mein Japanisch korrigieren lassen.'],
        ['おばあさん の にもつ|荷物 を もって|持って あげました', 'Ich habe der alten Dame das Gepäck getragen.'],
      ], G.tekureru, { conj: 'おしえる なおす もつ:te' }),
      L('p33c2l2', 'Meine & deine Familie', `あに|ani|mein älterer Bruder|兄
おとうと|otōto|jüngerer Bruder|弟
あね|ane|meine ältere Schwester|姉
いもうと|imōto|jüngere Schwester|妹
きょうだい|kyōdai|Geschwister|兄弟`, [
        ['きょうだい|兄弟 が います か', 'Hast du Geschwister?'],
        ['あに|兄 が ひとり|一人 と いもうと|妹 が ふたり|二人 います', 'Ich habe einen älteren Bruder und zwei jüngere Schwestern.'],
        ['おとうと|弟 が しゃしん|写真 を とって|撮って くれました', 'Mein kleiner Bruder hat (für mich) ein Foto gemacht.'],
      ], null, { conj: 'とる かく:te' }),
      L('p33c2l3', 'Soll ich …?', `もつ|motsu|tragen, halten|持つ
まど|mado|Fenster|窓
あける|akeru|öffnen|開ける
しめる|shimeru|schließen|閉める
てつだう|tetsudau|helfen|手伝う`, [
        ['もちましょう|持ちましょう か', 'Soll ich (das) tragen?'],
        ['まど|窓 を あけましょう|開けましょう か', 'Soll ich das Fenster öffnen?'],
        ['てつだって|手伝って くれて ありがとう', 'Danke, dass du mir geholfen hast.'],
      ], null, { conj: 'もつ あける しめる てつだう:mashou' }),
      KL('p33c2k', 'Kanji: Geschwister', '兄弟姉妹私', `あに|ani|mein älterer Bruder|兄
きょうだい|kyōdai|Geschwister|兄弟
あね|ane|meine ältere Schwester|姉
しまい|shimai|Schwestern|姉妹
わたし|watashi|ich|私`),
      T('p33c2t'),
    ]),
    C('p33c3', 'Jeans aus Kojima', 'こじまジーンズ', [
      L('p33c3l1', 'In der Fabrik', `こうじょう|kōjō|Fabrik|工場
きかい|kikai|Maschine|機械
ぬの|nuno|Stoff|布
そめる|someru|färben|染める
ていねい|teinei|sorgfältig, höflich|丁寧`, [
        ['この こうじょう|工場 で ジーンズ を つくって|作って います', 'In dieser Fabrik werden Jeans hergestellt.'],
        ['ぬの|布 を あい|藍 で そめます|染めます', 'Der Stoff wird mit Indigo gefärbt.'],
        ['ひとつ ひとつ ていねい|丁寧 に つくります|作ります', 'Jedes Stück wird sorgfältig gemacht.'],
      ], null, { conj: 'つくる そめる:te' }),
      L('p33c3l2', 'Beruf & Praktikum', `しごと|shigoto|Arbeit|仕事
けんしゅう|kenshū|Praktikum, Schulung|研修
エンジニア|enjinia|Ingenieur/in
せっけい|sekkei|Konstruktion, Design|設計
きかいこうがく|kikai kōgaku|Maschinenbau|機械工学`, [
        ['だいがく|大学 で きかいこうがく|機械工学 を べんきょう|勉強 して います', 'Ich studiere an der Uni Maschinenbau.'],
        ['しょうらい|将来 エンジニア に なりたい です', 'Später möchte ich Ingenieur/in werden.'],
        ['にほん|日本 の かいしゃ|会社 で けんしゅう|研修 したい です', 'Ich möchte ein Praktikum in einer japanischen Firma machen.'],
      ], null, { conj: 'なる はたらく:tai' }),
      L('p33c3l3', 'Kurashiki', `かわ|kawa|Fluss|川
くら|kura|Speicherhaus|蔵
ふるい|furui|alt|古い
ふね|fune|Boot|舟
しずか|shizuka|ruhig|静か`, [
        ['かわ|川 に そって|沿って ふるい|古い くら|蔵 が ならんで|並んで います', 'Am Fluss reihen sich alte Speicherhäuser.'],
        ['ふね|舟 に のって|乗って みたい です', 'Ich möchte mal Boot fahren.'],
        ['しずか|静か で きれい な まち|町 です', 'Eine ruhige, schöne Stadt.'],
      ], null, { conj: 'のる:temiru' }),
      KL('p33c3k', 'Kanji: Arbeit', '工業仕事作', `こうじょう|kōjō|Fabrik|工場
じゅぎょう|jugyō|Unterricht|授業
しごと|shigoto|Arbeit|仕事
しょくじ|shokuji|Mahlzeit|食事
さくぶん|sakubun|Aufsatz|作文`),
      T('p33c3t'),
    ]),
  ],
};

// ================= 13 · Fukuoka =================
Object.assign(G, {
  pot: { title: 'Die Potentialform – können', text: 'Gruppe 2: る → られる\nたべる → たべられる (essen können), みる → みられる\n\nGruppe 1: letzte Silbe auf e-Laut + る\nかく → かける, はなす → はなせる, のむ → のめる, いく → いける\n\nUnregelmäßig: する → できる, くる → こられる\n\nDas Objekt bekommt oft が statt を:\nにほんご が はなせます。= Ich kann Japanisch sprechen.\n\nPotentialformen sind selbst る-Verben: はなせます, はなせない, はなせた …' },
  koto: { title: '〜ことが できる', text: 'Wörterbuchform + ことが できる = kann … (etwas formeller als die Potentialform)\n\nここ で きっぷ を かう ことが できます。\n= Hier kann man Fahrkarten kaufen.\n\nNomen + が できる:\nにほんご が できます。= Ich kann Japanisch.\nテニス が できます。' },
  youni: { title: '〜ように なる – (allmählich) werden', text: 'Fähigkeit oder Gewohnheit, die sich ändert:\nPotential/Wörterbuchform + ように なる\n\nはしで たべられる ように なりました。\n= Ich kann jetzt mit Stäbchen essen (früher nicht).\n\nNomen/Adjektive + なる:\nげんき に なりました (wieder gesund geworden)\nさむく なりました (es ist kalt geworden)\nエンジニア に なりたい (Ingenieur werden wollen)' },
  colors4: { title: 'Farben & Mengen', text: 'あかい (rot), あおい (blau/grün), くろい (schwarz), しろい (weiß) – い-Adjektive.\nいろ = Farbe · なにいろ = welche Farbe?\n\nおおい (viel) und すくない (wenig) stehen meist hinten:\nひと が おおい です。= Es sind viele Leute da.\nNICHT: おおい ひと (dafür: たくさん の ひと)\n\nすこし = ein bisschen (Adverb): すこし たべます。' },
  hakata: { title: 'Hakata-Ramen & Yatai', text: 'Fukuokas Viertel Hakata ist berühmt für とんこつ ラーメン: Schweineknochenbrühe, ganz dünne Nudeln.\n\nBestellen wie ein Profi – die Härte der Nudeln:\nバリカタ (sehr fest) · かため (fest) · ふつう (normal) · やわらかめ (weich)\n\nかえだま = eine Extra-Portion Nudeln in die übrige Suppe.\n\nAbends öffnen am Fluss die 屋台 (yatai) – kleine Imbissstände mit 8–10 Plätzen, wo man mit Fremden ins Gespräch kommt.' },
});
export const FUKUOKA = {
  id: 'p40', pref: 40, title: 'Fukuoka – Ramen & Lernen', jp: '福岡', subtitle: 'Potentialform, ことができる, 〜ようになる, Farben', theme: 'tokyo',
  chapters: [
    C('p40c1', 'Yatai in Hakata', 'やたい', [
      L('p40c1l1', 'Ramen bestellen', `とんこつ|tonkotsu|Schweineknochen(-brühe)|豚骨
めん|men|Nudeln|麺
かため|katame|eher fest|硬め
かえだま|kaedama|Extra-Nudelportion|替え玉
スープ|sūpu|Suppe`, [
        ['めん|麺 は かため|硬め で おねがいします|お願いします', 'Die Nudeln bitte fest.'],
        ['かえだま|替え玉 ください', 'Eine Extra-Portion Nudeln, bitte.'],
        ['スープ が こくて|濃くて おいしい', 'Die Suppe ist kräftig und lecker.'],
      ], G.hakata),
      L('p40c1l2', 'Farben', `あかい|akai|rot|赤い
あおい|aoi|blau; grün|青い
くろい|kuroi|schwarz|黒い
いろ|iro|Farbe|色
ちょうちん|chōchin|Papierlaterne|提灯`, [
        ['あかい|赤い ちょうちん|提灯 が みえます|見えます', 'Man sieht rote Laternen.'],
        ['なにいろ|何色 が すき|好き です か', 'Welche Farbe magst du?'],
        ['くろい|黒い くつ|靴 が ほしい です', 'Ich möchte schwarze Schuhe.'],
      ], G.colors4, { conj: 'あかい くろい:aneg apast' }),
      L('p40c1l3', 'Viel & wenig', `おおい|ōi|viel(e)|多い
すくない|sukunai|wenig(e)|少ない
せき|seki|Platz, Sitz|席
あく|aku|frei werden, aufgehen|空く
こむ|komu|voll sein (Andrang)|混む`, [
        ['よる|夜 は ひと|人 が おおい|多い です', 'Abends sind viele Leute da.'],
        ['せき|席 が すくない|少ない です', 'Es gibt wenige Plätze.'],
        ['せき|席 は あいて|空いて います か', 'Ist der Platz frei?'],
        ['きょう|今日 は こんで|混んで います ね', 'Heute ist es voll, nicht wahr?'],
      ], null, { conj: 'おおい すくない:aneg apast' }),
      KL('p40c1k', 'Kanji: Farben & Mengen', '赤青黒色多少', `あかちゃん|akachan|Baby|赤ちゃん
あおぞら|aozora|blauer Himmel|青空
くろい|kuroi|schwarz|黒い
いろ|iro|Farbe|色
おおい|ōi|viel|多い
すこし|sukoshi|ein bisschen|少し`),
      T('p40c1t'),
    ]),
    C('p40c2', 'Dazaifu – Gott des Lernens', 'だざいふ', [
      L('p40c2l1', 'Ich kann …', `はなす|hanasu|sprechen|話す
およぐ|oyogu|schwimmen|泳ぐ
はし|hashi|Essstäbchen|箸
うんてん|unten|Fahren (Auto)|運転
ピアノ|piano|Klavier`, [
        ['にほんご|日本語 が すこし|少し はなせます|話せます', 'Ich kann ein bisschen Japanisch sprechen.'],
        ['はし|箸 で たべられます|食べられます か', 'Kannst du mit Stäbchen essen?'],
        ['およげません|泳げません', 'Ich kann nicht schwimmen.'],
        ['あした|明日 は こられます|来られます か', 'Kannst du morgen kommen?'],
      ], G.pot, { conj: 'はなす たべる およぐ くる する かく:pot' }),
      L('p40c2l2', 'Hier kann man …', `おまもり|omamori|Glücksbringer, Amulett|お守り
ごうかく|gōkaku|Bestehen (Prüfung)|合格
いのる|inoru|beten|祈る
うめ|ume|Pflaume(nblüte)|梅
てんじん|tenjin|Tenjin (Gott des Lernens)|天神`, [
        ['ここ で おまもり|お守り を かう|買う ことが できます', 'Hier kann man Amulette kaufen.'],
        ['ごうかく|合格 を いのりました|祈りました', 'Ich habe für das Bestehen gebetet.'],
        ['にほんご|日本語 が できます か', 'Kannst du Japanisch?'],
      ], G.koto),
      L('p40c2l3', 'Jetzt kann ich es!', `だんだん|dandan|allmählich
じょうず|jōzu|gut (in etwas)|上手
まいにち|mainichi|jeden Tag|毎日
れんしゅう|renshū|Übung|練習
なる|naru|werden`, [
        ['はし|箸 が つかえる|使える よう に なりました', 'Ich kann jetzt mit Stäbchen umgehen.'],
        ['だんだん じょうず|上手 に なりました', 'Ich bin allmählich besser geworden.'],
        ['まいにち|毎日 れんしゅう|練習 して います', 'Ich übe jeden Tag.'],
      ], G.youni, { conj: 'つかう よむ はなす:pot' }),
      KL('p40c2k', 'Kanji: Lernen', '勉強教習研究', `べんきょう|benkyō|Lernen, Studium|勉強
つよい|tsuyoi|stark|強い
きょうしつ|kyōshitsu|Klassenzimmer|教室
しゅうかん|shūkan|Gewohnheit|習慣
けんきゅう|kenkyū|Forschung|研究`),
      T('p40c2t'),
    ]),
    C('p40c3', 'Prüfung', 'しけん', [
      L('p40c3l1', 'Fragen & antworten', `しつもん|shitsumon|Frage|質問
こたえ|kotae|Antwort|答え
もんだい|mondai|Problem, Aufgabe|問題
しけん|shiken|Prüfung|試験
せつめい|setsumei|Erklärung|説明`, [
        ['しつもん|質問 が あります', 'Ich habe eine Frage.'],
        ['この もんだい|問題 の こたえ|答え は なん|何 です か', 'Was ist die Antwort auf diese Aufgabe?'],
        ['もう いちど|一度 せつめい|説明 して ください', 'Bitte erklären Sie es noch einmal.'],
      ], null, { conj: 'こたえる せつめいする:te pot' }),
      L('p40c3l2', 'Bestanden!', `うける|ukeru|(Prüfung) ablegen|受ける
おちる|ochiru|durchfallen; herunterfallen|落ちる
てん|ten|Punkt(e)|点
むずかしい|muzukashii|schwierig|難しい
かんたん|kantan|einfach|簡単`, [
        ['らいげつ|来月 しけん|試験 を うけます|受けます', 'Nächsten Monat lege ich die Prüfung ab.'],
        ['しけん|試験 に ごうかく|合格 しました', 'Ich habe die Prüfung bestanden.'],
        ['おもった|思った より かんたん|簡単 でした', 'Es war einfacher als gedacht.'],
      ], null, { conj: 'うける おちる:ta nai' }),
      L('p40c3l3', 'Das Thema', `だい|dai|Titel, Thema|題
テーマ|tēma|Thema
レポート|repōto|Hausarbeit, Bericht
しめきり|shimekiri|Abgabetermin|締め切り
まにあう|maniau|rechtzeitig schaffen|間に合う`, [
        ['レポート の テーマ は なん|何 です か', 'Was ist das Thema der Hausarbeit?'],
        ['しめきり|締め切り は らいしゅう|来週 です', 'Abgabe ist nächste Woche.'],
        ['まにあいません|間に合いません', 'Das schaffe ich nicht rechtzeitig.'],
      ], null, { conj: 'まにあう:nai pot' }),
      KL('p40c3k', 'Kanji: Prüfung', '試験問題答質説', `しけん|shiken|Prüfung|試験
けいけん|keiken|Erfahrung|経験
もんだい|mondai|Problem, Aufgabe|問題
こたえ|kotae|Antwort|答え
しつもん|shitsumon|Frage|質問
しょうせつ|shōsetsu|Roman|小説`),
      T('p40c3t'),
    ]),
  ],
};

// ================= 14 · Nagasaki =================
Object.assign(G, {
  sou: { title: '〜そう – sieht aus wie / gleich …', text: 'Aussehen (was man sieht):\nい-Adj.: い weg + そう → おいしそう (sieht lecker aus)\nな-Adj.: + そう → げんきそう\nVerb: ます-Stamm + そう → ふりそう (sieht aus, als würde es gleich regnen)\nSonderfall: いい → よさそう, ない → なさそう\n\nVor Nomen: おいしそう な ケーキ\n\nAchtung: Bei Dingen, die man direkt sieht (z. B. きれい, あかい), benutzt man kein そう!' },
  soudesu: { title: '〜そうです – ich habe gehört, dass …', text: 'Einfache Form + そうです = Hörensagen (anders als 〜そう „sieht aus“!)\n\nあした は あめ が ふる そうです。= Angeblich regnet es morgen.\nあの みせ は おいしい そうです。= Der Laden soll lecker sein.\nNomen/な-Adj.: だ + そうです → ゆうめい だ そうです.\n\nQuelle mit によると: てんきよほう に よると … = laut Wetterbericht …' },
  you: { title: '〜ようです / 〜みたい / 〜らしい', text: 'Alle drei = „scheint so“, aber mit Nuancen:\n\nようです – Schlussfolgerung aus Hinweisen (etwas formell)\nだれも いない ようです。= Es scheint niemand da zu sein.\n\nみたい – dasselbe, locker\nかぜ みたい。= Sieht nach Erkältung aus.\n\nらしい – nach dem, was man hört/liest; auch „typisch für“\nかれ は こない らしい。= Er kommt wohl nicht (habe ich gehört).\nおとこ らしい = typisch männlich\n\nNomen: の よう / みたい / らしい · な-Adj.: な よう' },
  dejima: { title: 'Dejima – Japans Fenster zur Welt', text: 'Von 1639 bis 1854 war Japan fast völlig abgeschottet (鎖国 sakoku). Die einzige Verbindung nach Europa: Dejima, eine kleine künstliche Insel in Nagasakis Hafen, auf der niederländische Händler leben durften.\n\nÜber Dejima kamen Medizin, Astronomie und Technik nach Japan (蘭学 rangaku = „Holland-Wissenschaft“) – und Wörter wie コーヒー (koffie), ビール (bier) und ランドセル (ransel, Schulranzen)!' },
});
export const NAGASAKI = {
  id: 'p42', pref: 42, title: 'Nagasaki – Tor zur Welt', jp: '長崎', subtitle: '〜そう, ich habe gehört …, 〜ようだ / みたい / らしい', theme: 'wave',
  chapters: [
    C('p42c1', 'Dejima', 'でじま', [
      L('p42c1l1', 'Handel mit Holland', `オランダ|oranda|Niederlande
ぼうえき|bōeki|Außenhandel|貿易
れきし|rekishi|Geschichte|歴史
くに|kuni|Land|国
ひらく|hiraku|öffnen|開く`, [
        ['でじま|出島 で オランダ と ぼうえき|貿易 を しました', 'Auf Dejima trieb man Handel mit den Niederlanden.'],
        ['にほん|日本 は くに|国 を とじて|閉じて いました', 'Japan hatte das Land abgeschottet.'],
        ['ながさき|長崎 の れきし|歴史 は おもしろい|面白い です', 'Nagasakis Geschichte ist spannend.'],
      ], G.dejima),
      L('p42c1l2', 'Sieht lecker aus!', `カステラ|kasutera|Castella (Rührkuchen)
ちゃんぽん|chanpon|Champon (Nudelsuppe)
ケーキ|kēki|Kuchen
やわらかい|yawarakai|weich|柔らかい
ふわふわ|fuwafuwa|flauschig, locker`, [
        ['この カステラ は おいしそう です', 'Dieser Castella sieht lecker aus.'],
        ['あめ|雨 が ふりそう です', 'Es sieht aus, als würde es gleich regnen.'],
        ['かれ|彼 は げんき|元気 そう です', 'Er sieht munter aus.'],
        ['この ケーキ は ふわふわ で やわらかそう|柔らかそう です', 'Dieser Kuchen sieht flauschig und weich aus.'],
      ], G.sou, { conj: 'おいしい たかい いい:asou' }),
      L('p42c1l3', 'Wörter aus Holland', `ガラス|garasu|Glas
ランドセル|randoseru|Schulranzen
ビール|bīru|Bier
ゴム|gomu|Gummi
ポンプ|ponpu|Pumpe`, [
        ['ランドセル は オランダご|オランダ語 から きました|来ました', 'Randoseru kommt aus dem Niederländischen.'],
        ['ガラス の しごと|仕事 は むずかしそう|難しそう です', 'Glasarbeit sieht schwierig aus.'],
        ['ビール も オランダご|オランダ語 です', 'Bier ist auch (ein Wort aus dem) Niederländisch(en).'],
      ]),
      KL('p42c1k', 'Kanji: Denken & Licht', '思考知明暗', `おもいで|omoide|Erinnerung|思い出
かんがえる|kangaeru|überlegen|考える
しる|shiru|wissen, kennen|知る
あした|ashita|morgen|明日
くらい|kurai|dunkel|暗い`),
      T('p42c1t'),
    ]),
    C('p42c2', 'Hören & sagen', 'うわさ', [
      L('p42c2l1', 'Ich habe gehört, dass …', `うわさ|uwasa|Gerücht|噂
ニュース|nyūsu|Nachrichten
によると|ni yoru to|laut, gemäß
たいふう|taifū|Taifun|台風
くる|kuru|kommen|来る`, [
        ['てんきよほう|天気予報 に よると あした|明日 は あめ|雨 だ そう です', 'Laut Wetterbericht soll es morgen regnen.'],
        ['たいふう|台風 が くる|来る そう です', 'Angeblich kommt ein Taifun.'],
        ['あの みせ|店 は おいしい そう です', 'Der Laden soll lecker sein.'],
      ], G.soudesu),
      L('p42c2l2', 'Scheint so …', `だれも|daremo|niemand (mit Verneinung)|誰も
るす|rusu|nicht zu Hause|留守
かぎ|kagi|Schlüssel|鍵
まちがえる|machigaeru|sich irren|間違える
みたい|mitai|scheint, wie`, [
        ['だれも|誰も いない よう です', 'Es scheint niemand da zu sein.'],
        ['かぎ|鍵 を まちがえた|間違えた みたい です', 'Ich habe wohl den falschen Schlüssel genommen.'],
        ['るす|留守 らしい です', 'Er/sie ist wohl nicht zu Hause.'],
      ], G.you, { conj: 'まちがえる いる:ta nai' }),
      L('p42c2l3', 'Laut & leise', `こえ|koe|Stimme|声
おおきな|ōkina|groß (vor Nomen)|大きな
ちいさな|chiisana|klein (vor Nomen)|小さな
きこえる|kikoeru|zu hören sein|聞こえる
えいご|eigo|Englisch|英語`, [
        ['もう すこし|少し おおきな|大きな こえ|声 で おねがいします|お願いします', 'Bitte etwas lauter.'],
        ['よく きこえません|聞こえません', 'Ich kann es nicht gut hören.'],
        ['えいご|英語 の かんばん|看板 も あります', 'Es gibt auch Schilder auf Englisch.'],
      ], null, { conj: 'きこえる:nai pot' }),
      KL('p42c2k', 'Kanji: Schrift & Stimme', '文字漢英声', `ぶんか|bunka|Kultur|文化
もじ|moji|Schriftzeichen|文字
かんじ|kanji|Kanji|漢字
えいご|eigo|Englisch|英語
こえ|koe|Stimme|声`),
      T('p42c2t'),
    ]),
    C('p42c3', 'Gunkanjima & Hügel', 'ぐんかんじま', [
      L('p42c3l1', 'Die Schlachtschiff-Insel', `たんこう|tankō|Kohlebergwerk|炭鉱
むじんとう|mujintō|unbewohnte Insel|無人島
コンクリート|konkurīto|Beton
うごく|ugoku|sich bewegen, laufen|動く
とまる|tomaru|stehen bleiben, halten|止まる`, [
        ['ぐんかんじま|軍艦島 は むかし|昔 たんこう|炭鉱 でした', 'Gunkanjima war früher ein Kohlebergwerk.'],
        ['いま|今 は むじんとう|無人島 です', 'Heute ist es eine unbewohnte Insel.'],
        ['きかい|機械 は もう うごきません|動きません', 'Die Maschinen laufen nicht mehr.'],
      ], null, { conj: 'うごく とまる:nai ta' }),
      L('p42c3l2', 'Hügel hinauf', `さか|saka|Hang, Steigung|坂
はしる|hashiru|rennen|走る
あるく|aruku|zu Fuß gehen|歩く
ころぶ|korobu|hinfallen|転ぶ
おきる|okiru|aufstehen|起きる`, [
        ['ながさき|長崎 は さか|坂 が おおい|多い まち|町 です', 'Nagasaki ist eine Stadt mit vielen Hügeln.'],
        ['はしらないで|走らないで ください ころびます|転びます よ', 'Bitte nicht rennen, du fällst sonst hin!'],
        ['あるいて|歩いて のぼりましょう|登りましょう', 'Lass uns zu Fuß hinaufgehen.'],
      ], null, { conj: 'はしる ころぶ あるく:naide' }),
      L('p42c3l3', 'Nachts über dem Hafen', `ロープウェイ|rōpuwei|Seilbahn
てんぼうだい|tenbōdai|Aussichtsplattform|展望台
ほし|hoshi|Stern|星
まるで|marude|ganz wie, als ob
ほうせき|hōseki|Edelstein|宝石`, [
        ['ロープウェイ で てんぼうだい|展望台 に いきました|行きました', 'Ich bin mit der Seilbahn zur Aussichtsplattform gefahren.'],
        ['やけい|夜景 が まるで ほうせき|宝石 の よう です', 'Das Nachtpanorama ist wie aus Edelsteinen.'],
        ['ほし|星 も みえる|見える そう です', 'Angeblich sieht man auch die Sterne.'],
      ]),
      KL('p42c3k', 'Kanji: Bewegung', '走歩動転起', `はしる|hashiru|rennen|走る
さんぽ|sanpo|Spaziergang|散歩
どうぶつ|dōbutsu|Tier|動物
じてんしゃ|jitensha|Fahrrad|自転車
おきる|okiru|aufstehen|起きる`),
      T('p42c3t'),
    ]),
  ],
};

// ================= 15 · Kumamoto =================
Object.assign(G, {
  nakereba: { title: '〜なければ なりません – müssen', text: 'ない-Form: ない → なければ + なりません\n\nいかなければ なりません。= Ich muss gehen.\nくすり を のまなければ なりません。= Ich muss Medizin nehmen.\n\nAuch: 〜なければ いけません (gleich).\nLocker: 〜なきゃ / 〜なくちゃ → いかなきゃ！(Ich muss los!)' },
  nakutemo: { title: '〜なくても いい – nicht müssen', text: 'ない-Form: ない → なくても いい = muss nicht\n\nいそがなくても いい です。= Du musst dich nicht beeilen.\nくつ を ぬがなくても いい です か。= Muss ich die Schuhe nicht ausziehen?\n\nVergleiche:\n〜ても いい = darf\n〜なくても いい = muss nicht\n〜ては いけない = darf nicht\n〜なければ ならない = muss' },
  houga: { title: 'Ratschläge: 〜ほうが いい', text: 'た-Form + ほうが いい = Du solltest besser …\nびょういん に いった ほうが いい です よ。\n\nない-Form + ほうが いい = Du solltest besser nicht …\nむり しない ほうが いい です。\n\nNicht zu oft und nicht zu Höhergestellten – klingt sonst belehrend.' },
  kumamon: { title: 'Kumamon & die Burg', text: 'くまモン – der schwarze Bär mit roten Wangen – ist Kumamotos offizielles Maskottchen (ゆるキャラ) und brachte der Präfektur Milliarden Yen an Werbewert.\n\nDie Burg Kumamoto wurde beim Erdbeben 2016 schwer beschädigt. Einige Mauern hielten nur auf einer einzigen Ecksteinreihe – das „Wunder-Eck“. Der Wiederaufbau dauert voraussichtlich bis etwa 2052 – ein Lehrstück für Bauingenieure.' },
});
export const KUMAMOTO = {
  id: 'p43', pref: 43, title: 'Kumamoto – Burg & Vulkan', jp: '熊本', subtitle: 'müssen, nicht müssen, Ratschläge, Arzt & Körper', theme: 'temple',
  chapters: [
    C('p43c1', 'Die Burg Kumamoto', 'くまもとじょう', [
      L('p43c1l1', 'Erdbeben', `じしん|jishin|Erdbeben|地震
こわれる|kowareru|kaputtgehen|壊れる
なおす|naosu|reparieren|直す
いしがき|ishigaki|Steinmauer|石垣
おもい|omoi|schwer|重い`, [
        ['じしん|地震 で しろ|城 が こわれました|壊れました', 'Durch das Erdbeben wurde die Burg beschädigt.'],
        ['いま|今 も なおして|直して います', 'Sie wird noch immer repariert.'],
        ['いしがき|石垣 は とても おもい|重い です', 'Die Steinmauern sind sehr schwer.'],
      ], G.kumamon, { conj: 'こわれる なおす:te ta' }),
      L('p43c1l2', 'Ich muss …', `くすり|kusuri|Medizin|薬
しゅくだい|shukudai|Hausaufgabe|宿題
はやく|hayaku|früh, schnell|早く
かえす|kaesu|zurückgeben|返す
だす|dasu|abgeben, herausnehmen|出す`, [
        ['もう いかなければ|行かなければ なりません', 'Ich muss jetzt gehen.'],
        ['くすり|薬 を のまなければ|飲まなければ なりません', 'Ich muss Medizin nehmen.'],
        ['あした|明日 まで に しゅくだい|宿題 を ださなければ|出さなければ なりません', 'Bis morgen muss ich die Hausaufgabe abgeben.'],
      ], G.nakereba, { conj: 'いく のむ だす かえす おきる:nakereba' }),
      L('p43c1l3', 'Du musst nicht …', `ぬぐ|nugu|ausziehen|脱ぐ
いそぐ|isogu|sich beeilen|急ぐ
よやく|yoyaku|Reservierung|予約
げんきん|genkin|Bargeld|現金
カード|kādo|Karte`, [
        ['いそがなくても|急がなくても いい です', 'Du musst dich nicht beeilen.'],
        ['くつ|靴 を ぬがなくても|脱がなくても いい です か', 'Muss ich die Schuhe nicht ausziehen?'],
        ['よやく|予約 しなくても だいじょうぶ|大丈夫 です', 'Eine Reservierung ist nicht nötig.'],
      ], G.nakutemo, { conj: 'いそぐ ぬぐ する:temo nai' }),
      KL('p43c1k', 'Kanji: Gewicht & Kraft', '重軽力図県', `おもい|omoi|schwer|重い
かるい|karui|leicht|軽い
ちから|chikara|Kraft|力
ちず|chizu|Landkarte|地図
くまもとけん|kumamoto-ken|Präfektur Kumamoto|熊本県`),
      T('p43c1t'),
    ]),
    C('p43c2', 'Beim Arzt', 'びょういん', [
      L('p43c2l1', 'Was tut weh?', `あたま|atama|Kopf|頭
おなか|onaka|Bauch|お腹
のど|nodo|Hals|喉
は|ha|Zahn|歯
せき|seki|Husten|咳`, [
        ['どこ が いたい|痛い です か', 'Wo tut es weh?'],
        ['あたま|頭 が いたくて|痛くて ねつ|熱 も あります', 'Ich habe Kopfschmerzen und auch Fieber.'],
        ['せき|咳 が でます|出ます', 'Ich habe Husten.'],
      ], null, { conj: 'いたい:ate apast' }),
      L('p43c2l2', 'Du solltest besser …', `むり|muri|unmöglich; Überanstrengung|無理
やすむ|yasumu|sich ausruhen|休む
いしゃ|isha|Arzt, Ärztin|医者
びょうき|byōki|Krankheit, krank|病気
ねる|neru|schlafen|寝る`, [
        ['びょういん|病院 に いった|行った ほう|方 が いい です よ', 'Du solltest besser ins Krankenhaus gehen.'],
        ['むり|無理 しない ほう|方 が いい です', 'Übernimm dich besser nicht.'],
        ['きょう|今日 は はやく|早く ねた|寝た ほう|方 が いい', 'Geh heute besser früh schlafen.'],
      ], G.houga, { conj: 'いく やすむ ねる:ta' }),
      L('p43c2l3', 'Körper & Gesicht', `からだ|karada|Körper|体
かお|kao|Gesicht|顔
かみ|kami|Haare|髪
め|me|Auge|目
けが|kega|Verletzung|怪我`, [
        ['からだ|体 に きを つけて|気を付けて ください', 'Pass auf dich auf.'],
        ['かお|顔 が あかい|赤い です よ', 'Dein Gesicht ist rot!'],
        ['けが|怪我 を しました', 'Ich habe mich verletzt.'],
      ], null, { conj: 'する:ta te' }),
      KL('p43c2k', 'Kanji: Körper', '体頭顔病死', `からだ|karada|Körper|体
あたま|atama|Kopf|頭
かお|kao|Gesicht|顔
びょうき|byōki|krank|病気
しぬ|shinu|sterben|死ぬ`),
      T('p43c2t'),
    ]),
    C('p43c3', 'Vulkan Aso', 'あそさん', [
      L('p43c3l1', 'Verbote & Regeln', `かざん|kazan|Vulkan|火山
きけん|kiken|Gefahr, gefährlich|危険
はいる|hairu|hineingehen|入る
たちいりきんし|tachiiri kinshi|Betreten verboten|立入禁止
ちゅうい|chūi|Vorsicht|注意`, [
        ['ここ に はいって|入って は いけません', 'Hier darf man nicht hinein.'],
        ['かざん|火山 の ガス に ちゅうい|注意 して ください', 'Bitte Vorsicht vor dem Vulkangas.'],
        ['きけん|危険 です から ちかく|近く に いかないで|行かないで ください', 'Bitte nicht in die Nähe gehen, es ist gefährlich.'],
      ], null, { conj: 'はいる いく:naide te' }),
      L('p43c3l2', 'Benutzen & mitnehmen', `つかう|tsukau|benutzen|使う
もってくる|motte kuru|mitbringen|持って来る
ごみ|gomi|Müll
すてる|suteru|wegwerfen|捨てる
きる|kiru|schneiden|切る`, [
        ['ごみ は もって かえって|持って帰って ください', 'Bitte nehmen Sie Ihren Müll wieder mit.'],
        ['ここ で けいたい|携帯 を つかって|使って も いい です か', 'Darf ich hier das Handy benutzen?'],
        ['ごみ を すてないで|捨てないで ください', 'Bitte keinen Müll wegwerfen.'],
      ], null, { conj: 'すてる つかう きる:naide temo' }),
      L('p43c3l3', 'Weite Graslandschaft', `くさ|kusa|Gras|草
うし|ushi|Rind, Kuh|牛
うま|uma|Pferd|馬
ひろい|hiroi|weit|広い
ぎゅうにゅう|gyūnyū|Milch|牛乳`, [
        ['ひろい|広い くさはら|草原 に うし|牛 が います', 'Auf der weiten Graslandschaft sind Kühe.'],
        ['うま|馬 に のった|乗った ことが あります か', 'Bist du schon mal geritten?'],
        ['ここ の ぎゅうにゅう|牛乳 は おいしい そう です', 'Die Milch hier soll lecker sein.'],
      ]),
      KL('p43c3k', 'Kanji: Regeln', '止注使用持切', `ちゅうし|chūshi|Absage|中止
ちゅうい|chūi|Vorsicht|注意
しよう|shiyō|Benutzung|使用
ようじ|yōji|Erledigung|用事
もつ|motsu|halten, haben|持つ
きって|kitte|Briefmarke|切手`),
      T('p43c3t'),
    ]),
  ],
};

// ================= 16 · Ōita =================
Object.assign(G, {
  tara: { title: '〜たら – wenn / nachdem', text: 'た-Form + ら = die vielseitigste Bedingung:\n\nあめ が ふったら、いきません。= Wenn es regnet, gehe ich nicht.\nえき に ついたら、でんわ して ください。= Ruf an, wenn (sobald) du am Bahnhof bist.\n\nい-Adj.: たかかったら · な-Adj./Nomen: ひま だったら\n\nIm Zweifel: たら passt fast immer!' },
  ba: { title: '〜ば – wenn (Bedingung)', text: 'Verb: letzte Silbe auf e-Laut + ば → いけば, のめば, たべれば\nする → すれば, くる → くれば\nい-Adj.: い → ければ → やすければ · いい → よければ\nな-Adj./Nomen: なら\n\nやすければ かいます。= Wenn es billig ist, kaufe ich es.\n\nBeliebte Wendung: 〜ば いい です か = Was soll ich tun?\nどう すれば いい です か。= Was soll ich machen?' },
  to: { title: '〜と – immer wenn (automatisch)', text: 'Wörterbuchform + と = wenn …, dann (immer / automatisch)\n\nこの ボタン を おすと、おゆ が でます。\n= Wenn man diesen Knopf drückt, kommt heißes Wasser.\n\nみぎ に まがると、えき が あります。\n= Wenn man rechts abbiegt, ist da der Bahnhof.\n\nNicht für Wünsche/Bitten am Satzende – dafür たら.' },
  nara: { title: '〜なら – wenn es um … geht', text: 'Nomen/Verb + なら = „Wenn (es um) … (geht)“ – reagiert auf etwas, das der andere gesagt hat:\n\nおんせん なら べっぷ が いい です よ。\n= Wenn es um Onsen geht, ist Beppu gut.\n\nきょうと に いく なら、きもの を きて みて。\n= Wenn du (schon) nach Kyoto fährst, probier einen Kimono an.' },
  beppu: { title: 'Beppu – Hauptstadt der heißen Quellen', text: 'Ōita hat mehr heiße Quellen als jede andere Präfektur Japans – allein in Beppu über 2.000 Quellen!\n\nDie „Höllen von Beppu“ (地獄めぐり) sind Quellen zum Anschauen, nicht zum Baden: das blutrote 血の池地獄 (Blutteich), das kobaltblaue 海地獄 (Meereshölle), blubbernde Schlammtöpfe.\n\nIn den Höllen werden Eier und Pudding im Dampf gegart (じごくむし).' },
});
export const OITA = {
  id: 'p44', pref: 44, title: 'Ōita – Höllen & Onsen', jp: '大分', subtitle: 'Bedingungen: 〜たら, 〜ば, 〜と, 〜なら · Jahreszeiten', theme: 'fuji',
  chapters: [
    C('p44c1', 'Die Höllen von Beppu', 'じごく', [
      L('p44c1l1', 'Heiß & dampfend', `じごく|jigoku|Hölle|地獄
ゆげ|yuge|Dampf|湯気
あつい|atsui|heiß (Dinge, Getränke)|熱い
ちのいけ|chi no ike|Blutteich|血の池
まっか|makka|knallrot|真っ赤`, [
        ['ゆげ|湯気 が たくさん でて|出て います', 'Es steigt viel Dampf auf.'],
        ['ちのいけ|血の池 じごく|地獄 は まっか|真っ赤 です', 'Die Bluthölle ist knallrot.'],
        ['さわらないで|触らないで ください あつい|熱い です', 'Bitte nicht anfassen, es ist heiß!'],
      ], G.beppu),
      L('p44c1l2', 'Wenn …, dann …', `でんわ|denwa|Telefon(anruf)|電話
れんらく|renraku|Kontakt, Bescheid|連絡
むかえ|mukae|Abholen|迎え
まいご|maigo|verirrt (Kind)|迷子
あんしん|anshin|beruhigt sein|安心`, [
        ['えき|駅 に ついたら|着いたら でんわ|電話 して ください', 'Ruf mich an, wenn du am Bahnhof bist.'],
        ['あめ|雨 が ふったら|降ったら いきません|行きません', 'Wenn es regnet, gehe ich nicht.'],
        ['しごと|仕事 が おわったら|終わったら れんらく|連絡 します', 'Ich melde mich, wenn die Arbeit vorbei ist.'],
      ], G.tara, { conj: 'つく ふる おわる くる:tara' }),
      L('p44c1l3', 'Wenn man drückt …', `ボタン|botan|Knopf
おす|osu|drücken|押す
まがる|magaru|abbiegen|曲がる
でる|deru|herauskommen|出る
みぎ|migi|rechts|右`, [
        ['この ボタン を おす|押す と おゆ|お湯 が でます|出ます', 'Wenn man diesen Knopf drückt, kommt heißes Wasser.'],
        ['みぎ|右 に まがる|曲がる と えき|駅 が あります', 'Wenn man rechts abbiegt, kommt der Bahnhof.'],
        ['はる|春 に なる と さくら|桜 が さきます|咲きます', 'Wenn es Frühling wird, blühen die Kirschbäume.'],
      ], G.to),
      KL('p44c1k', 'Kanji: Temperatur & Nähe', '暑寒低広近真', `あつい|atsui|heiß (Wetter)|暑い
さむい|samui|kalt (Wetter)|寒い
ひくい|hikui|niedrig|低い
ひろい|hiroi|weit, geräumig|広い
ちかく|chikaku|Nähe|近く
しゃしん|shashin|Foto|写真`),
      T('p44c1t'),
    ]),
    C('p44c2', 'Yufuin im Wandel der Jahreszeiten', 'きせつ', [
      L('p44c2l1', 'Die vier Jahreszeiten', `はる|haru|Frühling|春
なつ|natsu|Sommer|夏
あき|aki|Herbst|秋
ふゆ|fuyu|Winter|冬
きせつ|kisetsu|Jahreszeit|季節`, [
        ['どの きせつ|季節 が いちばん|一番 すき|好き です か', 'Welche Jahreszeit magst du am liebsten?'],
        ['あき|秋 は もみじ|紅葉 が きれい です', 'Im Herbst ist das Herbstlaub schön.'],
        ['ふゆ|冬 に なる と ゆき|雪 が ふります|降ります', 'Wenn es Winter wird, schneit es.'],
      ]),
      L('p44c2l2', 'Wenn es billig ist …', `きり|kiri|Nebel|霧
みずうみ|mizuumi|See|湖
ねだん|nedan|Preis|値段
じかん|jikan|Zeit|時間
ちょうど|chōdo|genau, gerade`, [
        ['やすければ|安ければ かいます|買います', 'Wenn es billig ist, kaufe ich es.'],
        ['よければ いっしょに|一緒に いきません|行きません か', 'Wenn du magst, wollen wir zusammen gehen?'],
        ['どう すれば いい です か', 'Was soll ich tun?'],
        ['あさ|朝 はやく|早く いけば|行けば きり|霧 が みえます|見えます', 'Wenn man früh morgens hingeht, sieht man den Nebel.'],
      ], G.ba, { conj: 'いく する くる みる のむ:ba' }),
      L('p44c2l3', 'Wenn es um … geht', `ひとやすみ|hitoyasumi|kurze Pause|一休み
おすすめ|osusume|Empfehlung
ゆふいん|yufuin|Yufuin|由布院
ゆっくり|yukkuri|in Ruhe
カフェ|kafe|Café`, [
        ['おんせん|温泉 なら べっぷ|別府 が いい です よ', 'Wenn es um Onsen geht, ist Beppu gut.'],
        ['ゆっくり する なら ゆふいん|由布院 が おすすめ|お勧め です', 'Wenn du dich erholen willst, empfehle ich Yufuin.'],
        ['カフェ なら えき|駅 の ちかく|近く に あります', 'Ein Café gibt es in der Nähe vom Bahnhof.'],
      ], G.nara, { conj: 'しずか きれい:aba' }),
      KL('p44c2k', 'Kanji: Jahreszeiten', '春夏秋冬開', `はるやすみ|haruyasumi|Frühlingsferien|春休み
なつやすみ|natsuyasumi|Sommerferien|夏休み
あき|aki|Herbst|秋
ふゆ|fuyu|Winter|冬
あける|akeru|öffnen|開ける`),
      T('p44c2t'),
    ]),
    C('p44c3', 'Richtig & falsch', 'ただしい', [
      L('p44c3l1', 'Was ist richtig?', `ただしい|tadashii|richtig|正しい
まちがい|machigai|Fehler|間違い
わるい|warui|schlecht|悪い
ほんとう|hontō|wahr|本当
うそ|uso|Lüge`, [
        ['どちら が ただしい|正しい です か', 'Was davon ist richtig?'],
        ['まちがい|間違い が あったら おしえて|教えて ください', 'Wenn es einen Fehler gibt, sag es mir bitte.'],
        ['うそ でしょう', 'Das ist doch nicht dein Ernst!'],
      ], null, { conj: 'ただしい わるい:aneg aba' }),
      L('p44c3l2', 'Haben & nicht haben', `ゆうめい|yūmei|berühmt|有名
むりょう|muryō|kostenlos|無料
ゆうりょう|yūryō|kostenpflichtig|有料
たのしみ|tanoshimi|Vorfreude|楽しみ
ふあん|fuan|Unsicherheit, Angst|不安`, [
        ['この おんせん|温泉 は むりょう|無料 です', 'Dieses Onsen ist kostenlos.'],
        ['ちゅうしゃじょう|駐車場 は ゆうりょう|有料 です か', 'Ist der Parkplatz kostenpflichtig?'],
        ['りょこう|旅行 が たのしみ|楽しみ です', 'Ich freue mich auf die Reise.'],
      ]),
      L('p44c3l3', 'Was wäre, wenn …', `もし|moshi|falls, wenn
かねもち|kanemochi|reich (Person)|金持ち
たからくじ|takarakuji|Lotterie|宝くじ
あたる|ataru|treffen, gewinnen|当たる
せかいいっしゅう|sekai isshū|Weltreise|世界一周`, [
        ['もし たからくじ|宝くじ が あたったら|当たったら なに|何 を します か', 'Was machst du, wenn du im Lotto gewinnst?'],
        ['せかいいっしゅう|世界一周 したい です', 'Ich möchte eine Weltreise machen.'],
        ['じかん|時間 が あれば にほん|日本 に すみたい|住みたい です', 'Wenn ich Zeit hätte, würde ich gern in Japan wohnen.'],
      ], null, { conj: 'あたる ある:tara ba' }),
      KL('p44c3k', 'Kanji: Gut & schlecht', '正悪楽無有', `しょうがつ|shōgatsu|Neujahr|正月
わるい|warui|schlecht|悪い
おんがく|ongaku|Musik|音楽
むりょう|muryō|kostenlos|無料
ゆうめい|yūmei|berühmt|有名`),
      T('p44c3t'),
    ]),
  ],
};

// ================= 17 · Kagoshima =================
Object.assign(G, {
  vol: { title: 'Volitional – 〜よう / 〜おう', text: 'Die lockere Form von 〜ましょう („Lass uns …!“):\n\nGruppe 2: る → よう: たべる → たべよう\nGruppe 1: letzte Silbe auf o-Laut + う: いく → いこう, のむ → のもう, かう → かおう\nする → しよう, くる → こよう\n\nいっしょに いこう！= Lass uns zusammen gehen!\nなに を たべよう か。= Was sollen wir essen?' },
  youto: { title: '〜ようと おもう – ich habe vor …', text: 'Volitional + と おもって います = Ich habe vor / überlege, … zu tun\n\nらいねん にほん に いこう と おもって います。\n= Ich habe vor, nächstes Jahr nach Japan zu fahren.\n\nと おもいます = spontaner Entschluss jetzt\nと おもって います = Plan, schon länger überlegt' },
  tsumori: { title: 'つもり & よてい', text: 'Wörterbuchform + つもり です = Ich habe die Absicht …\nあした は やすむ つもり です。\nVerneint: いかない つもり です (habe nicht vor zu gehen).\n\nWörterbuchform / Nomen の + よてい です = Es ist geplant …\n3じ に つく よてい です。= Planmäßige Ankunft ist 3 Uhr.\nかいぎ の よてい = Plan für das Meeting\n\nつもり = mein Wille · よてい = Plan / Zeitplan (auch fremdbestimmt)' },
  kotonisuru: { title: '〜ことに する / なる', text: 'Wörterbuchform + ことに する = sich entscheiden, … zu tun (ich entscheide)\nまいにち あるく ことに しました。= Ich habe beschlossen, jeden Tag zu laufen.\n\n〜ことに なる = es wird entschieden / es ergibt sich (von außen)\nらいげつ ドイツ に かえる ことに なりました。\n= Es hat sich ergeben, dass ich nächsten Monat nach Deutschland zurückkehre.' },
  sakurajima: { title: 'Sakurajima – der Vulkan vor der Haustür', text: 'Gegenüber der Stadt Kagoshima raucht der Sakurajima – einer der aktivsten Vulkane Japans, oft mehrmals pro Woche aktiv.\n\nDie Asche (はい) fällt auf die Stadt; es gibt spezielle gelbe Aschesäcke für den Müll. Bei Ascheregen hängt man die Wäsche drinnen auf.\n\n1914 floss so viel Lava, dass die Insel Sakurajima mit dem Festland zusammenwuchs!' },
});
export const KAGOSHIMA = {
  id: 'p46', pref: 46, title: 'Kagoshima – Vulkan & Samurai', jp: '鹿児島', subtitle: 'Volitional, Pläne & Absichten, ことにする', theme: 'fuji',
  chapters: [
    C('p46c1', 'Sakurajima', 'さくらじま', [
      L('p46c1l1', 'Asche & Rauch', `はい|hai|Asche|灰
けむり|kemuri|Rauch|煙
ふんか|funka|Ausbruch (Vulkan)|噴火
せんたくもの|sentakumono|Wäsche|洗濯物
ほす|hosu|trocknen, aufhängen|干す`, [
        ['さくらじま|桜島 が ふんか|噴火 しました', 'Der Sakurajima ist ausgebrochen.'],
        ['はい|灰 が ふって|降って います', 'Es regnet Asche.'],
        ['せんたくもの|洗濯物 を そと|外 に ほさないで|干さないで ください', 'Bitte die Wäsche nicht draußen aufhängen.'],
      ], G.sakurajima, { conj: 'ほす:naide te' }),
      L('p46c1l2', 'Lass uns …!', `フェリー|ferī|Fähre
いこう|ikō|lass uns gehen (locker)|行こう
あし|ashi|Fuß|足
あしゆ|ashiyu|Fußbad|足湯
つかる|tsukaru|eintauchen, baden|浸かる`, [
        ['フェリー で さくらじま|桜島 に いこう|行こう', 'Lass uns mit der Fähre zum Sakurajima fahren!'],
        ['あしゆ|足湯 に つかろう|浸かろう', 'Lass uns ein Fußbad nehmen!'],
        ['なに|何 を たべよう|食べよう か', 'Was sollen wir essen?'],
      ], G.vol, { conj: 'いく たべる のむ する くる:vol' }),
      L('p46c1l3', 'Ich habe vor …', `らいねん|rainen|nächstes Jahr|来年
りゅうがく|ryūgaku|Auslandsstudium|留学
はじめる|hajimeru|anfangen|始める
つづける|tsuzukeru|weitermachen|続ける
やめる|yameru|aufhören|辞める`, [
        ['らいねん|来年 にほん|日本 に りゅうがく|留学 しよう と おもって|思って います', 'Ich habe vor, nächstes Jahr in Japan zu studieren.'],
        ['にほんご|日本語 を つづけよう|続けよう と おもいます|思います', 'Ich will mit Japanisch weitermachen.'],
        ['あたらしい|新しい しゅみ|趣味 を はじめよう|始めよう と おもって|思って います', 'Ich überlege, ein neues Hobby anzufangen.'],
      ], G.youto, { conj: 'はじめる つづける やめる:vol' }),
      KL('p46c1k', 'Kanji: Anfang & Ende', '始終集発特', `はじまる|hajimaru|beginnen|始まる
おわり|owari|Ende|終わり
あつまる|atsumaru|sich versammeln|集まる
しゅっぱつ|shuppatsu|Abfahrt|出発
とくに|toku ni|besonders|特に`),
      T('p46c1t'),
    ]),
    C('p46c2', 'Der letzte Samurai', 'さいごう', [
      L('p46c2l1', 'Saigō Takamori', `さいご|saigo|der/die Letzte|最後
じだい|jidai|Zeitalter|時代
たたかう|tatakau|kämpfen|戦う
どうぞう|dōzō|Bronzestatue|銅像
えらい|erai|großartig, bedeutend|偉い`, [
        ['さいごう たかもり|西郷隆盛 は さいご|最後 の さむらい|侍 と よばれて|呼ばれて います', 'Saigō Takamori wird „der letzte Samurai“ genannt.'],
        ['えど|江戸 じだい|時代 が おわりました|終わりました', 'Die Edo-Zeit ging zu Ende.'],
        ['うえの|上野 に どうぞう|銅像 が あります', 'In Ueno steht eine Bronzestatue (von ihm).'],
      ]),
      L('p46c2l2', 'Ich habe die Absicht …', `つもり|tsumori|Absicht
よてい|yotei|Plan, Zeitplan|予定
かいぎ|kaigi|Besprechung|会議
しゅっちょう|shutchō|Dienstreise|出張
もどる|modoru|zurückkommen|戻る`, [
        ['あした|明日 は やすむ|休む つもり です', 'Morgen habe ich vor, freizunehmen.'],
        ['さんじ|三時 に つく|着く よてい|予定 です', 'Die planmäßige Ankunft ist um 3 Uhr.'],
        ['らいしゅう|来週 しゅっちょう|出張 の よてい|予定 が あります', 'Nächste Woche ist eine Dienstreise geplant.'],
      ], G.tsumori, { conj: 'もどる やすむ:nai' }),
      L('p46c2l3', 'Selbst & selbstständig', `じぶん|jibun|selbst|自分
じゆう|jiyū|Freiheit, frei|自由
かってに|katte ni|eigenmächtig|勝手に
しゅじん|shujin|(mein) Ehemann|主人
がくしゃ|gakusha|Gelehrte/r|学者`, [
        ['じぶん|自分 で やります', 'Ich mache es selbst.'],
        ['じゆう|自由 に つかって|使って ください', 'Bitte frei benutzen.'],
        ['かってに さわらないで|触らないで ください', 'Bitte nicht ungefragt anfassen.'],
      ], null, { conj: 'さわる:naide' }),
      KL('p46c2k', 'Kanji: Selbst & Zeitalter', '代自主者', `じだい|jidai|Zeitalter|時代
じぶん|jibun|selbst|自分
しゅじん|shujin|(mein) Ehemann|主人
いしゃ|isha|Arzt, Ärztin|医者`),
      T('p46c2t'),
    ]),
    C('p46c3', 'Yakushima', 'やくしま', [
      L('p46c3l1', 'Ich habe beschlossen …', `やくすぎ|yakusugi|Yaku-Zeder|屋久杉
もり|mori|Wald|森
あめ|ame|Regen|雨
きめる|kimeru|entscheiden|決める
ガイド|gaido|Guide, Führer/in`, [
        ['ガイド と いっしょに|一緒に いく|行く ことに しました', 'Ich habe beschlossen, mit einem Guide zu gehen.'],
        ['まいにち|毎日 あるく|歩く ことに しました', 'Ich habe beschlossen, jeden Tag zu laufen.'],
        ['ドイツ に かえる|帰る ことに なりました', 'Es hat sich ergeben, dass ich nach Deutschland zurückkehre.'],
      ], G.kotonisuru, { conj: 'きめる:ta te' }),
      L('p46c3l2', 'Leihen & verleihen', `かりる|kariru|(sich) leihen|借りる
かす|kasu|(ver)leihen|貸す
レンタカー|rentakā|Mietwagen
かさ|kasa|Schirm|傘
かえす|kaesu|zurückgeben|返す`, [
        ['かさ|傘 を かして|貸して くれません か', 'Kannst du mir einen Schirm leihen?'],
        ['レンタカー を かりたい|借りたい です', 'Ich möchte einen Mietwagen mieten.'],
        ['あした|明日 かえします|返します', 'Ich gebe ihn morgen zurück.'],
      ], null, { conj: 'かりる かす かえす:te' }),
      L('p46c3l3', 'Warten & heimkehren', `まつ|matsu|warten|待つ
かよう|kayou|pendeln, regelmäßig hingehen|通う
とおる|tōru|durchgehen|通る
みち|michi|Weg|道
まにあう|maniau|rechtzeitig sein|間に合う`, [
        ['ちょっと まって|待って ください', 'Warten Sie bitte kurz.'],
        ['まいにち|毎日 だいがく|大学 に かよって|通って います', 'Ich gehe jeden Tag zur Uni.'],
        ['この みち|道 を とおって|通って ください', 'Bitte gehen Sie diesen Weg entlang.'],
      ], null, { conj: 'まつ かよう とおる かえる:te' }),
      KL('p46c3k', 'Kanji: Leihen & Wege', '借貸帰通待', `かりる|kariru|leihen|借りる
かす|kasu|verleihen|貸す
かえる|kaeru|heimkehren|帰る
こうつう|kōtsū|Verkehr|交通
まつ|matsu|warten|待つ`),
      T('p46c3t'),
    ]),
  ],
};

// ================= 18 · Okinawa =================
Object.assign(G, {
  teshimau: { title: '〜て しまう – leider / komplett', text: 'て-Form + しまう hat zwei Bedeutungen:\n\n1. Bedauern (ist leider passiert):\nかさ を わすれて しまいました。= Ich habe (blöderweise) den Schirm vergessen.\n\n2. Komplett fertig:\nぜんぶ たべて しまいました。= Ich habe alles aufgegessen.\n\nLocker: 〜ちゃう / 〜じゃう → わすれちゃった！' },
  teoku: { title: '〜て おく & 〜て みる', text: 'て-Form + おく = im Voraus / vorsorglich tun\nホテル を よやく して おきます。= Ich reserviere (vorab) das Hotel.\n\nて-Form + みる = (aus)probieren\nサーターアンダギー を たべて みます。= Ich probiere mal Sātā-andagī.\nきて みて！= Probier es (an)!' },
  tearu: { title: '〜て ある – ist (von jemandem) getan', text: 'Zustand nach einer absichtlichen Handlung – mit transitiven Verben und が:\n\nまど が あけて あります。= Das Fenster ist (von jemandem) geöffnet worden.\nかべ に え が かけて あります。= An der Wand hängt ein Bild.\n\nVergleiche:\nまど が あいて います。= Das Fenster ist offen (Zustand, egal warum).' },
  keigo: { title: 'Keigo – Höflichkeitssprache', text: 'In Hotels und Läden hörst du ständig Keigo:\n\nSonkeigo (Respekt, für andere):\nいらっしゃいませ – Willkommen!\nいらっしゃる = いく/くる/いる\nめしあがる = たべる/のむ\nごらんに なる = みる\nおっしゃる = いう\n\nKenjōgo (Bescheidenheit, für mich):\nまいります = いきます/きます\nもうします = いいます (〜と もうします = ich heiße …)\nおります = います\n\nTeineigo: ございます = あります · で ございます = です\n\nMuster: お + ます-Stamm + ください → おまち ください (Bitte warten Sie).' },
  passive: { title: 'Passiv – 〜れる / 〜られる', text: 'Gruppe 2: る → られる: たべる → たべられる\nGruppe 1: a-Laut + れる: かく → かかれる, いう → いわれる, ふむ → ふまれる\nする → される, くる → こられる\n\nTäter mit に:\nどろぼう に さいふ を とられました。= Mir wurde der Geldbeutel gestohlen.\n\nJapanisches Passiv drückt oft aus, dass man darunter leidet:\nあめ に ふられました。= Ich bin in den Regen gekommen.\n\nGruppe-2-Passiv = Potential (たべられる) – der Kontext entscheidet.' },
  causative: { title: 'Kausativ – 〜せる / 〜させる', text: 'Jemanden etwas tun lassen / dazu bringen:\n\nGruppe 2: る → させる: たべる → たべさせる\nGruppe 1: a-Laut + せる: いく → いかせる, まつ → またせる\nする → させる, くる → こさせる\n\nはは は こども に やさい を たべさせます。= Die Mutter lässt das Kind Gemüse essen.\n\nSehr nützlich:\nおまたせ しました。= Entschuldigung, dass ich Sie habe warten lassen.\n〜させて ください = Bitte lassen Sie mich … (z. B. やらせて ください)' },
  n4: { title: 'Glückwunsch – N4-Stoff komplett!', text: 'Du hast jetzt den Stoff des JLPT N4:\n• rund 260 Kanji\n• etwa 1.500 Wörter\n• Potential, Passiv, Kausativ, Volitional\n• Bedingungen (たら, ば, と, なら), Vermutungen (そう, よう, らしい, かもしれない)\n• Geben & Nehmen, Keigo-Grundlagen\n\nDamit kannst du dich im Alltag in Japan wirklich verständigen – einfache Gespräche, Schilder, Speisekarten, Durchsagen.\n\nAls Nächstes wartet N3: weiter nach Norden!' },
  ryukyu: { title: 'Das Königreich Ryūkyū', text: 'Okinawa war bis 1879 ein eigenes Königreich: 琉球 (Ryūkyū) – mit eigener Sprache, Kultur und Handel mit China, Japan und Südostasien.\n\nDas Schloss Shuri (首里城) war sein Zentrum. Es brannte 2019 ab und wird bis etwa 2026 wieder aufgebaut.\n\nAuf Okinawa sagt man めんそーれ (Willkommen!) und にふぇーでーびる (Danke!).' },
});
export const OKINAWA = {
  id: 'p47', pref: 47, title: 'Okinawa – Inseln & N4-Finale', jp: '沖縄', subtitle: '〜てしまう, 〜ておく, 〜てみる, Keigo, Passiv, Kausativ', theme: 'beach',
  chapters: [
    C('p47c1', 'Strand & Meer', 'うみ', [
      L('p47c1l1', 'Oh nein …', `ひやけどめ|hiyakedome|Sonnencreme|日焼け止め
ひやけ|hiyake|Sonnenbrand, Bräune|日焼け
みずぎ|mizugi|Badeanzug|水着
すな|suna|Sand|砂
なくす|nakusu|verlieren|無くす`, [
        ['ひやけどめ|日焼け止め を わすれて|忘れて しまいました', 'Ich habe (blöderweise) die Sonnencreme vergessen.'],
        ['すな|砂 の なか|中 で かぎ|鍵 を なくして|無くして しまいました', 'Ich habe den Schlüssel im Sand verloren.'],
        ['ぜんぶ|全部 たべて|食べて しまいました', 'Ich habe alles aufgegessen.'],
      ], G.teshimau, { conj: 'わすれる なくす たべる のむ:teshimau' }),
      L('p47c1l2', 'Vorher & ausprobieren', `シュノーケル|shunōkeru|Schnorcheln
ダイビング|daibingu|Tauchen
さんご|sango|Koralle|珊瑚
しらべる|shiraberu|nachschlagen|調べる
ためす|tamesu|ausprobieren|試す`, [
        ['ダイビング を よやく|予約 して おきます', 'Ich reserviere das Tauchen schon mal.'],
        ['てんき|天気 を しらべて|調べて おきましょう', 'Lass uns vorher das Wetter nachschauen.'],
        ['シュノーケル を して みたい です', 'Ich möchte mal Schnorcheln ausprobieren.'],
      ], G.teoku, { conj: 'しらべる かう する:teoku' }),
      L('p47c1l3', 'Okinawa-Küche', `ゴーヤ|gōya|Bittergurke
チャンプルー|chanpurū|Champurū (Pfannengericht)
サーターアンダギー|sātā andagī|Okinawa-Krapfen
にがい|nigai|bitter|苦い
ながいき|nagaiki|langes Leben|長生き`, [
        ['ゴーヤ チャンプルー を たべて|食べて みました', 'Ich habe Gōya-Champurū probiert.'],
        ['すこし|少し にがい|苦い です が おいしい です', 'Etwas bitter, aber lecker.'],
        ['おきなわ|沖縄 の ひと|人 は ながいき|長生き です', 'Die Menschen auf Okinawa leben lange.'],
      ], null, { conj: 'たべる のむ きく:temiru' }),
      KL('p47c1k', 'Kanji: Film & Musik', '映画写音歌', `えいが|eiga|Film|映画
がか|gaka|Maler/in|画家
しゃしん|shashin|Foto|写真
おんがく|ongaku|Musik|音楽
うた|uta|Lied|歌`),
      T('p47c1t'),
    ]),
    C('p47c2', 'Im Resort-Hotel', 'けいご', [
      L('p47c2l1', 'Willkommen!', `いらっしゃいませ|irasshaimase|Willkommen! (im Laden)
めんそーれ|mensōre|Willkommen! (Okinawa)
ございます|gozaimasu|es gibt (sehr höflich)
しょうしょう|shōshō|einen Moment|少々
かしこまりました|kashikomarimashita|Sehr wohl (verstanden)`, [
        ['いらっしゃいませ なんめいさま|何名様 です か', 'Willkommen! Wie viele Personen?'],
        ['しょうしょう|少々 おまち|お待ち ください', 'Einen Moment bitte.'],
        ['かしこまりました', 'Sehr wohl.'],
      ], G.keigo),
      L('p47c2l2', 'Höflich über andere', `いらっしゃる|irassharu|kommen/gehen/sein (respektvoll)
めしあがる|meshiagaru|essen/trinken (respektvoll)|召し上がる
ごらん|goran|Ansehen (respektvoll)|ご覧
おっしゃる|ossharu|sagen (respektvoll)
せんせい|sensei|Lehrer/in|先生`, [
        ['せんせい|先生 は いらっしゃいます か', 'Ist der Lehrer da?'],
        ['どうぞ めしあがって|召し上がって ください', 'Bitte greifen Sie zu.'],
        ['こちら を ごらん|ご覧 ください', 'Bitte sehen Sie hierher.'],
      ]),
      L('p47c2l3', 'Bescheiden über mich', `もうす|mōsu|heißen, sagen (bescheiden)|申す
まいる|mairu|kommen/gehen (bescheiden)|参る
おる|oru|sein (bescheiden)|居る
うかがう|ukagau|fragen, besuchen (bescheiden)|伺う
いたす|itasu|tun (bescheiden)|致す`, [
        ['ミュラー と もうします|申します', 'Ich heiße Müller.'],
        ['ドイツ から まいりました|参りました', 'Ich komme aus Deutschland.'],
        ['ちょっと うかがいます|伺います が', 'Darf ich kurz etwas fragen?'],
      ], null, { conj: 'まつ よむ かく:masu' }),
      KL('p47c2k', 'Kanji: Kleidung & Amt', '紙服医員', `てがみ|tegami|Brief|手紙
ようふく|yōfuku|Kleidung (westlich)|洋服
いしゃ|isha|Arzt, Ärztin|医者
かいしゃいん|kaishain|Angestellte/r|会社員`),
      T('p47c2t'),
    ]),
    C('p47c3', 'Passiv & Kausativ', 'うけみ', [
      L('p47c3l1', 'Mir ist … passiert', `どろぼう|dorobō|Dieb|泥棒
とる|toru|nehmen, stehlen|取る
ふむ|fumu|treten (auf)|踏む
しかる|shikaru|schimpfen|叱る
ほめる|homeru|loben|褒める`, [
        ['どろぼう|泥棒 に さいふ|財布 を とられました|取られました', 'Mir wurde der Geldbeutel gestohlen.'],
        ['でんしゃ|電車 で あし|足 を ふまれました|踏まれました', 'In der Bahn ist mir jemand auf den Fuß getreten.'],
        ['せんせい|先生 に ほめられました|褒められました', 'Ich wurde vom Lehrer gelobt.'],
        ['あめ|雨 に ふられました|降られました', 'Ich bin in den Regen gekommen.'],
      ], G.passive, { conj: 'とる ふむ しかる ほめる いう:pass' }),
      L('p47c3l2', 'Jemanden … lassen', `やらせる|yaraseru|machen lassen
またせる|mataseru|warten lassen|待たせる
こども|kodomo|Kind|子供
やさい|yasai|Gemüse|野菜
おまたせ|omatase|Danke fürs Warten|お待たせ`, [
        ['おまたせ|お待たせ しました', 'Entschuldigung, dass Sie warten mussten.'],
        ['はは|母 は こども|子供 に やさい|野菜 を たべさせます|食べさせます', 'Die Mutter lässt das Kind Gemüse essen.'],
        ['わたし に やらせて ください', 'Lass mich das machen!'],
      ], G.causative, { conj: 'たべる まつ いく する のむ:caus' }),
      L('p47c3l3', 'Es ist schon vorbereitet', `かける|kakeru|aufhängen|掛ける
え|e|Bild|絵
はる|haru|kleben|貼る
ポスター|posutā|Poster
ならべる|naraberu|aufreihen|並べる`, [
        ['かべ|壁 に え|絵 が かけて|掛けて あります', 'An der Wand hängt ein Bild.'],
        ['テーブル に りょうり|料理 が ならべて|並べて あります', 'Auf dem Tisch ist das Essen angerichtet.'],
        ['まど|窓 が あけて|開けて あります', 'Das Fenster ist (absichtlich) geöffnet.'],
      ], G.tearu, { conj: 'かける ならべる はる:te' }),
      T('p47c3t'),
    ]),
    C('p47c4', 'N4-Abschlussprüfung', 'しけん', [
      { id: 'p47n4', type: 'exam', title: 'JLPT-N4-Probeprüfung', level: 'N4', notes: [G.n4] },
    ]),
  ],
};

export const N4_PREFS = [OSAKA, HYOGO, HIROSHIMA, OKAYAMA, FUKUOKA, NAGASAKI, KUMAMOTO, OITA, KAGOSHIMA, OKINAWA];

// ================= Kultur-Etappen N4 =================
const CL = (id, title, facts, quiz) => ({ id, type: 'culture', title, facts, quiz });
export const CULTURE3 = {
  27: CL('k27', 'Osaka entdecken', [
    { t: 'Küche der Nation', x: 'In der Edo-Zeit war Osaka das Handelszentrum Japans: Reis aus dem ganzen Land wurde hier gelagert und verkauft – daher der Name 天下の台所 („Küche der Nation“).\n\nAn der Reisbörse von Dōjima wurde ab 1730 offiziell mit Reis-Terminkontrakten gehandelt – sie gilt als einer der ersten Terminmärkte der Welt. Spannend für Wirtschaftsingenieure!', s: 'coin' },
    { t: 'Die Burg Osaka', x: 'Toyotomi Hideyoshi ließ die Burg ab 1583 bauen – damals die größte Burg Japans.\n\nDer heutige Hauptturm ist ein Nachbau von 1931 aus Stahlbeton, bezahlt durch Spenden der Bürger. Innen gibt es ein Museum – und einen Aufzug.', s: 'torii' },
    { t: 'Erfindung: Instant-Nudeln', x: 'Momofuku Andō erfand 1958 in Ikeda (Osaka) die ersten Instant-Nudeln „Chicken Ramen“. 1971 folgte die Cup Noodle.\n\nIm Museum in Ikeda kannst du deine eigene Cup Noodle gestalten.', s: 'flame' },
    { t: 'Dōtonbori', x: 'Am Kanal Dōtonbori leuchten die Reklamen – am berühmtesten der „Glico-Mann“, der mit erhobenen Armen über eine Ziellinie läuft (seit 1935).\n\nAls die Hanshin Tigers 1985 die Meisterschaft gewannen, sprangen Fans in den Kanal – und warfen eine Statue von Colonel Sanders hinein. Erst 2009 wurde sie wiedergefunden.', s: 'lantern' },
    { t: 'Kurios: Rolltreppe', x: 'In Tokio steht man auf der Rolltreppe links, in Osaka rechts!\n\nUnd Osaka war zweimal Gastgeber einer Weltausstellung: 1970 und 2025.', s: 'star' },
  ], [
    ['Warum nennt man Osaka „Küche der Nation“?', 'Es war das Handelszentrum für Reis und Waren', ['Dort steht Japans größte Restaurantkette', 'Der Kaiser kochte dort', 'Es hat die meisten Kochschulen'], 'In der Edo-Zeit liefen die Warenströme des Landes in Osaka zusammen.'],
    ['Was wurde 1958 in Osaka erfunden?', 'Instant-Nudeln', ['Sushi-Förderbänder', 'Der Walkman', 'Karaoke'], 'Momofuku Andō, „Chicken Ramen“. (Das Sushi-Förderband stammt übrigens AUCH aus Osaka – 1958!)'],
    ['Auf welcher Seite steht man in Osaka auf der Rolltreppe?', 'Rechts', ['Links', 'In der Mitte', 'Egal'], 'In Tokio links – in Osaka rechts.'],
    ['Woraus besteht der heutige Hauptturm der Burg Osaka?', 'Stahlbeton (Nachbau von 1931)', ['Original-Holz von 1583', 'Stein und Lehm', 'Glas und Stahl'], 'Bezahlt aus Bürgerspenden; innen ein Museum mit Aufzug.'],
    ['Was ist an der Reisbörse von Dōjima besonders?', 'Einer der ersten Terminmärkte der Welt', ['Die erste Bank Japans', 'Der erste Supermarkt', 'Die erste Münzprägung'], 'Ab 1730 wurde dort offiziell mit Reis-Terminkontrakten gehandelt.'],
  ]),
  28: CL('k28', 'Hyōgo entdecken', [
    { t: 'Der weiße Reiher', x: 'Die Burg Himeji heißt wegen ihrer strahlend weißen Mauern auch 白鷺城 (Shirasagi-jō, „Burg des weißen Reihers“).\n\nSie ist im Original erhalten – sie überstand Kriege, Brände und die Bombenangriffe 1945. Seit 1993 ist sie eines der ersten UNESCO-Welterbe Japans.', s: 'torii' },
    { t: 'Kobe – Hafen & Rind', x: 'Kobe öffnete 1868 seinen Hafen für Ausländer. Im Viertel Kitano stehen noch heute die Villen der damaligen Händler (異人館).\n\nKobe-Rind stammt von Tajima-Rindern aus Hyōgo – nur Fleisch, das strenge Regeln erfüllt, darf so heißen.', s: 'wave' },
    { t: 'Das Erdbeben 1995', x: 'Am 17. Januar 1995 um 5:46 Uhr erschütterte das Große Hanshin-Erdbeben (Stärke 7,3) Kobe. Über 6.400 Menschen starben, eine Stadtautobahn kippte auf über 600 m Länge um.\n\nDanach wurden in Japan die Bauvorschriften für Erdbebensicherheit deutlich verschärft.', s: 'heart' },
    { t: 'Ingenieurskunst: Akashi-Brücke', x: 'Die Akashi-Kaikyō-Brücke (1998) verbindet Kobe mit der Insel Awaji. Mit 1.991 m hatte sie 24 Jahre lang die größte Spannweite aller Hängebrücken der Welt.\n\nDurch Akashi läuft außerdem der Längengrad 135° Ost – nach ihm richtet sich die japanische Uhrzeit.', s: 'star' },
    { t: 'Onsen, Theater & Baseball', x: 'Arima gehört zu den ältesten Onsen Japans – mit goldbraunem 金泉 (Eisen) und klarem 銀泉.\n\nIn Takarazuka spielt seit 1914 eine Theatertruppe, in der Frauen alle Rollen spielen. Und im Kōshien-Stadion findet das landesweite Schul-Baseballturnier statt.', s: 'flame' },
  ], [
    ['Warum heißt die Burg Himeji „weißer Reiher“?', 'Wegen ihrer weißen Mauern', ['Weil dort Reiher nisten', 'Nach ihrem Erbauer', 'Weil sie auf einer Insel steht'], 'Die Burg ist im Original erhalten – eine echte Seltenheit.'],
    ['Wann war das Große Hanshin-Erdbeben?', '1995', ['1923', '2011', '1964'], '1923 war das Kantō-Erdbeben (Tokio), 2011 das Tōhoku-Erdbeben.'],
    ['Was verbindet die Akashi-Kaikyō-Brücke?', 'Kobe und die Insel Awaji', ['Honshū und Hokkaidō', 'Osaka und Kyoto', 'Kyūshū und Okinawa'], 'Spannweite 1.991 m – lange Weltrekord.'],
    ['Wonach richtet sich die japanische Uhrzeit?', 'Nach dem Längengrad 135° Ost bei Akashi', ['Nach dem Fuji', 'Nach dem Kaiserpalast in Tokio', 'Nach Greenwich'], 'JST = UTC+9 → 9 × 15° = 135°.'],
    ['Wer spielt in der Takarazuka-Revue die Männerrollen?', 'Frauen', ['Männer', 'Kinder', 'Puppen'], 'Beim klassischen Kabuki ist es genau umgekehrt: Dort spielen Männer alle Rollen.'],
  ]),
  34: CL('k34', 'Hiroshima entdecken', [
    { t: '6. August 1945', x: 'Um 8:15 Uhr fiel die erste Atombombe der Geschichte auf Hiroshima. Bis Ende 1945 starben schätzungsweise 140.000 Menschen.\n\nDie Ruine der Industrie-Ausstellungshalle blieb stehen – der 原爆ドーム (Atombombenkuppel) ist heute UNESCO-Welterbe und Mahnmal für den Frieden.', s: 'heart' },
    { t: 'Tausend Kraniche', x: 'Das Mädchen Sadako Sasaki erkrankte als Folge der Strahlung an Leukämie. Sie faltete Papierkraniche (折り鶴) – nach einer Legende geht ein Wunsch in Erfüllung, wenn man 1000 faltet. Sie starb 1955 mit 12 Jahren.\n\nBis heute schicken Schulkinder aus aller Welt Kraniche zum Kinder-Friedensdenkmal.', s: 'star' },
    { t: 'Das schwimmende Torii', x: 'Vor der Insel Miyajima steht das große Torii des Itsukushima-Schreins im Meer. Es ist nicht im Boden verankert – es steht durch sein eigenes Gewicht.\n\nMiyajima zählt zu den drei schönsten Landschaften Japans (日本三景). Auch hier laufen zahme Rehe herum.', s: 'torii' },
    { t: 'Von Kork zu Mazda', x: 'Mazda hat seinen Sitz bei Hiroshima. Gegründet wurde die Firma 1920 als „Tōyō Cork“ – sie stellte Kork her!\n\nMazda entwickelte den Wankel-Kreiskolbenmotor weiter. 1991 gewann der Mazda 787B als erstes japanisches Auto die 24 Stunden von Le Mans – bis heute als einziges mit Kreiskolbenmotor.', s: 'flame' },
    { t: 'Essen', x: 'Hiroshima-Okonomiyaki wird geschichtet statt gemischt – mit Nudeln mittendrin.\n\nMehr als die Hälfte der gezüchteten Austern Japans kommt aus Hiroshima. Und auf Miyajima gibt es もみじまんじゅう: Küchlein in Form eines Ahornblatts.', s: 'coin' },
  ], [
    ['Was ist der 原爆ドーム?', 'Die Ruine einer Ausstellungshalle, heute Mahnmal', ['Ein Planetarium', 'Ein Bahnhof', 'Ein Tempel'], 'Sie stand fast direkt unter der Explosion und blieb als Skelett stehen.'],
    ['Warum faltete Sadako Papierkraniche?', 'Wer 1000 faltet, dem soll ein Wunsch erfüllt werden', ['Als Schulaufgabe', 'Um sie zu verkaufen', 'Für ein Neujahrsfest'], 'Der Kranich ist heute ein weltweites Friedenssymbol.'],
    ['Wie hält das große Torii von Miyajima im Meer?', 'Durch sein eigenes Gewicht', ['Mit Betonfundament', 'Mit Stahlseilen', 'Es schwimmt wirklich'], 'Es ist einfach nur aufgestellt.'],
    ['Was stellte Mazda ursprünglich her?', 'Kork', ['Fahrräder', 'Nähmaschinen', 'Webstühle'], 'Webstühle waren der Anfang von Toyota (Aichi).'],
    ['Wie unterscheidet sich Hiroshima-Okonomiyaki?', 'Geschichtet, mit Nudeln', ['Mit Fisch statt Kohl', 'Es ist süß', 'Es wird roh gegessen'], 'Beim Osaka-Stil wird alles zusammengerührt.'],
  ]),
  33: CL('k33', 'Okayama entdecken', [
    { t: 'Momotarō', x: 'Ein alter Mann findet einen riesigen Pfirsich im Fluss – darin: ein Junge, Momotarō (桃太郎). Mit きびだんご (Hirseklößen) gewinnt er einen Hund, einen Affen und einen Fasan als Freunde und besiegt die Oni auf der Dämoneninsel.\n\nOkayama sieht sich als Heimat der Sage – am Bahnhof steht seine Statue.', s: 'tama' },
    { t: 'Kōraku-en & die Krähenburg', x: 'Der Kōraku-en (fertig um 1700) gehört zu den drei berühmtesten Gärten Japans (日本三名園) – zusammen mit Kenroku-en (Kanazawa) und Kairaku-en (Mito).\n\nGleich daneben steht die Burg Okayama. Wegen ihrer schwarzen Wände heißt sie 烏城 – „Krähenburg“.', s: 'tree' },
    { t: 'Jeans aus Kojima', x: 'In Kojima (Stadt Kurashiki) wurden 1965 die ersten Jeans Japans hergestellt. Die Textilstadt nähte vorher Tabi-Socken und Schuluniformen.\n\nHeute ist japanischer Denim weltweit berühmt – es gibt sogar eine „Jeans-Straße“.', s: 'star' },
    { t: 'Kurashiki', x: 'Im Altstadtviertel Bikan säumen weiße Speicherhäuser (蔵) und Weiden einen Kanal.\n\nDas Ōhara-Kunstmuseum (1930) war das erste Museum für westliche Kunst in Japan – mit Werken u. a. von El Greco und Monet.', s: 'lantern' },
    { t: 'Land der Sonne', x: 'Okayama nennt sich 晴れの国 – „Land des schönen Wetters“: Es hat besonders wenige Regentage.\n\nDas Klima ist perfekt für weiße Pfirsiche (白桃) und Muskat-Trauben.', s: 'fuji' },
  ], [
    ['Wo wurde Momotarō gefunden?', 'In einem Pfirsich', ['In einem Bambus', 'In einer Muschel', 'In einem Ei'], 'Das Mädchen aus dem Bambus ist die Prinzessin Kaguya.'],
    ['Womit gewinnt Momotarō seine Tierfreunde?', 'Mit Kibi-Dango', ['Mit Reisbällchen', 'Mit Gold', 'Mit Sake'], 'きびだんご sind bis heute das Souvenir aus Okayama.'],
    ['Was wurde 1965 in Kojima zum ersten Mal in Japan hergestellt?', 'Jeans', ['Turnschuhe', 'Radios', 'Kugelschreiber'], 'Vorher: Tabi-Socken und Schuluniformen.'],
    ['Warum heißt die Burg Okayama „Krähenburg“?', 'Wegen ihrer schwarzen Wände', ['Weil dort Krähen leben', 'Nach einem Fürsten namens Karasu', 'Weil sie auf einem Felsen steht'], 'Das Gegenstück ist die weiße „Reiher-Burg“ Himeji.'],
    ['Welcher Garten gehört NICHT zu den drei berühmtesten Gärten Japans?', 'Ryōan-ji (Kyoto)', ['Kōraku-en (Okayama)', 'Kenroku-en (Kanazawa)', 'Kairaku-en (Mito)'], 'Der Ryōan-ji ist berühmt für seinen Steingarten – zählt aber nicht zu den 三名園.'],
  ]),
  40: CL('k40', 'Fukuoka entdecken', [
    { t: 'Hakata-Ramen & Yatai', x: 'Hakata-Ramen: trübe Brühe aus Schweineknochen (とんこつ) und sehr dünne Nudeln. Noch Hunger? Bestell 替え玉 (kaedama) – eine Extraportion Nudeln für die Restbrühe.\n\nFukuoka hat die meisten Straßenstände (屋台) Japans – rund 100 Stück, vor allem am Fluss in Nakasu.', s: 'lantern' },
    { t: 'Gott des Lernens', x: 'Der Gelehrte Sugawara no Michizane wurde 901 aus Kyoto nach Dazaifu verbannt und starb dort.\n\nHeute wird er als 天神 (Tenjin), Gott des Lernens, verehrt. Vor Prüfungen pilgern Schüler und Studenten zum Dazaifu Tenman-gū. Der Legende nach flog sein Lieblings-Pflaumenbaum ihm von Kyoto hinterher.', s: 'torii' },
    { t: 'Das goldene Siegel', x: '1784 fand ein Bauer auf der Insel Shikanoshima ein goldenes Siegel mit der Inschrift 漢委奴国王.\n\nEs soll das Siegel sein, das ein chinesischer Kaiser im Jahr 57 einem König aus Japan schenkte – heute ein Nationalschatz.', s: 'coin' },
    { t: 'Göttlicher Wind', x: '1274 und 1281 versuchten die Mongolen, in der Bucht von Hakata zu landen. Beide Male zerstörten Stürme große Teile ihrer Flotte.\n\nDie Japaner nannten diese Stürme 神風 (kamikaze) – „göttlicher Wind“.', s: 'wave' },
    { t: 'Kurios', x: 'Der Flughafen Fukuoka liegt so zentral, dass man in 5 Minuten mit der U-Bahn am Bahnhof Hakata ist.\n\nDie Hafenstadt Busan in Korea ist nur rund 200 km entfernt – näher als Osaka! Und das scharfe 明太子 (Fischrogen) ist das typische Souvenir.', s: 'plane' },
  ], [
    ['Was ist 替え玉?', 'Eine Extraportion Nudeln', ['Ein Ei in der Suppe', 'Eine zweite Suppe', 'Die Rechnung'], 'Man bestellt es, wenn die Nudeln aufgegessen, die Brühe aber noch da ist.'],
    ['Wer wird im Dazaifu Tenman-gū verehrt?', 'Sugawara no Michizane, Gott des Lernens', ['Der erste Kaiser', 'Ein Samurai-General', 'Die Sonnengöttin'], 'Darum beten dort Schüler vor Prüfungen.'],
    ['Was bedeutet 神風 ursprünglich?', 'Göttlicher Wind (Stürme gegen die Mongolen)', ['Kalter Nordwind', 'Ein Tanz', 'Ein Schwertstil'], '1274 und 1281 retteten Stürme Japan vor der Invasion.'],
    ['Welche Stadt ist von Fukuoka aus näher?', 'Busan (Korea)', ['Osaka', 'Tokio', 'Sapporo'], 'Bis Busan sind es rund 200 km.'],
    ['Wie viele Yatai-Stände gibt es ungefähr in Fukuoka?', 'Rund 100', ['Rund 10', 'Rund 1.000', 'Keine mehr'], 'Die meisten in ganz Japan.'],
  ]),
  42: CL('k42', 'Nagasaki entdecken', [
    { t: 'Dejima', x: 'Während der Abschottung (1641–1859) durften Europäer nur auf Dejima handeln – einer künstlichen, fächerförmigen Insel im Hafen von Nagasaki. Nur die Niederländer waren zugelassen.\n\nÜber sie kam westliches Wissen nach Japan (蘭学, „Holland-Wissenschaft“): Medizin, Astronomie, Technik.', s: 'wave' },
    { t: 'Portugiesische Spuren', x: 'Schon ab dem 16. Jahrhundert kamen portugiesische Händler und Missionare. Von ihnen stammen die カステラ (Biskuitkuchen) und das Wort パン (pão = Brot).\n\nViele Christen mussten ihren Glauben später über 200 Jahre geheim halten (潜伏キリシタン). Ihre Stätten sind seit 2018 UNESCO-Welterbe.', s: 'torii' },
    { t: '9. August 1945', x: 'Um 11:02 Uhr fiel die zweite Atombombe auf Nagasaki. Bis Ende 1945 starben etwa 74.000 Menschen.\n\nIm Friedenspark zeigt die große Friedensstatue mit der rechten Hand nach oben (Gefahr der Atombombe) und mit der linken zur Seite (Frieden).', s: 'heart' },
    { t: 'Kriegsschiffinsel Gunkanjima', x: 'Auf der Insel Hashima (480 × 160 m) wurde unter dem Meer Kohle abgebaut. 1916 entstand hier das erste große Wohnhaus aus Stahlbeton in Japan.\n\nUm 1960 lebten über 5.000 Menschen auf der winzigen Insel – eine der höchsten Bevölkerungsdichten der Welt. 1974 wurde die Mine geschlossen, die Insel ist seither verlassen.', s: 'tower' },
    { t: 'Werft & Glover', x: 'Der Schotte Thomas Glover half beim Aufbau der modernen Industrie in Japan. Sein Haus (1863) ist das älteste erhaltene Holzhaus im westlichen Stil in Japan.\n\nDie Werft von Mitsubishi in Nagasaki (seit 1884) baute u. a. das Schlachtschiff Musashi. Sie gehört zum UNESCO-Welterbe „Industrielle Revolution der Meiji-Zeit“.', s: 'star' },
  ], [
    ['Welches europäische Land durfte während der Abschottung auf Dejima handeln?', 'Die Niederlande', ['Portugal', 'England', 'Spanien'], 'Die Portugiesen wurden 1639 ausgewiesen.'],
    ['Welches japanische Wort kommt aus dem Portugiesischen?', 'パン (Brot)', ['すし', 'テレビ', 'アルバイト'], 'テレビ kommt aus dem Englischen, アルバイト aus dem Deutschen (Arbeit)!'],
    ['Was war auf Gunkanjima?', 'Ein Kohlebergwerk mit Wohnblöcken', ['Ein Militärhafen', 'Ein Gefängnis', 'Ein Leuchtturm'], 'Den Spitznamen „Kriegsschiff“ hat sie von ihrer Silhouette.'],
    ['Woher kommt der Kuchen カステラ?', 'Von portugiesischen Händlern', ['Aus Frankreich', 'Aus China', 'Aus Deutschland'], 'Nagasaki-Kasutera ist bis heute ein beliebtes Souvenir.'],
    ['Wann fiel die Atombombe auf Nagasaki?', '9. August 1945', ['6. August 1945', '15. August 1945', '1. September 1945'], 'Am 6. August traf es Hiroshima, am 15. August kapitulierte Japan.'],
  ]),
  43: CL('k43', 'Kumamoto entdecken', [
    { t: 'Die Burg Kumamoto', x: 'Der Feldherr Katō Kiyomasa ließ die Burg bis 1607 bauen. Ihre Mauern sind unten flach und werden oben immer steiler – fast senkrecht. So konnte kein Angreifer hinaufklettern (武者返し).\n\n1877 hielt die Burg der Belagerung durch Saigō Takamoris Armee stand.', s: 'torii' },
    { t: 'Erdbeben 2016', x: 'Im April 2016 beschädigten zwei starke Erdbeben die Burg schwer. Ein Eckturm stand danach nur noch auf einer einzigen Steinreihe – das Bild ging um die Welt.\n\nDer Hauptturm ist seit 2021 wieder offen. Die gesamte Reparatur soll bis etwa 2052 dauern.', s: 'heart' },
    { t: 'Kumamon', x: 'くまモン, der schwarze Bär mit roten Wangen, wurde 2010 für die Eröffnung des Kyūshū-Shinkansen erfunden.\n\nOffiziell ist er Angestellter der Präfektur – als „Verkaufsleiter und Glücksbeauftragter“. Er bringt Kumamoto jedes Jahr Milliarden Yen an Umsatz.', s: 'tama' },
    { t: 'Vulkan Aso', x: 'Der Aso hat eine der größten Calderas der Welt – etwa 25 km × 18 km. Darin liegen Städte, Felder und Bahnlinien, rund 50.000 Menschen leben im Krater!\n\nDer Nakadake im Zentrum ist bis heute aktiv.', s: 'fuji' },
    { t: 'Wasser & Musashi', x: 'Kumamoto-Stadt bezieht ihr Trinkwasser fast vollständig aus Grundwasser – für rund 740.000 Menschen.\n\nIn seinen letzten Lebensjahren schrieb der Schwertkämpfer Miyamoto Musashi in einer Höhle bei Kumamoto das „Buch der fünf Ringe“ (五輪書).', s: 'sword' },
  ], [
    ['Wer ist くまモン?', 'Das Bären-Maskottchen der Präfektur', ['Ein Samurai', 'Ein Berggott', 'Ein Anime-Held'], 'Erfunden 2010 für den Kyūshū-Shinkansen.'],
    ['Was ist besonders an der Caldera des Aso?', 'Darin leben rund 50.000 Menschen', ['Sie ist mit Meerwasser gefüllt', 'Sie ist ganz aus Eis', 'Sie liegt unter dem Meer'], 'Eine der größten Calderas der Welt.'],
    ['Wann wurde die Burg Kumamoto durch Erdbeben schwer beschädigt?', '2016', ['1995', '2011', '1923'], 'Die Reparatur dauert voraussichtlich bis etwa 2052.'],
    ['Woher kommt das Trinkwasser von Kumamoto-Stadt?', 'Fast komplett aus Grundwasser', ['Aus dem Meer (entsalzt)', 'Aus Regentonnen', 'Aus dem Vulkansee'], 'Eine der größten Grundwasser-Städte der Welt.'],
    ['Was schrieb Miyamoto Musashi in Kumamoto?', 'Das Buch der fünf Ringe', ['Die Geschichte vom Prinzen Genji', 'Ein Kochbuch', 'Die erste Landkarte Japans'], 'Die Genji-Geschichte schrieb die Hofdame Murasaki Shikibu um das Jahr 1000.'],
  ]),
  44: CL('k44', 'Ōita entdecken', [
    { t: 'Onsen-Präfektur Nr. 1', x: 'Ōita hat die meisten heißen Quellen Japans – über 5.000 Quellen und die größte Menge an Thermalwasser. Die Präfektur nennt sich selbst おんせん県 („Onsen-Präfektur“).\n\nAllein in Beppu steigt aus über 2.000 Quellen Dampf auf.', s: 'flame' },
    { t: 'Die Höllen von Beppu', x: 'Die 地獄 (jigoku, „Höllen“) sind heiße Quellen, in denen man nicht baden kann – zum Anschauen: der kobaltblaue Meeres-Höllenteich, der rote Blut-Teich und ein Geysir, der alle 30–40 Minuten ausbricht.\n\nMit dem Dampf wird gekocht: 地獄蒸し – Gemüse, Eier und Fisch aus dem Dampfkorb.', s: 'wave' },
    { t: 'Yufuin', x: 'Das Onsen-Dorf Yufuin liegt am Fuß des Berges Yufu. Auf dem See Kinrin-ko steigt an kalten Morgen Nebel auf, weil warmes Quellwasser in den See fließt.\n\nYufuin gilt als eines der beliebtesten Onsen-Ziele Japans.', s: 'fuji' },
    { t: 'Hachiman', x: 'Der Usa-Schrein ist der Hauptschrein von rund 44.000 Hachiman-Schreinen in Japan. Hachiman ist der Gott des Krieges und Beschützer des Landes.\n\nIm Kunisaki-Gebiet stehen uralte Buddha-Figuren, direkt aus dem Fels gehauen.', s: 'torii' },
    { t: 'Essen', x: 'Ōita ist eine Hochburg für からあげ (frittiertes Hähnchen) und とり天 (Hähnchen-Tempura).\n\nDie Zitrusfrucht かぼす kommt fast nur aus Ōita – man träufelt sie auf Fisch, Suppe und sogar ins Bier.', s: 'coin' },
  ], [
    ['Wofür ist Ōita Japans Nummer 1?', 'Heiße Quellen', ['Reisanbau', 'Autoproduktion', 'Fischfang'], 'Über 5.000 Quellen – Japans „Onsen-Präfektur“.'],
    ['Was sind die „Höllen“ von Beppu?', 'Heiße Quellen zum Anschauen', ['Gefängnisse', 'Achterbahnen', 'Vulkankrater auf dem Mond'], 'Zum Baden sind sie zu heiß.'],
    ['Was ist 地獄蒸し?', 'Im Quell-Dampf gegartes Essen', ['Ein Dampfbad', 'Ein Volkstanz', 'Ein scharfer Schnaps'], 'Gemüse, Eier und Meeresfrüchte aus dem Dampfkorb.'],
    ['Was ist かぼす?', 'Eine Zitrusfrucht', ['Ein Kürbis', 'Ein Fisch', 'Ein Pilz'], 'Fast die gesamte Ernte Japans kommt aus Ōita.'],
  ]),
  46: CL('k46', 'Kagoshima entdecken', [
    { t: 'Sakurajima', x: 'Der Vulkan Sakurajima liegt mitten in der Bucht, gegenüber der Stadt – und bricht sehr oft aus. Die Asche regnet dann auf die Stadt; die Bewohner sammeln sie in gelben Spezialsäcken.\n\n1914 floss so viel Lava, dass die Insel seitdem mit dem Festland verbunden ist.', s: 'fuji' },
    { t: 'Der letzte Samurai', x: 'Saigō Takamori aus Satsuma (heute Kagoshima) half 1868, das Shogunat zu stürzen. Später wandte er sich gegen die neue Regierung: 1877 führte er den Satsuma-Aufstand – den letzten großen Samurai-Aufstand. Er starb am Shiroyama-Hügel.\n\nSeine Statue im Ueno-Park (Tokio) zeigt ihn mit seinem Hund.', s: 'sword' },
    { t: 'Yakushima', x: 'Auf der Insel Yakushima wachsen uralte Zedern (屋久杉). Der Jōmon-Sugi ist mehrere tausend Jahre alt.\n\nEs regnet dort so viel, dass eine Schriftstellerin schrieb: „Es regnet 35 Tage im Monat.“ Seit 1993 UNESCO-Welterbe; der moosige Wald gilt als Vorbild für „Prinzessin Mononoke“.', s: 'tree' },
    { t: 'Gewehre & Raketen', x: '1543 brachten Portugiesen die ersten Feuerwaffen auf die Insel Tanegashima – Gewehre hießen in Japan danach einfach „Tanegashima“.\n\nHeute startet genau dort Japan ins All: Das Tanegashima Space Center der JAXA ist der größte Raketenstartplatz des Landes (H-IIA, H3).', s: 'plane' },
    { t: 'Süßkartoffeln', x: 'Die Süßkartoffel heißt in Japan さつまいも – „Satsuma-Kartoffel“. Kagoshima ist der größte Erzeuger.\n\nDaraus wird auch 焼酎 (Shōchū, Branntwein) gebrannt. Und: Kagoshima ist berühmt für schwarzes Schweinefleisch (黒豚).', s: 'coin' },
  ], [
    ['Was passierte 1914 am Sakurajima?', 'Lava verband die Insel mit dem Festland', ['Die Insel versank', 'Der Vulkan erlosch', 'Eine Brücke wurde gebaut'], 'Der Ausbruch von 1914 war einer der größten des 20. Jahrhunderts in Japan.'],
    ['Wer war Saigō Takamori?', 'Anführer des letzten großen Samurai-Aufstands', ['Der erste Premierminister', 'Ein berühmter Koch', 'Ein Zen-Mönch'], 'Satsuma-Aufstand 1877.'],
    ['Was startet heute auf Tanegashima?', 'Raketen', ['Kreuzfahrtschiffe', 'Heißluftballons', 'Formel-1-Rennen'], 'Das Tanegashima Space Center der JAXA.'],
    ['Wie heißt die Süßkartoffel auf Japanisch?', 'さつまいも', ['じゃがいも', 'さといも', 'やまいも'], 'じゃがいも ist die normale Kartoffel – von „Jakarta“!'],
    ['Wofür ist Yakushima berühmt?', 'Uralte Zedern und viel Regen', ['Schneeaffen', 'Rote Torii im Meer', 'Wüstendünen'], 'Die Sanddünen Japans liegen übrigens in Tottori.'],
  ]),
  47: CL('k47', 'Okinawa entdecken', [
    { t: 'Das Königreich Ryūkyū', x: 'Okinawa war von 1429 bis 1879 ein eigenes Königreich mit eigener Sprache, Kultur und regem Handel mit China und Südostasien. Hauptstadt war Shuri.\n\nDie rote Burg Shuri brannte 2019 ab und wird seit 2022 wieder aufgebaut.', s: 'torii' },
    { t: 'Nach dem Krieg', x: '1945 tobte hier die Schlacht um Okinawa. Danach verwalteten die USA die Inseln bis 1972 – ab 1958 bezahlte man sogar mit US-Dollar.\n\nBis zum 30. Juli 1978 herrschte Rechtsverkehr! An einem einzigen Morgen wurde ganz Okinawa auf Linksverkehr umgestellt („730“ nana-san-maru).', s: 'star' },
    { t: 'Shīsā & Sanshin', x: 'Auf Dächern und an Toren wachen シーサー – Löwenhund-Figuren, meist als Paar: einer mit offenem Maul (fängt das Glück), einer mit geschlossenem (hält es fest).\n\nDas Instrument 三線 (sanshin) ist mit Schlangenhaut bespannt. Auch Karate stammt aus Okinawa.', s: 'lantern' },
    { t: 'Inselsprache', x: 'Auf Okinawa hörst du Wörter der Uchinā-Sprache:\n\nめんそーれ = Willkommen\nはいさい = Hallo\nなんくるないさ = Wird schon gut gehen\nちゅら = schön (美ら海 = schönes Meer)', s: 'wave' },
    { t: 'Langes Leben', x: 'Okinawa war jahrzehntelang für die vielen Hundertjährigen bekannt. Zur Ernährung gehören viel Gemüse, Tofu und ゴーヤー (Bittergurke) – z. B. als ゴーヤーチャンプルー.\n\nIm Churaumi-Aquarium schwimmen Walhaie hinter einer der größten Acrylglasscheiben der Welt (8,2 × 22,5 m, 60 cm dick).', s: 'heart' },
  ], [
    ['Was war Okinawa bis 1879?', 'Ein eigenes Königreich (Ryūkyū)', ['Eine chinesische Provinz', 'Unbewohnt', 'Eine portugiesische Kolonie'], 'Mit eigener Sprache und Kultur.'],
    ['Was änderte sich in Okinawa am 30. Juli 1978?', 'Umstellung von Rechts- auf Linksverkehr', ['Einführung des Yen', 'Eröffnung des Flughafens', 'Erster Schnee'], 'Den Yen gibt es dort seit der Rückgabe 1972.'],
    ['Was bedeutet めんそーれ?', 'Willkommen', ['Auf Wiedersehen', 'Danke', 'Prost'], 'Du hörst es am Flughafen von Naha.'],
    ['Warum hat ein Shīsā-Paar ein offenes und ein geschlossenes Maul?', 'Glück einfangen und festhalten', ['Ein Mann, eine Frau', 'Tag und Nacht', 'Sommer und Winter'], 'Eine verbreitete Deutung – sie schützen vor bösen Geistern.'],
    ['Welche Kampfkunst stammt aus Okinawa?', 'Karate', ['Judo', 'Sumo', 'Kendo'], '空手 = „leere Hand“.'],
  ]),
};
