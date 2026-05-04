import React from 'react';
import './Loader.css';

export const Loader = ({ size = 'md', center = false }) => {
  const classes = `loader loader-${size} ${center ? 'loader-center' : ''}`;
  
  return (
    <div className={classes}>
      <div className="spinner"></div>
    </div>
  );
};
