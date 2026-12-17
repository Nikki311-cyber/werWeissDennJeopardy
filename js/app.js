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
    board: [],          
    currentField: null, // das gerade geöffnete Feld
    phase: "start",
    catalog: []
};

const buttons = document.querySelectorAll("[data-target]");

const startButton = document.getElementById("btn-start");

const catalogInput = document.getElementById("input-catalog");

const answerButtons = document.querySelectorAll(".answer");

const continueButton = document.getElementById("btn-continue");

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
        return row.Modus === mode && row.Kategorie !== "Buzzerfrage";
    });

    const categories = [];
    rows.forEach(function (row) {
        if (!categories.includes(row.Kategorie)) {
            categories.push(row.Kategorie);
        }
    });

    return categories;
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
        const fields = [];

        for (let level = 1; level <= 5; level++) {
            const candidates = game.catalog.filter(function (row) {
                return row.Modus === mode
                    && row.Kategorie === categoryName
                    && Number(row.Stufe) === level;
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

    document.getElementById("question-text").textContent = question.Frage;
    document.getElementById("answer-a").textContent = question["Antwort A"];
    document.getElementById("answer-b").textContent = question["Antwort B"];
    document.getElementById("answer-c").textContent = question["Antwort C"];

    answerButtons.forEach(function (button) {
        button.classList.remove("answer-correct", "answer-wrong");
    });
    document.getElementById("resolution").hidden = true;
}

function checkAnswer(answer) {
    if (game.phase !== "question") { return; }
    game.phase = "resolution";

    const field = game.currentField;
    const correct = answer === field.question.Richtig;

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
    if (correct) {
        resultText = "Richtig! +" + field.points + " Punkte für " + teamName;
    } else {
        resultText = "Leider falsch. Richtig war: " + question.Richtig;
    }
    document.getElementById("resolution-result").textContent = resultText;
    document.getElementById("resolution-funfact").textContent = question["Fun Fact"];

    answerButtons.forEach(function (button) {
        if (button.dataset.answer === question.Richtig) {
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
}

function nextTurn() {
    if (game.phase !== "resolution") { return; }

    game.turn = game.turn === "red" ? "blue" : "red";
    game.currentField = null;
    game.phase = "board";

    renderBoard();
    showScreen("screen-board");
}

function currentTeamName() {
    return game.turn === "red" ? game.settings.teamRed : game.settings.teamBlue;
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

    game.scores.red = 0;
    game.scores.blue = 0;
    game.round = 1;
    game.phase = "board";
    game.turn = "red";

    const pointsPerLevel = game.settings.mode !== "hard" ? 100 : 200;
    game.board = buildBoard(game.settings.mode, pointsPerLevel);
    if (game.board.length === 0) {
        alert("Keine Fragen zum gewählten Modus im Katalog vorhanden.");
        return;
    }
    renderBoard();

    showScreen("screen-board");
});

continueButton.addEventListener("click", function () {
    nextTurn();
});

catalogInput.addEventListener("change", function () {
    const file = catalogInput.files[0];

    if (!file) return;

    Papa.parse(file, {
        header: true,
        skipEmptyLines: true,
        complete: function (result) {
            game.catalog = result.data.filter(function (row) {
                return row.Aktiv !== "FALSE";
            });
            console.log(game.catalog);
        }
    });
});

showScreen("screen-start");