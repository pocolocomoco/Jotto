# Jotto — Product Spec (V1)

## Overview

Jotto is a word-deduction game. The bot picks a secret 5-letter word (no duplicate letters). The player guesses 5-letter words and receives a "Jot" count — how many letters in the guess appear in the secret word, regardless of position. The player wins by guessing the exact word (5 Jots).

## Game Rules

1. Bot selects a random 5-letter word from a curated list (no duplicate letters within a word).
2. Player submits a 5-letter guess (also no duplicate letters; must be a valid word).
3. Bot returns the **Jot count** (0–5) — the number of shared letters between guess and secret.
4. If the Jot count is 5, the guess is the secret word → **player wins**.
5. No hard guess limit, but the guess count is tracked and displayed.

## Target Platform

- **Mobile-first** (iPhone 14 / 390×844 viewport as reference)
- Responsive to tablets and desktop
- Touch-friendly controls (large tap targets, on-screen keyboard)
- Works as a static web app — no server required (all logic client-side)
- Modern browsers (Safari 15+, Chrome 90+)

## Screens

### 1. Start Screen

- Game title "Jotto" with brief tagline
- **"New Game"** button (prominent, centered)
- Minimal instructions (1–2 lines: "Guess the secret 5-letter word")

### 2. Game Screen

- **Guess input**: 5-letter text field + submit button, or on-screen keyboard
- **On-screen keyboard**: QWERTY layout, large keys, letter tiles that fill as typed
- **Guess history**: Scrollable list showing each guess with its Jot count (newest at bottom)
  - Format: `CRANE — 2 Jots`
  - Color-coded Jot count (e.g., low = cool, high = warm)
- **Guess counter**: "Guess #N" displayed
- Auto-scroll history to latest guess

### 3. Win State

- Celebration message: "You got it in N guesses!"
- Reveal the secret word
- **"New Game"** button
- Confetti or subtle animation (nice-to-have)

### 4. Lose State (optional for V1)

- Not strictly required (no hard guess limit)
- Consider adding a "Give Up" button that reveals the word
- **"New Game"** button

## UI/UX Guidelines

- Clean, minimal design — think Wordle's simplicity
- Dark or light mode (single theme for V1 is fine; light preferred)
- Typography: clear monospace or sans-serif for letter tiles
- Tap targets ≥ 44px
- No horizontal scrolling
- Input should accept both physical keyboard and on-screen keyboard

## Word List

- Curated list of common English 5-letter words with **no duplicate letters**
- Roughly 2,000–3,000 words (sourced from Scrabble/Wordle lists, filtered)
- Embedded in the app as a JSON file
- Both the secret word pool and valid guess pool use the same list

## Technical Requirements

- **Static site**: HTML + CSS + JS (no build step required, or simple Vite/esbuild)
- All game logic runs client-side
- Single `index.html` entry point
- Deployable to GitHub Pages, Netlify, Vercel, or any static host
- No external API calls
- No cookies/accounts required

## Out of Scope (V1)

- Multiplayer / versus mode
- Hints or letter elimination helpers
- Statistics / streak tracking (localStorage)
- Shareable results
- Difficulty levels
- Sound effects
- Dark mode toggle
- PWA / offline support

## Success Criteria

- Game is fully playable on iPhone 14 Safari
- All game rules correctly enforced (no duplicate letters, valid words only, accurate Jot counts)
- Win detection works reliably
- Feels fast and responsive (no perceptible lag)
- Deployed as a working static site
