// Lernpfad Teil 2: Präfekturen 4–8 (JLPT N5 komplett) – Verben, Adjektive, て-Form, einfache Form, Kanji-Lektionen
// Wörter je Lektion als Textblock: 'kana|romaji|deutsch|kanji' (eine Zeile pro Wort)
// conj: 'verb verb:form form' → Konjugationsübungen (siehe js/grammar.js), kanji: 'Kanji…' → Kanji-Lektion

export const ws = t => t.trim().split('\n').map(l => { const w = l.trim().split('|'); return w[3] ? w : w.slice(0, 3); });
export const L = (id, title, words, sents, notes, extra) => ({ id, type: 'words', title, words: ws(words || ''), sents: sents || [], notes: notes ? [].concat(notes) : [], ...(extra || {}) });
export const KL = (id, title, kanji, words, extra) => ({ id, type: 'kanji', title, kanji, words: ws(words || ''), ...(extra || {}) });
export const T = id => ({ id, type: 'test', title: 'Etappentest' });
export const C = (id, title, jp, lessons) => ({ id, title, jp, lessons });

const G = {
  ryokan: { title: 'Ryokan – das japanische Gasthaus', text: 'Im 旅館 (ryokan) schläfst du auf 畳 (tatami, Reisstrohmatten) und einem 布団 (futon).\n\nSchuhe ziehst du am Eingang aus. Auf Tatami läuft man nur in Socken – nicht mal mit Hausschuhen!\n\nAbends gibt es oft ein mehrgängiges Menü (懐石 kaiseki) und du darfst im 浴衣 (yukata) herumlaufen.' },
  verbs: { title: 'Verben – die Grundlagen', text: 'Japanische Verben stehen IMMER am Satzende:\nおちゃ を のみます。= Tee (を) trinke.\n\nJedes Verb hat eine Wörterbuchform (のむ) und eine höfliche ます-Form (のみます).\nAls Reisende/r benutzt du fast immer die ます-Form.\n\nます heißt Gegenwart ODER Zukunft: たべます = ich esse / ich werde essen.\n\nを markiert das Objekt – das, was gegessen, getrunken, gesehen wird.' },
  groups: { title: 'Die drei Verbgruppen', text: 'Gruppe 1 (u-Verben): のむ → のみます, かく → かきます\nletzte Silbe auf den i-Laut: む→み, く→き, う→い, る→り …\n\nGruppe 2 (る-Verben): たべる → たべます, みる → みます\nる einfach weg + ます.\n\nUnregelmäßig – nur zwei: する → します, くる → きます\n\nTipp: Endet ein Verb auf -iru/-eru, ist es meist Gruppe 2. Ausnahmen wie かえる (zurückkehren) lernst du einfach mit.' },
  masen: { title: 'Verneinung & Vergangenheit', text: 'Die ます-Form hat vier Formen:\n\nたべます – esse\nたべません – esse nicht\nたべました – habe gegessen\nたべませんでした – habe nicht gegessen\n\nZeitwörter wie きのう (gestern), きょう (heute), あした (morgen) stehen meist am Satzanfang – OHNE Partikel.' },
  he: { title: 'Richtung: へ und に', text: 'Mit Bewegungsverben (いく, くる, かえる) markiert へ (gesprochen „e“!) oder に das Ziel:\n\nきょうと へ いきます = Ich fahre nach Kyoto.\nうち に かえります = Ich gehe nach Hause.\n\nBeides ist richtig. へ betont die Richtung, に das Ziel.\n\nに steht auch bei Uhrzeiten und Wochentagen: どようび に = am Samstag.' },
  mashou: { title: 'Vorschläge: 〜ましょう & 〜ませんか', text: 'ます → ましょう = „Lass uns …!“\nいきましょう！ = Lass uns gehen!\n\nます → ませんか = „Wollen wir nicht …?“ (höfliche Einladung)\nいっしょに おちゃ を のみませんか。= Wollen wir zusammen Tee trinken?\n\nZusagen: いいですね！ (Gute Idee!)\nAbsagen: ちょっと… (wörtlich „etwas …“ – Japaner sagen selten direkt Nein).' },
  iadj: { title: 'い-Adjektive', text: 'Adjektive auf -い kommen direkt vor das Nomen oder vor です:\nたかい ホテル = ein teures Hotel\nホテル は たかい です。= Das Hotel ist teuer.\n\nVerneinung: い weg + くないです\nたかい → たかくないです (nicht teuer)\n\nSonderfall: いい (gut) → よくないです!\n\nAuch richtig, etwas höflicher: たかくありません.' },
  naadj: { title: 'な-Adjektive', text: 'Manche Adjektive brauchen vor einem Nomen ein な:\nしずか な まち = eine ruhige Stadt\n\nVor です steht kein な:\nまち は しずか です。\n\nVerneinung wie bei Nomen: しずか じゃないです\n\nAchtung: きれい endet zwar auf い, ist aber ein な-Adjektiv! (きれいじゃないです)' },
  totemo: { title: 'Sehr, nicht so, aber', text: 'とても + Adjektiv = sehr\nとても おいしい です。\n\nあまり + Verneinung = nicht so (sehr)\nあまり たかく ない です。= Nicht so teuer.\n\nが zwischen zwei Sätzen = aber:\nおいしい です が、たかい です。= Lecker, aber teuer.\n\nでも am Satzanfang = „Aber …“' },
  past: { title: 'Adjektive in der Vergangenheit', text: 'い-Adjektive: い weg + かったです\nさむい → さむかったです (war kalt)\nいい → よかったです (war gut)\n\nな-Adjektive und Nomen: でした\nしずか でした (war ruhig) · あめ でした (es war Regen)\n\nVerneint: さむくなかったです · しずかじゃなかったです' },
  onsen: { title: 'Onsen-Regeln', text: '1. Vor dem Baden gründlich waschen – an den Duschplätzen im Sitzen.\n2. Das kleine Handtuch kommt NICHT ins Wasser (man legt es auf den Kopf).\n3. Man badet nackt, Männer und Frauen meist getrennt: 男 (Männer) und 女 (Frauen) – die Kanji solltest du kennen!\n4. Tattoos sind in vielen Onsen verboten (いれずみ は だめ). Frag vorher nach oder nimm ein privates Bad (貸切風呂 kashikiri-buro).' },
  ga: { title: 'が bei mögen & können', text: 'Bei すき (mögen), きらい (nicht mögen), じょうず (gut in) und わかる (verstehen) steht が statt を:\n\nくだもの が すき です。= Ich mag Obst.\nにほんご が わかります。= Ich verstehe Japanisch.\n\nが markiert außerdem, WER/WAS etwas tut, wenn es neu oder betont ist:\nあめ が ふります。= Es regnet (Regen fällt).' },
  aru: { title: 'あります & います', text: 'Beides heißt „es gibt / ist da“:\n\nあります – für Dinge und Pflanzen\nいます – für Menschen und Tiere (alles, was sich selbst bewegt)\n\nOrt に Ding が あります:\nえき の まえ に コンビニ が あります。= Vor dem Bahnhof gibt es einen Konbini.\n\nDing は Ort に あります:\nトイレ は にかい に あります。= Die Toilette ist im 2. Stock.' },
  family: { title: 'Familie – meine & deine', text: 'Japanisch unterscheidet die EIGENE Familie (bescheiden) und die der ANDEREN (respektvoll):\n\nmein Vater: ちち · dein Vater: おとうさん\nmeine Mutter: はは · deine Mutter: おかあさん\nmein älterer Bruder: あに · deiner: おにいさん\nmeine ältere Schwester: あね · deine: おねえさん\n\nPersonen zählt man mit 〜にん: ひとり (1), ふたり (2), さんにん (3), よにん (4)!' },
  work: { title: 'Arbeit & Studium', text: 'で markiert den Ort, an dem etwas passiert:\nだいがく で べんきょう します。= Ich lerne an der Uni.\nかいしゃ で はたらきます。= Ich arbeite in einer Firma.\n\nNomen + する macht ein Verb: べんきょう (Studium) + する = lernen/studieren.\n\nAichi ist Japans Industrie-Herz: Toyota, Mitsubishi Heavy Industries, Brother, Denso … – perfekt für ein Praktikum!' },
  tai: { title: 'Wünsche: 〜たい & ほしい', text: 'Verb (ます-Stamm) + たい = „möchte … tun“\nたべます → たべたいです (ich möchte essen)\nいきます → いきたいです (ich möchte hin)\n\nNomen が ほしい です = „ich möchte (haben)“\nあたらしい くつ が ほしい です。\n\nNur für dich selbst benutzen – bei anderen klingt es zu direkt.' },
  counters: { title: 'Zählwörter', text: 'Japanisch zählt je nach Form unterschiedlich:\n\n〜まい – flache Dinge (Tickets, Briefmarken, T-Shirts): いちまい, にまい, さんまい\n〜ほん/ぼん/ぽん – lange Dinge (Flaschen, Stifte, Schirme): いっぽん, にほん, さんぼん\n〜こ – kleine runde Dinge: いっこ, にこ, さんこ\n〜つ – wenn du unsicher bist, geht fast immer: ひとつ, ふたつ, みっつ\n\nLautwandel bei 1, 3, 6, 8, 10 – keine Panik, im Zweifel 〜つ!' },
  colors: { title: 'Farben', text: 'Manche Farben sind い-Adjektive (vor dem Nomen ohne の):\nあかい (rot), あおい (blau), しろい (weiß), くろい (schwarz), きいろい (gelb)\nあかい シャツ = rotes Hemd\n\nAndere sind Nomen und brauchen の:\nみどり の シャツ (grün), ピンク の シャツ\n\nあおい kann auch Grün bedeuten – eine grüne Ampel heißt あおしんごう!' },
  te: { title: 'Die て-Form', text: 'Die wichtigste Form überhaupt! Sie verbindet Sätze und bildet viele Ausdrücke.\n\nGruppe 2: る → て: たべる → たべて, みる → みて\nUnregelmäßig: する → して, くる → きて\n\nGruppe 1 – nach der Endung:\nう・つ・る → って (かう → かって, まつ → まって)\nむ・ぶ・ぬ → んで (のむ → のんで, あそぶ → あそんで)\nく → いて (かく → かいて) · ぐ → いで (およぐ → およいで)\nす → して (はなす → はなして)\nAusnahme: いく → いって\n\n〜て ください = Bitte …: まって ください (Bitte warten Sie).' },
  temo: { title: 'Erlaubnis & Verbot', text: '〜ても いいですか = Darf ich …?\nしゃしん を とっても いいですか。\n\nAntwort: はい、どうぞ。(Ja, bitte.) / すみません、ちょっと…\n\n〜ては いけません = Man darf nicht …\nここ で たばこ を すっては いけません。\n\nIn Tempeln, Museen und Läden oft zu sehen: 撮影禁止 (Fotografieren verboten), 禁煙 (Rauchen verboten).' },
  teiru: { title: '〜ています', text: 'て-Form + います hat zwei Bedeutungen:\n\n1. Gerade dabei (Verlauf):\nいま たべて います。= Ich esse gerade.\n\n2. Zustand (Ergebnis einer Handlung):\nきょうと に すんで います。= Ich wohne in Kyoto.\nけっこん して います。= Ich bin verheiratet.\nしって います。= Ich weiß es. (Verneint: しりません!)' },
  tekara: { title: 'Reihenfolge: 〜て、〜て / 〜てから', text: 'Mehrere Handlungen nacheinander: alle in die て-Form, nur das letzte Verb bestimmt die Zeit:\nあさ おきて、シャワー を あびて、でかけます。\n= Morgens stehe ich auf, dusche und gehe los.\n\n〜てから = „nachdem …“ (betont die Reihenfolge):\nたべて から いきます。= Nachdem ich gegessen habe, gehe ich.' },
  food: { title: 'Essen mit Einschränkungen', text: 'Diese Sätze retten dich im Restaurant:\n\nX は たべられません = X kann ich nicht essen\nX の アレルギー が あります = Ich habe eine X-Allergie\nベジタリアン です = Ich bin Vegetarier/in\n\nAchtung: Viele Gerichte enthalten Fischbrühe (だし dashi) – auch wenn kein Fisch zu sehen ist. Frag: だし は なん です か。' },
  invite: { title: 'Verabreden', text: 'Einladen: いっしょに X を/に Vませんか。\nいっしょに こうえん に いきませんか。\n\nZusagen: いいですね！/ ぜひ！ (Unbedingt!)\nAbsagen: すみません、ちょっと…\n\nZeit fragen: いつ が いい です か。(Wann passt es dir?)\nひま です か = Hast du Zeit? (ひま = frei)' },
  tomo: { title: 'と und も', text: 'と = „und“ (zwischen Nomen) oder „mit“:\nパン と コーヒー = Brot und Kaffee\nともだち と いきます = Ich gehe mit Freunden.\n\nも = „auch“ – ersetzt は, が oder を:\nわたし も いきます。= Ich gehe auch.\nこれ も ください。= Das bitte auch.\n\nVerneint heißt も „auch nicht / gar nicht“:\nなに も たべません。= Ich esse gar nichts.' },
  kara: { title: 'から – weil', text: 'Grund から, Folge:\nつかれました から、やすみます。\n= Ich bin müde, deshalb ruhe ich mich aus.\n\nAuf „Warum?“ (どうして / なんで) antwortet man mit から am Ende:\nどうして？ – たかい です から。(Weil es teuer ist.)\n\nVorsicht: から nach einem Nomen/Ort heißt „von / ab“: とうきょう から = von Tokio.' },
  questions: { title: 'Fragewörter', text: 'なに/なん – was · だれ – wer · いつ – wann\nどこ – wo · どれ – welches (von mehreren) · どの + Nomen – welcher …\nどう – wie (Zustand, Meinung) · どんな + Nomen – was für ein …\nいくら – wie viel (Geld) · いくつ – wie viele / wie alt\nどうして / なんで – warum\n\nDas Fragewort steht dort, wo die Antwort stehen würde:\nこれ は なん です か。→ これ は ほん です。' },
  plain: { title: 'Die einfache (lockere) Form', text: 'Mit Freunden und Familie spricht man ohne ます – in der einfachen Form:\n\nいきます → いく (Wörterbuchform)\nいきません → いかない (ない-Form)\n\nない-Form:\nGruppe 2: る → ない (たべる → たべない)\nGruppe 1: letzte Silbe auf a-Laut + ない (のむ → のまない, かう → かわない – う wird zu わ!)\nする → しない, くる → こない, ある → ない\n\nDu brauchst sie außerdem für viele Grammatik-Muster (〜ないでください, 〜と おもう …).' },
  ta: { title: 'た-Form (einfache Vergangenheit)', text: 'Ganz einfach: て-Form, aber て→た und で→だ:\nたべて → たべた · のんで → のんだ · いって → いった\n\nVerneint: ない → なかった\nたべない → たべなかった\n\nLocker gefragt: たべた？ – Hast du gegessen?\nもう = schon · まだ = noch (nicht): まだ たべて いない。= Noch nicht gegessen.' },
  n5: { title: 'Glückwunsch – N5-Stoff komplett!', text: 'Du hast jetzt alles für das JLPT N5:\n• Hiragana, Katakana und rund 100 Kanji\n• ~800 Wörter\n• ます-Form, て-Form, einfache Form, Adjektive, wichtige Partikel\n\nDamit kommst du im Urlaub schon richtig gut zurecht!\n\nAls Nächstes (N4): Osaka, Kyūshū und Okinawa – mit Potentialform, Bedingungen, Höflichkeitssprache und mehr.' },
};

// ================= 4 · Shizuoka =================
export const SHIZUOKA = {
  id: 'p22', pref: 22, title: 'Shizuoka – Fuji & Ryokan', jp: '静岡', subtitle: 'Hotel, Verben (ます-Form), Wochentage, Tee', theme: 'fuji',
  chapters: [
    C('p22c1', 'Im Hotel & Ryokan', 'やど', [
      L('p22c1l1', 'Check-in', `かぎ|kagi|Schlüssel|鍵
なんがい|nangai|welcher Stock?|何階
にかい|nikai|2. Stock|二階
パスポート|pasupōto|Reisepass
チェックアウト|chekkuauto|Check-out`, [
        ['よやく|予約 が あります', 'Ich habe eine Reservierung.'],
        ['へや|部屋 は なんがい|何階 です か', 'In welchem Stock ist das Zimmer?'],
        ['チェックアウト は なんじ|何時 です か', 'Wann ist der Check-out?'],
      ]),
      L('p22c1l2', 'Frühstück & WLAN', `あさごはん|asagohan|Frühstück|朝ご飯
ばんごはん|bangohan|Abendessen|晩ご飯
ワイファイ|waifai|WLAN
パスワード|pasuwādo|Passwort`, [
        ['あさごはん|朝ご飯 は なんじ|何時 から です か', 'Ab wann gibt es Frühstück?'],
        ['しちじ|七時 から くじ|九時 まで です', 'Von 7 bis 9 Uhr.', [], 'から = ab/von, まで = bis.'],
        ['ワイファイ の パスワード は なん|何 です か', 'Wie lautet das WLAN-Passwort?'],
      ]),
      L('p22c1l3', 'Im Ryokan', `ゆかた|yukata|Yukata (leichter Kimono)|浴衣
ふとん|futon|Futon (Bettzeug)|布団
たたみ|tatami|Tatami-Matte|畳
おふろ|ofuro|Bad|お風呂
スリッパ|surippa|Hausschuhe`, [
        ['くつ|靴 を ぬいで|脱いで ください', 'Bitte ziehen Sie die Schuhe aus.'],
        ['おふろ|お風呂 は どこ です か', 'Wo ist das Bad?'],
        ['ゆかた|浴衣 は あります か', 'Gibt es einen Yukata?'],
      ], G.ryokan),
      T('p22c1t'),
    ]),
    C('p22c2', 'Verben: ます-Form', 'どうし', [
      L('p22c2l1', 'Essen, trinken, sehen', `のむ|nomu|trinken|飲む
みます|mimasu|sehen (höflich)|見ます
たべます|tabemasu|essen (höflich)|食べます
のみます|nomimasu|trinken (höflich)|飲みます
ふじさん|fujisan|Fuji (Berg)|富士山`, [
        ['おちゃ|お茶 を のみます|飲みます', 'Ich trinke grünen Tee.', [], 'を markiert, WAS getrunken wird.'],
        ['すし|寿司 を たべます|食べます か', 'Isst du Sushi?'],
        ['ふじさん|富士山 を みます|見ます', 'Ich schaue mir den Fuji an.'],
      ], [G.verbs, G.groups], { conj: 'たべる のむ みる:masu' }),
      L('p22c2l2', 'Gestern & morgen', `きのう|kinō|gestern|昨日
あした|ashita|morgen|明日
よむ|yomu|lesen|読む
かく|kaku|schreiben|書く
しんぶん|shinbun|Zeitung|新聞`, [
        ['きのう|昨日 すし|寿司 を たべました|食べました', 'Gestern habe ich Sushi gegessen.'],
        ['おさけ|お酒 は のみません|飲みません', 'Alkohol trinke ich nicht.', [], 'は statt を betont: „Was Alkohol angeht …“'],
        ['あした|明日 てがみ|手紙 を かきます|書きます', 'Morgen schreibe ich einen Brief.'],
        ['けさ|今朝 しんぶん|新聞 を よみませんでした|読みませんでした', 'Heute Morgen habe ich keine Zeitung gelesen.'],
      ], G.masen, { conj: 'たべる のむ よむ かく:masen mashita masendeshita' }),
      L('p22c2l3', 'Gehen, kommen, zurück', `くる|kuru|kommen|来る
かえる|kaeru|zurückkehren, heimgehen|帰る
うち|uchi|Zuhause|家
ともだち|tomodachi|Freund/in|友達
らいねん|rainen|nächstes Jahr|来年`, [
        ['あした|明日 しずおか|静岡 へ いきます|行きます', 'Morgen fahre ich nach Shizuoka.', ['あした|明日 しずおか|静岡 に いきます|行きます']],
        ['なんじ|何時 に うち|家 に かえります|帰ります か', 'Um wie viel Uhr gehst du nach Hause?'],
        ['ともだち|友達 が ドイツ から きます|来ます', 'Ein Freund kommt aus Deutschland.'],
        ['らいねん|来年 また きます|来ます', 'Nächstes Jahr komme ich wieder.'],
      ], G.he, { conj: 'いく くる かえる:masu masen mashita' }),
      KL('p22c2k', 'Kanji: Tun', '食飲行来見', `たべもの|tabemono|Essen, Speise|食べ物
のみもの|nomimono|Getränk|飲み物
りょこう|ryokō|Reise|旅行`),
      T('p22c2t'),
    ]),
    C('p22c3', 'Wochentage', 'ようび', [
      KL('p22c3k', 'Kanji: Tage der Woche', '日月火水木金土', `げつようび|getsuyōbi|Montag|月曜日
かようび|kayōbi|Dienstag|火曜日
すいようび|suiyōbi|Mittwoch|水曜日
もくようび|mokuyōbi|Donnerstag|木曜日
きんようび|kin'yōbi|Freitag|金曜日
どようび|doyōbi|Samstag|土曜日
にちようび|nichiyōbi|Sonntag|日曜日`),
      L('p22c3l2', 'Wann?', `なんようび|nan'yōbi|welcher Wochentag?|何曜日
せんしゅう|senshū|letzte Woche|先週
らいしゅう|raishū|nächste Woche|来週
しゅうまつ|shūmatsu|Wochenende|週末
やすみ|yasumi|frei, Urlaub, Pause|休み
のぼる|noboru|besteigen|登る`, [
        ['きょう|今日 は なんようび|何曜日 です か', 'Welcher Wochentag ist heute?'],
        ['どようび|土曜日 に ふじさん|富士山 に のぼります|登ります', 'Am Samstag besteige ich den Fuji.', [], 'に bei Wochentagen und Uhrzeiten – aber nicht bei きょう, あした, まいにち.'],
        ['しゅうまつ|週末 は やすみ|休み です', 'Am Wochenende habe ich frei.'],
      ]),
      L('p22c3l3', 'Auf der Teeplantage', `はたけ|hatake|Feld|畑
みどり|midori|Grün|緑
つくる|tsukuru|machen, herstellen|作る
おみやげ|omiyage|Mitbringsel|お土産
まっちゃ|matcha|Matcha (Pulvertee)|抹茶`, [
        ['おみやげ|お土産 を かいます|買います', 'Ich kaufe Mitbringsel.'],
        ['いっしょに|一緒に まっちゃ|抹茶 を のみましょう|飲みましょう', 'Lass uns zusammen Matcha trinken!'],
        ['あした|明日 いっしょに|一緒に いきません|行きません か', 'Wollen wir morgen zusammen hingehen?'],
      ], G.mashou, { conj: 'のむ いく つくる かう:mashou' }),
      T('p22c3t'),
    ]),
  ],
};

// ================= 5 · Yamanashi =================
export const YAMANASHI = {
  id: 'p19', pref: 19, title: 'Yamanashi – Fünf Seen & Onsen', jp: '山梨', subtitle: 'Adjektive, Wetter, Onsen, Obst', theme: 'fuji',
  chapters: [
    C('p19c1', 'Wie ist es?', 'けいようし', [
      L('p19c1l1', 'い-Adjektive', `たのしい|tanoshii|macht Spaß|楽しい
おもしろい|omoshiroi|interessant, lustig|面白い
むずかしい|muzukashii|schwierig|難しい
さむい|samui|kalt (Wetter)|寒い
あたらしい|atarashii|neu|新しい
かっこいい|kakkoii|cool, gutaussehend`, [
        ['にほんご|日本語 は むずかしい|難しい です', 'Japanisch ist schwierig.'],
        ['この くるま|車 は かっこいい です', 'Dieses Auto ist cool.'],
        ['きょう|今日 は さむく|寒く ない です', 'Heute ist es nicht kalt.', ['きょう|今日 は さむく|寒く ありません']],
        ['りょこう|旅行 は たのしい|楽しい です', 'Die Reise macht Spaß.'],
        ['あたらしい|新しい ホテル です', 'Das ist ein neues Hotel.'],
      ], G.iadj, { conj: 'たのしい さむい むずかしい たかい いい かっこいい:aneg' }),
      L('p19c1l2', 'な-Adjektive', `しずか|shizuka|ruhig, leise|静か
にぎやか|nigiyaka|belebt|賑やか
ゆうめい|yūmei|berühmt|有名
べんり|benri|praktisch|便利
しんせつ|shinsetsu|freundlich, hilfsbereit|親切`, [
        ['この まち|町 は しずか|静か です', 'Diese Stadt ist ruhig.'],
        ['ゆうめい|有名 な おんせん|温泉 です', 'Das ist ein berühmtes Onsen.'],
        ['でんしゃ|電車 は べんり|便利 です ね', 'Die Bahn ist praktisch, nicht wahr?'],
        ['にほんじん|日本人 は しんせつ|親切 です', 'Japaner sind hilfsbereit.'],
      ], G.naadj, { conj: 'しずか ゆうめい べんり きれい:aneg' }),
      L('p19c1l3', 'Sehr & nicht so', `あまり|amari|nicht so (mit Verneinung)
すこし|sukoshi|ein bisschen|少し
でも|demo|aber (Satzanfang)
もっと|motto|mehr, noch …er
みずうみ|mizuumi|See|湖`, [
        ['とても きれい です', 'Sehr schön!'],
        ['あまり たかく|高く ない です', 'Nicht so teuer.', ['あまり たかく|高く ありません']],
        ['おいしい です が たかい|高い です', 'Lecker, aber teuer.'],
        ['みずうみ|湖 は すこし|少し さむい|寒い です', 'Am See ist es ein bisschen kalt.'],
      ], G.totemo),
      KL('p19c1k', 'Kanji: Eigenschaften', '大小高安新古', `だいがく|daigaku|Universität|大学
しょうがっこう|shōgakkō|Grundschule|小学校
こうこう|kōkō|Oberschule|高校
しんかんせん|shinkansen|Shinkansen|新幹線`),
      T('p19c1t'),
    ]),
    C('p19c2', 'Wetter', 'てんき', [
      L('p19c2l1', 'Das Wetter', `てんき|tenki|Wetter|天気
はれ|hare|sonnig|晴れ
くもり|kumori|bewölkt|曇り
かぜ|kaze|Wind; Erkältung|風
ふる|furu|fallen (Regen, Schnee)|降る`, [
        ['きょう|今日 は いい てんき|天気 です ね', 'Schönes Wetter heute, nicht wahr?'],
        ['あした|明日 は あめ|雨 です', 'Morgen regnet es.'],
        ['ゆき|雪 が ふります|降ります', 'Es schneit.'],
        ['あした|明日 は はれ|晴れ です か', 'Ist es morgen sonnig?'],
      ], G.ga),
      L('p19c2l2', 'Gestern war es …', `あたたかい|atatakai|warm|暖かい
すずしい|suzushii|kühl, angenehm frisch|涼しい
たいへん|taihen|anstrengend, schlimm|大変
けしき|keshiki|Landschaft, Aussicht|景色`, [
        ['きのう|昨日 は さむかった|寒かった です', 'Gestern war es kalt.'],
        ['てんき|天気 が よかった です', 'Das Wetter war gut.', [], 'いい → よかった!'],
        ['けしき|景色 が きれい でした', 'Die Aussicht war schön.'],
        ['のぼる|登る の は たいへん|大変 でした', 'Der Aufstieg war anstrengend.'],
      ], G.past, { conj: 'さむい いい たのしい しずか たいへん:apast apastneg' }),
      KL('p19c2k', 'Kanji: Natur', '山川天気雨花空', `ふじさん|fujisan|Fuji (Berg)|富士山
かわ|kawa|Fluss|川
てんき|tenki|Wetter|天気
はなび|hanabi|Feuerwerk|花火
そら|sora|Himmel|空`),
      T('p19c2t'),
    ]),
    C('p19c3', 'Onsen & Obst', 'くだもの', [
      L('p19c3l1', 'Im Onsen', `はいる|hairu|hineingehen; baden|入る
からだ|karada|Körper|体
あらう|arau|waschen|洗う
いれずみ|irezumi|Tattoo|入れ墨
だめ|dame|nicht gut, verboten|駄目`, [
        ['おんせん|温泉 に はいります|入ります', 'Ich gehe ins Onsen.'],
        ['さきに|先に からだ|体 を あらいます|洗います', 'Zuerst wasche ich den Körper.'],
        ['いれずみ|入れ墨 は だめ|駄目 です か', 'Sind Tattoos verboten?'],
      ], G.onsen, { conj: 'はいる あらう:masu mashita' }),
      L('p19c3l2', 'Obst', `くだもの|kudamono|Obst|果物
ぶどう|budō|Weintrauben|葡萄
もも|momo|Pfirsich|桃
いちご|ichigo|Erdbeere|苺
あまい|amai|süß (Geschmack)|甘い`, [
        ['くだもの|果物 が すき|好き です', 'Ich mag Obst.'],
        ['この もも|桃 は とても あまい|甘い です', 'Dieser Pfirsich ist sehr süß.'],
        ['ぶどう を ふたつ|二つ ください', 'Zwei (Packungen) Trauben, bitte.'],
      ]),
      T('p19c3t'),
    ]),
  ],
};

// ================= 6 · Aichi =================
export const AICHI = {
  id: 'p23', pref: 23, title: 'Aichi – Nagoya & Industrie', jp: '愛知', subtitle: 'あります/います, Familie, Beruf, Einkaufen, Zählwörter', theme: 'tokyo',
  chapters: [
    C('p23c1', 'Wo ist was?', 'ばしょ', [
      L('p23c1l1', 'あります & います', `いる|iru|sein, da sein (Lebewesen)
まえ|mae|vor, vorne|前
うしろ|ushiro|hinter, hinten|後ろ
となり|tonari|neben|隣
あいだ|aida|zwischen|間`, [
        ['えき|駅 の まえ|前 に コンビニ が あります', 'Vor dem Bahnhof gibt es einen Konbini.'],
        ['あそこ に ねこ|猫 が います', 'Dort drüben ist eine Katze.'],
        ['トイレ は えき|駅 の なか|中 に あります', 'Die Toilette ist im Bahnhof.'],
        ['ぎんこう|銀行 は ホテル の となり|隣 です', 'Die Bank ist neben dem Hotel.'],
      ], G.aru, { conj: 'ある いる:masu masen' }),
      L('p23c1l2', 'Familie', `ちち|chichi|(mein) Vater|父
はは|haha|(meine) Mutter|母
あに|ani|(mein) älterer Bruder|兄
あね|ane|(meine) ältere Schwester|姉
きょうだい|kyōdai|Geschwister|兄弟
よにん|yonin|vier Personen|四人`, [
        ['かぞく|家族 は よにん|四人 です', 'Wir sind zu viert in der Familie.'],
        ['あに|兄 が ひとり|一人 います', 'Ich habe einen älteren Bruder.'],
        ['きょうだい|兄弟 は います か', 'Hast du Geschwister?'],
      ], G.family),
      KL('p23c1k', 'Kanji: Menschen', '人男女子父母', `おとこのひと|otoko no hito|Mann|男の人
おんなのひと|onna no hito|Frau|女の人
こども|kodomo|Kind|子供
ちちおや|chichioya|Vater (sachlich)|父親`),
      T('p23c1t'),
    ]),
    C('p23c2', 'Industrie & Beruf', 'しごと', [
      L('p23c2l1', 'In der Fabrik', `こうじょう|kōjō|Fabrik|工場
きかい|kikai|Maschine|機械
うごく|ugoku|sich bewegen, laufen|動く
くるま|kuruma|Auto|車
せいひん|seihin|Produkt|製品`, [
        ['この こうじょう|工場 で くるま|車 を つくります|作ります', 'In dieser Fabrik werden Autos gebaut.'],
        ['ロボット が うごいて|動いて います', 'Der Roboter läuft gerade.'],
        ['きかい|機械 が うごきません|動きません', 'Die Maschine läuft nicht.'],
      ], G.work, { conj: 'うごく つくる:masu masen' }),
      L('p23c2l2', 'Studium & Arbeit', `しごと|shigoto|Arbeit|仕事
かいしゃ|kaisha|Firma|会社
はたらく|hataraku|arbeiten|働く
けいえいこうがく|keiei kōgaku|Wirtschaftsingenieurwesen|経営工学
けんしゅう|kenshū|Ausbildung, Praktikum|研修`, [
        ['だいがく|大学 で きかいこうがく|機械工学 を べんきょう|勉強 します', 'Ich studiere Maschinenbau an der Uni.'],
        ['しごと|仕事 は なん|何 です か', 'Was machst du beruflich?'],
        ['ドイツ の かいしゃ|会社 で はたらきます|働きます', 'Ich arbeite in einer deutschen Firma.'],
      ], null, { conj: 'べんきょうする はたらく:masu masen mashita' }),
      KL('p23c2k2', 'Kanji: Dinge', '長白電車', `でんき|denki|Strom, Licht|電気
しろ|shiro|Weiß|白
ながい|nagai|lang|長い`),
      KL('p23c2k', 'Kanji: Lernen', '学校本語読書', `がっこう|gakkō|Schule|学校
にほんご|nihongo|Japanisch|日本語
ほんや|hon'ya|Buchhandlung|本屋
どくしょ|dokusho|Lesen (Hobby)|読書`),
      T('p23c2t'),
    ]),
    C('p23c3', 'Einkaufen', 'かいもの', [
      KL('p23c3k', 'Kanji: Zahlen & Geld', '一二三四五六七八九十百千万円', `ひとつ|hitotsu|eins (Stück)|一つ
ひゃくえん|hyakuen|100 Yen|百円
せんえん|sen'en|1000 Yen|千円
いちまんえん|ichiman'en|10.000 Yen|一万円`),
      L('p23c3l2', 'Farben & Kleidung', `しろい|shiroi|weiß|白い
くろい|kuroi|schwarz|黒い
きいろい|kiiroi|gelb|黄色い
シャツ|shatsu|Hemd, Shirt
サイズ|saizu|Größe
ほか|hoka|andere/s|他`, [
        ['くろい|黒い シャツ は あります か', 'Gibt es ein schwarzes Hemd?'],
        ['ほか|他 の いろ|色 は あります か', 'Gibt es eine andere Farbe?'],
        ['もっと おおきい|大きい サイズ は あります か', 'Gibt es eine größere Größe?'],
      ], G.colors),
      L('p23c3l3', 'Ich möchte …', `ほしい|hoshii|haben wollen|欲しい
かいもの|kaimono|Einkaufen|買い物
みせ|mise|Laden|店
くつした|kutsushita|Socken|靴下
ぼうし|bōshi|Mütze, Hut|帽子`, [
        ['デパート で かいもの|買い物 を したい です', 'Ich möchte im Kaufhaus einkaufen.'],
        ['あたらしい|新しい くつ|靴 が ほしい|欲しい です', 'Ich möchte neue Schuhe.'],
        ['なに|何 を たべたい|食べたい です か', 'Was möchtest du essen?'],
        ['なごや|名古屋 に いきたい|行きたい です', 'Ich möchte nach Nagoya.'],
      ], G.tai, { conj: 'たべる のむ かう いく みる:tai' }),
      L('p23c3l4', 'Zählwörter', `いちまい|ichimai|ein (flaches Ding)|一枚
にまい|nimai|zwei (flache Dinge)|二枚
いっぽん|ippon|ein (langes Ding)|一本
さんぼん|sanbon|drei (lange Dinge)|三本
いっこ|ikko|ein (kleines Ding)|一個`, [
        ['きって|切手 を にまい|二枚 ください', 'Zwei Briefmarken, bitte.'],
        ['ビール を にほん|二本 ください', 'Zwei Flaschen Bier, bitte.'],
        ['この りんご|林檎 を いっこ|一個 ください', 'Einen von diesen Äpfeln, bitte.'],
      ], G.counters, { nums: [3, 12, 280, 1980, 5400, 12000], yen: true }),
      T('p23c3t'),
    ]),
  ],
};

// ================= 7 · Kyoto =================
export const KYOTO = {
  id: 'p26', pref: 26, title: 'Kyoto – Tempel & Tradition', jp: '京都', subtitle: 'て-Form, Bitten, Erlaubnis, 〜ています, Reihenfolge', theme: 'temple',
  chapters: [
    C('p26c1', 'Die て-Form', 'てけい', [
      L('p26c1l1', 'Bitte …', `まつ|matsu|warten|待つ
すわる|suwaru|sich setzen|座る
みせる|miseru|zeigen|見せる
おしえる|oshieru|beibringen, sagen (Info)|教える
もうすこし|mō sukoshi|noch ein bisschen|もう少し`, [
        ['ちょっと まって|待って ください', 'Warten Sie bitte kurz.'],
        ['ここ に すわって|座って ください', 'Setzen Sie sich bitte hierhin.'],
        ['パスポート を みせて|見せて ください', 'Zeigen Sie bitte Ihren Pass.'],
        ['みち|道 を おしえて|教えて ください', 'Zeigen Sie mir bitte den Weg.'],
      ], G.te, { conj: 'まつ すわる みせる かく よむ いく のむ:te' }),
      L('p26c1l2', 'Darf ich …?', `さわる|sawaru|anfassen|触る
すう|suu|rauchen, einatmen|吸う
たばこ|tabako|Zigarette|煙草
きんえん|kin'en|Rauchen verboten|禁煙
どうぞ|dōzo|bitte (sehr), nur zu`, [
        ['はいって|入って も いい です か', 'Darf ich hineingehen?'],
        ['ここ で たばこ|煙草 を すって|吸って は いけません', 'Hier darf man nicht rauchen.'],
        ['さわって|触って も いい です か', 'Darf ich das anfassen?'],
        ['はい どうぞ', 'Ja, bitte sehr.'],
      ], G.temo, { conj: 'さわる すう はいる とる:te' }),
      KL('p26c1k', 'Kanji: Sprechen & Hören', '話聞言休会', `はなし|hanashi|Geschichte, Gespräch|話
かいわ|kaiwa|Unterhaltung, Konversation|会話
きく|kiku|hören, fragen|聞く
いう|iu|sagen|言う
あう|au|treffen|会う`),
      L('p26c1l3', 'Gerade jetzt', `しる|shiru|wissen, kennen|知る
すむ|sumu|wohnen|住む
けっこん|kekkon|Heirat|結婚
まだ|mada|noch (nicht)
もう|mō|schon`, [
        ['いま|今 なに|何 を して います か', 'Was machst du gerade?'],
        ['きょうと|京都 に すんで|住んで います', 'Ich wohne in Kyoto.'],
        ['その みせ|店 を しって|知って います か', 'Kennst du den Laden?'],
        ['いいえ しりません|知りません', 'Nein, kenne ich nicht.', [], 'Verneint NICHT しっていません, sondern しりません!'],
      ], G.teiru, { conj: 'すむ しる たべる まつ:te' }),
      T('p26c1t'),
    ]),
    C('p26c2', 'Tempel besuchen', 'さんぱい', [
      L('p26c2l1', 'Am Tempel', `おまもり|omamori|Glücksbringer, Amulett|お守り
おみくじ|omikuji|Orakelzettel|お御籤
にわ|niwa|Garten|庭
きもの|kimono|Kimono|着物
きる|kiru|anziehen|着る`, [
        ['おまもり|お守り を ひとつ|一つ ください', 'Einen Glücksbringer, bitte.'],
        ['にわ|庭 が とても きれい です ね', 'Der Garten ist sehr schön, nicht wahr?'],
        ['きもの|着物 を きたい|着たい です', 'Ich möchte einen Kimono anziehen.'],
      ]),
      L('p26c2l2', 'Mein Tag', `おきる|okiru|aufstehen|起きる
ねる|neru|schlafen|寝る
あびる|abiru|(Dusche) nehmen|浴びる
でかける|dekakeru|ausgehen, losgehen|出かける
はやく|hayaku|früh, schnell|早く`, [
        ['あさ|朝 おきて|起きて シャワー を あびます|浴びます', 'Morgens stehe ich auf und dusche.'],
        ['ごはん|ご飯 を たべて|食べて から おてら|お寺 に いきます|行きます', 'Nach dem Essen gehe ich zum Tempel.'],
        ['まいにち|毎日 じゅうじ|十時 に ねます|寝ます', 'Ich gehe jeden Tag um 10 ins Bett.'],
        ['あした|明日 は はやく|早く でかけます|出かけます', 'Morgen gehe ich früh los.'],
      ], G.tekara, { conj: 'おきる ねる でかける あびる:te masu' }),
      KL('p26c2k', 'Kanji: Richtungen', '上下左右中外東西南北', `きたぐち|kitaguchi|Nordausgang|北口
みなみぐち|minamiguchi|Südausgang|南口
ひがしぐち|higashiguchi|Ostausgang|東口
にしぐち|nishiguchi|Westausgang|西口`),
      T('p26c2t'),
    ]),
    C('p26c3', 'Kyoto-Küche', 'きょうりょうり', [
      L('p26c3l1', 'Was ich nicht essen kann', `やさい|yasai|Gemüse|野菜
とうふ|tōfu|Tofu|豆腐
たまご|tamago|Ei|卵
アレルギー|arerugī|Allergie
ベジタリアン|bejitarian|Vegetarier/in
だし|dashi|Brühe (Fisch/Algen)|出汁`, [
        ['にく|肉 は たべられません|食べられません', 'Fleisch kann ich nicht essen.'],
        ['たまご|卵 の アレルギー が あります', 'Ich habe eine Eierallergie.'],
        ['ベジタリアン です', 'Ich bin Vegetarier/in.'],
        ['だし|出汁 は なん|何 です か', 'Woraus ist die Brühe?'],
      ], G.food),
      KL('p26c3k', 'Kanji: Zeit', '年時分半今午前後', `ことし|kotoshi|dieses Jahr|今年
ごぜん|gozen|vormittags|午前
ごご|gogo|nachmittags|午後
じかん|jikan|Zeit, Stunde(n)|時間
はんぶん|hanbun|Hälfte|半分`),
      T('p26c3t'),
    ]),
  ],
};

// ================= 8 · Nara =================
export const NARA = {
  id: 'p29', pref: 29, title: 'Nara – Rehe & N5-Finale', jp: '奈良', subtitle: 'Verabreden, と/も, から, Fragewörter, einfache Form', theme: 'temple',
  chapters: [
    C('p29c1', 'Verabreden', 'やくそく', [
      L('p29c1l1', 'Wollen wir …?', `えいが|eiga|Film|映画
こうえん|kōen|Park|公園
やくそく|yakusoku|Verabredung, Versprechen|約束
ひま|hima|frei (Zeit haben)|暇
ぜひ|zehi|unbedingt, gern!|是非`, [
        ['いっしょに|一緒に こうえん|公園 へ いきません|行きません か', 'Wollen wir zusammen in den Park gehen?', ['いっしょに|一緒に こうえん|公園 に いきません|行きません か']],
        ['いい です ね', 'Gute Idee!'],
        ['すみません ちょっと', 'Tut mir leid, da passt es gerade nicht …', [], 'Japaner sagen selten direkt Nein – ちょっと… reicht als Absage.'],
        ['あした|明日 ひま|暇 です か', 'Hast du morgen Zeit?'],
      ], G.invite, { conj: 'いく みる たべる:masen' }),
      L('p29c1l2', 'Mit & auch', `しか|shika|Hirsch, Reh|鹿
ひとりで|hitori de|allein|一人で
みんな|minna|alle
せんべい|senbei|Reiscracker|煎餅`, [
        ['ともだち|友達 と なら|奈良 に いきました|行きました', 'Ich bin mit Freunden nach Nara gefahren.'],
        ['わたし も いきたい|行きたい です', 'Ich will auch hin.'],
        ['ひとりで|一人で りょこう|旅行 します', 'Ich reise allein.'],
        ['しか|鹿 に せんべい|煎餅 を あげます', 'Ich gebe den Rehen Cracker.'],
      ], G.tomo),
      KL('p29c1k', 'Kanji: Bewegung & Woche', '出入買立毎週何', `でる|deru|hinausgehen|出る
いりぐち|iriguchi|Eingang|入口
まいしゅう|maishū|jede Woche|毎週
なんにん|nannin|wie viele Personen?|何人`),
      T('p29c1t'),
    ]),
    C('p29c2', 'Warum? Wer? Wann?', 'しつもん', [
      L('p29c2l1', 'Weil …', `どうして|dōshite|warum
つかれる|tsukareru|müde werden|疲れる
おなか|onaka|Bauch|お腹
すく|suku|leer werden (Hunger)|空く
のど|nodo|Hals, Kehle|喉`, [
        ['どうして です か', 'Warum?'],
        ['つかれました|疲れました から やすみます|休みます', 'Ich bin müde, deshalb ruhe ich mich aus.'],
        ['おなか|お腹 が すきました|空きました', 'Ich habe Hunger.'],
        ['のど|喉 が かわきました|渇きました', 'Ich habe Durst.'],
      ], G.kara),
      L('p29c2l2', 'Fragewörter', `だれ|dare|wer|誰
いつ|itsu|wann
どれ|dore|welches (von mehreren)
どう|dō|wie
どんな|donna|was für ein`, [
        ['あの ひと|人 は だれ|誰 です か', 'Wer ist die Person dort?'],
        ['いつ にほん|日本 に きました|来ました か', 'Wann bist du nach Japan gekommen?'],
        ['なら|奈良 は どう でした か', 'Wie war Nara?'],
        ['どんな たべもの|食べ物 が すき|好き です か', 'Was für Essen magst du?'],
      ], G.questions),
      KL('p29c2k', 'Kanji: Körper & Leute', '目耳口手足友名先生', `せんせい|sensei|Lehrer/in|先生
なまえ|namae|Name|名前
ともだち|tomodachi|Freund/in|友達
くち|kuchi|Mund|口
あし|ashi|Fuß, Bein|足`),
      T('p29c2t'),
    ]),
    C('p29c3', 'Locker reden', 'ふつうけい', [
      L('p29c3l1', 'Wörterbuch- & ない-Form', `うん|un|ja (locker)
ううん|uun|nein (locker)
ほんとう|hontō|wirklich|本当
やばい|yabai|krass (gut oder schlecht)`, [
        ['あした|明日 いく|行く', 'Ich gehe morgen hin. (locker)'],
        ['きょう|今日 は のまない|飲まない', 'Heute trinke ich nicht. (locker)'],
        ['なに|何 たべる|食べる', 'Was isst du? (locker)', [], 'Locker fällt を oft weg, Fragen erkennt man an der Betonung.'],
        ['うん いい よ', 'Ja, klar! (locker)'],
      ], G.plain, { conj: 'いく のむ たべる かう する くる ある:nai' }),
      L('p29c3l2', 'た-Form', `ぜんぜん|zenzen|gar nicht (mit Verneinung)|全然
たくさん|takusan|viel(e)
しゃしん|shashin|Foto|写真
はじめて|hajimete|zum ersten Mal|初めて`, [
        ['もう たべた|食べた', 'Schon gegessen. (locker)'],
        ['しか|鹿 を みた|見た', 'Ich habe Rehe gesehen. (locker)'],
        ['しゃしん|写真 を たくさん とった|撮った', 'Ich habe viele Fotos gemacht. (locker)'],
        ['ぜんぜん|全然 わからなかった|分からなかった', 'Ich habe gar nichts verstanden. (locker)'],
      ], G.ta, { conj: 'たべる みる とる いく する わかる:ta nakatta' }),
      KL('p29c3k', 'Kanji: Orte', '国店駅道社', `がいこく|gaikoku|Ausland|外国
きっさてん|kissaten|Café (klassisch)|喫茶店
えきまえ|ekimae|vor dem Bahnhof|駅前
じんじゃ|jinja|Schrein|神社`),
      T('p29c3t'),
    ]),
    C('p29c4', 'N5-Abschlussprüfung', 'しけん', [
      { id: 'p29n5', type: 'exam', title: 'JLPT-N5-Probeprüfung', level: 'N5', notes: [G.n5] },
    ]),
  ],
};

export const N5_PREFS = [SHIZUOKA, YAMANASHI, AICHI, KYOTO, NARA];

// Kultur-Stationen 4–8. Quiz: [Frage, richtig, [falsch…], Erklärung]
const CL = (id, title, facts, quiz) => ({ id, type: 'culture', title, facts, quiz });
export const CULTURE2 = {
  22: CL('k22', 'Shizuoka entdecken', [
    { t: 'Der Fuji – 3.776 m', x: '富士山 ist mit 3.776 m Japans höchster Berg. Er liegt genau auf der Grenze zwischen Shizuoka und Yamanashi.\n\nSeit 2013 ist er UNESCO-Welterbe – als heiliger Ort und Quelle der Kunst. Bestiegen wird er im Sommer (Juli bis Anfang September).', s: 'fuji' },
    { t: 'Grüner Tee', x: 'Shizuoka ist eine der wichtigsten Teeregionen Japans. Zusammen mit Kagoshima liefert es weit mehr als die Hälfte des japanischen Grüntees.\n\nDie Teefelder mit dem Fuji im Hintergrund sind eines der klassischen Fotomotive Japans.', s: 'tree' },
    { t: 'Stadt der Motoren & Musik', x: 'In Hamamatsu wurden Yamaha (1887, zuerst Orgeln und Klaviere), Suzuki und Honda (1948) gegründet.\n\nDie Stadt ist bis heute ein Zentrum für Musikinstrumente und Motorräder – spannend für angehende Ingenieure!', s: 'star' },
    { t: 'Ieyasus Ruhesitz', x: 'Tokugawa Ieyasu, der Gründer des Edo-Shogunats, verbrachte seinen Lebensabend in Sunpu – dem heutigen Shizuoka-Stadt. Er starb dort 1616.\n\nSein erstes Grab liegt im Schrein Kunōzan Tōshō-gū hoch über dem Meer.', s: 'torii' },
    { t: 'Kurios', x: 'Der schnellste Shinkansen (のぞみ Nozomi) rauscht durch ganz Shizuoka – ohne ein einziges Mal anzuhalten!\n\nUnd: Der Anbau von Wasabi (わさび) soll vor rund 400 Jahren im Dorf Utōgi in Shizuoka begonnen haben.', s: 'lantern' },
  ], [
    ['Wie hoch ist der Fuji?', '3.776 m', ['2.962 m', '4.478 m', '3.190 m'], 'Merkhilfe: „Mi-na-na-ro“ – 3-7-7-6.'],
    ['Zwischen welchen Präfekturen liegt der Fuji?', 'Shizuoka und Yamanashi', ['Shizuoka und Kanagawa', 'Yamanashi und Nagano', 'Tokio und Kanagawa'], 'Der Gipfel selbst gehört offiziell keiner der beiden Präfekturen eindeutig – ein alter Streit.'],
    ['Welche Firmen wurden in Hamamatsu gegründet?', 'Yamaha, Suzuki und Honda', ['Toyota, Nissan und Mazda', 'Sony, Panasonic und Sharp', 'Nintendo, Sega und Capcom'], 'Toyota sitzt in Aichi, Nintendo in Kyoto.'],
    ['Welcher Shinkansen hält NICHT in Shizuoka?', 'Nozomi', ['Kodama', 'Hikari', 'Alle halten dort'], 'Kodama hält überall, Hikari an manchen Bahnhöfen.'],
    ['Wo verbrachte Tokugawa Ieyasu seinen Lebensabend?', 'In Sunpu (Shizuoka)', ['In Edo (Tokio)', 'In Kyoto', 'In Nagoya'], 'Er starb dort 1616.'],
  ]),
  19: CL('k19', 'Yamanashi entdecken', [
    { t: 'Die fünf Fuji-Seen', x: 'Am Nordfuß des Fuji liegen die 富士五湖: Kawaguchi-ko, Yamanaka-ko, Sai-ko, Shōji-ko und Motosu-ko.\n\nDer alte 1000-Yen-Schein zeigte den Fuji, wie er sich im Motosu-See spiegelt („逆さ富士“ – umgedrehter Fuji). Der neue Schein von 2024 zeigt stattdessen Hokusais große Welle.', s: 'fuji' },
    { t: 'Takeda Shingen', x: 'Der Fürst Takeda Shingen (gest. 1573) herrschte über die Provinz Kai – das heutige Yamanashi.\n\nSein Banner trug die Zeichen 風林火山: schnell wie der Wind, still wie der Wald, angreifend wie das Feuer, unerschütterlich wie der Berg.', s: 'torii' },
    { t: 'Obstgarten Japans', x: 'Yamanashi ist Japans Nr. 1 bei Weintrauben (ぶどう) und Pfirsichen (もも).\n\nAus der Kōshū-Traube wird hier seit dem 19. Jahrhundert japanischer Wein gekeltert.', s: 'tree' },
    { t: 'Achterbahnen & Nudeln', x: 'Im Freizeitpark Fuji-Q Highland stehen einige der wildesten Achterbahnen der Welt – mit Blick auf den Fuji.\n\nNach dem Schreien: ほうとう (hōtō), dicke, flache Nudeln mit Kürbis in Miso-Suppe – das Leibgericht der Region.', s: 'star' },
  ], [
    ['Was war auf dem alten 1000-Yen-Schein zu sehen?', 'Der Fuji, gespiegelt im Motosu-See', ['Hokusais große Welle', 'Der Tokyo Tower', 'Ein Hirsch aus Nara'], 'Die große Welle ist auf dem NEUEN Schein (seit 2024).'],
    ['Was bedeutet das Motto 風林火山?', 'Wind, Wald, Feuer, Berg', ['Wasser, Erde, Luft, Feuer', 'Mut, Ehre, Treue, Kraft', 'Himmel, Mond, Sonne, Stern'], 'Schnell wie der Wind, still wie der Wald, angreifend wie Feuer, fest wie ein Berg.'],
    ['Wobei ist Yamanashi Japans Nummer 1?', 'Weintrauben und Pfirsiche', ['Reis und Sake', 'Äpfel und Kirschen', 'Tee und Wasabi'], 'Äpfel: Aomori. Tee: Shizuoka/Kagoshima.'],
    ['Was ist ほうとう?', 'Dicke Nudeln mit Kürbis in Miso-Suppe', ['Ein Süßgebäck', 'Ein Reiswein', 'Ein Volkstanz'], 'Typisches Wintergericht in Yamanashi.'],
  ]),
  23: CL('k23', 'Aichi entdecken', [
    { t: 'Heimat der drei Reichseiniger', x: 'Oda Nobunaga, Toyotomi Hideyoshi und Tokugawa Ieyasu – die drei Männer, die Japan im 16. Jahrhundert einten – stammten alle aus dem Gebiet des heutigen Aichi.', s: 'torii' },
    { t: 'Vom Webstuhl zum Auto', x: 'Toyota begann mit Webstühlen: Sakichi Toyoda erfand automatische Webstühle, sein Sohn Kiichirō gründete daraus die Autosparte.\n\nDie Stadt Koromo heißt seit 1959 „Toyota“. Aichi ist seit Jahrzehnten Japans Präfektur mit der größten Industrieproduktion.', s: 'star' },
    { t: 'Goldene Fische', x: 'Auf dem Dach der Burg Nagoya thronen zwei goldene しゃちほこ (shachihoko) – Fabelwesen mit Tigerkopf und Fischkörper, die vor Feuer schützen sollen.', s: 'lantern' },
    { t: 'Nagoya-Küche', x: 'みそカツ (Schnitzel mit roter Miso-Soße), てばさき (Hähnchenflügel), ひつまぶし (Aal auf Reis, in drei Varianten gegessen).\n\nUnd die „Morning“: Wer morgens in einem Café Kaffee bestellt, bekommt oft Toast und Ei gratis dazu!', s: 'coin' },
  ], [
    ['Womit fing die Firma Toyota an?', 'Mit Webstühlen', ['Mit Fahrrädern', 'Mit Nähmaschinen', 'Mit Schiffen'], 'Sakichi Toyoda erfand automatische Webstühle.'],
    ['Was steht auf dem Dach der Burg Nagoya?', 'Goldene Shachihoko', ['Ein goldener Drache', 'Zwei Steinlöwen', 'Ein Kranich aus Bronze'], 'Halb Tiger, halb Fisch – Schutz gegen Feuer.'],
    ['Was bekommt man in Nagoya morgens zum Kaffee oft gratis?', 'Toast und Ei', ['Eine Zeitung', 'Einen zweiten Kaffee', 'Miso-Suppe'], 'Die berühmte „Morning-Service“-Kultur.'],
    ['Woher stammten Nobunaga, Hideyoshi und Ieyasu?', 'Aus dem Gebiet des heutigen Aichi', ['Aus Kyoto', 'Aus Edo', 'Aus Kyūshū'], 'Owari und Mikawa – heute beide Aichi.'],
  ]),
  26: CL('k26', 'Kyoto entdecken', [
    { t: 'Über 1000 Jahre Hauptstadt', x: 'Von 794 bis 1868 war Kyoto (平安京 Heian-kyō) die Hauptstadt Japans – über 1000 Jahre lang.\n\n17 Tempel, Schreine und Burgen gehören zum UNESCO-Welterbe „Historisches Kyoto“.', s: 'torii' },
    { t: 'Tausend Tore', x: 'Am Fushimi Inari Taisha stehen rund 10.000 rote Torii hintereinander den Berg hinauf.\n\nDie Boten der Gottheit Inari sind Füchse (きつね) – du siehst sie überall als Statuen, oft mit einem Schlüssel im Maul.', s: 'torii' },
    { t: 'Der goldene Pavillon', x: 'Der Kinkaku-ji ist mit Blattgold überzogen. 1950 wurde er von einem jungen Mönch in Brand gesteckt und 1955 originalgetreu wieder aufgebaut.\n\nVom Kiyomizu-dera stammt die Redewendung „von der Bühne des Kiyomizu springen“ = einen mutigen Entschluss fassen.', s: 'lantern' },
    { t: 'Kurios: Nintendo', x: 'Nintendo wurde 1889 in Kyoto gegründet – als Hersteller von Hanafuda-Spielkarten! Der Hauptsitz ist bis heute in Kyoto.\n\nIm Juli findet das Gion-Matsuri statt, eines der drei großen Feste Japans – seit dem Jahr 869.', s: 'star' },
  ], [
    ['Von wann bis wann war Kyoto Hauptstadt?', '794 bis 1868', ['710 bis 784', '1603 bis 1868', '1185 bis 1333'], '710–784 war Nara Hauptstadt, 1185–1333 regierten die Samurai von Kamakura.'],
    ['Welches Tier ist der Bote am Fushimi Inari?', 'Der Fuchs', ['Der Hirsch', 'Der Affe', 'Der Kranich'], 'Hirsche sind die Boten in Nara.'],
    ['Womit begann Nintendo?', 'Mit Spielkarten (Hanafuda)', ['Mit Spielzeugautos', 'Mit Videospielen', 'Mit Brettspielen aus Holz'], 'Gegründet 1889 in Kyoto.'],
    ['Was passierte 1950 mit dem Kinkaku-ji?', 'Ein Mönch setzte ihn in Brand', ['Ein Erdbeben zerstörte ihn', 'Er wurde vergoldet', 'Er wurde Welterbe'], 'Er wurde 1955 wieder aufgebaut.'],
  ]),
  29: CL('k29', 'Nara entdecken', [
    { t: 'Die erste feste Hauptstadt', x: '710 wurde Heijō-kyō (平城京) in Nara die erste dauerhafte Hauptstadt Japans – bis 784.\n\nVorher zog der Hof mit jedem neuen Kaiser meist um.', s: 'torii' },
    { t: 'Der große Buddha', x: 'Im Tōdai-ji sitzt ein bronzener Buddha von rund 15 m Höhe, geweiht im Jahr 752.\n\nDie Halle (大仏殿) ist eines der größten Holzgebäude der Welt – und dabei kleiner als das Original!', s: 'lantern' },
    { t: 'Heilige Hirsche', x: 'Im Nara-Park leben über 1.000 frei laufende Hirsche (鹿 shika). Sie gelten als Boten der Götter des Kasuga-Schreins.\n\nFür しかせんべい (Hirsch-Cracker) verbeugen sie sich – verbeug dich zurück! Aber Vorsicht, sie können auch schubsen.', s: 'tama' },
    { t: 'Uralt', x: 'Der Hōryū-ji (gegründet 607) besitzt einige der ältesten Holzgebäude der Welt.\n\nIm Frühling verwandeln rund 30.000 Kirschbäume den Berg Yoshino in ein rosa Meer.', s: 'tree' },
  ], [
    ['Seit wann war Nara Hauptstadt?', '710', ['794', '1185', '645'], '794 zog die Hauptstadt nach Kyoto.'],
    ['Warum sind die Hirsche in Nara heilig?', 'Sie gelten als Boten der Götter', ['Sie retteten einen Kaiser', 'Sie sind sehr selten', 'Sie bringen Glück im Spiel'], 'Boten der Götter des Kasuga-Schreins.'],
    ['Was tun die Hirsche, wenn sie Cracker wollen?', 'Sie verbeugen sich', ['Sie singen', 'Sie setzen sich', 'Sie drehen sich im Kreis'], 'Höflich wie alle in Japan!'],
    ['Wann wurde der große Buddha geweiht?', '752', ['1252', '607', '1603'], '1252 ist der große Buddha von Kamakura.'],
  ]),
};
