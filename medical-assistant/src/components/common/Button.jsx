import React from 'react';
import './Button.css';

export const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  fullWidth = false,
  className = '',
  isLoading = false,
  ...props 
}) => {
  const classes = `btn btn-${variant} btn-${size} ${fullWidth ? 'btn-full' : ''} ${isLoading ? 'btn-loading' : ''} ${className}`;
  
  return (
    <button className={classes} disabled={isLoading} {...props}>
      {isLoading && <span className="loader-spinner"></span>}
      <span className="btn-content">{children}</span>
    </button>
  );
};
