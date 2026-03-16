import React from 'react';
import "./FlashCard.css";

const FlashCard = ({ card, isFlipped, onFlip, count, canFlip }) => {
    return (
        <div className="flash-card-container">
            <h2>{card.category}</h2>
            <h4>Now let's learn something fun about {card.category}!</h4>
            <h5>You have learned: {count}/10</h5>

            <div className={`flash-card-wrapper ${canFlip? '' :'locked'}`} onClick={canFlip? onFlip : null}>
                <div className={`card-inner ${isFlipped ? "flipped" : ""}`}>
                    <div className="card-front">
                        {card.question}
                    </div>

                    <div className="card-back">
                        {card.answer}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default FlashCard