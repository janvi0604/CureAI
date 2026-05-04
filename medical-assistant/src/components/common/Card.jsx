import React from 'react';
import './Card.css';

export const Card = ({ children, className = '', hoverable = false, onClick }) => {
  const classes = `card ${hoverable ? 'card-hoverable' : ''} ${className}`;
  
  return (
    <div className={classes} onClick={onClick}>
      {children}
    </div>
  );
};
