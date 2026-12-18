# Weihnachtsspiel – Konzept & Roadmap

Stand: 17.12.2026 · Ziel: spielbereit am **Heiligabend (Do, 24.12.)**, nach dem Essen

## Rahmenbedingungen
- **Moderator:** Niklas leitet die Show am Laptop, das Bild läuft auf dem TV.
- **Buzzer:** 2 echte Buzzer, nicht an den Laptop angeschlossen. Sie entscheiden die Startfrage (später auch das Song-Duell). Wer zuerst gebuzzert hat, gibt der Moderator per Taste ein.
- **Teams:** Rot vs. Blau, spielen **abwechselnd** (kein Buzzer-Rennen pro Frage)
- **Minuspunkte:** optional, in den Einstellungen umschaltbar

## Spielkonzept
**Board:** Raster wie bei Jeopardy mit 5 Kategorien × 5 Stufen. Der Aufbau orientiert sich an „Wer weiß denn sowas?“ (Kacheln mit Kategorie und Punktwert), die Farbpalette aber **nicht**: Farben und Design legen wir in einem eigenen Design-Chat fest.
- Gelöst → Feld in Teamfarbe mit Team-Logo
- Falsch → Feld ausgegraut
- Gewähltes Feld zoomt groß in die Mitte (wie „Clever!“), dann erscheint die Frage

**Fragen:** standardmäßig A/B/C. Die App prüft die Antwort selbst, danach Auflösung mit Fun Fact.
- Optional **Konter:** Bei falscher Antwort darf das andere Team aus den 2 übrigen Antworten wählen und bekommt die halben Punkte.

**Ablauf:**
0. Startfrage – eine einfache, offene Buzzerfrage (keine Antwortmöglichkeiten): Wer zuerst buzzert, sagt die Antwort laut. Der Moderator klickt „Lösung zeigen“, die Lösung erscheint, und er wertet per „Richtig“ / „Falsch“. Richtig → dieses Team beginnt Runde 1, falsch → das andere Team beginnt.
1. Runde 1 – Schwierigkeit wird im Hauptmenü gewählt (Normal / Schwer / Kids), Punkte 100–500
2. Zwischenscreen „Runde beendet“ – Punktestand, dazu die Wahl:
   - **Runde 2** – Schwierigkeit neu wählen, doppelte Punkte (200–1000), nur nach Runde 1
   - **Finale** – beide Teams setzen Punkte auf eine Schätzfrage (ab Phase 2)
   - **Neues Spiel** – Punkte auf 0, gleiche Teams, gleicher Katalog (keine neue CSV), neue Startfrage
   - **Fertig** – Siegerbildschirm, danach Hauptmenü
3. Nach Runde 2 erscheint derselbe Zwischenscreen ohne die Option „Runde 2“ (maximal 2 Runden).

**Punkte:** hängen an der Runde, nicht an der Schwierigkeit: Runde 1 = Stufe × 100, Runde 2 = Stufe × 200 (Aufholchance).

**Keine Wiederholungen:** Schon gespielte Kategorien merkt sich das Spiel und zieht sie nicht erneut, auch bei „Neues Spiel“ mit demselben Katalog. Erst ein neu geladener Katalog setzt das zurück. Eine Schwierigkeit ohne 5 unverbrauchte Kategorien ist in der Auswahl ausgegraut. Vor Heiligabend kommt ein großer Katalog, damit genug Kategorien pro Schwierigkeit vorhanden sind.

**Zugregeln:**
- Das Team am Zug wählt ein Feld und beantwortet die Frage.
- Nach jeder Frage wechselt der Zug, egal ob richtig oder falsch.
- Runde 2 beginnt das Team, das Runde 1 nicht begonnen hat (bei 25 Feldern pro Runde wählt so jedes Team über beide Runden gleich oft).

**Sonderfelder („?“):** 1–2 verdeckte Felder pro Board, z. B. Risiko (selbst gewählter Einsatz) oder doppelte Punkte. Später kommt das Song-Feld dazu (Ausschnitt abspielen, Buzzer-Duell).

**Fragenkatalog** (außerhalb des Codes):
- Eine CSV pro Thema (z. B. Weihnachten) → Kategorien mit `mode` (`normal` / `hard` / `kids`) → 5 Stufen (`rank`) → beliebig viele Fragen pro Stufe
- Beim Start werden die Kategorien zufällig gezogen, pro Stufe eine zufällige Frage. Eine Kategorie ist nur spielbar, wenn jeder rank 1–5 mindestens einmal vorkommt.
- Kids-Modus: nur Kategorien mit `mode` = `kids`
- Später denkbar (nicht Teil der CSV v1): Spalte `type` für Schätz-/Song-/offene Fragen, Bild/Audio

**Fragenkatalog v2 (Stand 17.12., 16 Uhr):** Claude Sheet „Fragenkatalog Weihnachtsspiel“ – https://claude.ai/artifact/9VqsAnvSn1qYDJjsdNN2DY → Export als `katalog.csv`
- Blatt „Fragen“, Spalten (exakt so): `mode` · `category` · `rank` · `question` · `answerA` · `answerB` · `answerC` · `correct` · `funFact`
- Entfallen gegenüber v1: Punkte (hängen an der Runde), Typ, Themen-Set (eine CSV pro Thema), Aktiv
- 54 Fragen, neu sortiert: **normal** 5 Kategorien (Weihnachtsdeko, Weihnachtslieder, Weihnachtsfilme & TV, Geschenke & Bescherung, Plätzchen & Leckereien) · **hard** 5 Kategorien (Weihnachten weltweit, Weihnachtsmärkte, Weihnachtswetter, Die Weihnachtsgeschichte, Bräuche & Legenden) · **kids** noch keine. Jede Kategorie hat rank 1–5 komplett, teils mit Doppelungen.
- Startfragen stehen als eigene Kategorie im Katalog und erscheinen nicht auf dem Board: `category` exakt `buzz` · `mode` `normal` (bzw. `kids`) · nur `question` und `correct` werden gebraucht, wobei `correct` hier die **Antwort als Text** enthält (nicht A/B/C). `rank`, `answerA–C` und `funFact` bleiben leer. Leicht und schnell zu beantworten, bringen keine Punkte. Beispiel: `normal,buzz,,Wie viele Kerzen hat ein Adventskranz?,,,,Vier,`
- CSV-Export: Trennzeichen Komma, Kopfzeile mit den Spaltennamen wie oben, Felder mit Komma in Anführungszeichen. Spaltennamen nicht umbenennen, die App liest sie wörtlich.

## Technik (Coding-Chat)
- Reines HTML + CSS + JavaScript, kein Framework, keine ES-Module; läuft per Doppelklick auf `index.html` (auch offline).
- Dateien: `index.html`, `css/style.css`, `js/app.js`, Bibliothek PapaParse lokal unter `js/lib/papaparse.min.js` (CSV-Import).
- Code-Namen auf Englisch, angezeigte Texte auf Deutsch. Screens: `screen-start`, `screen-board`, `screen-question`, `screen-round-end`, `screen-winner`.

## Bedienung (Moderator)
- **V1:** Ein Bildschirm, auf den TV gespiegelt. Die richtige Antwort erscheint erst bei der Auflösung, der Moderator muss sie vorher nicht kennen.
- Tastenkürzel: `A` / `B` / `C` = gewählte Antwort, Leertaste = weiter. Nur bei der Startfrage: `R` / `L` = Rot bzw. Blau hat gebuzzert (nicht `B`, sonst Konflikt mit Antwort B), Wertung durch den Moderator per Klick. Alles ist auch per Klick bedienbar.
- **Später:** eigene Moderator-Ansicht im zweiten Fenster mit Lösungen und Steuerung

## Arbeitsweise
- **Konzept & Roadmap:** dieser Chat
- **Design** (Farbpalette, Look): eigener Projektchat
- **Coding:** eigener Projektchat
- Dieses Dokument gilt als gemeinsame Grundlage für alle Chats.

## Roadmap
**Phase 1 – Spielbare Grundversion (bis Sa, 19.12.)**
- Startbildschirm: Teamnamen, Schwierigkeit (Normal/Schwer/Kids), Optionen (Minuspunkte, Konter)
- Board, Fragenansicht, Auflösung, Punktestand, Feldstatus (Teamfarbe/grau)
- Startfrage → Runde 1 → Zwischenscreen (Runde 2 / Neues Spiel / Fertig) → Siegerbildschirm, mit Zugwechsel nach jeder Frage; gespielte Kategorien werden nicht wiederholt
- Katalog mit den 50 vorhandenen Fragen (korrigiert, mit falschen Antworten und Fun Facts), wird als CSV über ein Datei-Auswahlfeld auf dem Startbildschirm geladen
- **To-do:** Buzzerfragen fürs Sheet erstellen (ca. 8–10 für `normal`, 3–5 für `kids`), Format siehe Fragenkatalog (`category` = `buzz`, offene Frage mit Antwort in `correct`)

**Phase 2 – Show-Gefühl (bis Mo, 21.12.)**
- Animationen und Sounds
- Konter, Sonderfelder (Risiko, doppelte Punkte), Finale: Schätzfrage mit Einsatz (Button im Zwischenscreen)
- Kids-Modus mit eigenen Kategorien
- Katalog-Import (Tabelle/JSON), damit sich Fragen ohne Code tauschen lassen
- Mehr Fragen pro Stufe für Abwechslung

**Phase 3 – Generalprobe (Di 22. – Mi 23.12.)**
- Test am TV, Lesbarkeit aus Sofa-Entfernung, Bugfixes
- Offline-Version als Datei sichern (falls das Internet streikt)
- Ab Mi, 23.12. keine neuen Features mehr

**Nach Weihnachten**
- Song-Felder bzw. eigenes „Erkennst du den Song“-Spiel
- Katalog-Editor in der App, Moderator-Ansicht im zweiten Fenster, weitere Themen-Sets