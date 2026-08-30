// Card Icons

const icons = [
    "🍎",
    "🍌",
    "🍇",
    "🍉",
    "🍓",
    "🍒",
    "🥝",
    "🍍"
];


// Duplicate icons to create pairs

let cards = [...icons, ...icons];


// DOM Elements

const gameBoard = document.getElementById("gameBoard");

const movesDisplay = document.getElementById("moves");

const timerDisplay = document.getElementById("timer");

const scoreDisplay = document.getElementById("score");

const restartButton = document.getElementById("restart-btn");

const winModal = document.getElementById("winModal");

const playAgainButton = document.getElementById("playAgainBtn");

const finalMoves = document.getElementById("finalMoves");

const finalTime = document.getElementById("finalTime");

const finalScore = document.getElementById("finalScore");


// Game Variables

let flippedCards = [];

let matchedCards = [];

let moves = 0;

let seconds = 0;

let timer;

let gameStarted = false;

let lockBoard = false;


// Shuffle Function

function shuffleCards(array) {

    for (let i = array.length - 1; i > 0; i--) {

        let randomIndex = Math.floor(
            Math.random() * (i + 1)
        );

        [array[i], array[randomIndex]] =
            [array[randomIndex], array[i]];
    }

    return array;
}


// Create Game Board

function createBoard() {

    gameBoard.innerHTML = "";

    cards = shuffleCards(cards);

    cards.forEach((icon) => {

        const card = document.createElement("div");

        card.classList.add("card");

        card.dataset.icon = icon;

        card.innerHTML = `

            <div class="card-inner">

                <div class="card-front">
                    ?
                </div>

                <div class="card-back">
                    ${icon}
                </div>

            </div>

        `;

        card.addEventListener(
            "click",
            flipCard
        );

        gameBoard.appendChild(card);

    });

}


// Start Timer

function startTimer() {

    timer = setInterval(() => {

        seconds++;

        let minutes =
            Math.floor(seconds / 60);

        let remainingSeconds =
            seconds % 60;

        let formattedTime =
            String(minutes).padStart(2, "0")
            + ":"
            + String(remainingSeconds).padStart(2, "0");

        timerDisplay.textContent =
            formattedTime;

    }, 1000);

}


// Flip Card

function flipCard() {

    if (lockBoard) return;

    if (this.classList.contains("flipped")) return;

    if (this.classList.contains("matched")) return;


    // Start timer on first click

    if (!gameStarted) {

        gameStarted = true;

        startTimer();

    }


    this.classList.add("flipped");

    flippedCards.push(this);


    // When two cards are flipped

    if (flippedCards.length === 2) {

        moves++;

        movesDisplay.textContent = moves;

        checkMatch();

    }

}


// Check Matching Cards

function checkMatch() {

    const firstCard =
        flippedCards[0];

    const secondCard =
        flippedCards[1];


    const isMatch =
        firstCard.dataset.icon ===
        secondCard.dataset.icon;


    if (isMatch) {

        disableCards();

    } else {

        unflipCards();

    }

}


// If Cards Match

function disableCards() {

    flippedCards.forEach((card) => {

        card.classList.add("matched");

    });


    matchedCards.push(
        ...flippedCards
    );


    flippedCards = [];


    // Check Win

    if (
        matchedCards.length === cards.length
    ) {

        setTimeout(() => {

            gameWon();

        }, 500);

    }

}


// If Cards Do Not Match

function unflipCards() {

    lockBoard = true;


    setTimeout(() => {

        flippedCards.forEach((card) => {

            card.classList.remove(
                "flipped"
            );

        });


        flippedCards = [];

        lockBoard = false;

    }, 900);

}


// Calculate Score

function calculateScore() {

    /*
        Score Formula

        Higher score for:
        - Less moves
        - Less time
    */

    let score =
        1000
        - (moves * 10)
        - (seconds * 2);


    // Minimum score

    if (score < 0) {

        score = 0;

    }

    return score;

}


// Game Won

function gameWon() {

    clearInterval(timer);

    const score =
        calculateScore();


    scoreDisplay.textContent =
        score;


    finalMoves.textContent =
        moves;


    finalTime.textContent =
        timerDisplay.textContent;


    finalScore.textContent =
        score;


    winModal.classList.add("show");


    // Save score locally

    saveGameScore(score);

}


// Save Score

function saveGameScore(score) {

    const gameData = {

        game: "Memory Game",

        score: score,

        moves: moves,

        time: seconds,

        completed: true,

        date:
            new Date().toLocaleString()

    };


    /*
        Currently saves data
        in browser localStorage.

        Later you can send this
        data to your backend/API.
    */

    localStorage.setItem(
        "memoryGameScore",
        JSON.stringify(gameData)
    );


    console.log(
        "Game Data Saved:",
        gameData
    );

}


// Restart Game

function restartGame() {

    clearInterval(timer);


    flippedCards = [];

    matchedCards = [];

    moves = 0;

    seconds = 0;

    gameStarted = false;

    lockBoard = false;


    movesDisplay.textContent = "0";

    timerDisplay.textContent = "00:00";

    scoreDisplay.textContent = "0";


    cards = [
        ...icons,
        ...icons
    ];


    createBoard();

}


// Event Listeners

restartButton.addEventListener(
    "click",
    restartGame
);


playAgainButton.addEventListener(
    "click",
    () => {

        winModal.classList.remove("show");

        restartGame();

    }
);


// Start Game

createBoard();