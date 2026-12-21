const game = {
    settings: {
        teamRed: "Rot",
        teamBlue: "Blau",
        mode: "normal",
        minusPoints: false,
        counter: false
    },
    scores: { red: 0, blue: 0 },
    round: 1,
    turn: null,         // "red" oder "blue": wer ist am Zug?
    startingTeam: null,
    board: [],          
    currentField: null, // das gerade geöffnete Feld
    phase: "start",
    catalog: [],
    usedCategories: []
};

const buttons = document.querySelectorAll("[data-target]");

const startButton = document.getElementById("btn-start");

const catalogInput = document.getElementById("input-catalog");

const answerButtons = document.querySelectorAll(".answer");

const continueButton = document.getElementById("btn-continue");

const round2Button = document.getElementById("btn-round2");

const newGameButton = document.getElementById("btn-new-game");

const finishButton = document.getElementById("btn-finish");

function showScreen(id) {
    const screens = document.querySelectorAll(".screen");

    screens.forEach(function (screen) {
        screen.classList.remove("active");
    });

    const target = document.getElementById(id);
    target.classList.add("active");
}

function getCategories(mode) {
    const rows = game.catalog.filter(function (row) {
        return row.mode === mode
            && row.category !== "buzz"
            && !game.usedCategories.includes(row.category);
    });

    const categories = [];
    rows.forEach(function (row) {
        if (!categories.includes(row.category)) {
            categories.push(row.category);
        }
    });

    return categories.filter(function (category) {
        for (let level = 1; level <= 5; level++) {
            const exists = rows.some(function (row) {
                return row.category === category && row.level === level;
            });
            if (!exists) {
                return false;
            }
        }
        return true;
    });
}

function shuffle(list) {
    const copy = [...list];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

function pickRandom(list) {
    const index = Math.floor(Math.random() * list.length);
    return list[index];
}

function buildBoard(mode, pointsPerLevel) {
    const categories = shuffle(getCategories(mode)).slice(0, 5);
    const board = [];

    categories.forEach(function (categoryName) {
        game.usedCategories.push(categoryName);
        const fields = [];

        for (let level = 1; level <= 5; level++) {
            const candidates = game.catalog.filter(function (row) {
                return row.mode === mode
                    && row.category === categoryName
                    && row.level === level;
            });

            fields.push({
                category: categoryName,
                level: level,
                points: level * pointsPerLevel,
                question: pickRandom(candidates),
                status: "open"
            });
        }

        board.push({ name: categoryName, fields: fields });
    });

    return board;
}

function renderBoard() {
    const boardElement = document.getElementById("board");
    boardElement.innerHTML = "";
    
    game.board.forEach(function (category, categoryIndex) {
        const column = document.createElement("div");
        column.classList.add("board-column");

        const title = document.createElement("div");
        title.classList.add("board-category");
        title.textContent = category.name;
        column.appendChild(title);

        category.fields.forEach(function (field, fieldIndex) {
            const button = document.createElement("button");
            button.classList.add("board-field", "field-" + field.status);
            button.textContent = field.points;

            button.addEventListener("click", function () {
                openField(categoryIndex, fieldIndex);
            });

            button.disabled = field.status !== "open";

            column.appendChild(button);
        });

        boardElement.appendChild(column);
    });

    renderScores();
}

function openField(categoryIndex, fieldIndex) {
    const field = game.board[categoryIndex].fields[fieldIndex];

    if (field.status !== "open") { return; }

    game.currentField = field;
    game.phase = "question";
    renderQuestion();
    showScreen("screen-question");
}

function renderQuestion() {
    const field = game.currentField;
    const question = field.question;
    const teamName = currentTeamName();

    document.getElementById("question-info").textContent = 
        field.category + " | " + field.points + " Punkte | " + teamName + " ist dran";

    document.getElementById("question-text").textContent = question.text;
    document.getElementById("answer-a").textContent = question.answerA;
    document.getElementById("answer-b").textContent = question.answerB;
    document.getElementById("answer-c").textContent = question.answerC;

    answerButtons.forEach(function (button) {
        button.classList.remove("answer-correct", "answer-wrong");
    });

    ["buzzer-options", "buzzer-reveal", "buzzer-judge"].forEach(function (id) {
        document.getElementById(id).hidden = true;
    });
    document.getElementById("answers").hidden = false;

    document.getElementById("resolution").hidden = true;
}

function checkAnswer(answer) {
    if (game.phase !== "question") { return; }
    game.phase = "resolution";

    const field = game.currentField;
    const correct = answer === field.question.correct;

    if (correct) {
        game.scores[game.turn] += field.points;
        field.status = game.turn;
    } else {
        if (game.settings.minusPoints) {
            game.scores[game.turn] -= field.points;
        }
        field.status = "wrong";
    }

    renderResolution(answer, correct);
}

function renderResolution(answer, correct) {
    const field = game.currentField;
    const question = field.question;
    const teamName = currentTeamName();

    let resultText;
    if (field.isBuzzer) {
        const starterName = game.startingTeam === "red" ? game.settings.teamRed : game.settings.teamBlue;
        resultText = (correct ? "Richtig! " : "Leider falsch. ") + starterName + " beginnt die 1. Runde";
    } else if (correct) {
        resultText = "Richtig! +" + field.points + " Punkte für " + teamName;
    } else {
        resultText = "Leider falsch. Richtig war: " + question.correct;
    }
    document.getElementById("resolution-result").textContent = resultText;
    document.getElementById("resolution-funfact").textContent = question.funFact;

    answerButtons.forEach(function (button) {
        if (button.dataset.answer === question.correct) {
            button.classList.add("answer-correct");
        } else if (button.dataset.answer === answer) {
            button.classList.add("answer-wrong");
        }
    });

    document.getElementById("resolution").hidden = false;
}

function renderScores() {
    document.getElementById("score-red").textContent =
        game.settings.teamRed + ": " + game.scores.red;
    document.getElementById("score-blue").textContent =
        game.settings.teamBlue + ": " + game.scores.blue;

    const teamName = currentTeamName();
    document.getElementById("turn-info").textContent = teamName + " ist am Zug";

    document.getElementById("scoreboard").dataset.turn = game.turn;
}

function isBoardFinished() {
    return game.board.every(function (category) {
        return category.fields.every(function (field) {
            return field.status !== "open";
        });
    });
}

function startRound(round, mode) {
    game.round = round;
    game.board = buildBoard(mode, round * 100);
    game.turn = round === 1 ? game.startingTeam : otherTeam(game.startingTeam);
    game.phase = "board";

    renderBoard();
    showScreen("screen-board");
}

function startNewGame() {
    if (getCategories(game.settings.mode).length < 5) {
        alert("Nicht genügend Kategorien für einen neuen Durchgang bei dieser Schwierigkeit verfügbar.");
        return;
    }

    game.scores.red = 0;
    game.scores.blue = 0;
    
    startBuzzerQuestion();
}

function showRoundEnd() {
    game.phase = "roundEnd";
    document.getElementById("round-end-title").textContent =
        "Runde " + game.round + " beendet";
    document.getElementById("round-end-scores").textContent = scoreText();
    document.getElementById("round2-options").hidden = game.round !== 1;
    document.querySelectorAll("#input-mode-round2 option").forEach(function (option) {
        option.disabled = getCategories(option.value).length < 5;
    });
    showScreen("screen-round-end");
}

function showWinner() {
    game.phase = "end";

    let title;
    if (game.scores.red > game.scores.blue) {
        title = game.settings.teamRed + " gewinnt!";
    } else if (game.scores.blue > game.scores.red) {
        title = game.settings.teamBlue + " gewinnt!";
    } else {
        title = "Unentschieden!";
    }

    document.getElementById("winner-title").textContent = title;
    document.getElementById("winner-scores").textContent = scoreText();
    showScreen("screen-winner");
}

function startBuzzerQuestion() {
    const buzzerMode = game.settings.mode === "kids" ? "kids" : "normal";
    const candidates = game.catalog.filter(function (row) {
        return row.category === "buzz" && row.mode === buzzerMode;
    });

    if (candidates.length === 0) {
        console.warn("Keine Buzzerfragen für Modus " + buzzerMode + " gefunden. Startteam wird ausgelost.");
        game.startingTeam = Math.random() < 0.5 ? "red" : "blue";
        startRound(1, game.settings.mode);
        return;
    }

    game.turn = null;
    game.currentField = {
        category: "Startfrage",
        points: 0,
        question: pickRandom(candidates),
        status: "open",
        isBuzzer: true
    };
    game.phase = "buzzer";

    renderQuestion();
    document.getElementById("answers").hidden = true;
    document.getElementById("question-info").textContent = "Startfrage - wer drückt zuerst den Buzzer?";
    document.getElementById("btn-buzz-red").textContent = game.settings.teamRed + " hat gebuzzert";
    document.getElementById("btn-buzz-blue").textContent = game.settings.teamBlue + " hat gebuzzert";
    document.getElementById("buzzer-options").hidden = false;
    showScreen("screen-question");
}

function buzz(team) {
    if (game.phase !== "buzzer") { return; }

    game.turn = team;
    game.phase = "answering";
    document.getElementById("buzzer-options").hidden = true;
    document.getElementById("buzzer-reveal").hidden = false;
    document.getElementById("question-info").textContent =
        "Startfrage | " + currentTeamName() + " antwortet";
}

function showSolution() {
    if (game.phase !== "answering") { return; }
    game.phase = "judging";

    document.getElementById("buzzer-reveal").hidden = true;
    document.getElementById("buzzer-solution").textContent =
        "Lösung: " + game.currentField.question.correct;
    document.getElementById("judge-buttons").hidden = false;
    document.getElementById("buzzer-judge").hidden = false;
}

function judgeBuzzer(correct) {
    if (game.phase !== "judging") { return; }
    game.phase = "resolution";

    game.startingTeam = correct ? game.turn : otherTeam(game.turn);
    document.getElementById("judge-buttons").hidden = true;
    renderResolution(null, correct);
}

function nextTurn() {
    if (game.phase !== "resolution") { return; }

    if (game.currentField.isBuzzer) {
        game.currentField = null;
        startRound(1, game.settings.mode);
        return;
    }

    game.turn = otherTeam(game.turn);
    game.currentField = null;
    game.phase = "board";

    if (isBoardFinished()) {
        showRoundEnd();
        return;
    }

    renderBoard();
    showScreen("screen-board");
}

function currentTeamName() {
    return game.turn === "red" ? game.settings.teamRed : game.settings.teamBlue;
}

function otherTeam(team) {
    return team === "red" ? "blue" : "red";
}

function scoreText() {
    return game.settings.teamRed + ": " + game.scores.red + " | " +
           game.settings.teamBlue + ": " + game.scores.blue;
}

function normalizeRow(row) {
    const category = (row.category || "").trim();
    const correct = (row.correct || "").trim();

    return {
        mode: (row.mode || "").trim().toLowerCase(),
        category: category,
        level: Number(row.rank),
        text: row.question || "",
        answerA: row.answerA || "",
        answerB: row.answerB || "",
        answerC: row.answerC || "",
        correct: category === "buzz" ? correct : correct.toUpperCase(),
        funFact: row.funFact || ""
    };
}

buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        showScreen(button.dataset.target);
    });
});

answerButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        checkAnswer(button.dataset.answer);
    });
});

startButton.addEventListener("click", function () {
    if (game.catalog.length === 0) {
        alert("Bitte zuerst den Fragenkatalog laden.");
        return;
    }
    game.settings.teamRed = document.getElementById("input-team-r").value.trim() || "Rot";
    game.settings.teamBlue = document.getElementById("input-team-b").value.trim() || "Blau";
    game.settings.mode = document.getElementById("input-mode").value;
    game.settings.minusPoints = document.getElementById("input-minus-pts").checked;
    game.settings.counter = document.getElementById("input-counter").checked;

    startNewGame();
});

continueButton.addEventListener("click", function () {
    nextTurn();
});

round2Button.addEventListener("click", function () {
    const mode = document.getElementById("input-mode-round2").value;
    if (getCategories(mode).length < 5) {
        alert("Für diese Schwierigkeit sind keine neuen Kategorien mehr übrig.");
        return;
    }
    startRound(2, mode);
});

newGameButton.addEventListener("click", function () {
    startNewGame();
});

finishButton.addEventListener("click", function () {
    showWinner();
});

document.getElementById("btn-buzz-red").addEventListener("click", function () {
    buzz("red");
});

document.getElementById("btn-buzz-blue").addEventListener("click", function () {
    buzz("blue");
});

document.getElementById("btn-show-solution").addEventListener("click", function () {
    showSolution();
});

document.getElementById("btn-judge-correct").addEventListener("click", function () {
    judgeBuzzer(true);
});

document.getElementById("btn-judge-wrong").addEventListener("click", function () {
    judgeBuzzer(false);
});

catalogInput.addEventListener("change", function () {
    const file = catalogInput.files[0];

    if (!file) return;

    Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: function (result) {
            game.catalog = result.data.map(normalizeRow);
            console.log(game.catalog);
            game.usedCategories = [];
        }
    });
});

document.addEventListener("keydown", function (event) {
    if (event.target.tagName === "INPUT") { return; }

    switch (event.key.toLowerCase()) {
        case "a": checkAnswer("A"); break;
        case "b": 
            checkAnswer("B");
            buzz("blue");
            break;
        case "c": checkAnswer("C"); break;
        case "r": buzz("red"); break;
        case "y": judgeBuzzer(true); break;
        case "n": judgeBuzzer(false); break;
        case " ":
            event.preventDefault();
            showSolution();
            nextTurn();
            break;
    }
});

showScreen("screen-start");