// Theme Management
class ThemeManager {
    constructor() {
        this.THEME_KEY = 'memoryGameTheme';
        this.DARK_THEME = 'dark';
        this.LIGHT_THEME = 'light';
        this.initTheme();
    }

    initTheme() {
        const savedTheme = localStorage.getItem(this.THEME_KEY) || this.LIGHT_THEME;
        this.setTheme(savedTheme);
    }

    setTheme(theme) {
        if (theme === this.DARK_THEME) {
            document.body.classList.add('dark-theme');
            localStorage.setItem(this.THEME_KEY, this.DARK_THEME);
            this.updateThemeButtonText(true);
        } else {
            document.body.classList.remove('dark-theme');
            localStorage.setItem(this.THEME_KEY, this.LIGHT_THEME);
            this.updateThemeButtonText(false);
        }
    }

    toggleTheme() {
        const isDarkTheme = document.body.classList.contains('dark-theme');
        const newTheme = isDarkTheme ? this.LIGHT_THEME : this.DARK_THEME;
        this.setTheme(newTheme);
    }

    updateThemeButtonText(isDark) {
        const button = document.getElementById('themeToggleBtn');
        if (button) {
            button.textContent = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
        }
    }

    getCurrentTheme() {
        return document.body.classList.contains('dark-theme') ? this.DARK_THEME : this.LIGHT_THEME;
    }
}

// Memory Game Class
class MemoryGame {
    constructor(boardElementId) {
        this.gameBoard = document.getElementById(boardElementId);
        this.totalCards = 12;
        
        // Card emoji pairs (6 pairs of emojis for 12 cards)
        this.cardPairs = ['🍎', '🍊', '🍋', '🍌', '🍇', '🍓'];
        this.cards = [...this.cardPairs, ...this.cardPairs]; // Creates 12 cards with pairs
        
        this.shuffledCards = this.shuffleCards(this.cards);
        this.selectedCards = [];
        this.matchedCards = [];
        
        // Score tracking
        this.score = 0;
        this.attempts = 0;
        this.correctMatches = 0;
        
        // Timer
        this.elapsedTime = 0;
        this.timerInterval = null;
    }

    /**
     * Shuffle an array using Fisher-Yates algorithm
     */
    shuffleCards(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    /**
     * Initialize the game board with cards
     */
    initializeGame() {
        this.gameBoard.innerHTML = ''; // Clear board
        this.shuffledCards.forEach((emoji, index) => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <div class="card-inner">
                    <div class="card-front">?</div>
                    <div class="card-back">${emoji}</div>
                </div>
            `;
            card.addEventListener('click', () => this.flipCard(card, index, emoji));
            this.gameBoard.appendChild(card);
        });
        this.startTimer();
        this.updateScoreDisplay();
    }

    /**
     * Handle card flip
     */
    flipCard(card, index, emoji) {
        // Prevent flipping the same card twice or if already matched
        if (
            card.classList.contains('flipped') ||
            this.matchedCards.includes(index) ||
            this.selectedCards.length >= 2
        ) {
            return;
        }

        card.classList.add('flipped');
        this.selectedCards.push({ card, index, emoji });

        if (this.selectedCards.length === 2) {
            this.checkMatch();
        }
    }

    /**
     * Check if two selected cards match
     */
    checkMatch() {
        const [first, second] = this.selectedCards;
        this.attempts++;

        if (first.emoji === second.emoji) {
            // Match found
            this.matchedCards.push(first.index, second.index);
            this.score += 10;
            this.correctMatches++;
            this.selectedCards = [];

            this.updateScoreDisplay();

            // Check if game is complete
            if (this.matchedCards.length === this.totalCards) {
                this.endGame();
            }
        } else {
            // No match, flip cards back
            setTimeout(() => {
                first.card.classList.remove('flipped');
                second.card.classList.remove('flipped');
                this.selectedCards = [];
                this.score = Math.max(0, this.score - 1); // Penalty for wrong match
                this.updateScoreDisplay();
            }, 1000);
        }
    }

    /**
     * Start the game timer
     */
    startTimer() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
        }
        this.timerInterval = setInterval(() => {
            this.elapsedTime++;
            this.updateTimerDisplay();
        }, 1000);
    }

    /**
     * Stop the game timer
     */
    stopTimer() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
    }

    /**
     * Update timer display in the UI
     */
    updateTimerDisplay() {
        const timerElement = document.getElementById('timer');
        if (timerElement) {
            timerElement.textContent = this.elapsedTime;
        }
    }

    /**
     * Update score display in the UI
     */
    updateScoreDisplay() {
        const scoreElement = document.getElementById('score');
        const attemptsElement = document.getElementById('attempts');
        
        if (scoreElement) {
            scoreElement.textContent = this.score;
        }
        if (attemptsElement) {
            attemptsElement.textContent = this.attempts;
        }
    }

    /**
     * End game and show statistics
     */
    endGame() {
        this.stopTimer();
        this.showWinModal();
    }

    /**
     * Show win modal with game statistics
     */
    showWinModal() {
        const winModal = document.getElementById('winModal');
        const accuracy = this.attempts > 0 ? Math.round((this.correctMatches / this.attempts) * 100) : 100;
        
        // Update modal with stats
        document.getElementById('finalScore').textContent = this.score;
        document.getElementById('finalAttempts').textContent = this.attempts;
        document.getElementById('finalAccuracy').textContent = accuracy;
        document.getElementById('finalTime').textContent = this.elapsedTime;
        
        // Show modal
        if (winModal) {
            winModal.classList.add('active');
        }
    }

    /**
     * Hide win modal
     */
    hideWinModal() {
        const winModal = document.getElementById('winModal');
        if (winModal) {
            winModal.classList.remove('active');
        }
    }

    /**
     * Reset the game
     */
    resetGame() {
        this.hideWinModal();
        this.stopTimer();
        this.selectedCards = [];
        this.matchedCards = [];
        this.score = 0;
        this.attempts = 0;
        this.correctMatches = 0;
        this.elapsedTime = 0;
        this.updateTimerDisplay();
        this.shuffledCards = this.shuffleCards(this.cards);
        this.initializeGame();
    }

    /**
     * Get current game statistics
     */
    getStats() {
        return {
            score: this.score,
            attempts: this.attempts,
            correctMatches: this.correctMatches,
            matchedCards: this.matchedCards.length,
            totalCards: this.totalCards
        };
    }
}

// Initialize game when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Initialize theme manager
    const themeManager = new ThemeManager();
    
    const game = new MemoryGame('gameBoard');
    game.initializeGame();
    
    // Add restart button event listener
    const restartBtn = document.getElementById('restartBtn');
    if (restartBtn) {
        restartBtn.addEventListener('click', () => {
            game.resetGame();
        });
    }
    
    // Add theme toggle button event listener
    const themeToggleBtn = document.getElementById('themeToggleBtn');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            themeManager.toggleTheme();
        });
    }
    
    // Add play again button event listener
    const playAgainBtn = document.getElementById('playAgainBtn');
    if (playAgainBtn) {
        playAgainBtn.addEventListener('click', () => {
            game.resetGame();
        });
    }
    
    // Make game instance globally accessible for debugging/testing
    window.game = game;
    window.themeManager = themeManager;
});
