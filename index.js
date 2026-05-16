
const gameBoard = document.querySelector('.game-board');
const resetButton = document.getElementById('reset-button');

gameBoard.addEventListener('click', handleCellClick);
resetButton.addEventListener('click', () => {
    currentPlayer = 'X';
    gameState = ['', '', '', '', '', '', '', '', ''];
    gameActive = true;
    document.querySelectorAll('.game-cell').forEach(cell => cell.textContent = '');
    document.getElementById('game-winner').textContent = '';
});

let currentPlayer = 'X';
let gameState = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;

function handleCellClick(event) {
    const cell = event.target;
    
    const cellIndex = parseInt(cell.getAttribute('data-cell-index'));

    if (gameState[cellIndex] !== '' || !gameActive) {
        return;
    }

    gameState[cellIndex] = currentPlayer;
    cell.textContent = currentPlayer;


    checkWin();

    if (!gameActive) {
        return;
    }
    
    checkDraw();
    
    if (gameActive) {
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    }
}

function checkWin() {
    const winConditions = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    for (const condition of winConditions) {
        const [a, b, c] = condition;
        if (gameState[a] && gameState[a] === gameState[b] && gameState[a] === gameState[c]) {
            gameActive = false;
            document.getElementById('game-winner').textContent = `Player ${currentPlayer} wins!`;
            return;
        }
    }
}

function checkDraw() {
    if (!gameState.includes('')) {
        gameActive = false;
        document.getElementById('game-winner').textContent = "It's a draw!";
    }
}

