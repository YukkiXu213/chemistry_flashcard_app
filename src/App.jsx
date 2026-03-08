import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import FlashCard from './components/FlashCard'
import NavControl from './components/NavControl'
import cards from './data/cards'

function App() {
  const initialIndex = Math.floor(Math.random() * cards.length)
  const [isFlipped, setIsFlipped] = useState(false);
  const [currentIndex, setIndex] = useState(initialIndex);
  const [count, setCount] = useState(0);
  const [seen, setSeen] = useState(new Set([initialIndex]));

  const handleFlip = () => {
    setIsFlipped(!isFlipped)
  }

  const handleNext = () => {
    let randomIndex;
    do {
      randomIndex = Math.floor(Math.random() * cards.length);
    } while (seen.has(randomIndex) && seen.size < cards.length);

    setSeen(new Set([...seen, randomIndex]));
    setIndex(randomIndex);
    setIsFlipped(false);
    setCount(count + 1);
  }

  if (count === 10) {
    return (
      <div className="app-container complete-container">
        <div className="complete-emoji">🎉</div>
        <h2>You've completed all 10 cards!</h2>
        <p>Great work — chemistry mastered for today.</p>
        <button className="btn-restart" onClick={() => { setCount(0); setIsFlipped(false); setSeen(new Set([initialIndex])); }}>
          Restart ↺
        </button>
      </div>
    );
  }

  return (
    <div className = "app-container">
      <FlashCard card={cards[currentIndex]} isFlipped={isFlipped} onFlip = {handleFlip} count = {count}/>

      <NavControl onNext={handleNext} isFlipped={isFlipped}/>
    </div>
  );
}

export default App
