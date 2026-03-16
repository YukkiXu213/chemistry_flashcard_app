import React from 'react';
import "./NavControl.css"

const NavControl = ({ isFlipped, onPrev, onNext, onShuffle, page, hasChecked}) => {
    return (
        <div className = "nav-controls">
            <button className="btn-prev" disabled={page === 0} onClick = {onPrev}>
                Previous ←
            </button>
            <button className="btn-next" disabled={!isFlipped || !hasChecked} onClick = {onNext}>
                Next →
            </button>
            <button className="btn-shuffle" onClick={onShuffle}>
                Shuffle 🔀
            </button>
        </div>
    ); 
}

export default NavControl;