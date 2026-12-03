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

## Lernpfad-Abschnitte (geplant)
1. ひらがな – Ankunft in Narita (Hiragana) ✅ Phase 1
2. カタカナ – Akihabara (Katakana) ✅ Phase 1
3. Tokio – Erste Schritte: Begrüßen, Vorstellen, Zahlen, Essen bestellen (Phase 2a)
4. Kyoto – Unterwegs: Wege, Bahn, Einkaufen, Uhrzeit, Hotel (Phase 2b)
5. Osaka – Essen & Smalltalk, mehr Grammatik (Phase 2b/Erweiterung)
6+. Später: B1 / Auslandssemester / Fachvokabular

## Phasen & Status
| Phase | Inhalt | Status |
|---|---|---|
| 1 | Grundgerüst, Retro-Design, Lernpfad-Karte, Kana-Dojo, Speichern, PWA, Sync | 🔨 in Arbeit |
| 2a | Abschnitt 3 (Tokio) | offen |
| 2b | Abschnitt 4 (Kyoto) + Wiederholungssystem-Ausbau | offen |
| 3 | Kanji-Dojo | offen |
| 4 | Arena | offen |
| 5 | Musik, Sounds, Erfolge, Feinschliff | offen |

## Arbeitsweise
- Nach jedem größeren Schritt committen & pushen (Container ist flüchtig).
- Aufwand: Phasen 1–4 „Hoch“, Phase 5 „Mittel“.
- Pro-Abo: sparsam arbeiten, keine Subagenten.

## Log
- Phase 1 gestartet.
