# 🎄 Christmas Game Show
 
A game show web app for family game night: **Team Red vs. Team Blue** on a quiz board, hosted from a laptop and shown on the TV.
 
The game blends ideas from well-known quiz formats: the category board with point values from *Jeopardy!*, the tiles from the German show *Wer weiß denn sowas?*, and later music rounds inspired by *Erkennst du den Song?* (a German "name that tune" show). The questions don't live in the code but in a separate question catalog. That makes it easy to swap topics, rounds or a kids' version without touching any code.
 
> **Status:** Work in progress, target date is Christmas Eve 2026.
 
---
 
## ✨ Features
 
- **Two teams:** Red vs. Blue with custom team names and a live scoreboard
- **Quiz board:** 5 categories × 5 levels, points increase with difficulty
- **Tile status:** Solved tiles turn into the team's color, wrongly answered ones are greyed out
- **Multiple-choice questions (A/B/C):** The app checks the answer itself and then reveals the solution with a fun fact
- **Three rounds:**
  1. Round 1: Normal (100–500 points)
  2. Round 2: Double points with new, harder categories (200–1000 points)
  3. Final: Both teams wager points on one last question
- **Options:** Negative points and steals (after a wrong answer, the other team can pick from the remaining answers for half the points)
- **Special tiles:** Hidden "?" tiles, e.g. risk (custom wager) or double points
- **Kids mode:** Only kid-friendly categories, optionally with two answers instead of three
- **Swappable question catalog:** Categories are drawn at random every time a game starts
 
## 🎮 Controls
 
The host runs the game on **one** screen that is mirrored to the TV. The correct answer only appears at the reveal. The buzzers in the room are real game show buzzers; the host enters who buzzed first via the keyboard.
 
| Key | Action |
|---|---|
| `R` | Team Red buzzed |
| `B` | Team Blue buzzed |
| `A` / `B` / `C` | Selected answer |
| `Space` | Continue |
 
Everything can also be controlled with the mouse.
 
## 📋 Question Catalog
 
Questions are loaded from a spreadsheet (`.xlsx` or `.csv`). Each row is one question:
 
| Column | Description |
|---|---|
| `Mode` | `normal`, `hard` or `kids` |
| `Category` | Category name shown on the board |
| `Level` | 1–5 |
| `Question` | Question text |
| `Answer A` / `Answer B` / `Answer C` | Answer options |
| `Correct` | `A`, `B` or `C` |
| `Fun Fact` | Shown at the reveal |
| `Points` | Normal: level × 100, hard: level × 200 |
| `Type` | `abc` (later also `open`, `estimate`, `song`) |
| `Theme Set` | Groups categories into a theme, e.g. "Christmas" |
| `Active` | Turns a question on or off |
 
Each level can hold several questions; the app picks one at random for every game. If an optional column is missing, the game still runs.
 
## 🚀 Getting Started
 
<!-- TODO: adjust to the actual tech stack -->
 
```bash
git clone https://github.com/<user>/christmas-game-show.git
cd christmas-game-show
```
 
Then open the app in your browser, mirror the window to the TV and switch to fullscreen (`F11`).
 
## 🗺️ Roadmap
 
- [ ] **Phase 1: Playable base version**
  Start screen, board, questions, reveal, scoreboard, Round 1 → Round 2 → winner screen
- [ ] **Phase 2: Game show feel**
  Animations and sounds, steals, special tiles, final with wagers, kids mode, catalog import
- [ ] **Phase 3: Dress rehearsal**
  Testing on the TV, readability from the couch, bug fixes, offline version
- [ ] **After Christmas**
  Music rounds or a standalone "name that tune" game, in-app catalog editor, separate host view, more theme sets
 
## 📝 Note
 
A private hobby project for family game night. The TV formats mentioned are only used as inspiration. This project is not affiliated with any broadcaster or rights holder.
