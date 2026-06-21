// Game State
let gameState = {
    player1: { name: 'Player 1', score: 0 },
    player2: { name: 'Player 2', score: 0 },
    currentPlayer: 1,
    position: 50, // 0-100, where 50 is center
    currentRound: 1,
    totalRounds: 10,
    difficulty: 'medium',
    timeLeft: 10,
    currentQuestion: null,
    answered: false,
    timerInterval: null
};

// Question Bank
const questionBank = [
    {
        question: "What is the capital of France?",
        options: ["London", "Paris", "Berlin", "Madrid"],
        correct: 1
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Saturn"],
        correct: 1
    },
    {
        question: "What is 2 + 2?",
        options: ["3", "4", "5", "6"],
        correct: 1
    },
    {
        question: "Who wrote Romeo and Juliet?",
        options: ["Jane Austen", "William Shakespeare", "Mark Twain", "Charles Dickens"],
        correct: 1
    },
    {
        question: "What is the largest ocean?",
        options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
        correct: 2
    },
    {
        question: "What year did the Titanic sink?",
        options: ["1912", "1920", "1905", "1915"],
        correct: 0
    },
    {
        question: "Which element has the symbol 'Au'?",
        options: ["Silver", "Gold", "Aluminum", "Argon"],
        correct: 1
    },
    {
        question: "What is the smallest prime number?",
        options: ["0", "1", "2", "3"],
        correct: 2
    },
    {
        question: "Which country is home to the Great Wall?",
        options: ["Japan", "China", "Vietnam", "Korea"],
        correct: 1
    },
    {
        question: "What is the speed of light?",
        options: ["300,000 km/s", "150,000 km/s", "500,000 km/s", "100,000 km/s"],
        correct: 0
    },
    {
        question: "How many continents are there?",
        options: ["5", "6", "7", "8"],
        correct: 2
    },
    {
        question: "What is the boiling point of water?",
        options: ["90°C", "100°C", "110°C", "120°C"],
        correct: 1
    },
    {
        question: "Which is the longest river?",
        options: ["Amazon", "Nile", "Yangtze", "Mississippi"],
        correct: 1
    },
    {
        question: "What is the chemical symbol for oxygen?",
        options: ["O", "O2", "Ox", "Os"],
        correct: 0
    },
    {
        question: "In what year did World War II end?",
        options: ["1943", "1944", "1945", "1946"],
        correct: 2
    }
];

// Start Game
function startGame() {
    const player1 = document.getElementById('player1').value || 'Player 1';
    const player2 = document.getElementById('player2').value || 'Player 2';
    const difficulty = document.getElementById('difficulty').value;
    const rounds = parseInt(document.getElementById('rounds').value);

    gameState.player1.name = player1;
    gameState.player2.name = player2;
    gameState.difficulty = difficulty;
    gameState.totalRounds = rounds;
    gameState.currentRound = 1;
    gameState.player1.score = 0;
    gameState.player2.score = 0;
    gameState.position = 50;
    gameState.currentPlayer = 1;

    // Update difficulty time
    const timeMap = { easy: 15, medium: 10, hard: 5 };
    gameState.timeLeft = timeMap[difficulty];

    // Switch screens
    document.getElementById('setupScreen').classList.remove('active');
    document.getElementById('gameScreen').classList.add('active');

    // Update display
    document.getElementById('player1Name').textContent = player1;
    document.getElementById('player2Name').textContent = player2;
    document.getElementById('totalRounds').textContent = rounds;

    // Start round
    startRound();
}

// Start Round
function startRound() {
    gameState.answered = false;
    gameState.currentPlayer = gameState.currentRound % 2 === 1 ? 1 : 2;
    gameState.timeLeft = getTimeForDifficulty();

    // Clear feedback
    document.getElementById('feedback').textContent = '';
    document.getElementById('feedback').classList.remove('correct', 'incorrect');

    // Load question
    loadQuestion();

    // Start timer
    startTimer();
}

// Get time based on difficulty
function getTimeForDifficulty() {
    const timeMap = { easy: 15, medium: 10, hard: 5 };
    return timeMap[gameState.difficulty];
}

// Load Question
function loadQuestion() {
    const randomIndex = Math.floor(Math.random() * questionBank.length);
    gameState.currentQuestion = questionBank[randomIndex];

    // Update question display
    document.getElementById('question').textContent = gameState.currentQuestion.question;
    document.getElementById('currentRound').textContent = gameState.currentRound;

    // Render options
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';

    gameState.currentQuestion.options.forEach((option, index) => {
        const optionEl = document.createElement('button');
        optionEl.className = 'option';
        optionEl.textContent = option;
        optionEl.onclick = () => handleAnswer(index);
        optionsContainer.appendChild(optionEl);
    });
}

// Handle Answer
function handleAnswer(selectedIndex) {
    if (gameState.answered) return;
    gameState.answered = true;
    clearInterval(gameState.timerInterval);

    const options = document.querySelectorAll('.option');
    const correctIndex = gameState.currentQuestion.correct;
    const feedback = document.getElementById('feedback');

    // Disable all options
    options.forEach(opt => opt.style.pointerEvents = 'none');

    if (selectedIndex === correctIndex) {
        // Correct Answer
        options[selectedIndex].classList.add('correct');
        feedback.textContent = '✓ Correct!';
        feedback.classList.add('correct');

        // Update score
        if (gameState.currentPlayer === 1) {
            gameState.player1.score++;
            gameState.position = Math.max(0, gameState.position - 10);
        } else {
            gameState.player2.score++;
            gameState.position = Math.min(100, gameState.position + 10);
        }
    } else {
        // Incorrect Answer
        options[selectedIndex].classList.add('incorrect');
        options[correctIndex].classList.add('correct');
        feedback.textContent = '✗ Wrong!';
        feedback.classList.add('incorrect');
    }

    // Update scores display
    document.getElementById('player1Score').textContent = gameState.player1.score;
    document.getElementById('player2Score').textContent = gameState.player2.score;

    // Update rope position
    updateRopePosition();

    // Move to next round after delay
    setTimeout(() => {
        gameState.currentRound++;
        if (gameState.currentRound > gameState.totalRounds) {
            endGame();
        } else {
            startRound();
        }
    }, 2000);
}

// Start Timer
function startTimer() {
    document.getElementById('timer').textContent = gameState.timeLeft;

    gameState.timerInterval = setInterval(() => {
        gameState.timeLeft--;
        document.getElementById('timer').textContent = gameState.timeLeft;

        if (gameState.timeLeft <= 0) {
            clearInterval(gameState.timerInterval);
            if (!gameState.answered) {
                handleTimeUp();
            }
        }
    }, 1000);
}

// Handle Time Up
function handleTimeUp() {
    gameState.answered = true;
    const feedback = document.getElementById('feedback');
    const options = document.querySelectorAll('.option');

    // Disable all options
    options.forEach(opt => opt.style.pointerEvents = 'none');

    // Show correct answer
    options[gameState.currentQuestion.correct].classList.add('correct');
    feedback.textContent = '⏰ Time\'s up!';
    feedback.classList.add('incorrect');

    // Move to next round
    setTimeout(() => {
        gameState.currentRound++;
        if (gameState.currentRound > gameState.totalRounds) {
            endGame();
        } else {
            startRound();
        }
    }, 2000);
}

// Update Rope Position
function updateRopePosition() {
    const flag = document.getElementById('flag');
    const percentage = gameState.position;
    flag.style.left = percentage + '%';

    // Check for winner (win if position reaches 0 or 100)
    if (gameState.position <= 10 && gameState.currentRound <= gameState.totalRounds) {
        // Player 1 wins by pulling all the way
        endGame(true, 1);
    } else if (gameState.position >= 90 && gameState.currentRound <= gameState.totalRounds) {
        // Player 2 wins by pulling all the way
        endGame(true, 2);
    }
}

// End Game
function endGame(earlyWin = false, winner = null) {
    clearInterval(gameState.timerInterval);

    // Determine winner
    let resultTitle = '';
    let announcement = '';

    if (earlyWin) {
        resultTitle = `${winner === 1 ? gameState.player1.name : gameState.player2.name} Wins!`;
        announcement = `🎉 ${resultTitle} They pulled the rope all the way!`;
    } else {
        if (gameState.player1.score > gameState.player2.score) {
            resultTitle = `${gameState.player1.name} Wins!`;
            announcement = `🏆 ${gameState.player1.name} is the champion!`;
        } else if (gameState.player2.score > gameState.player1.score) {
            resultTitle = `${gameState.player2.name} Wins!`;
            announcement = `🏆 ${gameState.player2.name} is the champion!`;
        } else {
            resultTitle = "It's a Tie!";
            announcement = `🤝 Both players tied with ${gameState.player1.score} points!`;
        }
    }

    // Switch screens
    document.getElementById('gameScreen').classList.remove('active');
    document.getElementById('resultsScreen').classList.add('active');

    // Update results
    document.getElementById('resultTitle').textContent = resultTitle;
    document.getElementById('finalPlayer1').textContent = gameState.player1.name;
    document.getElementById('finalScore1').textContent = gameState.player1.score;
    document.getElementById('finalPlayer2').textContent = gameState.player2.name;
    document.getElementById('finalScore2').textContent = gameState.player2.score;
    document.getElementById('winnerAnnouncement').textContent = announcement;
}

// Initialize on page load
window.onload = () => {
    // Game is ready
};