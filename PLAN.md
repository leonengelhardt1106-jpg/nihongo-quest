# Nihongo Quest – Projektplan

> Diese Datei ist das „Gedächtnis" des Projekts. Nach einem Kontext-Reset oder in einer neuen Sitzung: **zuerst diese Datei lesen**, dann beim aktuellen Stand weitermachen.

## Ziel
Eine Japanisch-Lern-App im **Retro-/Pixel-Stil** für **iPad (iOS)**, nur für einen Nutzer (privat, nicht zur Veröffentlichung).
Lernziel Stufe 1: **Reise-ready (A2 / JLPT N5–N4)** – 2 Wochen Urlaub in Japan allein meistern.
Lernziel Stufe 2 (später): **Auslandssemester (B1 / N3)** inkl. Fachvokabular Maschinenbau & Wirtschaft (Nutzer studiert Wirtschaftsingenieurwesen/Maschinenbau, Ausbildung Industriemechaniker).

## Technik
- Reine **Web-App / PWA** (HTML, CSS, Vanilla-JS als ES-Module), **kein Build-Schritt**.
- Hosting: **GitHub Pages** aus `main` (Root). URL: `https://leonengelhardt1106-jpg.github.io/nihongo-quest/`
- Installation: Safari → Teilen → „Zum Home-Bildschirm“.
- Offline: Service Worker (`sw.js`), **bei jedem Deploy `VERSION` in `sw.js` erhöhen**.
- Speichern: `localStorage` (Schlüssel `nq-state`), Gerät-ID & Token separat (`nq-device`, `nq-sync`).
- **Geräteübergreifender Sync**: privates Repo `nihongo-save` (Datei `save.json`) über GitHub-API mit fine-grained Token (nur Contents R/W auf dieses Repo). Token nur lokal auf dem Gerät.
  - Merge ohne Datenverlust: Zähler (XP, Münzen verdient/ausgegeben) **pro Gerät** (G-Counter, Summe), Tage-XP pro Gerät, Lektionen = Vereinigung, Items = neuester Stand, Einstellungen = neuester Zeitstempel.
- Sprachausgabe: Web Speech API (`ja-JP`, iOS-Stimmen Kyoko/Otoya).
- Sound/Musik: Web Audio API, alles live generiert (Chiptune). Keine Audiodateien.
- iPad hat **keinen Vibrationsmotor** → stattdessen Screen-Shake, Blitz, Partikel, Sound.
- Schrift: Pixel-Font „DotGothic16“ (OFL, lokal in `fonts/`) für UI; Japanisch zum Lernen in klarer Systemschrift (Hiragino).

## Nutzer-Entscheidungen (verbindlich)
1. Völliger Anfänger. Ziel langfristig fließend; jetzt Fokus Reise (A2), später Auslandssemester (B1).
2. App-Sprache **Deutsch**; wenn keine 1:1-Übersetzung existiert → Englisch.
3. Repo: `leonengelhardt1106-jpg/nihongo-quest` (public).
4. Romaji: automatisch (sichtbar am Anfang, ab Abschnitt 4 aus) **+ manueller Schalter** (Auto/An/Aus).
5. Themen: Alltag, Smalltalk, Reisen, Essen in Japan; später Arbeit & Technik (Studium).
6. **Keine Herzen im Lernpfad.** HP nur in der Arena. **Jeder Fehler wird erklärt.**
7. XP kommt aus dem Lernpfad → Spieler-Level. In der Arena: Waffen etc. freischalten, Level-gebundene Gegner. Nach Abschluss eines Kapitels wird dessen **Boss** in der Arena freigeschaltet (= Wiederholung).
8. **Münzen + Shop** (Waffen, Tränke, Items).
9. Aufgaben-Mix: Multiple Choice, Wortbausteine, **selbst Japanisch tippen (japanische Tastatur ist Pflicht)**, auch ganze Sätze; Hören.
   Kana & Kanji gelten beide als richtig, mehrere Satzvarianten hinterlegen, Knopf „Ich hatte recht“.
10. **Musik**: eigene Chiptune-Kompositionen mit japanischen Tonleitern (Miyako-bushi, Yo, In) + Arrangements **gemeinfreier** trad. Lieder (Sakura Sakura, Kōjō no Tsuki, Kagome Kagome, Sōran Bushi …). Keine geschützte Anime-/Spielmusik. Soundeffekte für Erfolge, Level-Up, Boss besiegt. Abschaltbar.
11. Japanische Kultur/Sagen einbauen (Yōkai als Gegner: Kappa, Tengu, Oni, Kitsune …; Reise durch Japan als Karte).

## App-Aufbau
- 🗺️ **Lernpfad**: Abschnitte (Regionen) → Kapitel (Orte) → Felder (Lektionen) → Kapiteltest. Felder schalten nacheinander frei.
- ⚔️ **Arena**: Bosse/Yōkai, Spieler-Level aus XP, HP, Waffen, Shop, Münzen.
- あ **Kana-Dojo**: alle Tabellen (Grund, Dakuten, Kombinationen, Katakana-Erweitert), Tests, Zeitangriff, Fehlertraining.
- 漢 **Kanji-Dojo**: N5/N4 (~250+), Lesungen, Beispiele, Zeichnen (Finger/Pencil), Tests.
- 👤 **Profil**: Streak, Tagesziel, Statistik, Erfolge, Einstellungen, Sync, Backup.
- Wiederholungssystem (Leitner/SRS) für alle Items.

## Präfektur-Reise (seit Phase 2c, Nutzerwunsch)
- **Jede Präfektur = ein Kapitel** (SECTIONS in course.js, Feld `pref` = JIS-Code). Darin Etappen (chapters) + am Ende Etappe „Kultur & Geschichte“ (type 'culture': Faktenkarten + Quiz).
- **Pfad läuft von unten nach oben**: unten Chiba (Narita), oben Hokkaidō + **Endboss „JLPT N1“** (übertrieben, gesperrt).
- Route „Urlaubsorte zuerst“ (prefs.js `PREFS` in dieser Reihenfolge): Chiba → Tokio → Kanagawa → Shizuoka → Yamanashi → Aichi → Kyoto → Nara → Osaka → Hyōgo → Hiroshima → Okayama → Fukuoka → Kumamoto → Ōita → Miyazaki → Kagoshima → Okinawa → Nagasaki → Saga → Yamaguchi → Shimane → Tottori → Ehime → Kōchi → Tokushima → Kagawa → Wakayama → Mie → Shiga → Fukui → Ishikawa → Toyama → Gifu → Nagano → Niigata → Gunma → Tochigi → Ibaraki → Saitama → Fukushima → Miyagi → Yamagata → Iwate → Akita → Aomori → Hokkaidō.
- Karte: echte Präfekturgrenzen (Natural Earth, gemeinfrei) gerastert in js/data/prefs.js (scratchpad prefs.py), Ansicht pro Region herangezoomt, aktuelle Präfektur leuchtet.
- Inhalte pro Präfektur: Alltagsvokabeln/Sätze + Geschichte/Bedeutung der Präfektur.
- JLPT-Staffelung (grob): N5 ≈ Präfekturen 1–8, N4 ≈ 9–18, N3 ≈ 19–30, N2 ≈ 31–40 (alle 1026 Grundschul-Kanji), N1 ≈ Rest + Endboss. Nutzer will erst bis ~N5/N4, mehr auf Anfrage. Ziel: 2 Wochen Urlaub (≈N5–N4), später Auslandssemester (≈N3–N2).
- Optik: Pixel-Look + Bloom/Glow (Kirschblüten rosa Schimmer, Laternen warm, aktueller Knoten leuchtet). Filter nicht animieren (iPad-Performance).
- Fertig: 1 Chiba (Hiragana+Kultur), 2 Tokio (Katakana, Begrüßen, Vorstellen, Zahlen, Restaurant + Kultur), 3 Kanagawa (Bahn, Wege, Uhrzeit, Sehenswürdigkeiten + Kultur).
- Nächste: Shizuoka (Fuji, Hotel/Ryokan), Yamanashi, Aichi, Kyoto (Einkaufen, Tempel), Nara, Osaka (Essen, Smalltalk) …

## Phasen & Status
| Phase | Inhalt | Status |
|---|---|---|
| 1 | Grundgerüst, Retro-Design, Lernpfad-Karte, Kana-Dojo, Speichern, PWA, Sync | ✅ fertig (Pages + Sync-Token durch Nutzer einrichten) |
| 2a | Abschnitt 3 (Tokio), Sätze/Zahlen-Engine, Reisekarte, Hörpause, Deko | ✅ fertig |
| 2c | Präfektur-Reise: Umbau, Karte von unten nach oben, Kanagawa, Kultur-Etappen, Bloom, Effekte | ✅ fertig |
| 2d | Weitere Präfekturen bis N5 (Shizuoka … Osaka) | offen |
| 3 | Kanji-Dojo | offen |
| 4 | Arena | offen |
| 5 | Musik, Sounds, Erfolge, Feinschliff | offen |

## Arbeitsweise
- Nach jedem größeren Schritt committen & pushen (Container ist flüchtig).
- Aufwand: Phasen 1–4 „Hoch“, Phase 5 „Mittel“.
- Pro-Abo: sparsam arbeiten, keine Subagenten.

## Architektur Phase 1 (Dateien)
- `js/data/kana.js` ✅ – alle 223 Kana (`KANA[id]`, id `h:あ`/`k:ア`), Merkhilfen, `CONFUSABLE`/`confusionNote()`, `tables(script)`, `rowsFor(script)`, `toKatakana/toHiragana`.
- `js/data/course.js` ✅ – `SECTIONS` (s1 Hiragana „Ankunft in Narita“, s2 Katakana „Akihabara“), 44 Lektionen, Typen `kana` (neue Zeichen + Wörter + `notes`), `mix` (Wiederholung + Wörter), `test` (Kapiteltest, Bestehen ≥ 70 %). Wörter: `[kana, romaji, deutsch, kanji?]`. `UPCOMING` = gesperrte Vorschau Abschnitte 3–5. Helfer: `LESSONS`, `lessonById`, `kanaUpTo`, `chapterKana`, `chapterWords`, `wordsUpTo`, `wordId`.
  - Geprüft per Skript: Wörter benutzen nur bereits gelernte Kana.
- `js/store.js` ✅ – Spielstand in localStorage, Zähler pro Gerät, `addXp/addCoins/spendCoins`, Level (`xpForLevel(L)=25·L·(L−1)`), Streak, `recordLesson`, Leitner-SRS (`review`, `mastery`, `weakness`), Erfolge, `merge()` für Sync, `setSetting`.
- `js/audio.js` ✅ – Web-Audio-SFX (`sfx(name)`: click, select, correct, wrong, match, coin, done, levelup, achievement, fail, tick, unlock) + `speak(text)` (ja-JP).
- `js/sync.js` ✅ – GitHub-Contents-API, `sync()`, `scheduleSync()`, `autoSync()` (Start, nach Lektion, visibilitychange), Status-Listener. Mit Mock getestet (Merge, UTF-8, kein PUT ohne Änderung).
- `js/ui.js` ✅ – `el()`, `toast`, `modal`, `confirmBox`, `shake`, `flash`, `confetti`, Pixel-Sprites (`spr(name, px)`: torii, tama, coin, flame, flameOff, star, lock, speaker, sword, kappa, check, heart), `bar()`.
- `js/engine.js` ✅ – Aufgaben-Fabriken (`exKana`, `exTypeKana`, `exWord`, `wordKinds`), Renderer (intro, word, note, grid, mc[k2r/r2k/listen/meaning/reverse/listenWord], pairs, type, build), Erklärungen (`diffExplain`, Verwechslungen, Merkhilfen), `runSession()` (Wiederholung falscher Aufgaben, „Ich hatte recht“, Zeitangriff), `resultScreen`, `levelUpFx`.
- `js/achieve.js` ✅ – 14 Erfolge, `checkAchievements(extra)`, `announce()`.
- `js/screens/lesson.js` ✅ – Builder kana/mix/test/review, `reward()` (XP, Münzen, Tagesziel-Bonus +10), Ergebnis-Screen.
- `js/screens/path.js` ✅ – Karte, Tagesziel-Box, „Wiederholen (N)“-Knopf, Popup, Boss-Marker, gesperrte Vorschau.
- `js/screens/kana.js` ✅ – Dojo (Tabellen, Detail, 6 Testmodi, Rang S/A/B/C, Rekorde in `state.dojo`).
- `js/screens/profile.js` ✅ – Level, Statistik, 7-Tage-Diagramm, Erfolge, Einstellungen, Sync-Einrichtung mit Anleitung, Backup, Reset.
- `js/screens/soon.js` ✅ – Arena-/Kanji-Platzhalter.
- `js/app.js`, `index.html`, `css/style.css`, `manifest.webmanifest`, `sw.js` (VERSION `nq-v1`), `icons/` ✅.
- Test: Playwright-Skript (Scratchpad `e2e.js`, Debug-Hook `?debug` → `window.__nq`), 5 Lektionen + Dojo, 0 JS-Fehler.
- SRS: Items steigen max. 1 Box pro Fälligkeit (nicht mehrfach in einer Lektion).
- Design: Palette „Sweetie 16“ (#1a1c2c #5d275d #b13e53 #ef7d57 #ffcd75 #a7f070 #38b764 #257179 #29366f #3b5dc9 #41a6f6 #73eff7 #f4f4f4 #94b0c2 #566c86 #333c57), immer dunkles Theme, Pixel-Rahmen per box-shadow, Font `DotGothic16` (fonts/*.woff2) für UI, Japanisch in `"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans JP",sans-serif`.

## Phase 2a (fertig)
- `course.js`: Abschnitt 3 Tokio (4 Kapitel, 17 Lektionen), Typ `words` (`wordLesson`), Sätze `[tokens, de, alts, note]` (Tokens mit Leerzeichen, Kanji nach `|`), `nums` + `yen`. Helfer `sentsUpTo`, `chapterSents`, `chapterNums`.
- `engine.js`: `SENTS`, `parseSent`, `exSent` (sentMeaning/sentReverse/sentBuild/sentListen/sentType), `exNum` (numRead/numListen/numType, Lautwandel-Erklärung), `kanaToRomaji`, `itemLabel`, Partikel-Erklärungen, Hörpause (`noAudio`).
- `audio.js`: `pauseAudio(15)`, `audioPaused`, `say()` (automatisches Vorlesen, respektiert Pause).
- `data/japan.js`: Pixel-Karte (schematisch, 84×75) + `STOPS`; `path.js` Reisekarte, Deko-Sprites, Sakura-Blätter.
- Bugfix: Beenden-Knopf im Bestätigungsdialog.

## Log
- Phase 1 gestartet. Daten + Store fertig (siehe oben).
- Phase 1 fertig: alle Bildschirme, Engine, Sync, PWA. Nächster Schritt: Nutzer aktiviert GitHub Pages, richtet `nihongo-save` + Token ein, testet auf dem iPad → Feedback einarbeiten → Phase 2a (Tokio).
- Phase 2c: Präfekturen als Kapitel (p12 Chiba, p13 Tokio, p14 Kanagawa; alte Lektions-IDs s1/s2/s3 behalten), Pfad unten→oben mit Endboss JLPT N1, Karten-Fenster (js/screens/map.js, prefs.js), Kultur-Etappen (type 'culture': Karten + Quiz), Uhrzeit-Übungen (kind 'time'), Effekte (js/fx.js: grüne Funken/Blitze bei richtig, Serien-Zähler, Tama auf dem Fortschrittsbalken, Feuerwerk + bildschirmfüllende Lichtstrahlen bei Erfolg), schwarze Pixel-Umrandung der Sprites (Einstellung „Pixel-Umrandung“, auf Nutzerwunsch testweise – evtl. wieder aus), SW nq-v3.

## Runde 3 (Stand vor Komprimierung) – erledigt, aber NOCH NICHT gepusht
Nutzer-Feedback: Feinschliff fehlt, kein Hintergrund, Karte zu klein/lieblos, zu viele neue Vokabeln ohne Wiederholung, Animationen ruckeln.
- Animationen flüssig: keine steps() mehr, nur transform/opacity, will-change; Fortschrittsbalken per scaleX; Tama-Läufer per translateX; kein backdrop-filter.
  **REGEL für alle neuen Animationen: nur transform/opacity, weiche Kurven (ease-in-out), nie steps(), keine Filter/Layout-Eigenschaften animieren, große Blur-Flächen vermeiden.**
- Vokabeln: 17 Vokabel-Checks (type 'vocab', id 'v-<lektion>') automatisch nach je ≥10 neuen Wörtern (course.js addVocabChecks); 10–15 Wörter, zuerst nur die neuen, ab Check 3 + ältere schwache; 70 % zum Bestehen.
  Aufwärmen (2–3 alte Wörter) zu Beginn jeder Lektion; Tests fragen nur wirklich gelernte Wörter ab; Kana-Lektionen führen fest max. 3 Wörter ein.
  Neue Wörter blau (.nw), Wörter in Sätzen antippbar (Bedeutung/Partikel-Popover, engine.js sentLine/wordPop).
- Neuer Tab „Wörter“ (js/screens/words.js): Wörterbuch mit Suche, Filter (Alle/Neu/Üben/Sicher/Kommend), Detail mit Beispielsätzen, Vokabeltraining (15 Wörter).
- Karte neu (js/screens/map.js + js/data/landmarks.js): Vollbild, scrollbar, Zoom −/+, Strände, Schnee (Hokkaidō/Tōhoku), Alpen, Wellen, Wolken, Fähre, Route,
  47 animierte Wahrzeichen (Skytree blinkt, Sakurajima raucht, Naruto-Strudel dreht …), „Bekannt für“-Info, Tama „Du bist hier“, Hin!-Knopf.
- Hintergrund Lernpfad (js/screens/scene.js): Landschaften je Präfektur (Chiba Sonnenuntergang+Kirschblüten, Tokio Nacht-Skyline, Kanagawa Meer+Fuji, Sternennacht, Endboss-Glut), Überblendung beim Scrollen. Seigaiha-Muster in Lektionen.
- SW nq-v4. Test: scratchpad/e2e3.js (Klicks auf pulsierende Knoten mit force:true). Danach: Screenshots prüfen, committen, pushen, Nutzer berichten.

## NÄCHSTER AUFTRAG (Nutzer-Prompt, wörtlich)
„Ich glaube leider, dass du den Arenateil eigentlich löschen könntest und stattdessen die dojos mehr ausbaust mit wörtern und kanji also für die 3 schriftarten dojos und ich würde gerne auch die möglichkeit haben hiragana katakana und kanji in beliebiger kombination zusammen zu lernen. also zb ja katakana und kanji und dann kriege ich paar kanji wörter in katakana manchmal kanji und muss sie in katakana aufschreiben oder ich will hiragana mit katakana lernen dann kriege ich n mix von hiragana und katakana und btw bei den test können gerne auch mal wörter auftauchen, auch welche die ich ned kenne aber halt zb bei hiragana test wörter auswählen und dann erscheinen wörter die nur mit hiragana geschrieben wurden und man muss sie in romaji aufschreiben, andersherum natürlich auch, du verstehst was ich meine. alles halt mixen können oder nur einzeln.“
Umsetzungsidee:
- Arena-Tab entfernen (Arena-Boss-Hinweise im Pfad entfernen/umbenennen, Kappa-Zeile weg oder „Etappe geschafft“).
- Dojo-Tab „道場“ mit Auswahl Schriften: [Hiragana] [Katakana] [Kanji] beliebig kombinierbar (Mehrfachauswahl) + Inhalt: [Zeichen] [Wörter] (auch unbekannte Wörter, nur aus gewählten Schriften).
- Modi: Lesen (Zeichen→Romaji), Schreiben (Romaji→Zeichen tippen mit jap. Tastatur), Hören, Umschreiben (z. B. Kanji-Wort → in Katakana/Hiragana schreiben, Hiragana↔Katakana), Test, Zeitangriff, Fehlertraining.
- Wortlisten nach Schrift: reine Hiragana-Wörter, reine Katakana-Wörter (Lehnwörter), Kanji-Wörter mit Lesung (Grundschul-Kanji, Start mit N5 ~80 Kanji). Wörter auch außerhalb des Kurses (eigene Liste in js/data/dojo-words.js).
- Kanji-Dojo: Kanji-Karten (Bedeutung, On/Kun-Lesung, Beispielwörter), später Zeichnen.

## Dojo-Umbau – STAND (vor 2. Komprimierung), Branch `wip-dojo` (NICHT main)
Erledigt:
- js/data/dojo.js NEU: KANJI (99 N5-Kanji, 8 Gruppen, {k,de,on[],kun[],group}), KANJI_GROUPS, kunPlain/kunShow, DOJO_WORDS (Hiragana-, Katakana-, Kanji-Wörter [kana,romaji,de,kanji?]).
- engine.js: DOJO_WORDS in WORDS mit {w, dojo:true} (Kurs gewinnt bei Duplikaten); wordOptions-Fallback ohne Dojo-Wörter; `export addKind(name, fn)` (eigene Aufgaben-Renderer); `export noListenBtn`; noAudio: `if (ex.listen && ex.alt) return ex.alt`; Level-up-Text ohne Arena.
- words.js: Dojo-Wörter nur wenn geübt, Gruppe „Dojo · Extra-Wörter“.
- path.js/lesson.js/achieve.js: Arena-Texte raus, Boss-Zeile → nur „Etappe geschafft!“ (Stern) wenn fertig.
Offen (Reihenfolge):
1. js/screens/dojo.js (ersetzt kana.js + soon.js): Tab „道場 Dojo“. Oben Schrift-Chips Mehrfachauswahl [ひ Hiragana][カ Katakana][漢 Kanji] (min. 1), Seg [Übersicht][Training]. UI-Zustand in localStorage `nq-dojo`.
   - Übersicht: Kana-Tabellen (alte renderTables/detail) + Kanji-Gitter nach Gruppen (Mastery-Farbe m0–m3, Detail: Bedeutung, On (Katakana), Kun (Hiragana, kunShow), Beispielwörter = alle WORDS mit w[3] das Kanji enthält, Statistik). Kanji-Item-ID `j:日`.
   - Training: Inhalt [Zeichen][Wörter][Beides]; bei Wörtern [Auch neue][Nur gelernte]; Kana-Zeilen-Chips je gewählter Kana-Schrift, Kanji-Gruppen-Chips.
   - Modi: Lesen, Schreiben, Hören, Umschreiben (ab 2 Schriften oder nur Kanji → Lesung), Test (20, Rekord), Zeitangriff 60 s (nur MC), Fehlertraining (15 schwächste im Bereich). Rekord-Key `${sel sortiert '+'}-${inhalt}-${modus}`.
   - Wort-Pools: hira = w[0] nur Hiragana (auch Kanji-Wörter in Kana), kata = w[0] Katakana, kanji = w[3] mit Kanji. form(w,s): hira→toHiragana(w[0]), kata→toKatakana(w[0]), kanji→w[3].
   - Aufgaben: Kana-Zeichen → exKana k2r/r2k/listen, exTypeKana, Umschreiben = Zwilling-MC (ohne ext). Kanji-Zeichen → dmc Bedeutung / Kanji wählen / Hören (Lesung → Kanji, gleiche Lesungen ausschließen) / Umschreiben = On in Katakana bzw. Kun in Hiragana. Wörter hira/kata → Lesen: dtype Romaji eintippen; Schreiben: Romaji+Deutsch → in Schrift tippen; Hören → tippen; Kanji-Wort → Lesen: Lesungs-MC, Schreiben: Kana+Deutsch → Kanji tippen (IME), Hören: Kanji-Wort-MC. Umschreiben: Form in A zeigen (+Deutsch, 💡 Lesung bei Kanji) → in B tippen; Alternativen für ー (こーひー/こおひい, ガッコウ/ガッコー).
   - Neue Renderer via addKind: 'dmc' {prompt, show{text,cls,sub}, listen?, alt, opts[{l,ok,why,jp}], items, solution, say, lines} und 'dtype' {input 'romaji'|'jp', want, goals, …, hint}. Romaji-Vergleich mit canon(): klein, ohne Leer/-/'/., Makron ā→aa ī→ii ū→uu ē→ee ō→ou, tch→cch, jy→j, chy→ch, shi→si, sh→sy, chi→ti, ch→ty, c→t, tsu→tu, fu→hu, ji→zi, j→zy, du→zu, di→zi, m vor b/p/m→n, oo→ou; Ziele = canon(w[1]) und canon(kanaToRomaji(kana)). Fehlertext: lange Vokale / kleines っ / Mora-Aufschlüsselung.
2. app.js: TABS = Lernpfad, Dojo (道), Wörter (辞), Profil; alte Tab-Werte arena/kana/kanji → 'dojo'. soon.js + kana.js löschen.
3. sw.js: VERSION 'nq-v5', FILES: + js/data/dojo.js, js/screens/dojo.js, − soon.js, kana.js. CSS: Kanji-Gitter, Schrift-Chips, Romaji-Input; .theme-arena/.boss-list weg.
4. Playwright-Test (alle Modi × Schriften-Kombis, 0 JS-Fehler), Screenshots prüfen, dann auf main mergen + pushen, Nutzer kurz auf Deutsch berichten.

## AUFTRAG RUNDE 4 (nach Limit-Reset, Nutzer ist unterwegs – selbstständig weiterarbeiten!)
Nutzer: „Mach erstmal alles geplantes zuende … alle phasen und alles was ich brauche um japanisch zu meistern. am ende … estimate wie lange ich brauche (Jahr o. ä.). Ich möchte ausschließlich mit der website/dem game japanisch lernen, also muss alles wichtige dabei sein. Schreib lessons braucht man auch.“ Feinschliff macht der Nutzer später separat (Max-Aufwand). Zwischendurch **Screenshots per SendUserFile** schicken.
Reihenfolge / Stand:
1. ✅ Dojo-Bildschirm (js/screens/dojo.js), Übungen js/drill.js (dmc/dtype, canon-Romaji), Tabs Lernpfad/Dojo/Wörter/Profil, kana.js+soon.js gelöscht, sw.js nq-v5, CSS.
2. ✅ Schreiben: js/draw.js (Kind 'draw', Modi watch/trace/free, Strichprüfung Form/Richtung/Reihenfolge), Daten js/data/strokes.js aus KanjiVG (CC BY-SA 3.0, Skript scratchpad/strokes.mjs – bei neuen Kanji neu ausführen: `node strokes.mjs kj-src.txt` mit cat course.js dojo.js > kj-src.txt). Dojo-Modus „Zeichnen“ + „Schreiben üben“ in Kanji-/Kana-Detail.
3. ✅ Dojo getestet (scratchpad/dojotest.js, 108 Läufe, 0 Fehler).
4. Teilweise: Kana-Lektionen mit Nachfahren ✅; offen: Profil KanjiVG-Hinweis, Erfolge „Pinsel“ (extra.draw) + „N5 bestanden“.
5. ✅ N5 komplett: js/grammar.js (conjugate, Kind 'conj'), js/data/grammar.js (GVERBS/GADJ/GALL), js/data/course2.js (Shizuoka p22, Yamanashi p19, Aichi p23, Kyoto p26, Nara p29 + N5-Probeprüfung p29n5, alle 99 N5-Kanji, Kultur). Pfadtest scratchpad/pathtest.js (`node pathtest.js p p22 p29`, Ausgabe path.log).
   ⏳ N4 (Präfekturen 9–18) als js/data/course3.js: Osaka 27 (einfache Form, と思う), Hyōgo 28 (たことがある, たり), Hiroshima 34 (ので/から), Okayama 33 (あげる/くれる/もらう), Fukuoka 40 (Potential), Kumamoto 43 (なければ), Ōita 44 (たら/ば/と), Miyazaki 45 (そう/よう), Kagoshima 46 (Volitional/つもり), Okinawa 47 (てしまう/ておく/てみる) + N4-Prüfung; ~165 N4-Kanji in dojo.js + strokes.mjs neu.
6. Offen: Musik (Chiptune-Sequencer, japanische Tonleitern + gemeinfreie Lieder, Schalter in Einstellungen, leiser bei Sprachausgabe).
7. Offen: Lernzeit-Schätzung (in PLAN + Nutzerbericht), alles testen, auf main mergen, pushen, Bericht.
8. ✅ Romaji-Eingabe: engine.js canon/romajiOk/romajiLines/noKbd/NOKBD, api.swap; Einstellung settings.kbd 'jp'|'romaji' (Profil „Tastatur“). Romaji zählen in Wort-/Satz-/Zahl-/Uhrzeit-/Lesungs-Aufgaben; wo es um die Schreibweise geht (Kana-Zeichen, Schreiben/Umschreiben) → Knopf „Stattdessen auswählen“ bzw. im Romaji-Modus automatisch Auswahl (drill.js dtypeMc mit Beinahe-Fehlern). Test scratchpad/romatest.js.
9. ✅ Springen: path.js askJump/doJump (Popup gesperrter Felder, Banner-Knopf, Karte „✈️ Springen“), lesson.js startPlacement (buildExam, ≥ 80 %, Nachfrage), store.js skipLessons/lessonSkipped (+merge), fx.js flight() + CSS .flight. Test scratchpad/jumptest.js.


## ⏸ PAUSE (Nutzerwunsch) – Stand beim Anhalten
Nutzer: „Mach erstmal Schluss … nicht bis N1, lass es beim aktuellen Stand. Sobald es weitergehen soll, sag ich Bescheid. Feinschliff kommt auch erst dann.“
→ Erst weitermachen, wenn der Nutzer es sagt. Dann Reihenfolge:
1. **N4 fertig einbinden** (Inhalt ist geschrieben, aber NOCH NICHT im Kurs!):
   - js/data/course3.js: OSAKA p27, HYOGO p28, HIROSHIMA p34, OKAYAMA p33, FUKUOKA p40, NAGASAKI p42, KUMAMOTO p43, OITA p44, KAGOSHIMA p46, OKINAWA p47 (+ N4-Prüfung p47n4), Export N4_PREFS. Reihenfolge = Route in prefs.js (Miyazaki 45 kommt erst NACH Okinawa → N3).
   - Fehlt noch: `CULTURE3` (Kultur-Etappen für 27, 28, 34, 33, 40, 42, 43, 44, 46, 47 – Format wie CULTURE2 in course2.js, Sprites nur: torii tama coin flame star sword kappa fuji tree lantern tower plane wave heart).
   - In course.js einbinden wie N5_PREFS (…N4_PREFS.map(p => ({ ...p, chapters: [...p.chapters, cultureChapter] }))), sw.js FILES + VERSION erhöhen.
   - Prüfskript schreiben: alle conj-Verben in GALL (js/data/grammar.js) vorhanden? (fehlen vermutlich u. a. いのる おる ひく わける やく かさねる くばる そめる うける おちる まにあう はれる ほす さわる きめる かよう とおる ふむ しかる ほめる かける はる ならべる もどる), alle KL-Kanji in KANJI, keine doppelten IDs.
   - N4-Kanji (159, Gruppen „N4 · …“ in js/data/dojo.js – schon drin und im Dojo sichtbar) → Strichdaten: `cat js/data/course*.js js/data/dojo.js > kj-src.txt; node strokes.mjs kj-src.txt` (scratchpad; ggf. Skript neu schreiben: KanjiVG von raw.githubusercontent.com).
   - Neue Grammatikformen in js/grammar.js sind fertig + getestet (nakereba naide tari temo nagara sugiru takoto teshimau teoku temiru sou; Adjektiv asou asugi aba).
   - Danach pathtest p27…p47.
2. Musik (Chiptune + gemeinfreie Lieder), Profil: KanjiVG-Hinweis, Erfolge „Pinsel“/„N5 bestanden“.
3. N3 → N1 (Präfekturen ab Miyazaki 45 nach Norden bis Hokkaidō + Endboss N1).
4. Feinschliff (Nutzer beauftragt separat, Max-Aufwand).

Lernzeit-Schätzung (für den Bericht): bei ~30–45 Min./Tag
- N5 (bis Nara, jetzt komplett in der App): ca. 4–6 Monate
- N4: + ca. 5–7 Monate → ca. 1 Jahr gesamt
- N3: + ca. 8–12 Monate · N2: + ca. 1–1,5 Jahre · N1: + ca. 1,5–2 Jahre
- → fließend (N1) realistisch 4–5 Jahre bei täglicher Übung; Gesprächsfähigkeit im Alltag nach ~1–1,5 Jahren.

## ▶ RUNDE 5 (nach Pause) – Stand
Erledigt (Branch wip-dojo): N4 eingebunden + validiert (c40b173), CULTURE3, Homonym-IDs (wordId mit PRIMARY), Prüfung „seit letzter Prüfung“ (buildExam from), Musik (js/music.js: Chiptune-Composer + Sakura/Kōjō no Tsuki, Modus Aus/Leise/An, Ducking bei Sprachausgabe), Quellen&Lizenzen im Profil, neue Erfolge (n5 n4 kanji50/150 words300/800 culture10 lv20), N3-Grammatikformen in grammar.js (teiru causpass tame youni naiyouni hazu beki zuni yasui nikui hajimeru owaru tehoshii tagaru youtosuru tabakari rutokoro tatokoro bahodo sonkei kenjou + KEIGO-Tabellen).
Pfadtest N4: p40–p42 ERRORS 0, Rest lief fehlerfrei (Logs scratchpad/path4*.log).

### NUTZERWUNSCH (Unterbrechung): Grafik höher aufgelöst
„Pixel-Look behalten, aber mehr Bit/Detail (wie Minecraft-Texturpakete 16x→32x→64x). Tokio-Hintergrund: Skytree kaum erkennbar. Bitte alle Sprites updaten; Karte ggf. auch etwas überholen.“
✅ ERLEDIGT:
- Hintergründe (js/screens/scene.js) komplett neu: Pixelpuffer 640×180 (vorher 240×90), Himmel als Farbbänder mit Bayer-Dithering, Ebenen als <img> in .sc-frame (Seitenverhältnis 32:9, Höhe max(46%, 28.125vw), unten mittig; Handys sehen x≈210–430 → Hauptmotive dort). Themen werden erst bei Bedarf gezeichnet + gecacht (BUILT). Leucht-Ebenen nur opacity (sc-bl1/sc-bl2/sc-shim/sc-neo/sc-lava), Meer/Züge/Flugzeug/Wolken nur transform.
  sakura: Diamant-Fuji, Kirschbäume, Torii, Flugzeug · tokyo: Skytree (634 m, Decks) + Tokyo Tower (Gitter, Bögen), Fluss-Spiegelungen · neon (NEU, Akihabara): Katakana-Leuchtschilder (8×8-Pixelfont KANA in scene.js), Hochbahn mit Zug · wave: große Welle, Fuji, Enoshima-Leuchtturm · fuji: Fuji, Chūreitō-Pagode, Teefelder, Shinkansen · temple: Pagode, Tempelhalle, Ahorn, Laternen · beach: Palmen, Sonnenspiegelung, Shīsā · night: verschneite Alpen, Gasshō-Häuser, Schneefall · boss: Vulkan mit Lava, Burg.
- UI-Sprites: tools/sprites.mjs erzeugt js/data/sprites.js (HD, doppeltes Raster, res 2). ui.js: SPRITES = {res, rows}, sprite()/pixelArt() teilen px durch res; neue Palettenfarben R O Y W S N T L E F Q M H. Neu generieren: `node tools/sprites.mjs`.
- Karte: SUB 3→4, Küsten bilinear geglättet (subGrid), Meerestiefe interpoliert + gedithert, Tönung/Leuchten im Unterpixel-Raster, Basis als Canvas (kein PNG-Kodieren); Wahrzeichen per Scale2x (pixelArt(rows, px, cls, true)).

### N3 (js/data/course4.js – TEILWEISE, noch NICHT importiert)
Fertig: MIYAZAKI p45, SAGA p41, YAMAGUCHI p35, SHIMANE p32, TOTTORI p31, EHIME p38.
Fehlt (Route-Reihenfolge):
- KAGAWA p37 (sakura): 〜やすい/にくい, 〜はじめる/おわる/つづける, 〜たびに · Uni: 講義 単位 履修 必修 期末試験 過去問 休講 学食 掲示板 サークル · Udon, Konpira 785 Stufen, Naoshima · Kanji 細続最降 単位必復期 美段息階
- TOKUSHIMA p36 (neon): 〜ずに(せずに), 〜まま, 〜だけでなく · Awa Odori, blaue LED (Nichia/Nakamura, Nobel 2014), E-Technik 電圧 電流 回路 半導体 発明 開発 特許 節電, Naruto-Strudel ~20 m, Indigo/職人 · Kanji 晩断眠得 流路消費失敗 直職観客布
- KOCHI p39 (wave): 〜ようとする, 〜ことにする/なる/している · Ryōma, Wohnen 寮 家賃 契約 保証人 引っ越す ゴミ分別 共用 当番 迷惑, Shimanto 沈下橋, Katsuo-Tataki, Yosakoi (〜とか) · Kanji 勇決変未定 引共迷当番 泳鳴戻押 · KEIN conj auf 変える (GALL かえる=帰る)
- WAKAYAMA p30 (temple): 〜ば〜ほど, 〜さえ〜ば, くらい/ほど (kein Wort くらい – Homonym 暗い) · Kōyasan (816 Kūkai, 宿坊 精進料理 座禅), Nebenjob 時給 面接 履歴書 募集 応募 店長 シフト レジ 接客 交代, Kumano Kodō (UNESCO 2004, Nachi 133 m, Partnerweg Jakobsweg), Ume Nr.1 · Kanji 寺深泊辞訳 給面接次交 坂落全量登
- MIE p24 (temple): 〜おかげで/せいで, 〜くせに · Ise Jingū alle 20 J. neu (Handwerk weitergeben), Mikimoto-Perlen 1893 Toba, Ama, Iga-Ninja, Suzuka (Achterkurs), Maschinen: 整備 修理 故障 交換 歯車 軸 回転 摩擦 油 · Kanji 助合遅寝 養貝命情報 整故速油回
- SHIGA p25 (sakura): 〜べき, 〜わけにはいかない, 〜ことはない, 〜にしては · Biwa-See (1/6 Fläche, Wasser für ~14 Mio.), Biwako-Kanal 1890 + erstes kommerzielles Wasserkraftwerk Keage 1891, Ōmi-Händler 三方よし, Wirtschaft 経済 経営 利益 売上 市場 需要 価格 コスト 値上げ 値下げ, Hikone · Kanji 湖積供約束 商済営利価値 卒達責任頼 · c4 = Prüfung { id:'p25n3', type:'exam', title:'JLPT-N3-Probeprüfung', level:'N3', notes:[G.n3] } (N3: 文字・語彙 30 min, 文法・読解 70, 聴解 40; bestanden ab 95/180, je Teil ≥ 19).
Danach: alle N3-Kanji als Gruppen „N3 · <Präfektur>“ in js/data/dojo.js (Format k|de|on|kun), CULTURE4 (12 Präfekturen), export N3_PREFS, course.js [...N5,...N4,...N3], sw.js FILES+VERSION, Validator (scratchpad/validate.mjs p45) → fehlende GALL-Verben ergänzen (vermutl. かくれる おどる もうしこむ ほる ながす たてる さばく かたづける ひろがる くみたてる まもる しんじる あつまる はかる まとめる みとめる のこる まわる こわがる へる ふえる すすむ てつだう こぐ へらす しぼる やわらかい よる), strokes neu, pathtest p45→p25.
