import React from 'react';
import "./NavControl.css"

const NavControl = ({ isFlipped, onNext }) => {
    return (
        <div className = "nav-controls">
            <button className="btn-next" disabled={!isFlipped} onClick = {onNext}>
                Next →
            </button>
        </div>
    ); 
}

export default NavControl;