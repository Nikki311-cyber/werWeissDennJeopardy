# Weihnachtsspiel – Roadmap

Stand: 21.12.2026 · Ziel: spielbereit am **Heiligabend (Do, 24.12.)**, nach dem Essen
Wie das Spiel funktioniert, steht in `claude/Konzept.md`.

**Legende:** `[x]` erledigt · `[ ]` offen. Erledigte Punkte bitte im jeweiligen Chat abhaken.

## Phase 1 – Spielbare Grundversion (bis Sa, 19.12.)
- [x] Startbildschirm: Teamnamen, Schwierigkeit (Normal/Schwer/Kids), Optionen (Minuspunkte, Konter) (18.12.; Konter wird erst in Phase 2 ausgewertet)
- [x] Board, Fragenansicht, Auflösung, Punktestand, Feldstatus (Teamfarbe/grau) (18.12.)
- [x] Ablauf: Startfrage → Runde 1 → Zwischenscreen (Runde 2 / Neues Spiel / Fertig) → Siegerbildschirm (18.12.; Startfrage als offene Frage mit Moderator-Wertung, Test mit echten `buzz`-Zeilen steht noch aus)
- [x] Zugwechsel nach jeder Frage, Runde 2 beginnt das andere Team (18.12.)
- [x] Gespielte Kategorien werden nicht wiederholt; nur vollständige Kategorien (rank 1–5) werden gezogen (18.12.)
- [x] Katalog-CSV über ein Datei-Auswahlfeld auf dem Startbildschirm laden (PapaParse, lokal eingebunden) (18.12.)
- [x] Tastenkürzel: `A`/`B`/`C` Antwort, `R`/`B` Buzzer, `Y`/`N` Wertung, Leertaste weiter (21.12., getestet)
- [x] Fragenkatalog: 54 alte Fragen korrigiert, mit falschen Antworten und Fun Facts (17.12.)
- [x] Buzzerfragen erstellen: 10 für `normal`, 5 für `kids` (Format: `category` = `buzz`, offene Frage, Antwort als Text in `correct`) (21.12.; offen: Test in der App)

## Phase 2 – Show-Gefühl (bis Mo, 21.12.)
- [x] Design & Grund-Styling: Richtung „Tannengrün & Gold“, alle Screens gestylt (Board, Scoreboard mit Zug-Anzeige, Fragen-Screen mit A/B/C-Leisten, Buzzer, Auflösung, Hauptmenü, Zwischen- und Sieger-Screen) (21.12.; Farben und Regeln in `claude/Design.md`)
- [ ] Animationen und Sounds (als Nächstes: Zoom-Animation beim Öffnen eines Felds)
- [ ] Konter
- [ ] Sonderfelder (Risiko, doppelte Punkte)
- [ ] Finale: Schätzfrage mit Einsatz (Button im Zwischenscreen)
- [ ] Kids-Modus in der App (Auswahl im Hauptmenü funktioniert schon; offen: Test mit den Kids-Kategorien, optional nur 2 Antworten)
- [x] Kids-Fragen: 15 eigene Kategorien (18.12.)
- [x] Mehr Fragen pro Stufe: Katalog v3 mit 1.000 Fragen, 4 pro Stufe und Kategorie (18.12.)
- [ ] Katalog-Import (Tabelle/JSON), damit sich Fragen ohne Code tauschen lassen (CSV-Import läuft seit Phase 1, JSON offen)
- [x] Katalog v3 in der App testen: Laden der CSV, Umlaute, Anführungszeichen (18.12.; Spaltennamen werden beim Laden in eigene Felder übersetzt)

## Phase 3 – Generalprobe (Di 22. – Mi 23.12.)
- [ ] Test am TV, Lesbarkeit aus Sofa-Entfernung
- [ ] Bugfixes
- [ ] Offline-Version als Datei sichern (falls das Internet streikt)
- [ ] Ab Mi, 23.12. keine neuen Features mehr

## Nach Weihnachten
- [ ] Song-Felder bzw. eigenes „Erkennst du den Song“-Spiel
- [ ] Katalog-Editor in der App
- [ ] Moderator-Ansicht im zweiten Fenster
- [ ] Weitere Themen-Sets