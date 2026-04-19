import React from 'react';
import styles from './Carousel.module.css';

const Carousel = ({ children, currentIndex, onNext, onPrev, isFirst, isLast, touchHandlers, itemsPerView = 3 }) => {
  const totalItems = React.Children.count(children);
  const thumbWidthPercentage = Math.min(100, (itemsPerView / Math.max(1, totalItems)) * 100);
  const maxIndex = Math.max(0, totalItems - itemsPerView);
  const slideProgress = maxIndex > 0 ? (currentIndex / maxIndex) : 0;
  const thumbOffsetPercentage = slideProgress * (100 - thumbWidthPercentage);

  return (
    <div className={styles.carouselWrapper} {...touchHandlers}>
      <div className={styles.indicatorContainer}>
        <div className={styles.indicatorTrack}>
          <div 
            className={styles.indicatorThumb} 
            style={{ 
              width: `${thumbWidthPercentage}%`, 
              left: `${thumbOffsetPercentage}%` 
            }}
          ></div>
        </div>
      </div>

      <div 
        className={styles.carouselTrack}
        style={{ transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)` }}
      >
        {React.Children.map(children, (child, index) => (
          <div 
            className={styles.carouselItem} 
            key={index}
            style={{ flex: `0 0 ${100 / itemsPerView}%` }}
          >
            {child}
          </div>
        ))}
      </div>
      
      <div className={styles.controls}>
        <button 
          className={styles.arrowBtn} 
          onClick={onPrev} 
          disabled={isFirst}
          aria-label="Previous"
        >
          &larr;
        </button>
        <button 
          className={styles.arrowBtn} 
          onClick={onNext} 
          disabled={isLast}
          aria-label="Next"
        >
          &rarr;
        </button>
      </div>
    </div>
  );
};

export default Carousel;
