import React from 'react';
import styles from './ProductCard.module.css';

const ProductCard = ({ product }) => {
  return (
    <div className={styles.card}>
      <h3 className={styles.title}>{product.title}</h3>
      <div className={styles.imageContainer}>
        {product.image ? (
          <img src={product.image} alt={product.title} className={styles.productImage} />
        ) : (
          <div className={styles.placeholderImage}>{product.title} Image</div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;
