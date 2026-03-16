import React, { useState } from 'react';
import './AnswerInput.css';

const AnswerInput = ({card, onChecked}) => {
    const [input, setInput] = useState('')
    const [result, setResult] = useState(null)
    const [lastCheckedId, setLastCheckedId] = useState(card.id)

    //If the card is changed, the state should be reset
    if (card.id !== lastCheckedId) {
        setInput('');
        setResult(null);
        setLastCheckedId(card.id);
    }

    const handleCheck = () => {
        if (input.trim() === '') {
            setResult('empty');
            return;
        };

        const isCorrect = input.toLowerCase().includes(card.keyTerm.toLowerCase());
        setResult(isCorrect ? 'correct' : 'wrong');
        onChecked();
    }

    return (
        <div className="answer-input-container">
            <textarea
                className="answer-textarea"
                rows={4}
                value={input}
                placeholder="Enter the answer..."
                onChange={(e) => setInput(e.target.value)}
            />
            <button className="btn-check" onClick={handleCheck}>Check</button>
            {result === 'correct' && <p className="result correct">✅ Correct!</p>}
            {result === 'wrong' && <p className="result wrong">❌ Try again — key term: {card.keyTerm}</p>}
            {result === 'empty' && <p className="result wrong">✍🏻 Please enter your answer before checking! </p>}
        </div>
        
    )
}

export default AnswerInput