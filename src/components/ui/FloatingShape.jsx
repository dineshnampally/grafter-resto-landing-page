import React from 'react';
import styles from './FloatingShape.module.css';

const TealCircleSVG = () => (
  <svg width="39" height="40" viewBox="0 0 39 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M7.715 39.2674L38.4508 7.74902C38.4508 7.74902 28.6504 0.637151 21.7157 0.10278C14.391 -0.461644 10.0874 1.26157 5.25476 6.21729C0.422083 11.173 -0.247961 15.6972 0.0652886 22.3044C0.40839 29.5412 7.715 39.2674 7.715 39.2674Z" fill="#5EC1D6"/>
  </svg>
);

const CoralSVG = () => (
  <svg width="30" height="26" viewBox="0 0 30 26" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M23.1415 25.4983L-3.06112e-05 19.1326C-3.06112e-05 19.1326 3.18703 5.21463 11.792 1.26686C18.583 -1.84871 29.3366 1.76282 29.3366 1.76282L23.1415 25.4983Z" fill="#E64D3D"/>
  </svg>
);

const FloatingShape = ({ type, top, left, right, bottom }) => {
  const position = { top, left, right, bottom };
  
  if (type === 'tealCircle') {
    return (
      <div className={`${styles.shape} ${styles.tealCircle}`} style={position}>
        <TealCircleSVG />
      </div>
    );
  }

  if (type === 'coralRectangle') {
    return (
      <div className={`${styles.shape} ${styles.coralRectangle}`} style={position}>
        <CoralSVG />
      </div>
    );
  }

  return (
    <div 
      className={`${styles.shape} ${styles[type]}`} 
      style={position}
    ></div>
  );
};

export default FloatingShape;
