// Dojo-Daten: N5- und N4-Kanji (Bedeutung, On-/Kun-Lesung) und Extra-Wörter je Schrift.
// Kanji-Zeile: 'Kanji|Bedeutung|On (Katakana, ・-getrennt)|Kun (Hiragana, Punkt = Okurigana-Grenze)'
const K = {
  'Zahlen & Geld': `一|eins|イチ・イツ|ひと・ひと.つ
二|zwei|ニ|ふた・ふた.つ
三|drei|サン|み・みっ.つ
四|vier|シ|よ・よん・よっ.つ
五|fünf|ゴ|いつ.つ
六|sechs|ロク|むっ.つ
七|sieben|シチ|なな・なな.つ
八|acht|ハチ|やっ.つ
九|neun|キュウ・ク|ここの.つ
十|zehn|ジュウ|とお
百|hundert|ヒャク|
千|tausend|セン|ち
万|zehntausend|マン・バン|
円|Yen; Kreis|エン|まる.い`,
  'Zeit': `日|Tag; Sonne|ニチ・ジツ|ひ・か
月|Monat; Mond|ゲツ・ガツ|つき
火|Feuer|カ|ひ
水|Wasser|スイ|みず
木|Baum; Holz|モク・ボク|き
金|Gold; Geld|キン|かね
土|Erde; Boden|ド・ト|つち
年|Jahr|ネン|とし
時|Zeit; Uhr|ジ|とき
分|Minute; teilen|フン・ブン|わ.かる
半|Hälfte|ハン|なか.ば
今|jetzt|コン|いま
午|Mittag|ゴ|
前|vor; vorne|ゼン|まえ
後|nach; hinten|ゴ・コウ|あと・うし.ろ
毎|jeder, jede|マイ|
週|Woche|シュウ|
何|was|カ|なに・なん`,
  'Richtung & Orte': `上|oben|ジョウ|うえ・あ.がる
下|unten|カ・ゲ|した・さ.がる
左|links|サ|ひだり
右|rechts|ウ・ユウ|みぎ
中|Mitte; innen|チュウ|なか
外|außen|ガイ|そと
東|Osten|トウ|ひがし
西|Westen|セイ・サイ|にし
南|Süden|ナン|みなみ
北|Norden|ホク|きた
国|Land|コク|くに
店|Laden|テン|みせ
駅|Bahnhof|エキ|
道|Weg|ドウ|みち
社|Firma; Schrein|シャ|やしろ
校|Schule|コウ|`,
  'Menschen & Körper': `人|Mensch|ジン・ニン|ひと
男|Mann|ダン・ナン|おとこ
女|Frau|ジョ|おんな
子|Kind|シ|こ
父|Vater|フ|ちち
母|Mutter|ボ|はは
友|Freund|ユウ|とも
名|Name|メイ・ミョウ|な
目|Auge|モク|め
耳|Ohr|ジ|みみ
口|Mund; Öffnung|コウ|くち
手|Hand|シュ|て
足|Fuß; Bein|ソク|あし
先|vorher; Spitze|セン|さき
生|Leben; geboren|セイ|い.きる・う.まれる`,
  'Natur': `山|Berg|サン|やま
川|Fluss|セン|かわ
天|Himmel (Wetter)|テン|あま
気|Geist; Stimmung|キ・ケ|
雨|Regen|ウ|あめ
花|Blume|カ|はな
空|Himmel; leer|クウ|そら`,
  'Lernen & Sprache': `学|lernen|ガク|まな.ぶ
本|Buch; Ursprung|ホン|もと
語|Sprache; Wort|ゴ|かた.る
話|sprechen|ワ|はな.す・はなし
読|lesen|ドク|よ.む
書|schreiben|ショ|か.く
聞|hören; fragen|ブン|き.く
見|sehen|ケン|み.る
言|sagen|ゲン・ゴン|い.う`,
  'Tun': `食|essen|ショク|た.べる
飲|trinken|イン|の.む
行|gehen|コウ・ギョウ|い.く・おこな.う
来|kommen|ライ|く.る
出|hinausgehen|シュツ|で.る・だ.す
入|hineingehen|ニュウ|はい.る・い.れる
休|ausruhen|キュウ|やす.む
買|kaufen|バイ|か.う
立|stehen|リツ|た.つ
会|treffen|カイ|あ.う`,
  'Eigenschaften & Dinge': `大|groß|ダイ・タイ|おお.きい
小|klein|ショウ|ちい.さい・こ
長|lang|チョウ|なが.い
高|hoch; teuer|コウ|たか.い
安|billig; ruhig|アン|やす.い
新|neu|シン|あたら.しい
古|alt|コ|ふる.い
白|weiß|ハク|しろ・しろ.い
電|Elektrizität|デン|
車|Auto; Wagen|シャ|くるま`,
  'N4 · Familie & Leute': `家|Haus; Familie|カ・ケ|いえ・うち
族|Stamm; Familie|ゾク|
親|Eltern; vertraut|シン|おや・した.しい
兄|älterer Bruder|ケイ・キョウ|あに
弟|jüngerer Bruder|ダイ・テイ|おとうと
姉|ältere Schwester|シ|あね
妹|jüngere Schwester|マイ|いもうと
私|ich; privat|シ|わたし
自|selbst|ジ・シ|みずか.ら
者|Person (…-er)|シャ|もの
員|Mitglied; Angestellter|イン|
主|Herr; Haupt-|シュ|ぬし・おも
医|Medizin; Arzt|イ|`,
  'N4 · Zeit & Jahreszeiten': `春|Frühling|シュン|はる
夏|Sommer|カ|なつ
秋|Herbst|シュウ|あき
冬|Winter|トウ|ふゆ
朝|Morgen|チョウ|あさ
昼|Mittag; Tag|チュウ|ひる
夕|Abend|セキ|ゆう
夜|Nacht|ヤ|よる・よ
早|früh; schnell|ソウ|はや.い
曜|Wochentag|ヨウ|
代|Zeitalter; Gebühr; Ersatz|ダイ・タイ|か.わる
世|Welt; Generation|セ・セイ|よ
界|Welt; Grenze|カイ|`,
  'N4 · Orte & Gebäude': `地|Erde; Ort|チ・ジ|
場|Platz; Ort|ジョウ|ば
町|Stadt (klein)|チョウ|まち
市|Stadt; Markt|シ|いち
県|Präfektur|ケン|
京|Hauptstadt|キョウ・ケイ|
田|Reisfeld|デン|た
野|Feld; Wildnis|ヤ|の
海|Meer|カイ|うみ
院|Institut; Tempel|イン|
館|Gebäude; Halle|カン|
堂|Halle|ドウ|
屋|Laden; Dach|オク|や
室|Raum, Zimmer|シツ|
台|Sockel; Zählwort Maschinen|ダイ・タイ|
図|Plan; Zeichnung|ズ・ト|はか.る
公|öffentlich|コウ|おおやけ
建|bauen|ケン|た.てる`,
  'N4 · Bewegung & Reise': `動|bewegen|ドウ|うご.く
運|tragen; Glück|ウン|はこ.ぶ
転|rollen; drehen|テン|ころ.ぶ
走|rennen|ソウ|はし.る
歩|gehen (zu Fuß)|ホ|ある.く
起|aufstehen|キ|お.きる
着|ankommen; anziehen|チャク|き.る・つ.く
帰|zurückkehren|キ|かえ.る
送|schicken|ソウ|おく.る
止|anhalten|シ|と.まる・と.める
急|eilig; plötzlich|キュウ|いそ.ぐ
通|durchgehen; pendeln|ツウ|とお.る・かよ.う
去|vergehen; verlassen|キョ・コ|さ.る
待|warten|タイ|ま.つ
旅|Reise|リョ|たび`,
  'N4 · Denken & Lernen': `思|denken|シ|おも.う
考|überlegen|コウ|かんが.える
知|wissen|チ|し.る
使|benutzen|シ|つか.う
作|machen|サク・サ|つく.る
持|halten; haben|ジ|も.つ
開|öffnen|カイ|あ.く・あ.ける・ひら.く
始|anfangen|シ|はじ.まる・はじ.める
終|enden|シュウ|お.わる
集|sammeln|シュウ|あつ.まる・あつ.める
習|lernen (bei jdm.)|シュウ|なら.う
教|lehren|キョウ|おし.える
勉|sich anstrengen|ベン|
研|schleifen; forschen|ケン|
究|erforschen|キュウ|
試|versuchen|シ|ため.す
験|Prüfung; Wirkung|ケン|
答|Antwort|トウ|こた.える
問|Frage; Problem|モン|と.う
題|Thema; Titel|ダイ|
質|Qualität; Frage|シツ|
説|erklären|セツ|と.く
用|benutzen; Angelegenheit|ヨウ|もち.いる
注|gießen; Achtung|チュウ|そそ.ぐ`,
  'N4 · Arbeit & Handel': `仕|dienen|シ|つか.える
事|Sache; Angelegenheit|ジ|こと
業|Geschäft; Branche|ギョウ|
工|Handwerk; Bau|コウ・ク|
品|Ware; Qualität|ヒン|しな
物|Ding|ブツ・モツ|もの
売|verkaufen|バイ|う.る
料|Gebühr; Material|リョウ|
計|messen; planen|ケイ|はか.る
銀|Silber|ギン|
借|leihen (sich)|シャク|か.りる
貸|verleihen|タイ|か.す
発|aufbrechen; ausstoßen|ハツ|
特|besonders|トク|`,
  'N4 · Essen & Natur': `飯|Mahlzeit; Reis|ハン|めし
肉|Fleisch|ニク|
魚|Fisch|ギョ|さかな・うお
牛|Rind|ギュウ|うし
鳥|Vogel|チョウ|とり
犬|Hund|ケン|いぬ
茶|Tee|チャ・サ|
味|Geschmack|ミ|あじ
風|Wind; Stil|フウ・フ|かぜ
洋|Ozean; westlich|ヨウ|
光|Licht|コウ|ひか.る・ひかり`,
  'N4 · Farben & Eigenschaften': `赤|rot|セキ|あか・あか.い
青|blau|セイ|あお・あお.い
黒|schwarz|コク|くろ・くろ.い
色|Farbe|ショク・シキ|いろ
強|stark|キョウ|つよ.い
重|schwer; wichtig|ジュウ|おも.い
軽|leicht (Gewicht)|ケイ|かる.い
多|viel|タ|おお.い
少|wenig|ショウ|すく.ない・すこ.し
近|nah|キン|ちか.い
広|weit; breit|コウ|ひろ.い
低|niedrig|テイ|ひく.い
明|hell|メイ|あか.るい
暗|dunkel|アン|くら.い
暑|heiß (Wetter)|ショ|あつ.い
寒|kalt (Wetter)|カン|さむ.い
真|wahr; Mitte|シン|ま
正|richtig|セイ・ショウ|ただ.しい
悪|schlecht|アク|わる.い
楽|Freude; Musik|ガク・ラク|たの.しい
無|nichts; ohne|ム・ブ|な.い
有|haben; existieren|ユウ|あ.る
不|un-, nicht|フ・ブ|
同|gleich|ドウ|おな.じ
別|getrennt; anders|ベツ|わか.れる`,
  'N4 · Kultur & Medien': `文|Satz; Schrift|ブン・モン|ふみ
字|Schriftzeichen|ジ|
漢|China (Han)|カン|
英|England; Englisch|エイ|
映|spiegeln; projizieren|エイ|うつ.る
画|Bild; Strich|ガ・カク|
写|abbilden; kopieren|シャ|うつ.す
音|Ton; Klang|オン|おと
歌|Lied; singen|カ|うた・うた.う
紙|Papier|シ|かみ
服|Kleidung|フク|`,
  'N4 · Körper & Geist': `体|Körper|タイ|からだ
心|Herz; Geist|シン|こころ
力|Kraft|リョク・リキ|ちから
病|Krankheit|ビョウ|やまい
死|Tod; sterben|シ|し.ぬ
頭|Kopf|トウ・ズ|あたま
顔|Gesicht|ガン|かお
声|Stimme|セイ|こえ
意|Sinn; Absicht|イ|
元|Ursprung|ゲン・ガン|もと
理|Vernunft; Logik|リ|
度|Grad; Mal|ド|たび
以|ab; mit (…)|イ|
方|Richtung; Art; Person|ホウ|かた
切|schneiden|セツ|き.る`,
};

export const KANJI_GROUPS = Object.keys(K);
export const KANJI = {}; // '日' -> { k, de, on:[], kun:[], group }
for (const [group, txt] of Object.entries(K)) for (const line of txt.split('\n')) {
  const [k, de, on, kun] = line.split('|');
  KANJI[k] = { k, de, on: on ? on.split('・') : [], kun: kun ? kun.split('・') : [], group };
}
export const kunPlain = r => r.replace('.', '');                       // た.べる → たべる
export const kunShow = r => r.includes('.') ? r.replace(/\.(.*)$/, '($1)') : r; // た.べる → た(べる)

// Extra-Wörter (zusätzlich zu den Kurs-Wörtern): [Kana, Romaji, Deutsch, Kanji?]
const H = `ありがとう|arigatō|danke
すみません|sumimasen|Entschuldigung
おはよう|ohayō|guten Morgen
いただきます|itadakimasu|guten Appetit
ごちそうさま|gochisōsama|danke fürs Essen
はい|hai|ja
いいえ|iie|nein
これ|kore|das hier
それ|sore|das da
あれ|are|das dort
どこ|doko|wo
だれ|dare|wer
いつ|itsu|wann
もちろん|mochiron|natürlich
たくさん|takusan|viel
ちょっと|chotto|ein bisschen
とても|totemo|sehr
まだ|mada|noch (nicht)
ゆっくり|yukkuri|langsam
きれい|kirei|schön; sauber
おいしい|oishii|lecker
かわいい|kawaii|süß, niedlich
たのしい|tanoshii|macht Spaß
むずかしい|muzukashii|schwierig
やさしい|yasashii|leicht; nett
すし|sushi|Sushi
おにぎり|onigiri|Reisbällchen
さかな|sakana|Fisch
ねこ|neko|Katze
いぬ|inu|Hund
とり|tori|Vogel
さくら|sakura|Kirschblüte
うみ|umi|Meer
ひこうき|hikōki|Flugzeug
おちゃ|ocha|grüner Tee
ごはん|gohan|Reis; Mahlzeit
みそしる|misoshiru|Misosuppe
おまつり|omatsuri|Fest
ゆかた|yukata|Sommer-Kimono
おんせん|onsen|heiße Quelle
じんじゃ|jinja|Schrein
おてら|otera|Tempel
にんじゃ|ninja|Ninja
さむらい|samurai|Samurai
つくえ|tsukue|Schreibtisch
いす|isu|Stuhl
かばん|kaban|Tasche
くつ|kutsu|Schuhe
めがね|megane|Brille
かさ|kasa|Regenschirm
りんご|ringo|Apfel
みかん|mikan|Mandarine
たまご|tamago|Ei
へや|heya|Zimmer
しごと|shigoto|Arbeit
べんきょう|benkyō|Lernen`;
const KT = `コーヒー|kōhī|Kaffee
テレビ|terebi|Fernseher
パン|pan|Brot
カメラ|kamera|Kamera
ホテル|hoteru|Hotel
タクシー|takushī|Taxi
バス|basu|Bus
トイレ|toire|Toilette
レストラン|resutoran|Restaurant
メニュー|menyū|Speisekarte
ビール|bīru|Bier
ジュース|jūsu|Saft
ケーキ|kēki|Kuchen
アイス|aisu|Eis
チョコレート|chokorēto|Schokolade
ラーメン|rāmen|Ramen
カレー|karē|Curry
サラダ|sarada|Salat
トマト|tomato|Tomate
バナナ|banana|Banane
ピザ|piza|Pizza
ハンバーガー|hanbāgā|Hamburger
コンビニ|konbini|24-Stunden-Laden
デパート|depāto|Kaufhaus
スーパー|sūpā|Supermarkt
エレベーター|erebētā|Aufzug
エスカレーター|esukarētā|Rolltreppe
ドア|doa|Tür
ベッド|beddo|Bett
シャワー|shawā|Dusche
パソコン|pasokon|Computer
スマホ|sumaho|Smartphone
ゲーム|gēmu|Videospiel
アニメ|anime|Anime
マンガ|manga|Manga
ノート|nōto|Heft
ペン|pen|Stift
テスト|tesuto|Test
クラス|kurasu|Klasse
アルバイト|arubaito|Nebenjob
ニュース|nyūsu|Nachrichten
ドイツ|doitsu|Deutschland
アメリカ|amerika|Amerika
ヨーロッパ|yōroppa|Europa
サッカー|sakkā|Fußball
テニス|tenisu|Tennis
ギター|gitā|Gitarre
ピアノ|piano|Klavier
カラオケ|karaoke|Karaoke
チケット|chiketto|Ticket
パスポート|pasupōto|Reisepass
スーツケース|sūtsukēsu|Koffer
タオル|taoru|Handtuch
シャツ|shatsu|Hemd
ズボン|zubon|Hose
コップ|koppu|Becher, Glas
フォーク|fōku|Gabel
ナイフ|naifu|Messer
スプーン|supūn|Löffel
ワイン|wain|Wein
ミルク|miruku|Milch
エンジン|enjin|Motor
ロボット|robotto|Roboter
メートル|mētoru|Meter
キロ|kiro|Kilo
センチ|senchi|Zentimeter`;
const KJ = `ひとつ|hitotsu|eins (Stück)|一つ
ふたつ|futatsu|zwei (Stück)|二つ
みっつ|mittsu|drei (Stück)|三つ
よっつ|yottsu|vier (Stück)|四つ
いつつ|itsutsu|fünf (Stück)|五つ
むっつ|muttsu|sechs (Stück)|六つ
ななつ|nanatsu|sieben (Stück)|七つ
やっつ|yattsu|acht (Stück)|八つ
ここのつ|kokonotsu|neun (Stück)|九つ
じゅうがつ|jūgatsu|Oktober|十月
ひゃくえん|hyakuen|100 Yen|百円
せんえん|sen'en|1000 Yen|千円
いちまんえん|ichiman'en|10.000 Yen|一万円
にほん|nihon|Japan|日本
まいにち|mainichi|jeden Tag|毎日
きょう|kyō|heute|今日
げつようび|getsuyōbi|Montag|月曜日
かようび|kayōbi|Dienstag|火曜日
すいようび|suiyōbi|Mittwoch|水曜日
もくようび|mokuyōbi|Donnerstag|木曜日
きんようび|kin'yōbi|Freitag|金曜日
どようび|doyōbi|Samstag|土曜日
にちようび|nichiyōbi|Sonntag|日曜日
いちがつ|ichigatsu|Januar|一月
しがつ|shigatsu|April|四月
くがつ|kugatsu|September|九月
ことし|kotoshi|dieses Jahr|今年
じかん|jikan|Zeit; Stunden|時間
はんぶん|hanbun|Hälfte|半分
いま|ima|jetzt|今
ごぜん|gozen|vormittags|午前
ごご|gogo|nachmittags|午後
なまえ|namae|Name|名前
まいしゅう|maishū|jede Woche|毎週
らいしゅう|raishū|nächste Woche|来週
せんしゅう|senshū|letzte Woche|先週
せんげつ|sengetsu|letzten Monat|先月
せんせい|sensei|Lehrer(in)|先生
がくせい|gakusei|Student(in)|学生
がっこう|gakkō|Schule|学校
だいがく|daigaku|Universität|大学
うえ|ue|oben|上
した|shita|unten|下
ひだり|hidari|links|左
みぎ|migi|rechts|右
なか|naka|innen; Mitte|中
そと|soto|draußen|外
がいこく|gaikoku|Ausland|外国
がいこくじん|gaikokujin|Ausländer(in)|外国人
ひがしぐち|higashiguchi|Ostausgang|東口
にしぐち|nishiguchi|Westausgang|西口
みなみぐち|minamiguchi|Südausgang|南口
きたぐち|kitaguchi|Nordausgang|北口
いりぐち|iriguchi|Eingang|入口
でぐち|deguchi|Ausgang|出口
くに|kuni|Land|国
ちゅうごく|chūgoku|China|中国
みせ|mise|Laden|店
えき|eki|Bahnhof|駅
みち|michi|Weg, Straße|道
かいしゃ|kaisha|Firma|会社
かいしゃいん|kaishain|Angestellte(r)|会社員
ひと|hito|Mensch, Person|人
にほんじん|nihonjin|Japaner(in)|日本人
おとこのひと|otoko no hito|Mann|男の人
おんなのひと|onna no hito|Frau|女の人
おとこのこ|otoko no ko|Junge|男の子
おんなのこ|onna no ko|Mädchen|女の子
こども|kodomo|Kind|子ども
ちち|chichi|(mein) Vater|父
はは|haha|(meine) Mutter|母
ともだち|tomodachi|Freund(in)|友だち
め|me|Auge|目
みみ|mimi|Ohr|耳
くち|kuchi|Mund|口
て|te|Hand|手
あし|ashi|Fuß, Bein|足
やま|yama|Berg|山
かわ|kawa|Fluss|川
てんき|tenki|Wetter|天気
げんき|genki|gesund, munter|元気
あめ|ame|Regen|雨
はな|hana|Blume|花
はなび|hanabi|Feuerwerk|花火
そら|sora|Himmel|空
かざん|kazan|Vulkan|火山
みず|mizu|Wasser|水
き|ki|Baum|木
おかね|okane|Geld|お金
にほんご|nihongo|Japanisch|日本語
ほん|hon|Buch|本
はなす|hanasu|sprechen|話す
よむ|yomu|lesen|読む
かく|kaku|schreiben|書く
きく|kiku|hören; fragen|聞く
みる|miru|sehen|見る
いう|iu|sagen|言う
たべる|taberu|essen|食べる
のむ|nomu|trinken|飲む
たべもの|tabemono|Essen (Speise)|食べ物
のみもの|nomimono|Getränk|飲み物
いく|iku|gehen, fahren|行く
くる|kuru|kommen|来る
でる|deru|hinausgehen|出る
はいる|hairu|hineingehen|入る
やすみ|yasumi|Pause; Urlaub|休み
かう|kau|kaufen|買う
たつ|tatsu|stehen|立つ
あう|au|treffen|会う
おおきい|ōkii|groß|大きい
ちいさい|chiisai|klein|小さい
ながい|nagai|lang|長い
たかい|takai|hoch; teuer|高い
やすい|yasui|billig|安い
あたらしい|atarashii|neu|新しい
ふるい|furui|alt (Dinge)|古い
しろい|shiroi|weiß|白い
でんしゃ|densha|Zug|電車
でんわ|denwa|Telefon|電話
くるま|kuruma|Auto|車
なに|nani|was|何
なんにん|nannin|wie viele Personen|何人`;

export const DOJO_WORDS = [H, KT, KJ].flatMap(t => t.split('\n').map(l => { const w = l.split('|'); return w[3] ? w : w.slice(0, 3); }));
