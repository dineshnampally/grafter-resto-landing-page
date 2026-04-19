import React from 'react';
import styles from './ErrorState.module.css';

const ErrorState = ({ message, onRetry }) => {
  return (
    <div className={styles.errorContainer}>
      <h2 className={styles.errorTitle}>Oops! Something went wrong.</h2>
      <p className={styles.errorMessage}>{message}</p>
      {onRetry && (
        <button className={styles.retryButton} onClick={onRetry}>
          Retry
        </button>
      )}
    </div>
  );
};

export default ErrorState;
