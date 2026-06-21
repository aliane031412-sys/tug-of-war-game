# 🎮 Tug of War Q&A Game

An interactive, fast-paced question-and-answer game where students compete in a tug of war by answering questions correctly and quickly!

## Features

✨ **Interactive Gameplay**
- Two-player tug-of-war mechanic
- Real-time score tracking
- Animated rope that moves based on correct answers
- Visual feedback for correct/incorrect responses

⚡ **Speed-Based Challenge**
- Three difficulty levels with different time limits:
  - **Easy**: 15 seconds per question
  - **Medium**: 10 seconds per question
  - **Hard**: 5 seconds per question

🎯 **Customizable Rounds**
- Choose between 5, 10, or 15 rounds per game
- Question bank with 15 diverse questions covering multiple subjects

🏆 **Win Conditions**
- Win by answering the most questions correctly
- OR pull the rope all the way to the other side (early win)
- See final scores and winner announcement

## How to Play

1. **Setup**: Enter player names, choose difficulty level, and select number of rounds
2. **Answer**: Each round, a question appears with 4 multiple choice options
3. **Race**: Players alternate rounds - answer correctly to pull the rope toward your side
4. **Win**: First to pull the rope all the way, or most correct answers at the end of all rounds wins!

## Getting Started

### Option 1: Local File
1. Download all three files: `index.html`, `style.css`, and `script.js`
2. Make sure they're in the same folder
3. Open `index.html` in your web browser

### Option 2: GitHub Pages
If you host this in a GitHub repository with GitHub Pages enabled, access it directly from your browser.

## Files

- **index.html** - Game structure and layout
- **style.css** - Beautiful, responsive styling
- **script.js** - Game logic and interactivity
- **README.md** - This file

## Customization

### Add More Questions

Edit the `questionBank` array in `script.js`:

```javascript
{
    question: "Your question here?",
    options: ["Option 1", "Option 2", "Option 3", "Option 4"],
    correct: 1  // Index of correct answer (0-3)
}
```

### Change Colors

Edit the CSS variables in `style.css`:

```css
:root {
    --primary-color: #FF6B6B;
    --secondary-color: #4ECDC4;
    /* ... more colors ... */
}
```

### Adjust Difficulty Times

In `script.js`, find the `getTimeForDifficulty()` function and modify:

```javascript
const timeMap = { easy: 15, medium: 10, hard: 5 };
```

## Browser Compatibility

Works on all modern browsers:
- Chrome/Edge
- Firefox
- Safari
- Mobile browsers (tablets recommended for 2-player experience)

## Perfect For

- 📚 Classroom quiz games
- 🎓 Student engagement activities
- 🏫 Quick review sessions
- 🎪 Educational events
- 🎯 Team competitions

## Tips for Teachers

1. Customize the question bank with your curriculum content
2. Use in teams for larger class sizes
3. Display on a projector for whole-class engagement
4. Adjust difficulty to match your class level
5. Use as a fun review before tests

## License

Free to use and modify for educational purposes!

---

**Enjoy the game! 🎉**