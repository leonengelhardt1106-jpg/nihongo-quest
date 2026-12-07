// Lernpfad Teil 4: Präfekturen 19–30 (JLPT N3) – Miyazaki bis Shiga · Schwerpunkt Auslandssemester:
// Uni-Alltag, Bewerbung, Professoren & Keigo, Technik (Werkstoffe, Konstruktion, Fertigung, Elektrotechnik), Nebenjob, Wirtschaft.
// Gleiches Format wie course2.js/course3.js: Wörter 'kana|romaji|deutsch|kanji', Sätze ['tok|kanji tok …', 'Deutsch', [Alternativen], 'Hinweis']
import { L, KL, T, C } from './course2.js';

const G = {};

// ================= 19 · Miyazaki =================
Object.assign(G, {
  takachiho: { title: 'Takachiho – die Höhle der Sonnengöttin', text: 'Nach dem ältesten Mythos Japans versteckte sich die Sonnengöttin アマテラス (Amaterasu) beleidigt in einer Felsenhöhle (天岩戸). Die Welt wurde dunkel.\n\nDie anderen Götter feierten davor ein lautes Fest, eine Göttin tanzte – Amaterasu schaute neugierig heraus, und das Licht kam zurück.\n\nIn Takachiho (Miyazaki) wird dieser Tanz bis heute als 神楽 (kagura) aufgeführt – jeden Abend für Besucher.' },
  tame: { title: '〜ために – um … zu', text: 'Zweck ausdrücken:\nWörterbuchform + ために\nにほんご を べんきょう する ために、にほん に いきます。\n= Um Japanisch zu lernen, gehe ich nach Japan.\n\nNomen + の ために = für …\nけんこう の ために あるきます。= Für die Gesundheit gehe ich zu Fuß.\n\nWichtig: Beide Satzteile haben dieselbe Person, und das Verb vor ために ist etwas, das man bewusst TUN kann.' },
  youni: { title: '〜ように – damit …', text: 'Ziel, das man nicht direkt „machen“ kann:\nPotential / ない-Form / Zustands-Verben + ように\n\nわすれない ように メモ します。= Damit ich es nicht vergesse, notiere ich es.\nよく みえる ように まえ に すわります。= Damit ich gut sehe, setze ich mich nach vorne.\n\nFaustregel:\nために + Handlung, die ich steuere (いく, かう, べんきょう する)\nように + Fähigkeit/Zustand (みえる, できる, わすれない)' },
  ryugaku: { title: 'Auslandsstudium – die wichtigsten Wörter', text: 'りゅうがく (留学) = Studium im Ausland\nこうかんりゅうがく (交換留学) = Austauschstudium (z. B. Erasmus-Partnerschaft)\nりゅうがくせい = Austauschstudent/in\nだいがく / だいがくいん = Uni / Master- und Doktorstudium\nがくぶ (学部) = Fakultät · こうがくぶ = Ingenieurwissenschaften · けいざいがくぶ = Wirtschaft\nせんこう (専攻) = Hauptfach\nもうしこむ = sich bewerben · しめきり = Frist · しょうがくきん = Stipendium\n\nWirtschaftsingenieurwesen heißt übrigens けいえいこうがく (経営工学) oder こうぎょうけいえい.' },
  youniSuru: { title: '〜ように する – darauf achten, sich bemühen', text: 'Wörterbuchform / ない-Form + ように する\n= sich bemühen, etwas (regelmäßig) zu tun\n\nまいにち にほんご を はなす ように して います。\n= Ich achte darauf, jeden Tag Japanisch zu sprechen.\nあまい もの を たべない ように します。\n= Ich versuche, keine Süßigkeiten zu essen.\n\nVergleich:\n〜ように する = ich bemühe mich (aktiv)\n〜ように なる = es hat sich so entwickelt (Ergebnis): はなせる ように なりました = Jetzt kann ich sprechen.' },
  bakari: { title: '〜たばかり & 〜ばかり', text: 'た-Form + ばかり = gerade erst (gefühlt kurz her)\nにほん に きた ばかり です。= Ich bin gerade erst nach Japan gekommen.\n(Kann auch ein paar Wochen sein – es fühlt sich frisch an.)\n\nNomen + ばかり = nur, ständig\nまんが ばかり よんで います。= liest nur Manga.\nて-Form + ばかり いる = tut ständig nur …\nあそんで ばかり いる。= spielt nur.\n\nOft mit leichtem Vorwurf!' },
});
export const MIYAZAKI = {
  id: 'p45', pref: 45, title: 'Miyazaki – Mythen & Neubeginn', jp: '宮崎', subtitle: '〜ために, 〜ように, 〜ようにする, 〜たばかり · Auslandsstudium planen', theme: 'beach',
  chapters: [
    C('p45c1', 'Höhle der Sonnengöttin', 'たかちほ', [
      L('p45c1l1', 'Mythen', `しんわ|shinwa|Mythos|神話
かみさま|kamisama|Gottheit, Gott|神様
たいよう|taiyō|Sonne|太陽
かくれる|kakureru|sich verstecken|隠れる
おどる|odoru|tanzen|踊る`, [
        ['たいよう|太陽 の かみさま|神様 が いわや|岩屋 に かくれました|隠れました', 'Die Sonnengöttin versteckte sich in einer Felsenhöhle.'],
        ['せかい|世界 が くらく|暗く なりました', 'Die Welt wurde dunkel.'],
        ['ほか|他 の かみさま|神様 は そと|外 で おどりました|踊りました', 'Die anderen Götter tanzten draußen.'],
      ], G.takachiho, { conj: 'かくれる おどる:ta te' }),
      L('p45c1l2', 'Um … zu: 〜ために', `けんこう|kenkō|Gesundheit|健康
ちょきん|chokin|Ersparnis, sparen|貯金
しょうらい|shōrai|Zukunft|将来
ゆめ|yume|Traum|夢
りゅうがく|ryūgaku|Auslandsstudium|留学`, [
        ['けんこう|健康 の ために まいにち|毎日 あるきます|歩きます', 'Für die Gesundheit gehe ich jeden Tag spazieren.'],
        ['りゅうがく|留学 する ために ちょきん|貯金 して います', 'Ich spare, um im Ausland zu studieren.'],
        ['しょうらい|将来 の ために にほんご|日本語 を べんきょう|勉強 して います', 'Für meine Zukunft lerne ich Japanisch.'],
        ['ゆめ|夢 の ために がんばります|頑張ります', 'Für meinen Traum gebe ich alles.'],
      ], G.tame, { conj: 'いく べんきょうする はたらく:tame' }),
      L('p45c1l3', 'Damit …: 〜ように', `メモ|memo|Notiz
きこえる|kikoeru|hörbar sein, zu hören sein|聞こえる
ちこく|chikoku|Zuspätkommen|遅刻
めざましどけい|mezamashi-dokei|Wecker|目覚まし時計
うしろ|ushiro|hinten, hinter|後ろ`, [
        ['わすれない|忘れない ように メモ します', 'Damit ich es nicht vergesse, mache ich mir eine Notiz.'],
        ['うしろ|後ろ の ひと|人 にも きこえる|聞こえる ように はなします|話します', 'Ich spreche so, dass es auch die Leute hinten hören.'],
        ['ちこく|遅刻 しない ように めざましどけい|目覚まし時計 を セット しました', 'Damit ich nicht zu spät komme, habe ich den Wecker gestellt.'],
      ], G.youni, { conj: 'わすれる おくれる ねる:naiyouni' }),
      KL('p45c1k', 'Kanji: Götter & Sonne', '神太陽夢健康', `かみさま|kamisama|Gottheit|神様
たいよう|taiyō|Sonne|太陽
ゆめ|yume|Traum|夢
けんこう|kenkō|Gesundheit|健康
ふとい|futoi|dick|太い`),
      T('p45c1t'),
    ]),
    C('p45c2', 'Studium planen', 'りゅうがく', [
      L('p45c2l1', 'Austauschstudium', `こうかんりゅうがく|kōkan ryūgaku|Austauschstudium|交換留学
だいがくいん|daigakuin|Graduiertenschule (Master/Promotion)|大学院
がくぶ|gakubu|Fakultät|学部
せんこう|senkō|Hauptfach, Studienfach|専攻
きかいこうがく|kikai kōgaku|Maschinenbau|機械工学`, [
        ['わたし の せんこう|専攻 は きかいこうがく|機械工学 です', 'Mein Studienfach ist Maschinenbau.'],
        ['らいねん|来年 にほん|日本 の だいがく|大学 に こうかんりゅうがく|交換留学 する つもり です', 'Nächstes Jahr will ich ein Austauschstudium an einer japanischen Uni machen.'],
        ['こうがくぶ|工学部 で べんきょう|勉強 したい です', 'Ich möchte an der Fakultät für Ingenieurwissenschaften studieren.'],
      ], G.ryugaku, { conj: 'べんきょうする する:tai tame' }),
      L('p45c2l2', 'Die Bewerbung', `もうしこむ|mōshikomu|sich bewerben, sich anmelden|申し込む
しめきり|shimekiri|Frist, Deadline|締め切り
しょるい|shorui|Unterlagen, Dokumente|書類
しょうがくきん|shōgakukin|Stipendium|奨学金
すいせんじょう|suisenjō|Empfehlungsschreiben|推薦状`, [
        ['しょうがくきん|奨学金 に もうしこみました|申し込みました', 'Ich habe mich für ein Stipendium beworben.'],
        ['しめきり|締め切り は らいげつ|来月 の とおか|十日 です', 'Die Frist ist der 10. nächsten Monats.'],
        ['せんせい|先生 に すいせんじょう|推薦状 を おねがい|お願い しました', 'Ich habe den Professor um ein Empfehlungsschreiben gebeten.'],
        ['しょるい|書類 を わすれない|忘れない ように チェック して ください', 'Bitte prüfen Sie die Unterlagen, damit Sie nichts vergessen.'],
      ], null, { conj: 'もうしこむ だす:ta youni' }),
      L('p45c2l3', 'Darauf achten: 〜ようにする', `なるべく|narubeku|möglichst
しゅうかん|shūkan|Gewohnheit|習慣
すいみん|suimin|Schlaf|睡眠
よふかし|yofukashi|lange aufbleiben|夜更かし
ちゃんと|chanto|ordentlich, richtig`, [
        ['なるべく まいにち|毎日 にほんご|日本語 を はなす|話す ように して います', 'Ich achte darauf, möglichst jeden Tag Japanisch zu sprechen.'],
        ['よふかし|夜更かし しない ように します', 'Ich versuche, nicht lange aufzubleiben.'],
        ['ちゃんと すいみん|睡眠 を とる|取る ように して ください', 'Achte bitte darauf, genug zu schlafen.'],
        ['あたらしい|新しい しゅうかん|習慣 を つくりたい|作りたい です', 'Ich möchte mir eine neue Gewohnheit aufbauen.'],
      ], G.youniSuru, { conj: 'はなす ねる おきる:youni' }),
      KL('p45c2k', 'Kanji: Studium', '留専部類申', `りゅうがく|ryūgaku|Auslandsstudium|留学
せんこう|senkō|Hauptfach|専攻
がくぶ|gakubu|Fakultät|学部
しょるい|shorui|Unterlagen|書類
もうしこむ|mōshikomu|sich bewerben|申し込む`),
      T('p45c2t'),
    ]),
    C('p45c3', 'Sonne, Mango & Baseball', 'マンゴー', [
      L('p45c3l1', 'Gerade erst: 〜たばかり', `マンゴー|mangō|Mango
しゅうかく|shūkaku|Ernte|収穫
しんせん|shinsen|frisch|新鮮
とれる|toreru|geerntet werden; abgehen|取れる
あまさ|amasa|Süße|甘さ`, [
        ['この マンゴー は とれた|取れた ばかり です', 'Diese Mango ist gerade erst geerntet worden.'],
        ['にほん|日本 に きた|来た ばかり なので まだ よく わかりません|分かりません', 'Ich bin gerade erst nach Japan gekommen und verstehe noch nicht viel.'],
        ['しんせん|新鮮 な マンゴー は あまさ|甘さ が ちがいます|違います', 'Frische Mangos sind ganz anders süß.'],
      ], G.bakari, { conj: 'くる たべる はじめる:tabakari' }),
      L('p45c3l2', 'Nur …: 〜ばかり', `まんが|manga|Manga, Comic|漫画
ばかり|bakari|nur, ständig
たまに|tama ni|ab und zu
ほか|hoka|anderes, andere|他
ぜんぜん|zenzen|überhaupt nicht (mit Verneinung)|全然`, [
        ['おとうと|弟 は まんが|漫画 ばかり よんで|読んで います', 'Mein kleiner Bruder liest nur Manga.'],
        ['あそんで|遊んで ばかり いないで べんきょう|勉強 しなさい', 'Spiel nicht nur – lern auch mal!'],
        ['たまに は ほか|他 の もの も たべたい|食べたい です', 'Ab und zu möchte ich auch mal etwas anderes essen.'],
        ['ぜんぜん|全然 わかりません|分かりません', 'Ich verstehe überhaupt nichts.'],
      ], null, { conj: 'よむ あそぶ:te teiru' }),
      L('p45c3l3', 'Frühjahrs-Trainingslager', `やきゅう|yakyū|Baseball|野球
せんしゅ|senshu|Spieler/in, Athlet/in|選手
キャンプ|kyanpu|Trainingslager, Camp
おうえん|ōen|Anfeuern, Unterstützung|応援
しあい|shiai|Spiel, Wettkampf|試合`, [
        ['はる|春 は プロ やきゅう|野球 の キャンプ が あります', 'Im Frühling gibt es die Trainingslager der Profi-Baseballteams.'],
        ['せんしゅ|選手 は まいにち|毎日 れんしゅう|練習 して います', 'Die Spieler trainieren jeden Tag.'],
        ['みんな で おうえん|応援 しましょう', 'Lasst uns alle zusammen anfeuern!'],
        ['しあい|試合 に まけない|負けない ように がんばります|頑張ります', 'Ich gebe alles, um das Spiel nicht zu verlieren.'],
      ], null, { conj: 'まける かつ:naiyouni' }),
      KL('p45c3k', 'Kanji: Sport & Training', '選練球応他', `せんしゅ|senshu|Athlet/in|選手
れんしゅう|renshū|Übung, Training|練習
やきゅう|yakyū|Baseball|野球
おうえん|ōen|Anfeuern|応援
ほか|hoka|andere|他`),
      T('p45c3t'),
    ]),
  ],
};

// ================= 20 · Saga =================
Object.assign(G, {
  arita: { title: 'Arita – Geburtsort des japanischen Porzellans', text: '1616 fand der koreanische Töpfer 李参平 (Yi Sam-pyeong) bei Arita einen Stein, aus dem man Porzellan brennen kann. Damit begann die Porzellanherstellung in Japan.\n\nÜber den Hafen Imari brachten niederländische Händler das Porzellan nach Europa – dort hieß es einfach „Imari“. Die Manufaktur Meißen ahmte die Muster nach.\n\nBis heute brennt man in Arita bei weit über 1.000 °C.' },
  kata: { title: '〜かた – die Art und Weise', text: 'ます-Stamm + かた (方) = wie man etwas tut\n\nつくります → つくりかた (Herstellungsweise)\nつかいます → つかいかた (Gebrauch)\nよみます → よみかた (Lesung)\n\nAus を wird の:\nやきもの を つくる → やきもの の つくりかた\n\nする-Verben: べんきょう の しかた (Lernmethode).' },
  zairyo: { title: 'Werkstoffkunde auf Japanisch', text: 'ざいりょう (材料) = Werkstoff, Material\nきんぞく (金属) = Metall · てつ (鉄) = Eisen · こう (鋼) = Stahl · どう (銅) = Kupfer · アルミ = Aluminium\nセラミックス = Keramik · じゅし (樹脂) / プラスチック = Kunststoff\n\nかたい (硬い) = hart · もろい = spröde · やわらかい = weich\nきょうど (強度) = Festigkeit · ねつしょり (熱処理) = Wärmebehandlung\nおんど (温度) = Temperatur – 1300ど = 1300 Grad\n\n〜にくい / 〜やすい: われにくい = bricht schwer, さびやすい = rostet leicht.' },
  tokoro: { title: '〜ところ – gleich, gerade, eben', text: 'Drei Phasen einer Handlung:\n\nWörterbuchform + ところ = bin im Begriff, gleich …\nいま でる ところ です。= Ich gehe gleich los.\n\n〜て いる ところ = bin gerade dabei\nいま たべて いる ところ です。= Ich esse gerade.\n\nた-Form + ところ = habe gerade eben …\nいま ついた ところ です。= Ich bin gerade eben angekommen.\n\nUnterschied zu 〜たばかり: ところ = wirklich soeben (Minuten); ばかり = fühlt sich frisch an (auch Tage/Wochen).' },
  hazu: { title: '〜はず – müsste eigentlich', text: 'Einfache Form + はず です = müsste (logische Erwartung)\nかれ は もう ついた はず です。= Er müsste schon angekommen sein.\nNomen: Nomen + の はず · な-Adj.: な はず\n\n〜はず が ない = kann unmöglich sein\nそんな はず は ありません！= Das kann nicht sein!\n\nSicherheits-Skala:\nかもしれない (vielleicht) < でしょう (wahrscheinlich) < はず (müsste) < に ちがいない (ganz sicher)' },
  wake: { title: '〜わけ – darum also / nicht unbedingt', text: '〜わけ です = darum also, das erklärt es\nドイツ に ながく すんで いた から、ドイツご が じょうず な わけ です。\n= Er hat lange in Deutschland gelebt – darum also spricht er so gut Deutsch.\nどうりで … わけだ = kein Wunder, dass …\n\n〜わけ では ない = es ist nicht (unbedingt) so, dass …\nきらい な わけ では ありません。= Es ist nicht so, dass ich es nicht mag.\n\n〜わけ が ない = auf keinen Fall.' },
  chigainai: { title: '〜に ちがいない – ganz sicher', text: 'Einfache Form + に ちがいない = muss (ganz sicher) …\nこれ は おう の はか に ちがいない。= Das muss ein Königsgrab sein.\n\nKlingt eher geschrieben/erzählend. Im Gespräch: きっと 〜 と おもいます.\n\nおそらく = vermutlich (+ でしょう)\nたぶん = wahrscheinlich (lockerer)' },
});
export const SAGA = {
  id: 'p41', pref: 41, title: 'Saga – Porzellan & Ballons', jp: '佐賀', subtitle: '〜かた, 〜ところ, 〜はず, 〜わけ · Werkstoffe', theme: 'fuji',
  chapters: [
    C('p41c1', 'Porzellan aus Arita', 'ありたやき', [
      L('p41c1l1', 'Wie macht man das?', `やきもの|yakimono|Keramik, Töpferware|焼き物
つち|tsuchi|Erde, Ton|土
かま|kama|Brennofen|窯
つくりかた|tsukurikata|Herstellungsweise|作り方
かたち|katachi|Form|形`, [
        ['やきもの|焼き物 の つくりかた|作り方 を おしえて|教えて ください', 'Bitte zeigen Sie mir, wie man Keramik herstellt.'],
        ['つち|土 で かたち|形 を つくります|作ります', 'Man formt die Gestalt aus Ton.'],
        ['かま|窯 で ながい|長い じかん|時間 やきます|焼きます', 'Man brennt es lange im Ofen.'],
      ], [G.arita, G.kata], { conj: 'つくる やく:te ta' }),
      L('p41c1l2', 'Werkstoffe', `ざいりょう|zairyō|Werkstoff, Material|材料
きんぞく|kinzoku|Metall|金属
おんど|ondo|Temperatur|温度
かたい|katai|hart|硬い
われる|wareru|zerbrechen, springen|割れる`, [
        ['この ざいりょう|材料 は かたくて|硬くて われにくい|割れにくい です', 'Dieses Material ist hart und bricht schwer.'],
        ['せんさんびゃくど|1300度 いじょう|以上 の おんど|温度 で やきます|焼きます', 'Es wird bei über 1300 Grad gebrannt.'],
        ['きんぞく|金属 は ねつ|熱 で やわらかく|柔らかく なります', 'Metall wird durch Hitze weich.'],
      ], G.zairyo, { conj: 'われる つかう:yasui nikui' }),
      L('p41c1l3', 'Export nach Europa', `もよう|moyō|Muster|模様
ゆしゅつ|yushutsu|Export|輸出
ゆにゅう|yunyū|Import|輸入
ヨーロッパ|yōroppa|Europa
せかいじゅう|sekaijū|auf der ganzen Welt|世界中`, [
        ['ありたやき|有田焼 は ヨーロッパ に ゆしゅつ|輸出 されました', 'Arita-Porzellan wurde nach Europa exportiert.'],
        ['この さら|皿 の もよう|模様 は てがき|手描き です', 'Das Muster dieses Tellers ist handgemalt.'],
        ['にほん|日本 は てつ|鉄 を たくさん ゆにゅう|輸入 して います', 'Japan importiert viel Eisen.'],
        ['せかいじゅう|世界中 で つかわれて|使われて います', 'Es wird auf der ganzen Welt benutzt.'],
      ], null, { conj: 'つくる うる つかう:pass' }),
      KL('p41c1k', 'Kanji: Material & Hitze', '材熱温焼割形', `ざいりょう|zairyō|Material|材料
おんど|ondo|Temperatur|温度
やきもの|yakimono|Keramik|焼き物
わりびき|waribiki|Rabatt|割引
かたち|katachi|Form|形
おんせん|onsen|heiße Quelle|温泉`),
      T('p41c1t'),
    ]),
    C('p41c2', 'Ballon-Fiesta', 'バルーン', [
      L('p41c2l1', 'Gleich, gerade, eben: 〜ところ', `ききゅう|kikyū|Heißluftballon|気球
とぶ|tobu|fliegen|飛ぶ
うかぶ|ukabu|schweben, treiben|浮かぶ
ちゃくりく|chakuriku|Landung|着陸
りりく|ririku|Abheben, Start|離陸`, [
        ['いま ききゅう|気球 が とぶ|飛ぶ ところ です', 'Gleich hebt der Ballon ab.'],
        ['いま しゃしん|写真 を とって|撮って いる ところ です', 'Ich mache gerade Fotos.'],
        ['ききゅう|気球 が ちゃくりく|着陸 した ところ です', 'Der Ballon ist gerade eben gelandet.'],
        ['そら|空 に ききゅう|気球 が うかんで|浮かんで います', 'Am Himmel schweben Ballons.'],
      ], G.tokoro, { conj: 'とぶ でる たべる:rutokoro tatokoro' }),
      L('p41c2l2', 'Müsste: 〜はず', `てんきよほう|tenki yohō|Wetterbericht|天気予報
はず|hazu|müsste (Erwartung)
たしか|tashika|sicher; wenn ich mich recht erinnere|確か
かいじょう|kaijō|Veranstaltungsort|会場
はれ|hare|sonniges Wetter|晴れ`, [
        ['てんきよほう|天気予報 に よると あした|明日 は はれ|晴れ です', 'Laut Wetterbericht ist es morgen sonnig.'],
        ['あした|明日 は はれる|晴れる はず です', 'Morgen müsste es sonnig werden.'],
        ['たしか かいじょう|会場 は えき|駅 の ちかく|近く の はず です', 'Wenn ich mich recht erinnere, müsste der Veranstaltungsort nahe am Bahnhof sein.'],
        ['かれ|彼 が そんな こと を いう|言う はず が ありません', 'Er würde so etwas auf keinen Fall sagen.'],
      ], G.hazu, { conj: 'はれる つく くる:hazu' }),
      L('p41c2l3', 'Darum also: 〜わけ', `わけ|wake|Grund; darum also
どうりで|dōri de|kein Wunder
ひとごみ|hitogomi|Menschenmenge, Gedränge|人混み
ちゅうしゃじょう|chūshajō|Parkplatz|駐車場
いっぱい|ippai|voll; viel`, [
        ['きょう|今日 は まつり|祭り だ から ひとごみ|人混み が すごい わけ です', 'Heute ist ja das Fest – darum also das Gedränge.'],
        ['どうりで ちゅうしゃじょう|駐車場 が いっぱい な わけ です', 'Kein Wunder, dass der Parkplatz voll ist.'],
        ['きらい|嫌い な わけ では ありません', 'Es ist nicht so, dass ich es nicht mag.'],
      ], G.wake),
      KL('p41c2k', 'Kanji: Himmel & Wetter', '飛浮晴予確', `とぶ|tobu|fliegen|飛ぶ
うかぶ|ukabu|schweben|浮かぶ
はれ|hare|sonnig|晴れ
てんきよほう|tenki yohō|Wetterbericht|天気予報
たしか|tashika|sicher|確か`),
      T('p41c2t'),
    ]),
    C('p41c3', 'Yoshinogari & Ureshino', 'よしのがり', [
      L('p41c3l1', 'Ausgrabungen', `いせき|iseki|Ruinen, Ausgrabungsstätte|遺跡
はっくつ|hakkutsu|Ausgrabung|発掘
むら|mura|Dorf|村
ほる|horu|graben|掘る
れきし|rekishi|Geschichte|歴史`, [
        ['ここ は にせんねん|二千年 まえ|前 の むら|村 の いせき|遺跡 です', 'Das hier sind die Überreste eines 2000 Jahre alten Dorfes.'],
        ['つち|土 を ほったら|掘ったら どき|土器 が でて|出て きました', 'Als man die Erde aufgrub, kamen Tongefäße zum Vorschein.'],
        ['れきし|歴史 が すき|好き な ひと|人 に おすすめ です', 'Empfehlenswert für alle, die Geschichte mögen.'],
      ], null, { conj: 'ほる でる:tara ta' }),
      L('p41c3l2', 'Ganz sicher: 〜にちがいない', `ちがいない|chigainai|ganz sicher …|違いない
おそらく|osoraku|vermutlich
なぞ|nazo|Rätsel|謎
しんじる|shinjiru|glauben|信じる
おう|ō|König|王`, [
        ['これ は おう|王 の はか|墓 に ちがいない|違いない', 'Das muss ein Königsgrab sein.'],
        ['おそらく ここ に ひと|人 が すんで|住んで いた の でしょう', 'Vermutlich haben hier Menschen gelebt.'],
        ['その はなし|話 は まだ なぞ|謎 です', 'Diese Geschichte ist noch ein Rätsel.'],
        ['しんじられない|信じられない', 'Unglaublich!'],
      ], G.chigainai, { conj: 'しんじる すむ:pot' }),
      L('p41c3l3', 'Onsen der Schönheit', `はだ|hada|Haut|肌
すべすべ|subesube|glatt, seidig
びじん|bijin|schöne Frau, Schönheit|美人
ゆどうふ|yudōfu|Tofu in heißem Wasser|湯豆腐
よぶ|yobu|rufen, nennen|呼ぶ`, [
        ['うれしの|嬉野 の おんせん|温泉 に はいると|入ると はだ|肌 が すべすべ に なります', 'Wenn man im Onsen von Ureshino badet, wird die Haut ganz glatt.'],
        ['おんせん|温泉 の おゆ|お湯 で ゆどうふ|湯豆腐 を つくります|作ります', 'Mit dem Thermalwasser macht man Yudōfu.'],
        ['びじん|美人 の ゆ|湯 と よばれて|呼ばれて います', 'Es wird „Quelle der Schönheit“ genannt.'],
      ], null, { conj: 'よぶ いう:pass' }),
      KL('p41c3k', 'Kanji: Geschichte', '歴史村王信違', `れきし|rekishi|Geschichte|歴史
むら|mura|Dorf|村
おう|ō|König|王
しんじる|shinjiru|glauben|信じる
ちがいない|chigainai|ganz sicher|違いない`),
      T('p41c3t'),
    ]),
  ],
};

// ================= 21 · Yamaguchi =================
Object.assign(G, {
  kintai: { title: 'Kintai-kyō – Brücke aus fünf Bögen', text: 'Die Kintai-Brücke (錦帯橋) in Iwakuni überspannt den Fluss Nishiki mit fünf hölzernen Bögen auf Steinpfeilern. Gebaut 1673 – schon ein Jahr später riss ein Hochwasser sie weg, sie wurde sofort stabiler neu gebaut.\n\nSo hielt sie bis 1950, als ein Taifun sie zerstörte. 1953 wurde sie originalgetreu wieder aufgebaut. Die Holzteile werden regelmäßig erneuert – so wird das Zimmermanns-Wissen von Generation zu Generation weitergegeben.' },
  niyotte: { title: '〜によって – durch, von, je nach', text: '1) Urheber im Passiv (bei Erfindungen, Bauwerken, Werken):\nこの はし は きっかわ ひろよし によって つくられました。\n= Diese Brücke wurde von Kikkawa Hiroyoshi gebaut.\n\n2) Ursache: たいふう によって こわれました。= durch einen Taifun zerstört.\n\n3) je nach: ひと によって ちがいます。= ist von Person zu Person verschieden.\n\nVor Nomen: 〜による + Nomen → じしん による ひがい (Schäden durch das Erdbeben).' },
  kozo: { title: 'Konstruktion & Statik', text: 'せっけい (設計) = Konstruktion, Entwurf · せっけいず = Konstruktionszeichnung\nこうぞう (構造) = Struktur, Tragwerk\nけいさん (計算) = Berechnung\nかじゅう (荷重) = Last · おもさ = Gewicht\nささえる = tragen, stützen · はしら = Säule, Pfeiler\nずめん (図面) = technische Zeichnung · すんぽう (寸法) = Maß\nぶひん (部品) = Bauteil\n\nIn Japan sagt man oft CAD (キャド) und シミュレーション – wie bei uns.' },
  nitsuite: { title: '〜について – über, zu (Thema)', text: 'Nomen + について = über, bezüglich\nにほん の れきし について しらべます。= Ich recherchiere über japanische Geschichte.\n\nVor Nomen: について の\nかんきょう について の レポート = eine Arbeit über Umwelt\n\nAn der Uni ständig gebraucht: 〜について はっぴょう します (präsentiere über …), 〜について しつもん が あります (habe eine Frage zu …).' },
  fugu: { title: 'Fugu – der giftige Kugelfisch', text: 'Fugu (ふぐ) enthält in Leber und Eierstöcken ein tödliches Nervengift. Zubereiten darf ihn nur, wer eine spezielle Lizenz (めんきょ) hat.\n\nIn Shimonoseki nennt man ihn ふく – das klingt wie 福 (Glück). Der Markt Haedomari ist Japans wichtigster Umschlagplatz für Fugu.\n\nAm bekanntesten: ふぐさし – hauchdünnes Sashimi, so dünn, dass man das Muster des Tellers durchscheinen sieht.' },
  causpass: { title: 'Passiv-Kausativ – gezwungen werden', text: 'Kausativ (lassen/zwingen) + Passiv = man wird (gegen seinen Willen) dazu gebracht:\n\nたべる → たべさせる → たべさせられる\nのむ → のませる → のませられる (locker kurz: のまされる)\nする → させる → させられる\nくる → こさせる → こさせられる\n\nじょうし に ざんぎょう させられました。\n= Ich wurde vom Chef zu Überstunden gezwungen.\n\nDie Person, die zwingt, bekommt に.' },
  toshite: { title: '〜として & 〜にとって', text: 'Nomen + として = als (Rolle, Funktion)\nりゅうがくせい として にほん に きました。= Ich kam als Austauschstudent nach Japan.\n\nNomen + にとって = für (aus Sicht von)\nわたし にとって かぞく は いちばん たいせつ です。\n= Für mich ist die Familie das Wichtigste.\n\nNicht verwechseln mit の ために (für = zugunsten von).' },
  choshu: { title: 'Chōshū – Wiege der Premierminister', text: 'Das Fürstentum Chōshū (heute Yamaguchi) stürzte zusammen mit Satsuma (Kagoshima) 1868 das Shogunat.\n\nIn der kleinen Privatschule 松下村塾 von 吉田松陰 (Yoshida Shōin) in Hagi lernten viele spätere Anführer – darunter 伊藤博文 (Itō Hirobumi), Japans erster Premierminister.\n\nAus Yamaguchi stammen 8 Premierminister – mehr als aus jeder anderen Präfektur.' },
  toori: { title: '〜とおり – genau wie', text: 'Verb (た-/Wörterbuchform) + とおり(に) = genau so, wie …\nせんせい が いった とおり に やりました。\n\nNomen + の とおり / Nomen + どおり\nせつめいしょ の とおり に = laut Anleitung\nよてい どおり = planmäßig · しじ どおり = laut Anweisung\n\nIm Betrieb unverzichtbar: てじゅん (Ablauf), しじ (Anweisung), くみたて (Montage), てんけん (Inspektion).' },
});
export const YAMAGUCHI = {
  id: 'p35', pref: 35, title: 'Yamaguchi – Brücken & Fugu', jp: '山口', subtitle: '〜によって, 〜について, 〜として, Passiv-Kausativ · Konstruktion', theme: 'wave',
  chapters: [
    C('p35c1', 'Die Kintai-Brücke', 'きんたいきょう', [
      L('p35c1l1', 'Gebaut von …: 〜によって', `はし|hashi|Brücke|橋
アーチ|āchi|Bogen (Bauwerk)
もくざい|mokuzai|Bauholz|木材
ながす|nagasu|wegspülen, fließen lassen|流す
たてなおす|tatenaosu|wieder aufbauen|建て直す`, [
        ['この はし|橋 は いつつ|五つ の アーチ で できて います', 'Diese Brücke besteht aus fünf Bögen.'],
        ['はし|橋 は たいふう|台風 によって ながされました|流されました', 'Die Brücke wurde von einem Taifun weggerissen.'],
        ['さんねんご|三年後 に たてなおされました|建て直されました', 'Drei Jahre später wurde sie wieder aufgebaut.'],
        ['もくざい|木材 は ひと|人 の て|手 によって けずられます|削られます', 'Das Holz wird von Hand bearbeitet.'],
      ], [G.kintai, G.niyotte], { conj: 'つくる ながす たてる:pass' }),
      L('p35c1l2', 'Konstruktion', `せっけい|sekkei|Konstruktion, Entwurf|設計
こうぞう|kōzō|Struktur, Tragwerk|構造
けいさん|keisan|Berechnung|計算
おもさ|omosa|Gewicht|重さ
ささえる|sasaeru|tragen, stützen|支える`, [
        ['この はし|橋 の こうぞう|構造 は とても めずらしい|珍しい です', 'Die Konstruktion dieser Brücke ist sehr ungewöhnlich.'],
        ['はしら|柱 が はし|橋 の おもさ|重さ を ささえて|支えて います', 'Die Pfeiler tragen das Gewicht der Brücke.'],
        ['せっけい|設計 の まえ|前 に きちんと けいさん|計算 します', 'Vor dem Entwurf wird sorgfältig gerechnet.'],
      ], G.kozo, { conj: 'ささえる:teiru te' }),
      L('p35c1l3', 'Über …: 〜について', `レポート|repōto|Hausarbeit, Bericht
テーマ|tēma|Thema
ぎじゅつ|gijutsu|Technik, Technologie|技術
しりょう|shiryō|Material, Quellen, Unterlagen|資料
はっぴょう|happyō|Präsentation, Vortrag|発表`, [
        ['きんたいきょう|錦帯橋 の ぎじゅつ|技術 について レポート を かきます|書きます', 'Ich schreibe eine Hausarbeit über die Technik der Kintai-Brücke.'],
        ['としょかん|図書館 で しりょう|資料 を しらべました|調べました', 'Ich habe in der Bibliothek Material recherchiert.'],
        ['らいしゅう|来週 この テーマ について はっぴょう|発表 します', 'Nächste Woche halte ich einen Vortrag zu diesem Thema.'],
      ], G.nitsuite, { conj: 'しらべる かく:te ta' }),
      KL('p35c1k', 'Kanji: Bauen & Technik', '橋設構造技術', `はし|hashi|Brücke|橋
せっけい|sekkei|Konstruktion|設計
こうぞう|kōzō|Struktur|構造
ぎじゅつ|gijutsu|Technik|技術
せいぞう|seizō|Herstellung|製造`),
      T('p35c1t'),
    ]),
    C('p35c2', 'Fugu in Shimonoseki', 'ふぐ', [
      L('p35c2l1', 'Gift & Lizenz', `どく|doku|Gift|毒
めんきょ|menkyo|Lizenz; Führerschein|免許
しかく|shikaku|Qualifikation, Befähigung|資格
りょうりにん|ryōrinin|Koch, Köchin|料理人
さばく|sabaku|(Fisch) zerlegen|捌く`, [
        ['ふぐ に は どく|毒 が あります', 'Fugu hat Gift.'],
        ['めんきょ|免許 を もった|持った りょうりにん|料理人 しか さばけません|捌けません', 'Nur Köche mit Lizenz dürfen ihn zerlegen.'],
        ['しかく|資格 を とる|取る ために なんねん|何年 も べんきょう|勉強 します', 'Um die Qualifikation zu bekommen, lernt man jahrelang.'],
      ], G.fugu, { conj: 'さばく とる:pot' }),
      L('p35c2l2', 'Gezwungen werden', `ざんぎょう|zangyō|Überstunden|残業
じょうし|jōshi|Vorgesetzte/r|上司
むりやり|muriyari|gegen den Willen, gewaltsam|無理矢理
かたづける|katazukeru|aufräumen|片付ける
にがて|nigate|schlecht in; mag nicht|苦手`, [
        ['じょうし|上司 に ざんぎょう|残業 させられました', 'Ich wurde vom Chef zu Überstunden gezwungen.'],
        ['こども|子供 の とき|時 にがて|苦手 な やさい|野菜 を たべさせられました|食べさせられました', 'Als Kind musste ich Gemüse essen, das ich nicht mochte.'],
        ['へや|部屋 を かたづけさせられました|片付けさせられました', 'Ich musste (gezwungenermaßen) das Zimmer aufräumen.'],
      ], G.causpass, { conj: 'たべる のむ する かたづける:causpass' }),
      L('p35c2l3', 'Für mich, als …', `りゅうがくせい|ryūgakusei|Austauschstudent/in|留学生
たいせつ|taisetsu|wichtig, wertvoll|大切
けいけん|keiken|Erfahrung|経験
だいひょう|daihyō|Vertreter/in|代表
かち|kachi|Wert|価値`, [
        ['わたし にとって りゅうがく|留学 は たいせつ|大切 な けいけん|経験 です', 'Für mich ist das Auslandsstudium eine wichtige Erfahrung.'],
        ['りゅうがくせい|留学生 として にほん|日本 に きました|来ました', 'Ich bin als Austauschstudent nach Japan gekommen.'],
        ['クラス の だいひょう|代表 として はっぴょう|発表 しました', 'Ich habe als Vertreter der Klasse präsentiert.'],
        ['この けいけん|経験 は かち|価値 が あります', 'Diese Erfahrung ist wertvoll.'],
      ], G.toshite),
      KL('p35c2k', 'Kanji: Gift & Erlaubnis', '毒免許資格経', `どく|doku|Gift|毒
めんきょ|menkyo|Lizenz|免許
しかく|shikaku|Qualifikation|資格
きょか|kyoka|Erlaubnis|許可
けいけん|keiken|Erfahrung|経験`),
      T('p35c2t'),
    ]),
    C('p35c3', 'Wiege der Premierminister', 'ちょうしゅう', [
      L('p35c3l1', 'Politik', `せいじ|seiji|Politik|政治
しゅしょう|shushō|Premierminister/in|首相
せいふ|seifu|Regierung|政府
せんきょ|senkyo|Wahl|選挙
こっかい|kokkai|Parlament|国会`, [
        ['やまぐち|山口 から は しゅしょう|首相 が はちにん|八人 も でました|出ました', 'Aus Yamaguchi kamen ganze acht Premierminister.'],
        ['さいしょ|最初 の しゅしょう|首相 は いとう ひろぶみ|伊藤博文 です', 'Der erste Premierminister war Itō Hirobumi.'],
        ['らいげつ|来月 せんきょ|選挙 が あります', 'Nächsten Monat ist eine Wahl.'],
      ], G.choshu, { conj: 'でる なる えらぶ:ta' }),
      L('p35c3l2', 'Kalkplateau Akiyoshidai', `どうくつ|dōkutsu|Höhle|洞窟
ちか|chika|unterirdisch, Untergeschoss|地下
そうげん|sōgen|Grasland|草原
ひろがる|hirogaru|sich ausbreiten|広がる
いし|ishi|Stein|石`, [
        ['あきよしだい|秋吉台 に は ひろい|広い そうげん|草原 が ひろがって|広がって います', 'In Akiyoshidai erstreckt sich eine weite Graslandschaft.'],
        ['ちか|地下 に は おおきな|大きな どうくつ|洞窟 が あります', 'Unter der Erde gibt es eine große Höhle.'],
        ['どうくつ|洞窟 の なか|中 は なつ|夏 でも すずしい|涼しい です', 'In der Höhle ist es auch im Sommer kühl.'],
      ], null, { conj: 'ひろがる:teiru te' }),
      L('p35c3l3', 'Genau wie …: 〜とおり', `とおり|tōri|genau wie
せつめいしょ|setsumeisho|Anleitung|説明書
てじゅん|tejun|Ablauf, Vorgehensweise|手順
くみたてる|kumitateru|zusammenbauen, montieren|組み立てる
しじ|shiji|Anweisung|指示`, [
        ['せつめいしょ|説明書 の とおり に くみたてて|組み立てて ください', 'Bitte bauen Sie es genau nach Anleitung zusammen.'],
        ['せんせい|先生 が いった|言った とおり に やりました', 'Ich habe es genau so gemacht, wie der Lehrer gesagt hat.'],
        ['しじ|指示 どおり に てじゅん|手順 を まもって|守って ください', 'Bitte halten Sie den Ablauf laut Anweisung ein.'],
      ], G.toori, { conj: 'くみたてる まもる:te ta' }),
      KL('p35c3k', 'Kanji: Politik & Land', '政治首府石組', `せいじ|seiji|Politik|政治
しゅしょう|shushō|Premierminister/in|首相
せいふ|seifu|Regierung|政府
いし|ishi|Stein|石
くみたてる|kumitateru|montieren|組み立てる
なおす|naosu|heilen (Krankheit)|治す`),
      T('p35c3t'),
    ]),
  ],
};

// ================= 22 · Shimane =================
Object.assign(G, {
  izumo: { title: 'Izumo – wo sich die Götter treffen', text: 'Der Izumo-Taisha ist einer der ältesten und wichtigsten Schreine Japans. Hier wird 大国主 (Ōkuninushi) verehrt, der Gott der guten Verbindungen – 縁結び (enmusubi): Liebe, Freundschaft, Geschäftspartner.\n\nIm Oktober reisen der Legende nach alle Götter Japans nach Izumo. Im restlichen Land heißt der Monat darum 神無月 („Monat ohne Götter“), in Izumo 神在月 („Monat mit Göttern“).\n\nAchtung: Hier betet man mit 2 Verbeugungen, 4-mal Klatschen, 1 Verbeugung (sonst meist 2-2-1).' },
  sonkei: { title: 'Respektsprache (尊敬語)', text: 'Mit 尊敬語 hebst du die HANDLUNG einer höhergestellten Person an (Professor, Kunde, Gast).\n\nSonderwörter:\nいく/くる/いる → いらっしゃる\nたべる/のむ → めしあがる\nいう → おっしゃる\nみる → ごらんに なる\nする → なさる\nしって いる → ごぞんじ です\nくれる → くださる\n\nAchtung: ます-Form ist unregelmäßig: いらっしゃいます, おっしゃいます, なさいます, くださいます (nicht 〜ります).\n\nAlle anderen Verben: お + ます-Stamm + に なる\nまつ → おまちに なる · かえる → おかえりに なる' },
  prof: { title: 'Uni in Japan: Professoren & Seminare', text: 'きょうじゅ (教授) = Professor/in. Anrede immer: Nachname + せんせい (z. B. たなか せんせい).\n\nけんきゅうしつ (研究室) = Lehrstuhl / Labor. Im 4. Studienjahr kommt man in Japan in ein 研究室 und schreibt dort seine Abschlussarbeit – fast wie eine kleine Firma, mit festen Arbeitszeiten und Teambesprechungen.\n\nゼミ = Seminar · しどうきょういん (指導教員) = Betreuer/in · オフィスアワー = Sprechstunde\n\nTermine macht man meist per E-Mail – mehr dazu in Tottori.' },
  kenkyu: { title: 'Forschung & Abschlussarbeit', text: 'けんきゅう (研究) = Forschung\nかせつ (仮説) = Hypothese\nじっけん (実験) = Experiment, Versuch\nそくてい (測定) = Messung · はかる (測る) = messen\nごさ (誤差) = Messfehler, Abweichung\nけっか (結果) = Ergebnis · こうさつ (考察) = Diskussion, Auswertung\nろんぶん (論文) = wissenschaftliche Arbeit\nそつろん (卒論) = Bachelorarbeit · しゅうろん (修論) = Masterarbeit\nいんよう (引用) = Zitat · さんこうぶんけん (参考文献) = Literaturverzeichnis' },
  ginzan: { title: 'Iwami Ginzan – Silber für die Welt', text: 'Im 16. und 17. Jahrhundert förderte Japan etwa ein Drittel des Silbers der Welt – ein großer Teil davon kam aus der Mine Iwami Ginzan.\n\n2007 wurde sie UNESCO-Welterbe. Besonders gewürdigt wurde, dass man im Einklang mit der Natur arbeitete: Für die Schmelzöfen brauchte man viel Holz, also wurde der Wald gezielt nachgepflanzt.\n\nNachhaltigkeit vor 400 Jahren!' },
  rashii: { title: '〜らしい & 〜っぽい', text: 'Nomen + らしい = typisch, wie es sein soll\nはる らしい てんき = richtiges Frühlingswetter\nおとこ らしい = männlich (im positiven Sinn)\n(Daneben: らしい = „anscheinend“, Hörensagen – das kennst du schon.)\n\n〜っぽい = -lich, -artig, neigt zu (lockerer, oft negativ)\nこどもっぽい = kindisch\nわすれっぽい = vergesslich (ます-Stamm + っぽい)\nあきっぽい = verliert schnell das Interesse' },
  matsue: { title: 'Matsue – Burg & Gespenster', text: 'Die Burg Matsue gehört zu den nur zwölf Burgtürmen Japans, die im Original aus der Edo-Zeit erhalten sind. Seit 2015 ist sie Nationalschatz.\n\nDer Schriftsteller Lafcadio Hearn lebte 1890–91 in Matsue, heiratete eine Japanerin und nahm den Namen 小泉八雲 (Koizumi Yakumo) an. Sein Buch „Kwaidan“ (怪談) machte japanische Geistergeschichten weltweit bekannt.' },
});
export const SHIMANE = {
  id: 'p32', pref: 32, title: 'Shimane – Götter & Silber', jp: '島根', subtitle: 'Respektsprache (尊敬語), お〜になる · Professoren, Forschung', theme: 'temple',
  chapters: [
    C('p32c1', 'Izumo-Taisha', 'いずもたいしゃ', [
      L('p32c1l1', 'Monat der Götter', `えんむすび|enmusubi|Glück in Beziehungen (göttliche Verbindung)|縁結び
おまいり|omairi|Besuch zum Beten (Schrein/Tempel)|お参り
しめなわ|shimenawa|heiliges Strohseil|注連縄
あつまる|atsumaru|sich versammeln|集まる
はくしゅ|hakushu|Klatschen|拍手`, [
        ['じゅうがつ|十月 に は にほんじゅう|日本中 の かみさま|神様 が いずも|出雲 に あつまります|集まります', 'Im Oktober versammeln sich alle Götter Japans in Izumo.'],
        ['いずもたいしゃ|出雲大社 は えんむすび|縁結び で ゆうめい|有名 です', 'Der Izumo-Taisha ist für gute Verbindungen (Liebe) bekannt.'],
        ['ここ で は よんかい|四回 はくしゅ|拍手 を します', 'Hier klatscht man viermal.'],
        ['おおきな|大きな しめなわ|注連縄 が かかって います', 'Dort hängt ein riesiges heiliges Seil.'],
      ], G.izumo, { conj: 'あつまる:ta te' }),
      L('p32c1l2', 'Respektsprache: Sonderwörter', `いらっしゃる|irassharu|kommen, gehen, da sein (respektvoll)
めしあがる|meshiagaru|essen, trinken (respektvoll)|召し上がる
おっしゃる|ossharu|sagen (respektvoll)
ごらんになる|goran ni naru|ansehen (respektvoll)|ご覧になる
なさる|nasaru|tun (respektvoll)`, [
        ['しゃちょう|社長 は あした|明日 いらっしゃいます', 'Der Firmenchef kommt morgen.'],
        ['どうぞ めしあがって|召し上がって ください', 'Bitte greifen Sie zu.'],
        ['せんせい|先生 が そう おっしゃいました', 'Der Professor hat das so gesagt.'],
        ['この しりょう|資料 を ごらんになりました|ご覧になりました か', 'Haben Sie diese Unterlagen gesehen?'],
      ], G.sonkei, { conj: 'いく たべる いう みる する:sonkei' }),
      L('p32c1l3', 'Respektsprache: お〜になる', `しょうしょう|shōshō|einen Moment (höflich)|少々
おまちください|omachi kudasai|Bitte warten Sie|お待ちください
おかけください|okake kudasai|Bitte nehmen Sie Platz|お掛けください
ごぞんじ|gozonji|wissen, kennen (respektvoll)|ご存じ
おいそがしい|oisogashii|beschäftigt (respektvoll)|お忙しい`, [
        ['しょうしょう|少々 おまちください|お待ちください', 'Bitte warten Sie einen Moment.'],
        ['どうぞ おかけください|お掛けください', 'Bitte nehmen Sie Platz.'],
        ['せんせい|先生 は もう おかえりになりました|お帰りになりました', 'Der Professor ist schon nach Hause gegangen.'],
        ['この ニュース を ごぞんじ|ご存じ です か', 'Kennen Sie diese Nachricht?'],
      ], null, { conj: 'まつ かえる よむ かく:sonkei' }),
      KL('p32c1k', 'Kanji: Schrein & Gebet', '宮祭参礼願', `みや|miya|Schrein; Palast|宮
まつり|matsuri|Fest|祭り
おまいり|omairi|Besuch zum Beten|お参り
しつれい|shitsurei|Unhöflichkeit|失礼
おねがい|onegai|Bitte|お願い`),
      T('p32c1t'),
    ]),
    C('p32c2', 'Beim Professor', 'けんきゅうしつ', [
      L('p32c2l1', 'Sprechstunde', `きょうじゅ|kyōju|Professor/in|教授
けんきゅうしつ|kenkyūshitsu|Lehrstuhl, Labor; Professorenbüro|研究室
ゼミ|zemi|Seminar
そうだん|sōdan|Beratung, Rücksprache|相談
アポ|apo|Termin (Verabredung)`, [
        ['きょうじゅ|教授 に そうだん|相談 したい こと が あります', 'Ich möchte etwas mit dem Professor besprechen.'],
        ['けんきゅうしつ|研究室 は さんがい|三階 に あります', 'Der Lehrstuhl ist im 3. Stock.'],
        ['よねんせい|四年生 に なると ゼミ に はいります|入ります', 'Im vierten Jahr tritt man einem Seminar bei.'],
        ['メール で アポ を とりました|取りました', 'Ich habe per E-Mail einen Termin vereinbart.'],
      ], G.prof, { conj: 'はいる いく:ba' }),
      L('p32c2l2', 'Höflich fragen', `うかがう|ukagau|fragen; besuchen (bescheiden)|伺う
よろしい|yoroshii|gut, in Ordnung (höflich)
おじかん|ojikan|Ihre Zeit|お時間
ごつごう|gotsugō|Ihre Verfügbarkeit|ご都合
いただける|itadakeru|bekommen können (bescheiden)`, [
        ['いま|今 おじかん|お時間 よろしい でしょう か', 'Hätten Sie gerade einen Moment Zeit?'],
        ['ちょっと うかがいたい|伺いたい こと が ある の です が', 'Ich hätte da eine Frage …'],
        ['ごつごう|ご都合 は いかが です か', 'Wann passt es Ihnen?'],
        ['もう いちど|一度 せつめい|説明 して いただけません か', 'Könnten Sie es bitte noch einmal erklären?'],
      ]),
      L('p32c2l3', 'Forschung', `じっけん|jikken|Experiment, Versuch|実験
けっか|kekka|Ergebnis|結果
データ|dēta|Daten
ろんぶん|ronbun|wissenschaftliche Arbeit|論文
はかる|hakaru|messen|測る`, [
        ['じっけん|実験 の けっか|結果 を まとめました', 'Ich habe die Versuchsergebnisse zusammengefasst.'],
        ['データ が たりない|足りない ので もう いちど|一度 はかります|測ります', 'Weil die Daten nicht reichen, messe ich noch einmal.'],
        ['そつぎょう|卒業 する ために ろんぶん|論文 を かかなければ|書かなければ なりません', 'Um abzuschließen, muss ich eine Abschlussarbeit schreiben.'],
      ], G.kenkyu, { conj: 'はかる まとめる:ta te' }),
      KL('p32c2k', 'Kanji: Forschung', '実結果論相談', `じっけん|jikken|Experiment|実験
けっか|kekka|Ergebnis|結果
ろんぶん|ronbun|wissenschaftliche Arbeit|論文
そうだん|sōdan|Beratung|相談
けっこん|kekkon|Heirat|結婚`),
      T('p32c2t'),
    ]),
    C('p32c3', 'Silber & Gespenster', 'いわみぎんざん', [
      L('p32c3l1', 'Die Silbermine', `こうざん|kōzan|Bergwerk, Mine|鉱山
ぎん|gin|Silber|銀
しぜん|shizen|Natur|自然
かんきょう|kankyō|Umwelt|環境
みとめる|mitomeru|anerkennen|認める`, [
        ['むかし|昔 にほん|日本 は せかい|世界 の ぎん|銀 の さんぶんのいち|三分の一 を ほって|掘って いました', 'Früher förderte Japan ein Drittel des Silbers der Welt.'],
        ['この こうざん|鉱山 は しぜん|自然 を たいせつ|大切 に した こと が みとめられました|認められました', 'Bei dieser Mine wurde anerkannt, dass man die Natur schützte.'],
        ['かんきょう|環境 を まもる|守る こと は たいせつ|大切 です', 'Die Umwelt zu schützen ist wichtig.'],
      ], G.ginzan, { conj: 'まもる みとめる:pass' }),
      L('p32c3l2', 'Typisch & -lich: 〜らしい / 〜っぽい', `らしい|rashii|typisch für; anscheinend
こどもっぽい|kodomoppoi|kindisch|子供っぽい
わすれっぽい|wasureppoi|vergesslich|忘れっぽい
おばけ|obake|Gespenst|お化け
かいだん|kaidan|Gespenstergeschichte|怪談`, [
        ['きょう|今日 は はる|春 らしい てんき|天気 です', 'Heute ist richtiges Frühlingswetter.'],
        ['かれ|彼 は ちょっと こどもっぽい|子供っぽい です', 'Er ist ein bisschen kindisch.'],
        ['さいきん|最近 わすれっぽく|忘れっぽく なりました', 'In letzter Zeit bin ich vergesslich geworden.'],
        ['まつえ|松江 で こわい|怖い かいだん|怪談 を ききました|聞きました', 'In Matsue habe ich eine gruselige Gespenstergeschichte gehört.'],
      ], [G.rashii, G.matsue]),
      L('p32c3l3', 'Die Burg Matsue', `てんしゅかく|tenshukaku|Burgturm|天守閣
こくほう|kokuhō|Nationalschatz|国宝
ほり|hori|Burggraben|堀
ゆうらんせん|yūransen|Ausflugsboot|遊覧船
のこる|nokoru|übrig bleiben, erhalten sein|残る`, [
        ['まつえじょう|松江城 の てんしゅかく|天守閣 は こくほう|国宝 です', 'Der Burgturm von Matsue ist ein Nationalschatz.'],
        ['むかし|昔 の まま のこって|残って いる てんしゅかく|天守閣 は じゅうに|十二 しか ありません', 'Es gibt nur zwölf Burgtürme, die im Original erhalten sind.'],
        ['ゆうらんせん|遊覧船 で ほり|堀 を まわりました|回りました', 'Ich bin mit dem Ausflugsboot den Burggraben entlanggefahren.'],
      ], null, { conj: 'のこる まわる:teiru ta' }),
      KL('p32c3k', 'Kanji: Natur & Schätze', '然残宝城境', `しぜん|shizen|Natur|自然
のこる|nokoru|übrig bleiben|残る
こくほう|kokuhō|Nationalschatz|国宝
かんきょう|kankyō|Umwelt|環境
ざんぎょう|zangyō|Überstunden|残業`),
      T('p32c3t'),
    ]),
  ],
};

// ================= 23 · Tottori =================
Object.assign(G, {
  sakyu: { title: 'Tottori – Wüste am Meer', text: 'Die Sanddünen von Tottori (鳥取砂丘) ziehen sich rund 16 km an der Küste entlang – mit bis zu 47 m Höhenunterschied. Man kann auf Kamelen reiten!\n\nIm Sandmuseum (砂の美術館) entstehen jedes Jahr riesige Sandskulpturen zu einem anderen Land.\n\nTottori ist die Präfektur mit der kleinsten Bevölkerung Japans (gut eine halbe Million).' },
  kenjou: { title: 'Bescheidenheitssprache (謙譲語)', text: 'Mit 謙譲語 machst du DEINE EIGENE Handlung kleiner – und hebst so den anderen.\n\nSonderwörter:\nいく/くる → まいります\nいる → おります\nする → いたします\nいう → もうします\nたべる/のむ/もらう → いただきます\nみる → はいけん します\nきく/たずねる → うかがいます\nしって いる → ぞんじて おります\nあう → おめに かかります\n\nAlle anderen: お + ます-Stamm + する → おもち します (ich trage es Ihnen)\nする-Nomen: ご + Nomen + する → ごれんらく します, ごあんない します' },
  email: { title: 'E-Mail an eine/n Professor/in', text: 'けんめい (件名): Betreff – kurz und klar, z. B.「こうかんりゅうがく の ごそうだん」\n\nAufbau:\n1. Anrede: ○○せんせい / ○○きょうじゅ\n2. Eröffnung: おせわに なって おります。(Wenn noch kein Kontakt: とつぜん の メール で しつれい いたします。)\n3. Vorstellung: ドイツ の ○○だいがく の △△ と もうします。\n4. Anliegen: 〜に ついて ごそうだん させて いただきたく、ごれんらく いたしました。\n5. Schluss: おいそがしい ところ もうしわけ ありませんが、よろしく おねがい いたします。\n6. しょめい (Signatur): Name, Uni, Fach, E-Mail\n\nてんぷ (添付) = Anhang · へんしん (返信) = Antwort' },
  saseteitadaku: { title: '〜させて いただく – ich erlaube mir', text: 'Kausativ (て-Form) + いただく = (mit Ihrer Erlaubnis) darf ich …\n\nけっせき させて いただきます。= Ich muss leider fehlen.\nさんか させて いただけません か。= Dürfte ich teilnehmen?\nはっぴょう させて いただきます。= Ich präsentiere nun (mit Ihrer Erlaubnis).\n\nSehr häufig in E-Mails, Reden und im Beruf.' },
  yokai: { title: 'Mizuki Shigeru Road', text: 'In Sakaiminato wuchs der Mangazeichner 水木しげる (Mizuki Shigeru) auf – Schöpfer von „GeGeGe no Kitarō“, der berühmtesten Yōkai-Geschichte Japans.\n\nAuf der Mizuki Shigeru Road stehen über 170 Bronzefiguren von Yōkai – Kappa, Nurikabe, Ittan-momen … Selbst der Bahnhof und die Gullydeckel sind Yōkai-verziert.' },
  hodo: { title: '〜ほど 〜ない – nicht so … wie', text: 'A は B ほど + Verneinung = A ist nicht so … wie B\n\nとっとり は とうきょう ほど ひと が おおく ありません。\n= In Tottori gibt es nicht so viele Leute wie in Tokio.\nきょう は きのう ほど さむく ない。= Heute ist es nicht so kalt wie gestern.\n\nほど = Ausmaß:\nなきたい ほど うれしい = so froh, dass ich weinen könnte\n\nStatistik-Wörter: じんこう (Bevölkerung), わりあい (Anteil), へる (abnehmen), ふえる (zunehmen), 〜パーセント' },
});
export const TOTTORI = {
  id: 'p31', pref: 31, title: 'Tottori – Dünen & Yōkai', jp: '鳥取', subtitle: 'Bescheidenheitssprache (謙譲語), 〜させていただく · E-Mails an Professoren', theme: 'beach',
  chapters: [
    C('p31c1', 'Die Sanddünen', 'さきゅう', [
      L('p31c1l1', 'Wüste in Japan?', `すな|suna|Sand|砂
さきゅう|sakyū|Sanddüne|砂丘
さばく|sabaku|Wüste|砂漠
らくだ|rakuda|Kamel
あしあと|ashiato|Fußspur|足跡`, [
        ['とっとり|鳥取 に は おおきな|大きな さきゅう|砂丘 が あります', 'In Tottori gibt es eine große Sanddüne.'],
        ['まるで さばく|砂漠 の よう です', 'Es ist fast wie in einer Wüste.'],
        ['らくだ に のる|乗る こと が できます', 'Man kann auf einem Kamel reiten.'],
        ['すな|砂 の うえ|上 に あしあと|足跡 が のこって|残って います', 'Im Sand sind Fußspuren zurückgeblieben.'],
      ], G.sakyu, { conj: 'のる のこる:pot' }),
      L('p31c1l2', 'Bescheidenheitssprache: Sonderwörter', `まいる|mairu|gehen, kommen (bescheiden)|参る
いたす|itasu|tun (bescheiden)|致す
もうす|mōsu|heißen, sagen (bescheiden)|申す
はいけんする|haiken suru|ansehen (bescheiden)|拝見する
いただく|itadaku|bekommen; essen (bescheiden)|頂く`, [
        ['ドイツ から まいりました|参りました', 'Ich komme aus Deutschland.'],
        ['シュミット と もうします|申します', 'Ich heiße Schmidt.'],
        ['しりょう|資料 を はいけんしました|拝見しました', 'Ich habe mir die Unterlagen angesehen.'],
        ['あした|明日 また ごれんらく|ご連絡 いたします|致します', 'Ich melde mich morgen wieder.'],
      ], G.kenjou, { conj: 'いく いう みる する たべる:kenjou' }),
      L('p31c1l3', 'Bescheidenheitssprache: お〜する', `よろしければ|yoroshikereba|wenn es Ihnen recht ist
かしこまりました|kashikomarimashita|Sehr wohl, verstanden
おそれいります|osoreirimasu|Verzeihung; vielen Dank (sehr höflich)|恐れ入ります
れんらく|renraku|Kontakt, Benachrichtigung|連絡
あんない|annai|Führung, Information|案内`, [
        ['にもつ|荷物 を おもちします|お持ちします', 'Ich trage Ihnen das Gepäck.'],
        ['よろしければ ごあんない|ご案内 します', 'Wenn es Ihnen recht ist, führe ich Sie herum.'],
        ['かしこまりました', 'Sehr wohl.'],
        ['おそれいります|恐れ入ります が もう いちど|一度 おねがい|お願い します', 'Verzeihung, könnten Sie das bitte wiederholen?'],
      ], null, { conj: 'もつ おくる まつ:kenjou' }),
      KL('p31c1k', 'Kanji: Küste', '砂島港岸波', `すな|suna|Sand|砂
しま|shima|Insel|島
みなと|minato|Hafen|港
かいがん|kaigan|Küste|海岸
なみ|nami|Welle|波`),
      T('p31c1t'),
    ]),
    C('p31c2', 'E-Mail an den Professor', 'メール', [
      L('p31c2l1', 'Betreff & Anhang', `けんめい|kenmei|Betreff|件名
てんぷ|tenpu|Anhang (E-Mail)|添付
へんしん|henshin|Antwort (auf Nachricht)|返信
あてさき|atesaki|Empfänger, Adresse|宛先
しょめい|shomei|Signatur, Unterschrift|署名`, [
        ['けんめい|件名 は みじかく|短く わかりやすく|分かりやすく かきます|書きます', 'Den Betreff schreibt man kurz und verständlich.'],
        ['しょるい|書類 を てんぷ|添付 いたしました|致しました', 'Ich habe die Unterlagen angehängt.'],
        ['あてさき|宛先 を まちがえないで|間違えないで ください', 'Bitte vertippen Sie sich nicht beim Empfänger.'],
        ['おへんじ|お返事 を おまちして|お待ちして おります', 'Ich freue mich auf Ihre Antwort.'],
      ], G.email, { conj: 'まつ おくる:kenjou' }),
      L('p31c2l2', 'Feste Wendungen', `おせわになる|osewa ni naru|jemandem verbunden sein|お世話になる
もうしわけない|mōshiwakenai|es tut mir sehr leid|申し訳ない
さいわい|saiwai|zum Glück; es wäre schön|幸い
よろしく|yoroshiku|(Bitte um Wohlwollen)
とつぜん|totsuzen|plötzlich, unvermittelt|突然`, [
        ['いつも おせわになって|お世話になって おります', 'Vielen Dank für Ihre stete Unterstützung.'],
        ['とつぜん|突然 の メール で しつれい|失礼 いたします|致します', 'Entschuldigen Sie die unvermittelte E-Mail.'],
        ['おいそがしい|お忙しい ところ もうしわけ|申し訳 ありません', 'Entschuldigen Sie die Störung, obwohl Sie so beschäftigt sind.'],
        ['ごへんしん|ご返信 いただければ さいわい|幸い です', 'Über eine Antwort würde ich mich sehr freuen.'],
        ['どうぞ よろしく おねがい|お願い いたします|致します', 'Mit freundlichen Grüßen (Vielen Dank im Voraus).'],
      ]),
      L('p31c2l3', 'Ich erlaube mir …', `さんか|sanka|Teilnahme|参加
けっせき|kesseki|Abwesenheit, Fehlen|欠席
しゅっせき|shusseki|Anwesenheit|出席
ていしゅつ|teishutsu|Einreichung, Abgabe|提出
じゅぎょう|jugyō|Unterricht, Vorlesung|授業`, [
        ['じゅぎょう|授業 に さんか|参加 させて いただけません か', 'Dürfte ich an Ihrem Kurs teilnehmen?'],
        ['かぜ|風邪 の ため きょう|今日 は けっせき|欠席 させて いただきます', 'Wegen einer Erkältung muss ich heute leider fehlen.'],
        ['レポート を ていしゅつ|提出 させて いただきます', 'Hiermit reiche ich meine Hausarbeit ein.'],
      ], G.saseteitadaku, { conj: 'する かえる やすむ:caus' }),
      KL('p31c2k', 'Kanji: Kontakt', '連返件欠席', `れんらく|renraku|Kontakt|連絡
へんしん|henshin|Antwort|返信
けんめい|kenmei|Betreff|件名
けっせき|kesseki|Abwesenheit|欠席
しゅっせき|shusseki|Anwesenheit|出席`),
      T('p31c2t'),
    ]),
    C('p31c3', 'Yōkai & Birnen', 'ようかい', [
      L('p31c3l1', 'Die Yōkai-Straße', `ようかい|yōkai|Yōkai (Geisterwesen)|妖怪
どうぞう|dōzō|Bronzestatue|銅像
ふしぎ|fushigi|seltsam, rätselhaft|不思議
まんがか|mangaka|Mangazeichner/in|漫画家
こわがる|kowagaru|sich fürchten|怖がる`, [
        ['みち|道 に ようかい|妖怪 の どうぞう|銅像 が ならんで|並んで います', 'Entlang der Straße stehen Bronzestatuen von Yōkai.'],
        ['この まんがか|漫画家 は ようかい|妖怪 の まんが|漫画 で ゆうめい|有名 です', 'Dieser Mangazeichner ist für Yōkai-Manga berühmt.'],
        ['こども|子供 たち は ようかい|妖怪 を こわがって|怖がって います', 'Die Kinder fürchten sich vor den Yōkai.'],
        ['ふしぎ|不思議 な はなし|話 です ね', 'Was für eine seltsame Geschichte.'],
      ], G.yokai, { conj: 'こわがる:te teiru' }),
      L('p31c3l2', 'Die Birne des Jahrhunderts', `なし|nashi|Nashi-Birne|梨
みずみずしい|mizumizushii|saftig, frisch
しゅっか|shukka|Auslieferung (Ware)|出荷
のうか|nōka|Bauernhof; Bauer, Bäuerin|農家
ひんしゅ|hinshu|Sorte|品種`, [
        ['とっとり|鳥取 の なし|梨 は みずみずしくて おいしい です', 'Die Nashi-Birnen aus Tottori sind saftig und lecker.'],
        ['この ひんしゅ|品種 は ひゃくねん|百年 いじょう|以上 まえ|前 から つくられて|作られて います', 'Diese Sorte wird seit über 100 Jahren angebaut.'],
        ['のうか|農家 の ひと|人 が しゅっか|出荷 の じゅんび|準備 を して います', 'Die Bauern bereiten die Auslieferung vor.'],
      ], null, { conj: 'つくる:pass teiru' }),
      L('p31c3l3', 'Nicht so … wie: 〜ほど', `じんこう|jinkō|Bevölkerung|人口
へる|heru|abnehmen, weniger werden|減る
ふえる|fueru|zunehmen, mehr werden|増える
わりあい|wariai|Anteil, Verhältnis|割合
こうれいか|kōreika|Überalterung|高齢化`, [
        ['とっとり|鳥取 は にほん|日本 で いちばん|一番 じんこう|人口 が すくない|少ない けん|県 です', 'Tottori ist die Präfektur mit der kleinsten Bevölkerung Japans.'],
        ['とうきょう|東京 ほど ひと|人 が おおく|多く ありません', 'Es gibt nicht so viele Menschen wie in Tokio.'],
        ['じんこう|人口 が へって|減って こうれいか|高齢化 が すすんで|進んで います', 'Die Bevölkerung schrumpft und die Überalterung schreitet voran.'],
        ['こうれいしゃ|高齢者 の わりあい|割合 が ふえて|増えて います', 'Der Anteil älterer Menschen nimmt zu.'],
      ], G.hodo, { conj: 'へる ふえる すすむ:teiru' }),
      KL('p31c3k', 'Kanji: Wandel & Landwirtschaft', '減増農種化', `へる|heru|abnehmen|減る
ふえる|fueru|zunehmen|増える
のうか|nōka|Bauer|農家
ひんしゅ|hinshu|Sorte|品種
へんか|henka|Veränderung|変化`),
      T('p31c3t'),
    ]),
  ],
};

// ================= 24 · Ehime =================
Object.assign(G, {
  dogo: { title: 'Dōgo Onsen & Botchan', text: 'Dōgo Onsen in Matsuyama gilt als eines der ältesten Onsen Japans – der Legende nach rund 3000 Jahre alt. Das Hauptgebäude von 1894 gilt als eine der Inspirationen für das Badehaus in „Chihiros Reise ins Zauberland“.\n\nNatsume Sōseki (Gesicht auf dem alten 1000-Yen-Schein) unterrichtete hier und schrieb den Roman 坊っちゃん (Botchan, 1906), der in Matsuyama spielt.\n\nAußerdem ist Matsuyama die Heimat des Haiku-Dichters Masaoka Shiki.' },
  tehoshii: { title: '〜て ほしい – ich möchte, dass du …', text: 'Person + に + て-Form + ほしい = ich möchte, dass jemand …\nともだち に きて ほしい。= Ich möchte, dass mein Freund kommt.\n\nVerneint: 〜ないで ほしい = ich möchte nicht, dass …\nしんぱい しないで ほしい。\n\nHöflicher (an Höhergestellte nur so!):\n〜て いただきたい です / 〜て いただけません か\n\nUnterschied: 〜たい = ICH will etwas tun · 〜て ほしい = jemand ANDERES soll es tun.' },
  tagaru: { title: '〜たがる & 〜がる – Gefühle anderer', text: 'Auf Japanisch kann man nicht direkt in andere „hineinsehen“. Statt かれ は いきたい (er will gehen – klingt seltsam) sagt man:\n\nます-Stamm + たがる: かれ は いきたがって います。= Er will (sichtlich) gern gehen.\nい-Adjektiv ohne い + がる: さむがる (friert), こわがる (fürchtet sich), いやがる (sträubt sich), ほしがる (will haben)\n\nNomen: さむがり = jemand, der schnell friert.\nFür sich selbst: いきたい, さむい – ganz normal.' },
  shimanami: { title: 'Shimanami Kaidō – Radweg über das Meer', text: 'Die Shimanami Kaidō verbindet Onomichi (Hiroshima) mit Imabari (Ehime) über sechs Inseln – rund 70 km, und man kann sie komplett mit dem Fahrrad fahren!\n\nDie Kurushima-Kaikyō-Brücke (1999) ist die erste Dreifach-Hängebrücke der Welt: drei Hängebrücken hintereinander, zusammen rund 4 km lang.\n\nUnter der Brücke tobt eine der stärksten Gezeitenströmungen Japans.' },
  seizo: { title: 'Fertigung auf Japanisch', text: 'こうじょう (工場) = Fabrik, Werk · げんば (現場) = Ort des Geschehens, Werkhalle\nせいさん (生産) = Produktion · せいひん (製品) = Produkt\nぶひん (部品) = Bauteil · くみたて (組み立て) = Montage\nひんしつ (品質) = Qualität · けんさ (検査) = Prüfung · ひんしつかんり = Qualitätssicherung\nふりょうひん (不良品) = Ausschuss\nようせつ (溶接) = Schweißen · せんばん (旋盤) = Drehmaschine · フライスばん = Fräsmaschine\nねじ = Schraube · ボルト · ナット · こうぐ (工具) = Werkzeug\nてんけん (点検) = Inspektion, Wartung' },
  kaizen: { title: 'Kaizen & 5S', text: 'かいぜん (改善) = ständige Verbesserung in kleinen Schritten – weltweit bekannt durch das Toyota-Produktionssystem.\n\nむだ (無駄) = Verschwendung · こうりつ (効率) = Effizienz · げんいん (原因) = Ursache\n\nDie 5S kommen aus dem Japanischen:\nせいり (整理) = Aussortieren\nせいとん (整頓) = Ordnen\nせいそう (清掃) = Säubern\nせいけつ (清潔) = Sauberkeit erhalten\nしつけ (躾) = Disziplin\n\nIn japanischen Werkhallen hängen diese Wörter oft groß an der Wand.' },
  tsuide: { title: '〜ついでに – bei der Gelegenheit', text: 'Verb / Nomen + の + ついでに = wenn ich schon …, dann gleich auch\n\nさんぽ の ついでに パン を かいました。\n= Beim Spazierengehen habe ich nebenbei Brot gekauft.\nえき に いく ついでに てがみ を だします。\n\nせっかく = extra; wo … schon mal\nせっかく きた ん だ から = wo wir schon mal hier sind' },
});
export const EHIME = {
  id: 'p38', pref: 38, title: 'Ehime – Onsen, Brücken & Werften', jp: '愛媛', subtitle: '〜てほしい, 〜たがる, 〜ついでに · Fertigung & Kaizen', theme: 'wave',
  chapters: [
    C('p38c1', 'Dōgo Onsen', 'どうご', [
      L('p38c1l1', 'Literatur & Tradition', `しょうせつ|shōsetsu|Roman|小説
さっか|sakka|Schriftsteller/in|作家
はいく|haiku|Haiku|俳句
ぶたい|butai|Schauplatz; Bühne|舞台
でんとう|dentō|Tradition|伝統`, [
        ['どうごおんせん|道後温泉 は にほん|日本 で もっとも|最も ふるい|古い おんせん|温泉 の ひとつ|一つ です', 'Dōgo Onsen ist eines der ältesten Onsen Japans.'],
        ['この まち|町 は ゆうめい|有名 な しょうせつ|小説 の ぶたい|舞台 です', 'Diese Stadt ist Schauplatz eines berühmten Romans.'],
        ['まつやま|松山 は はいく|俳句 の まち|町 として も しられて|知られて います', 'Matsuyama ist auch als Stadt des Haiku bekannt.'],
      ], G.dogo, { conj: 'しる いう:pass' }),
      L('p38c1l2', 'Ich möchte, dass du …', `てつだい|tetsudai|Hilfe|手伝い
しんぱい|shinpai|Sorge|心配
ひとりぐらし|hitorigurashi|allein leben|一人暮らし
めんどう|mendō|lästig, mühsam|面倒
たよる|tayoru|sich verlassen auf|頼る`, [
        ['はは|母 は わたし に はやく|早く かえって|帰って きて ほしい と いいます|言います', 'Meine Mutter sagt, sie möchte, dass ich bald zurückkomme.'],
        ['あまり しんぱい|心配 しないで ほしい です', 'Ich möchte nicht, dass du dir zu viele Sorgen machst.'],
        ['ちょっと てつだって|手伝って ほしい ん です けど', 'Ich bräuchte kurz deine Hilfe …'],
        ['ひとりぐらし|一人暮らし は めんどう|面倒 な こと も おおい|多い です', 'Allein zu leben bringt auch viel Lästiges mit sich.'],
      ], G.tehoshii, { conj: 'てつだう くる まつ:tehoshii' }),
      L('p38c1l3', 'Er möchte gern …: 〜たがる', `ほしがる|hoshigaru|haben wollen (andere)|欲しがる
いやがる|iyagaru|sich sträuben, ungern tun|嫌がる
さむがり|samugari|kälteempfindlich (Person)|寒がり
きもち|kimochi|Gefühl|気持ち
ようす|yōsu|Zustand, Anschein|様子`, [
        ['むすこ|息子 は あたらしい|新しい ゲーム を ほしがって|欲しがって います', 'Mein Sohn will unbedingt ein neues Spiel.'],
        ['いぬ|犬 は おふろ|お風呂 を いやがります|嫌がります', 'Der Hund mag kein Bad.'],
        ['かのじょ|彼女 は にほん|日本 に いきたがって|行きたがって います', 'Sie möchte gern nach Japan.'],
        ['わたし は さむがり|寒がり です', 'Ich friere schnell.'],
      ], G.tagaru, { conj: 'いく たべる かう:tagaru' }),
      KL('p38c1k', 'Kanji: Gefühl & Alltag', '伝様欲暮配', `でんとう|dentō|Tradition|伝統
ようす|yōsu|Zustand|様子
ほしがる|hoshigaru|haben wollen|欲しがる
ひとりぐらし|hitorigurashi|allein leben|一人暮らし
しんぱい|shinpai|Sorge|心配
てつだう|tetsudau|helfen|手伝う`),
      T('p38c1t'),
    ]),
    C('p38c2', 'Brücken & Werften', 'しまなみ', [
      L('p38c2l1', 'Mit dem Rad über das Meer', `サイクリング|saikuringu|Radtour
わたる|wataru|überqueren|渡る
つりばし|tsuribashi|Hängebrücke|吊り橋
ながめ|nagame|Aussicht|眺め
こぐ|kogu|(Fahrrad) treten; rudern|漕ぐ`, [
        ['じてんしゃ|自転車 で しま|島 から しま|島 へ わたります|渡ります', 'Mit dem Fahrrad fährt man von Insel zu Insel.'],
        ['この はし|橋 は せかい|世界 で はじめて|初めて の さんれん|三連 つりばし|吊り橋 です', 'Diese Brücke ist die erste Dreifach-Hängebrücke der Welt.'],
        ['はし|橋 の うえ|上 から の ながめ|眺め は さいこう|最高 です', 'Die Aussicht von der Brücke ist fantastisch.'],
        ['ずっと じてんしゃ|自転車 を こいで|漕いで つかれました|疲れました', 'Vom ständigen Treten bin ich müde.'],
      ], G.shimanami, { conj: 'わたる こぐ:te ta' }),
      L('p38c2l2', 'Werften & Fabriken', `ぞうせん|zōsen|Schiffbau|造船
せいさん|seisan|Produktion|生産
せいひん|seihin|Produkt|製品
ひんしつ|hinshitsu|Qualität|品質
けんさ|kensa|Prüfung, Inspektion|検査`, [
        ['いまばり|今治 は にほん|日本 で ゆうめい|有名 な ぞうせん|造船 の まち|町 です', 'Imabari ist eine bekannte Schiffbaustadt Japans.'],
        ['この こうじょう|工場 で は ふね|船 の ぶひん|部品 を せいさん|生産 して います', 'In dieser Fabrik werden Schiffsteile produziert.'],
        ['しゅっか|出荷 の まえ|前 に ひんしつ|品質 を けんさ|検査 します', 'Vor der Auslieferung wird die Qualität geprüft.'],
      ], G.seizo, { conj: 'つくる しらべる:pass' }),
      L('p38c2l3', 'Kaizen', `かいぜん|kaizen|Verbesserung (Kaizen)|改善
むだ|muda|Verschwendung|無駄
こうりつ|kōritsu|Effizienz|効率
ふりょうひん|furyōhin|Ausschuss, fehlerhaftes Teil|不良品
げんいん|gen'in|Ursache|原因`, [
        ['むだ|無駄 を へらして|減らして こうりつ|効率 を あげましょう|上げましょう', 'Lasst uns Verschwendung reduzieren und die Effizienz steigern.'],
        ['ふりょうひん|不良品 の げんいん|原因 を しらべて|調べて ください', 'Bitte untersuchen Sie die Ursache des Ausschusses.'],
        ['げんば|現場 の ひと|人 が かいぜん|改善 の アイデア を だします|出します', 'Die Leute in der Werkhalle bringen Verbesserungsideen ein.'],
      ], G.kaizen, { conj: 'へらす あげる:te ta' }),
      KL('p38c2k', 'Kanji: Fertigung', '製産検査効原', `せいひん|seihin|Produkt|製品
せいさん|seisan|Produktion|生産
けんさ|kensa|Prüfung|検査
こうりつ|kōritsu|Effizienz|効率
げんいん|gen'in|Ursache|原因`),
      T('p38c2t'),
    ]),
    C('p38c3', 'Mandarinen & Handtücher', 'みかん', [
      L('p38c3l1', 'Saft aus dem Wasserhahn', `みかん|mikan|Mandarine
じゃぐち|jaguchi|Wasserhahn|蛇口
しぼる|shiboru|auspressen|絞る
かんきつ|kankitsu|Zitrusfrüchte|柑橘
ジュース|jūsu|Saft`, [
        ['えひめ|愛媛 は みかん で ゆうめい|有名 です', 'Ehime ist für Mandarinen bekannt.'],
        ['くうこう|空港 に は みかんジュース が でる|出る じゃぐち|蛇口 が あります', 'Am Flughafen gibt es einen Wasserhahn, aus dem Mandarinensaft kommt.'],
        ['しぼった|絞った ばかり の ジュース は おいしい です', 'Frisch gepresster Saft ist lecker.'],
      ], null, { conj: 'しぼる:ta tabakari' }),
      L('p38c3l2', 'Handtücher aus Imabari', `タオル|taoru|Handtuch
きゅうすい|kyūsui|Wasseraufnahme|吸水
やわらかい|yawarakai|weich|柔らかい
きじ|kiji|Stoff|生地
ブランド|burando|Marke`, [
        ['いまばり|今治 は タオル で ゆうめい|有名 です', 'Imabari ist berühmt für Handtücher.'],
        ['この タオル は やわらかくて|柔らかくて きゅうすい|吸水 が いい です', 'Dieses Handtuch ist weich und saugt gut.'],
        ['いまばりタオル|今治タオル は ゆうめい|有名 な ブランド です', 'Imabari-Handtücher sind eine bekannte Marke.'],
      ], null, { conj: 'やわらかい:ate aneg' }),
      L('p38c3l3', 'Bei der Gelegenheit: 〜ついでに', `ついでに|tsuide ni|bei der Gelegenheit, nebenbei
よる|yoru|vorbeischauen|寄る
とちゅう|tochū|unterwegs|途中
かえりみち|kaerimichi|Heimweg|帰り道
せっかく|sekkaku|extra; wo … schon mal`, [
        ['さんぽ|散歩 の ついでに パン を かいました|買いました', 'Beim Spazierengehen habe ich nebenbei Brot gekauft.'],
        ['かえりみち|帰り道 に スーパー に よりました|寄りました', 'Auf dem Heimweg bin ich beim Supermarkt vorbeigegangen.'],
        ['せっかく えひめ|愛媛 に きた|来た ん だ から みかん を たべよう|食べよう', 'Wo wir schon mal in Ehime sind – lass uns Mandarinen essen!'],
        ['とちゅう|途中 で あめ|雨 が ふって|降って きました', 'Unterwegs fing es an zu regnen.'],
      ], G.tsuide, { conj: 'よる たべる:vol ta' }),
      KL('p38c3k', 'Kanji: Unterwegs', '吸寄途散甘', `すう|suu|einatmen; rauchen|吸う
よる|yoru|vorbeischauen|寄る
とちゅう|tochū|unterwegs|途中
さんぽ|sanpo|Spaziergang|散歩
あまい|amai|süß|甘い`),
      T('p38c3t'),
    ]),
  ],
};

// ================= 25 · Kagawa =================
Object.assign(G, {
  sanuki: { title: 'Sanuki-Udon – die Udon-Präfektur', text: 'Kagawa ist die kleinste Präfektur Japans – und nennt sich selbst stolz „うどん県“ (Udon-Präfektur). Die Sanuki-Udon sind dick, eckig und haben viel こし (Bissfestigkeit).\n\nIn vielen Läden bedient man sich selbst (セルフ): Nudeln bestellen, selbst kurz in heißem Wasser erwärmen, つゆ (Brühe) darüber, Tempura und ねぎ (Lauchzwiebeln) nehmen, am Ende zahlen. Eine Schüssel kostet oft nur 300–500 Yen.\n\nPro Kopf isst man in Kagawa mit Abstand die meisten Udon in ganz Japan.' },
  yasui: { title: '〜やすい / 〜にくい – leicht / schwer zu …', text: 'ます-Stamm + やすい = leicht zu …\nます-Stamm + にくい = schwer zu …\n\nたべます → たべやすい (leicht zu essen)\nよみます → よみにくい (schwer zu lesen)\nわかります → わかりやすい (leicht verständlich)\n\nDas Ergebnis ist ein い-Adjektiv: たべやすくない, よみにくかった …\n\nAchtung: Bei Personen heißt 〜やすい oft „neigt zu“: かぜ を ひきやすい = erkältet sich leicht.' },
  tsuzukeru: { title: '〜つづける – weiter …, ununterbrochen', text: 'ます-Stamm + つづける = etwas weiter / ununterbrochen tun\n\nあめ が ふりつづけて います。= Es regnet ununterbrochen.\n3じかん あるきつづけました。= Ich bin drei Stunden durchgelaufen.\n\nAuch für lange Zeiträume:\nにほんご を べんきょう しつづけたい。= Ich möchte weiter Japanisch lernen.\n\nPassend dazu: さいご まで = bis zum Ende · ずっと = die ganze Zeit' },
  rishu: { title: 'Studieren in Japan: Kurse & Punkte', text: 'じゅぎょう / こうぎ (授業 / 講義) = Unterricht / Vorlesung\nたんい (単位) = Leistungspunkt (ähnlich wie ECTS)\nりしゅう する (履修) = einen Kurs belegen · りしゅうとうろく = Kursanmeldung\nひっしゅう (必修) = Pflichtfach · せんたく (選択) = Wahlfach\nきまつしけん (期末試験) = Semesterabschlussprüfung\nかこもん (過去問) = Altklausuren – heiß begehrt!\nきゅうこう (休講) = Vorlesung fällt aus\n\nIn Japan beginnt das Studienjahr im April. Das Semester heißt がっき (学期), die Unterrichtseinheit こま (meist 90 Minuten).' },
  hajimeru: { title: '〜はじめる / 〜おわる – anfangen / fertig werden', text: 'ます-Stamm + はじめる = anfangen zu …\nます-Stamm + おわる = mit … fertig werden\n\nレポート を かきはじめました。= Ich habe angefangen, die Hausarbeit zu schreiben.\nこの ほん、やっと よみおわった！= Endlich habe ich das Buch durchgelesen!\n\nZusammen mit 〜つづける kann man den ganzen Ablauf beschreiben:\nかきはじめる → かきつづける → かきおわる' },
  tabini: { title: '〜たびに – jedes Mal, wenn …', text: 'Wörterbuchform / Nomen + の + たびに = jedes Mal, wenn …\n\nこの きょく を きく たびに、にほん を おもいだす。\n= Jedes Mal, wenn ich dieses Lied höre, denke ich an Japan.\nりょこう の たびに おみやげ を かいます。\n= Bei jeder Reise kaufe ich Souvenirs.\n\nKlingt etwas gehobener als 〜とき は いつも.' },
  konpira: { title: 'Konpira-san – 785 Stufen', text: 'Der Schrein Kotohira-gū (こんぴらさん) ist der Schutzschrein der Seeleute. Bis zum Haupthaus steigt man 785 Steinstufen hinauf, bis zum inneren Schrein sind es sogar 1368.\n\nFrüher konnten Menschen, die selbst nicht reisen konnten, einen Hund mit einem Geldbeutel am Hals losschicken – den こんぴらいぬ. Pilger unterwegs halfen ihm weiter.\n\nUnterwegs: いき が きれる = außer Atem sein.' },
  naoshima: { title: 'Naoshima – die Kunstinsel', text: 'Auf der kleinen Insel Naoshima im Seto-Binnenmeer stehen Museen des Architekten 安藤忠雄 (Andō Tadao), oft halb in den Boden gebaut, damit sie die Landschaft nicht stören.\n\nBerühmt ist der gelbe Kürbis mit schwarzen Punkten von 草間彌生 (Kusama Yayoi) am Steg.\n\nAlle drei Jahre findet das Setouchi-Kunstfestival auf vielen Inseln statt.' },
  rashii: { title: '〜らしい & 〜っぽい', text: 'Nomen + らしい = typisch für …, wie es sich gehört\nこども らしい え = ein typisch kindliches Bild\nきょう は はる らしい てんき です。= Heute ist richtiges Frühlingswetter.\n\nNomen / ます-Stamm + っぽい = wirkt wie …, -ig (umgangssprachlich)\nこどもっぽい = kindisch · わすれっぽい = vergesslich · あきっぽい = verliert schnell die Lust\n\nらしい = positiv „so wie es sein soll“ · っぽい = „sieht so aus, ist es aber nicht ganz“' },
});
export const KAGAWA = {
  id: 'p37', pref: 37, title: 'Kagawa – Udon, Uni & Kunst', jp: '香川', subtitle: '〜やすい/にくい, 〜はじめる/おわる/つづける, 〜たびに, 〜らしい · Studienalltag', theme: 'sakura',
  chapters: [
    C('p37c1', 'Die Udon-Präfektur', 'うどんけん', [
      L('p37c1l1', 'Udon selbst gemacht', `うどん|udon|Udon (dicke Weizennudeln)
こし|koshi|Bissfestigkeit (Nudeln)
ゆでる|yuderu|(in Wasser) kochen|茹でる
つゆ|tsuyu|Nudelbrühe
セルフ|serufu|Selbstbedienung`, [
        ['かがわ|香川 は うどん で ゆうめい|有名 です', 'Kagawa ist berühmt für Udon.'],
        ['この うどん は こし が あって おいしい です', 'Diese Udon sind schön bissfest und lecker.'],
        ['セルフ の みせ|店 では じぶん|自分 で めん|麺 を あたためます|温めます', 'In Selbstbedienungsläden wärmt man die Nudeln selbst auf.'],
        ['めん|麺 を ゆでて|茹でて から つゆ を かけます', 'Man kocht die Nudeln und gießt dann die Brühe darüber.'],
      ], G.sanuki, { conj: 'ゆでる:te ta' }),
      L('p37c1l2', 'Leicht / schwer zu …', `ほそい|hosoi|dünn, schmal|細い
すべる|suberu|rutschen, ausrutschen|滑る
わかりやすい|wakariyasui|leicht verständlich|分かりやすい
じ|ji|Schriftzeichen; Handschrift|字
せつめい|setsumei|Erklärung|説明`, [
        ['ほそい|細い めん|麺 は たべやすい|食べやすい です', 'Dünne Nudeln sind leicht zu essen.'],
        ['ふとい|太い うどん は はし|箸 で つかみにくい です', 'Dicke Udon kann man schwer mit Stäbchen greifen.'],
        ['せんせい|先生 の せつめい|説明 は わかりやすい|分かりやすい です', 'Die Erklärungen des Lehrers sind leicht verständlich.'],
        ['かれ|彼 の じ|字 は よみにくい|読みにくい です', 'Seine Handschrift ist schwer zu lesen.'],
        ['この みち|道 は すべりやすい|滑りやすい から き|気 を つけて', 'Dieser Weg ist rutschig, pass auf!'],
      ], G.yasui, { conj: 'たべる よむ つかう:yasui nikui' }),
      L('p37c1l3', 'Es regnet und regnet', `ためいけ|tameike|Wasserspeicherteich|溜め池
みずぶそく|mizubusoku|Wassermangel|水不足
つづく|tsuzuku|andauern, weitergehen|続く
さいご|saigo|Ende, zuletzt|最後
めんせき|menseki|Fläche|面積`, [
        ['かがわ|香川 は めんせき|面積 が いちばん|一番 ちいさい|小さい けん|県 です', 'Kagawa ist die Präfektur mit der kleinsten Fläche.'],
        ['あめ|雨 が すくない|少ない ので ためいけ|溜め池 が たくさん あります', 'Weil es wenig regnet, gibt es viele Wasserspeicherteiche.'],
        ['なつ|夏 に みずぶそく|水不足 が つづきました|続きました', 'Im Sommer hielt der Wassermangel an.'],
        ['さいご|最後 まで あきらめないで はしりつづけました|走り続けました', 'Ich bin bis zum Schluss weitergelaufen, ohne aufzugeben.'],
      ], G.tsuzukeru, { conj: 'つづく:te ta' }),
      KL('p37c1k', 'Kanji: dünn & weiter', '細続最降', `ほそい|hosoi|dünn|細い
こまかい|komakai|fein, detailliert|細かい
つづく|tsuzuku|andauern|続く
さいご|saigo|zuletzt|最後
ふる|furu|(Regen) fallen|降る
おりる|oriru|aussteigen|降りる`),
      T('p37c1t'),
    ]),
    C('p37c2', 'Uni-Alltag', 'だいがく', [
      L('p37c2l1', 'Kurse belegen', `こうぎ|kōgi|Vorlesung|講義
たんい|tan'i|Leistungspunkt|単位
りしゅう|rishū|(Kurs) belegen|履修
ひっしゅう|hisshū|Pflichtfach|必修
せんたく|sentaku|Wahl; Wahlfach|選択`, [
        ['この こうぎ|講義 は ひっしゅう|必修 です', 'Diese Vorlesung ist ein Pflichtfach.'],
        ['そつぎょう|卒業 する には 124 たんい|単位 が ひつよう|必要 です', 'Für den Abschluss braucht man 124 Leistungspunkte.'],
        ['こんがっき|今学期 は 6 つ の じゅぎょう|授業 を りしゅう|履修 します', 'Dieses Semester belege ich sechs Kurse.'],
        ['せんたく|選択 の じゅぎょう|授業 は じぶん|自分 で えらべます|選べます', 'Wahlfächer kann man selbst auswählen.'],
      ], G.rishu, { conj: 'えらぶ:pot' }),
      L('p37c2l2', 'Prüfungszeit', `きまつしけん|kimatsu shiken|Semesterabschlussprüfung|期末試験
かこもん|kakomon|Altklausur|過去問
ふくしゅう|fukushū|Wiederholung (Lernstoff)|復習
よしゅう|yoshū|Vorbereitung (Lernstoff)|予習
てつや|tetsuya|die Nacht durchmachen|徹夜`, [
        ['きまつしけん|期末試験 の べんきょう|勉強 を はじめました|始めました', 'Ich habe angefangen, für die Abschlussprüfungen zu lernen.'],
        ['せんぱい|先輩 に かこもん|過去問 を もらいました', 'Ich habe von einem älteren Studenten Altklausuren bekommen.'],
        ['やっと レポート を かきおわりました|書き終わりました', 'Endlich habe ich die Hausarbeit fertig geschrieben.'],
        ['てつや|徹夜 する より まいにち|毎日 ふくしゅう|復習 した ほう が いい です', 'Statt die Nacht durchzumachen, ist es besser, täglich zu wiederholen.'],
      ], G.hajimeru, { conj: 'よむ かく たべる:hajimeru owaru' }),
      L('p37c2l3', 'Auf dem Campus', `きゅうこう|kyūkō|Ausfall (Vorlesung)|休講
がくしょく|gakushoku|Mensa|学食
けいじばん|keijiban|Schwarzes Brett|掲示板
サークル|sākuru|Uni-Club, AG
たびに|tabi ni|jedes Mal, wenn`, [
        ['きょう の こうぎ|講義 は きゅうこう|休講 だ と けいじばん|掲示板 に かいて|書いて ありました', 'Am Schwarzen Brett stand, dass die Vorlesung heute ausfällt.'],
        ['がくしょく|学食 の カレー は やすくて|安くて おいしい です', 'Das Curry in der Mensa ist billig und lecker.'],
        ['テニス の サークル に はいりました|入りました', 'Ich bin in den Tennis-Club eingetreten.'],
        ['しけん|試験 の たびに きんちょう|緊張 します', 'Vor jeder Prüfung bin ich nervös.'],
        ['この うた|歌 を きく|聞く たびに ドイツ を おもいだします|思い出します', 'Jedes Mal, wenn ich dieses Lied höre, denke ich an Deutschland.'],
      ], G.tabini),
      KL('p37c2k', 'Kanji: Studium', '単位必復期', `たんい|tan'i|Leistungspunkt|単位
かんたん|kantan|einfach|簡単
ひっしゅう|hisshū|Pflichtfach|必修
かならず|kanarazu|unbedingt|必ず
ふくしゅう|fukushū|Wiederholung|復習
きまつ|kimatsu|Semesterende|期末`),
      T('p37c2t'),
    ]),
    C('p37c3', 'Stufen & Kunst', 'こんぴら', [
      L('p37c3l1', '785 Stufen hinauf', `いしだん|ishidan|Steinstufen|石段
かいだん|kaidan|Treppe|階段
いき|iki|Atem|息
きれる|kireru|ausgehen (Atem); reißen|切れる
ちょうじょう|chōjō|Gipfel, oberstes Ende|頂上`, [
        ['こんぴらさん の いしだん|石段 は 785 だん|段 あります', 'Die Steintreppe von Konpira-san hat 785 Stufen.'],
        ['かいだん|階段 を のぼりつづけて|登り続けて いき|息 が きれました|切れました', 'Vom ständigen Treppensteigen war ich außer Atem.'],
        ['ちょうじょう|頂上 から うみ|海 が みえました|見えました', 'Von oben konnte man das Meer sehen.'],
        ['むかし|昔 は いぬ|犬 が かいぬし|飼い主 の かわり|代わり に おまいり|お参り しました', 'Früher pilgerten Hunde stellvertretend für ihre Besitzer.'],
      ], G.konpira, { conj: 'のぼる あるく:tsuzukeru' }),
      L('p37c3l2', 'Die Kunstinsel', `げいじゅつ|geijutsu|Kunst|芸術
さくひん|sakuhin|Werk (Kunst)|作品
てんじ|tenji|Ausstellung, ausstellen|展示
かぼちゃ|kabocha|Kürbis
けんちくか|kenchikuka|Architekt/in|建築家`, [
        ['なおしま|直島 は げいじゅつ|芸術 の しま|島 です', 'Naoshima ist eine Kunstinsel.'],
        ['ゆうめい|有名 な けんちくか|建築家 が びじゅつかん|美術館 を つくりました|作りました', 'Ein berühmter Architekt hat die Museen gebaut.'],
        ['みなと|港 に きいろい|黄色い かぼちゃ の さくひん|作品 が あります', 'Am Hafen steht ein gelbes Kürbis-Kunstwerk.'],
        ['この びじゅつかん|美術館 は ちか|地下 に てんじ|展示 されて います', 'In diesem Museum wird unterirdisch ausgestellt.'],
      ], G.naoshima, { conj: 'つくる:pass' }),
      L('p37c3l3', 'Typisch & -ig: 〜らしい / 〜っぽい', `うつくしい|utsukushii|schön|美しい
わすれっぽい|wasureppoi|vergesslich|忘れっぽい
こどもっぽい|kodomoppoi|kindisch|子供っぽい
しぜん|shizen|Natur|自然
けしき|keshiki|Landschaft|景色`, [
        ['きょう は はる|春 らしい いい てんき|天気 です', 'Heute ist richtiges Frühlingswetter.'],
        ['せとないかい|瀬戸内海 の けしき|景色 は うつくしい|美しい です', 'Die Landschaft am Seto-Binnenmeer ist wunderschön.'],
        ['わたし は わすれっぽい|忘れっぽい ので メモ を します', 'Ich bin vergesslich, deshalb mache ich mir Notizen.'],
        ['そんな こどもっぽい|子供っぽい こと を いわないで|言わないで', 'Sag doch nicht so kindische Sachen.'],
      ], G.rashii),
      KL('p37c3k', 'Kanji: Schönheit & Stufen', '美段息階', `うつくしい|utsukushii|schön|美しい
びじゅつかん|bijutsukan|Kunstmuseum|美術館
いしだん|ishidan|Steinstufen|石段
いき|iki|Atem|息
かいだん|kaidan|Treppe|階段
にかい|nikai|erster Stock|二階`),
      T('p37c3t'),
    ]),
  ],
};
