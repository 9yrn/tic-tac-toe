# Tic-Tac-Toe

A browser-based, two-player Tic-Tac-Toe game built with vanilla HTML, CSS, and JavaScript. No frameworks, no build step — just open the file and play.

## Files

- `index.html` — page structure and layout
- `style.css` — dark, retro-glow styling using the "Pixelify Sans" font
- `back.js` — all game logic (board state, turn handling, win/draw detection, UI wiring)

## How to Run

Open `index.html` directly in any modern browser. No server or dependencies required.

## How to Play

1. Click **Start** on the landing screen.
2. Players take turns clicking tiles — Player One is `X`, Player Two is `O`.
3. The game announces a winner as soon as three matching tokens line up (row, column, or diagonal), or announces a draw if the board fills up with no winner.
4. **Restart** clears the board and starts a new round without leaving the game screen.
5. **Back** resets the board and returns to the start screen.

## Implementation Notes

- The board is modeled as a 3x3 array inside a `Gameboard()` factory function, with each cell paired to a corresponding `<div>` tile via `data-row` / `data-column` attributes.
- `gameControl()` owns match state: current player, game-over flag, and win/draw checks (all eight lines checked explicitly rather than via a loop).
- Player names are currently hardcoded to "Player One" / "Player Two" — the `gameControl(playerOne, playerTwo)` signature already supports custom names, but no UI collects them yet.


