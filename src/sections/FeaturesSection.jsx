import React, { useState, useEffect } from 'react';
import { useCarousel } from '../hooks/useCarousel';
import Carousel from '../components/ui/Carousel';
import ProductCard from '../components/ui/ProductCard';
import Skeleton from '../components/ui/Skeleton';
import FloatingShape from '../components/ui/FloatingShape';
import styles from './FeaturesSection.module.css';

import pointOfSaleImg from '../assets/pointofsale.png';
import selfServiceImg from '../assets/selfservice.png';
import kitchenManagementImg from '../assets/kitchenmanagement.png';

const imageMap = {
  1: pointOfSaleImg,
  2: selfServiceImg,
  3: kitchenManagementImg
};

const FeaturesSection = ({ content, isLoading }) => {
  const [itemsPerView, setItemsPerView] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 600) {
        setItemsPerView(1);
      } else if (window.innerWidth < 900) {
        setItemsPerView(2);
      } else {
        setItemsPerView(3);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);


  const products = content?.products || [];
  const mappedProducts = products.map(product => ({
    ...product,
    image: imageMap[product.id] || product.image
  }));
  
  const { currentIndex, next, prev, isFirst, isLast, handlers } = useCarousel(
    isLoading ? 3 : products.length, 
    itemsPerView
  );

  if (isLoading || !content) {
    return (
      <section className={styles.features}>
        <div className={styles.container}>
          <div className={styles.header}>
            <Skeleton type="title" width="60%" className={styles.centerSkeleton} />
            <div className={styles.divider}></div>
            <Skeleton type="text" width="80%" className={styles.centerSkeleton} />
            <Skeleton type="text" width="60%" className={styles.centerSkeleton} />
          </div>
          
          <div className={styles.carouselContainer}>
             <div className={styles.dummyTrack}>
               {[1, 2, 3].map(i => (
                 <div key={i} className={styles.dummyItem} style={{ flex: `0 0 ${100/itemsPerView}%`}}>
                   <Skeleton type="card" width="100%" />
                 </div>
               ))}
             </div>
          </div>
        </div>
      </section>
    );
  }

  const { title, titleAccent, subtitle, shapes } = content;
  const fullTitle = `${title} ${titleAccent}`;

  return (
    <section className={styles.features}>
      <div className={styles.container}>
        <div className={styles.header}>
          {shapes?.tealCircle && <FloatingShape type="tealCircle" top="-46px" left="-60px" />}
          {shapes?.coralRectangle && <FloatingShape type="coralRectangle" top="3px" left="990px" />}
          <h2 className={styles.title}>
            {fullTitle.split(/(Grafterr)/i).map((part, index) => 
              part.toLowerCase() === 'grafterr' ? <span key={index} className={styles.grafterr}>{part}</span> : part
            )}
          </h2>
          <p className={styles.subtitle}>{subtitle}</p>
        </div>

        <div className={styles.carouselContainer}>
          <Carousel 
            currentIndex={currentIndex} 
            onNext={next} 
            onPrev={prev} 
            isFirst={isFirst} 
            isLast={isLast}
            touchHandlers={handlers}
            itemsPerView={itemsPerView}
          >
            {mappedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
