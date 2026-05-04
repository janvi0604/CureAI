import React from 'react';
import './SuggestionChips.css';

export const SuggestionChips = ({ onSelect }) => {
  const suggestions = [
    "I have a mild fever and headache",
    "How to treat a skin rash?",
    "Book an appointment for regular checkup",
    "What are the symptoms of flu?"
  ];

  return (
    <div className="suggestion-chips-container">
      <p className="suggestions-label">Try asking about:</p>
      <div className="chips-wrapper">
        {suggestions.map((suggestion, index) => (
          <button 
            key={index} 
            className="suggestion-chip"
            onClick={() => onSelect(suggestion)}
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
};
