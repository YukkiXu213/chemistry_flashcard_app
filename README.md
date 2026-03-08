# Chemistry Flashcard App

An interactive flashcard app for learning chemistry concepts, built with React + Vite.

## Features

- **28 chemistry cards** across 10 categories: Atomic Structure, Thermodynamics, Solutions, Electrochemistry, Biochemistry, Gases, Materials, Phase Transitions, Nuclear Chemistry, and Organic Chemistry
- **3D flip animation** — click a card to reveal the answer
- **Random card selection** using a `Set` to ensure no repeated cards in a session
- **Progress tracking** — displays how many cards you've studied out of 10
- **Next button** disabled until the card is flipped, encouraging you to read the answer before moving on
- **Completion screen** with a restart option once all 10 cards are studied
- Animated chemistry stickers in the background

## Getting Started

```bash
npm install
npm run dev
```

## Project Structure

```
src/
├── components/
│   ├── FlashCard.jsx      # Card component with 3D flip logic
│   ├── FlashCard.css
│   ├── NavControl.jsx     # Next button
│   └── NavControl.css
├── data/
│   └── cards.js           # All 28 chemistry Q&A cards
├── App.jsx                # State management and session logic
└── App.css
```

## Built With

- [React](https://react.dev)
- [Vite](https://vite.dev)
