const board = document.getElementById("board");
const cells = Array.from(document.getElementsByClassName("cell"));
const message = document.getElementById("message");
const restartButton = document.getElementById("restart");

let human = "X";
let ai = "O";
let boardState = ["", "", "", "", "", "", "", "", ""];
let gameOver = false;

// Winning combinations
const winCombos = [
    [0,1,2], [3,4,5], [6,7,8], // rows
    [0,3,6], [1,4,7], [2,5,8], // columns
    [0,4,8], [2,4,6]           // diagonals
];

// Start game
function startGame() {
    boardState.fill("");
    gameOver = false;
    message.textContent = "Your turn!";
    cells.forEach(cell => {
        cell.textContent = "";
        cell.addEventListener("click", handleClick, { once: true });
    });
}

function handleClick(e) {
    const index = e.target.getAttribute("data-index");
    if (boardState[index] !== "" || gameOver) return;

    makeMove(index, human);
    if (!checkWin(boardState, human) && !checkTie()) {
        message.textContent = "AI is thinking...";
        setTimeout(() => {
            const bestMove = minimax(boardState, ai).index;
            makeMove(bestMove, ai);
            if (!checkWin(boardState, ai) && !checkTie()) {
                message.textContent = "Your turn!";
            }
        }, 300);
    }
}

function makeMove(index, player) {
    boardState[index] = player;
    cells[index].textContent = player;
    if (checkWin(boardState, player)) {
        gameOver = true;
        message.textContent = player === human ? "You win!" : "AI wins!";
    } else if (checkTie()) {
        gameOver = true;
        message.textContent = "It's a tie!";
    }
}

function checkWin(board, player) {
    for (let combo of winCombos) {
        if (combo.every(i => board[i] === player)) {
            return true;
        }
    }
    return false;
}

function checkTie() {
    if (boardState.every(cell => cell !== "")) {
        message.textContent = "It's a tie!";
        return true;
    }
    return false;
}

// Minimax algorithm
function minimax(newBoard, player) {
    let availSpots = newBoard.map((val, idx) => val === "" ? idx : null).filter(val => val !== null);

    if (checkWin(newBoard, human)) {
        return { score: -10 };
    } else if (checkWin(newBoard, ai)) {
        return { score: 10 };
    } else if (availSpots.length === 0) {
        return { score: 0 };
    }

    let moves = [];

    for (let i = 0; i < availSpots.length; i++) {
        let move = {};
        move.index = availSpots[i];
        newBoard[availSpots[i]] = player;

        if (player === ai) {
            let result = minimax(newBoard, human);
            move.score = result.score;
        } else {
            let result = minimax(newBoard, ai);
            move.score = result.score;
        }

        newBoard[availSpots[i]] = "";
        moves.push(move);
    }

    let bestMove;
    if (player === ai) {
        let bestScore = -Infinity;
        for (let i = 0; i < moves.length; i++) {
            if (moves[i].score > bestScore) {
                bestScore = moves[i].score;
                bestMove = moves[i];
            }
        }
    } else {
        let bestScore = Infinity;
        for (let i = 0; i < moves.length; i++) {
            if (moves[i].score < bestScore) {
                bestScore = moves[i].score;
                bestMove = moves[i];
            }
        }
    }
    return bestMove;
}

// Restart game
restartButton.addEventListener("click", startGame);

// Initialize
startGame();
