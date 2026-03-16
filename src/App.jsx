import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import FlashCard from './components/FlashCard'
import NavControl from './components/NavControl'
import cards from './data/cards'
import AnswerInput from './components/AnswerInput'

const shuffleIndices = (length) => {
  const arr = Array.from({ length }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function App() {
  const [shuffled, setShuffled] = useState(() => Array.from({ length: cards.length }, (_, i) => i));
  const [pos, setPos] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [hasChecked, setHasChecked] = useState(false);

  const currentIndex = shuffled[pos];
  const count = pos;

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  }

  const handleNext = () => {
    setPos(pos + 1);
    setIsFlipped(false);
    setHasChecked(false);
  }

  const handlePrev = () => {
    if (pos > 0) {
      setPos(pos - 1);
      setIsFlipped(false);
      setHasChecked(false);
    }
  }

  const handleShuffle = () => {
    setShuffled(shuffleIndices(cards.length));
    setPos(0);
    setIsFlipped(false);
    setHasChecked(false);
  }

  if (pos === cards.length) {
    return (
      <div className="app-container complete-container">
        <div className="complete-emoji">🎉</div>
        <h2>You've completed all {cards.length} cards!</h2>
        <p>Great work — chemistry mastered for today.</p>
        <button className="btn-restart" onClick={() => { setShuffled(shuffleIndices(cards.length)); setPos(0); setIsFlipped(false); setHasChecked(false); }}>
          Restart ↺
        </button>
      </div>
    );
  }


  return (
    <div className = "app-container">
      <FlashCard card={cards[currentIndex]} isFlipped={isFlipped} onFlip={handleFlip} count={count} canFlip={hasChecked}/>

      <NavControl onPrev={handlePrev} onNext={handleNext} isFlipped={isFlipped} hasChecked={hasChecked} page={pos} onShuffle={handleShuffle}/>

      <AnswerInput card={cards[currentIndex]} onChecked={() => setHasChecked(true)}/>
    </div>
  );
}

export default App
