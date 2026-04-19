import React from 'react';
import styles from './GradientButton.module.css';

const GradientButton = ({ children, onClick, className = '' }) => {
  return (
    <button className={`${styles.button} ${className}`} onClick={onClick}>
      {children}
    </button>
  );
};

export default GradientButton;
