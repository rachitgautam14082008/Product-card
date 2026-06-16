// Get all boxes
const boxes = document.querySelectorAll(".box");

// Status text
const statusText = document.getElementById("status");

// Reset button
const resetBtn = document.getElementById("resetBtn");

// X starts first
let currentPlayer = "X";

// Stop game after win
let gameOver = false;

// Store board state
let board = [
    "", "", "",
    "", "", "",
    "", "", ""
];

// All winning combinations
const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]
];

// Add click listener to every box
boxes.forEach((box) => {
    box.addEventListener("click", handleClick);
});

// Reset button click
resetBtn.addEventListener("click", resetGame);

// Runs when box clicked
function handleClick(event) {

    // Stop if game over
    if (gameOver) {
        return;
    }

    // Find clicked box
    const box = event.target;

    // Which cell?
    const index = box.dataset.index;

    // Stop overwrite
    if (box.textContent !== "") {
        return;
    }

    // Put X or O
    box.textContent = currentPlayer;

    // Save move in board
    board[index] = currentPlayer;

    // Check winner
    if (checkWinner()) {
        statusText.textContent =
            "Player " + currentPlayer + " wins!";

        gameOver = true;
        return;
    }

    // Check draw
    if (!board.includes("")) {
        statusText.textContent =
            "It's a draw!";

        gameOver = true;
        return;
    }

    // Change player
    if (currentPlayer === "X") {
        currentPlayer = "O";
    } else {
        currentPlayer = "X";
    }

    // Update turn text
    statusText.textContent =
        "Player " + currentPlayer + "'s turn";
}

// Winner function
function checkWinner() {

    for (let pattern of winPatterns) {

        let a = pattern[0];
        let b = pattern[1];
        let c = pattern[2];

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[a] === board[c]
        ) {
            return true;
        }
    }

    return false;
}

// Reset game
function resetGame() {

    boxes.forEach((box) => {
        box.textContent = "";
    });

    board = [
        "", "", "",
        "", "", "",
        "", "", ""
    ];

    currentPlayer = "X";

    gameOver = false;

    statusText.textContent =
        "Player X's turn";
}