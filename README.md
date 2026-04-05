# 🎮 Flip Card Memory Game

A modern, interactive memory card game built with vanilla HTML, CSS, and JavaScript. Test your memory skills by matching emoji pairs in this beautifully designed web application.

## ✨ Features

- **4x3 Card Grid**: 12 cards with 6 matching emoji pairs
- **Smooth 3D Flip Animations**: Cubic-bezier easing with realistic card flips
- **Shadow Effects**: Layered shadows for depth and polish
- **Score Tracking**: 
  - Points awarded for correct matches (+10)
  - Penalty for wrong matches (-1)
  - Real-time score display
- **Game Statistics**:
  - Attempt counter
  - Accuracy percentage
  - Time tracking with live timer
  - Final stats modal on completion
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Win Modal**: Beautiful congratulations screen with detailed game statistics
- **Restart Functionality**: Quick restart button and play again option
- **Keyboard & Mouse Support**: Full interactivity with keyboard accessibility

## 🎯 Demo

Play the game by opening `index.html` in any modern web browser. No dependencies or build tools required!

```bash
# Simply open in browser
index.html
```

## 🚀 Quick Start

1. **Clone or download** this repository
2. **Open `index.html`** in your web browser
3. **Start playing!** Click cards to flip them and match the pairs

## 🎮 How to Play

1. Click any card to flip it and reveal the emoji
2. Click a second card to find its matching pair
3. If the cards match, they stay flipped and you earn 10 points
4. If they don't match, they flip back after 1 second
5. Continue until all 12 cards are matched
6. Try to complete the game with the highest score and fastest time!

## 📊 Game Statistics

The game tracks:
- **Score**: Points based on matches and errors
- **Attempts**: Total number of card pair attempts
- **Accuracy**: Percentage of correct matches
- **Time**: Elapsed time in seconds

All statistics are displayed in the win modal upon completion.

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: 
  - Flexbox & CSS Grid
  - 3D Transforms and animations
  - Gradients and shadows
  - Media queries for responsiveness
  - Glassmorphism effects for modals
- **Vanilla JavaScript (ES6+)**:
  - Object-oriented programming with class syntax
  - DOM manipulation
  - Event handling
  - Interval-based timers

## 📁 Project Structure

```
Flip-Card Memory Game/
├── index.html          # Main HTML file with styles and markup
├── game.js             # Game logic and state management
└── README.md           # This file
```

## 🎨 Design Highlights

- **Color Scheme**: Purple gradient backgrounds with pink accents
- **Typography**: Clean, modern sans-serif fonts with text shadows
- **Animations**: 
  - Card flip with cubic-bezier easing
  - Hover lift effect on cards
  - Modal slide-up animation
  - Fade-in overlay
- **Accessibility**: High contrast colors, readable fonts, interactive feedback

## 🧠 Code Architecture

### `MemoryGame` Class

The game is built around a single `MemoryGame` class that handles:

```javascript
class MemoryGame {
    // Properties
    - gameBoard: DOM element
    - totalCards: number of cards
    - cardPairs: array of emoji pairs
    - shuffledCards: randomized card order
    - selectedCards: currently selected cards
    - matchedCards: array of matched card indices
    - score, attempts, correctMatches: game statistics
    - elapsedTime: seconds elapsed
    - timerInterval: interval reference
    
    // Methods
    - initializeGame(): Setup game board
    - flipCard(): Handle card click
    - checkMatch(): Verify if cards match
    - startTimer(): Begin counting seconds
    - showWinModal(): Display completion screen
    - resetGame(): Reset all game state
}
```

## 🎮 Game Mechanics

1. **Shuffle Algorithm**: Fisher-Yates shuffle ensures random card distribution
2. **Match Detection**: Compares emoji values of two selected cards
3. **Score System**: 
   - Correct match: +10 points
   - Wrong match: -1 point
4. **Timer**: Starts on game initialization, stops on completion
5. **Win Condition**: All 12 cards matched (100% board coverage)

## 🔧 Customization

### Change Card Emojis
Edit the `cardPairs` array in `game.js`:

```javascript
this.cardPairs = ['🍎', '🍊', '🍋', '🍌', '🍇', '🍓'];
```

Replace with your own emojis or add more pairs for a larger grid.

### Change Colors
Modify gradient values in `index.html` CSS:

```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Adjust Card Size
Edit card dimensions in CSS:

```css
.card {
    width: 120px;
    height: 120px;
}
```

## 📱 Browser Support

- Chrome/Edge: ✅ Full Support
- Firefox: ✅ Full Support
- Safari: ✅ Full Support
- Mobile Browsers: ✅ Full Support

Requires modern browser with support for:
- CSS Grid
- CSS 3D Transforms
- ES6 JavaScript

## 🚀 Future Enhancements

- [ ] Difficulty levels (4x3, 4x4, 6x4 grids)
- [ ] Leaderboard system with local storage
- [ ] Sound effects for matches and game completion
- [ ] Pause/Resume functionality
- [ ] Multiple card themes (animals, fruits, numbers, etc.)
- [ ] Multiplayer mode
- [ ] Game statistics persistence
- [ ] Animations for matched cards (pulse, scale, etc.)

## 📝 License

This project is open source and available under the MIT License. Feel free to use it as a learning resource or starting point for your own projects.

## 👨‍💻 Author

Created as a modern web development portfolio project showcasing:
- Responsive web design
- CSS animations and 3D transforms
- Object-oriented JavaScript
- DOM manipulation
- Game logic and state management

## 📞 Contact & Support

For questions, suggestions, or improvements, feel free to reach out or create an issue on the repository.

---

**Made with ❤️ using vanilla web technologies**

Enjoy the game! 🎮✨
