import React from 'react';
import styles from './Skeleton.module.css';

const Skeleton = ({ type = 'text', width, height, className = '' }) => {
  const style = { width, height };
  return (
    <div 
      className={`${styles.skeleton} ${styles[type]} ${className}`} 
      style={style}
    ></div>
  );
};

export default Skeleton;
