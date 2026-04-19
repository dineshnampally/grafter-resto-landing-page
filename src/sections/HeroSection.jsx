import React from 'react';
import GradientText from '../components/ui/GradientText';
import GradientButton from '../components/ui/GradientButton';
import Skeleton from '../components/ui/Skeleton';
import styles from './HeroSection.module.css';

const HeroSection = ({ content, isLoading }) => {
  if (isLoading || !content) {
    return (
      <section className={styles.hero}>
        <div className={styles.container}>
          <Skeleton type="title" width="80%" className={styles.centerSkeleton} />
          <Skeleton type="title" width="60%" className={styles.centerSkeleton} />
          <Skeleton type="text" width="70%" className={`${styles.centerSkeleton} ${styles.mt}`} />
          <Skeleton type="text" width="50%" className={styles.centerSkeleton} />
          <Skeleton type="button" width="160px" className={`${styles.centerSkeleton} ${styles.mtLg}`} />
        </div>
      </section>
    );
  }

  const { headlinePrefix, headlineGradient, subheadline, cta } = content;

  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        
        <h1 className={styles.headline}>
          {headlinePrefix} <br />
          <GradientText>{headlineGradient}</GradientText>
        </h1>
        
        <p className={styles.subheadline}>
          {subheadline?.split(/(success stories)/i).map((part, index) => 
            part.toLowerCase() === 'success stories' ? <strong key={index}>{part}</strong> : part
          )}
        </p>
        
        <GradientButton className={styles.ctaButton}>{cta}</GradientButton>
      </div>
    </section>
  );
};

export default HeroSection;
