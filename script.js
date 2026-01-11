let secretNumber;
let attempts;
let maxAttempts = 2;
let guesses = [];
let gameOver = false;
let gamesWon = 0;
let gamesLost = 0;

const guessInput = document.getElementById('guessInput');
const feedback = document.getElementById('feedback');
const attemptsDisplay = document.getElementById('attemptsDisplay');
const attemptsLeft = document.getElementById('attemptsLeft');
const playAgainBtn = document.getElementById('playAgainBtn');
const gamesWonDisplay = document.getElementById('gamesWon');
const gamesLostDisplay = document.getElementById('gamesLost');

// Initialize game
function initGame() {
    secretNumber = Math.floor(Math.random() * 100) + 1;
    attempts = maxAttempts;
    guesses = [];
    gameOver = false;
    feedback.classList.add('hidden');
    guessInput.value = '';
    guessInput.disabled = false;
    guessInput.focus();
    playAgainBtn.style.display = 'none';
    updateDisplay();
    clearGuessHistory();
}

function makeGuess() {
    if (gameOver) return;

    const guess = parseInt(guessInput.value);

    // Validation
    if (!guessInput.value || isNaN(guess)) {
        showFeedback('Please enter a valid number', 'game-over');
        return;
    }

    if (guess < 1 || guess > 100) {
        showFeedback('Please enter a number between 1 and 100', 'game-over');
        return;
    }

    guesses.push(guess);
    attempts--;
    updateGuessHistory();
    updateDisplay();

    if (guess === secretNumber) {
        // Win!
        showFeedback(`🎉 Correct! The number was ${secretNumber}!`, 'correct');
        gameOver = true;
        gamesWon++;
        gamesWonDisplay.textContent = gamesWon;
        endGame();
    } else if (attempts === 0) {
        // Lose
        showFeedback(`😢 Game Over! The number was ${secretNumber}. Better luck next time!`, 'game-over');
        gameOver = true;
        gamesLost++;
        gamesLostDisplay.textContent = gamesLost;
        endGame();
    } else {
        // Continue game with hint
        if (guess < secretNumber) {
            showFeedback('📈 Too low! Guess higher.', 'too-low');
        } else {
            showFeedback('📉 Too high! Guess lower.', 'too-high');
        }
    }

    guessInput.value = '';
    guessInput.focus();
}

function showFeedback(message, type) {
    feedback.textContent = message;
    feedback.className = `feedback ${type}`;
}

function updateDisplay() {
    attemptsLeft.textContent = attempts;
    const attemptsContainer = document.getElementById('attemptsDisplay');
    
    if (attempts <= 1) {
        attemptsContainer.classList.add('warning');
    } else {
        attemptsContainer.classList.remove('warning');
    }
}

function updateGuessHistory() {
    for (let i = 0; i < 2; i++) {
        const guessElement = document.getElementById(`guess${i + 1}`);
        if (i < guesses.length) {
            guessElement.textContent = `Guess ${i + 1}: ${guesses[i]}`;
            guessElement.classList.remove('empty');
        } else {
            guessElement.textContent = '-';
            guessElement.classList.add('empty');
        }
    }
}

function clearGuessHistory() {
    for (let i = 0; i < 2; i++) {
        const guessElement = document.getElementById(`guess${i + 1}`);
        guessElement.textContent = '-';
        guessElement.classList.add('empty');
    }
}

function endGame() {
    guessInput.disabled = true;
    playAgainBtn.style.display = 'block';
}

function newGame() {
    initGame();
}

function resetStats() {
    gamesWon = 0;
    gamesLost = 0;
    gamesWonDisplay.textContent = 0;
    gamesLostDisplay.textContent = 0;
    newGame();
}

// Allow Enter key to submit guess
guessInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && !gameOver) {
        makeGuess();
    }
});

// Start the game
initGame();
