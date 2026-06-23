import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import StarRating from './StarRating';
import styles from './ProductCard.module.css';

const ProductCard = ({ product, index = 0 }) => {
  const navigate = useNavigate();
  const [imgError, setImgError] = useState(false);
  const [wished, setWished] = useState(false);

  return (
    <article
      className={styles.card}
      style={{ animationDelay: `${Math.min(index * 0.045, 0.35)}s` }}
      onClick={() => navigate(`/product/${product.id}`)}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && navigate(`/product/${product.id}`)}
      aria-label={`View ${product.title}`}
    >
      <div className={styles.imageWrap}>
        {product.discountPercentage > 0 && (
          <span className={styles.badge}>-{Math.round(product.discountPercentage)}%</span>
        )}
        <button
          className={`${styles.wishBtn} ${wished ? styles.wished : ''}`}
          onClick={e => { e.stopPropagation(); setWished(w => !w); }}
          aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill={wished ? 'currentColor' : 'none'}>
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
          </svg>
        </button>

        {imgError ? (
          <div className={styles.imgPlaceholder}>
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
              <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.5"/>
              <circle cx="8.5" cy="8.5" r="1.5" fill="currentColor"/>
              <path d="m21 15-5-5L5 21" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
            </svg>
          </div>
        ) : (
          <img src={product.thumbnail} alt={product.title} loading="lazy" onError={() => setImgError(true)} />
        )}
        <div className={styles.quickView}>
          <span className={styles.qvPill}>Quick View</span>
        </div>
      </div>

      <div className={styles.body}>
        <p className={styles.category}>{product.category}</p>
        <h3 className={styles.title}>{product.title}</h3>
        <div className={styles.ratingRow}>
          <StarRating rating={product.rating} size={12} />
          <span className={styles.ratingNum}>{product.rating?.toFixed(1)}</span>
        </div>
        <div className={styles.footer}>
          <div className={styles.priceCol}>
            <span className={styles.price}>${product.price.toFixed(2)}</span>
            {product.discountPercentage > 0 && (
              <span className={styles.originalPrice}>
                ${(product.price / (1 - product.discountPercentage / 100)).toFixed(2)}
              </span>
            )}
          </div>
          <button
            className={styles.addBtn}
            onClick={e => e.stopPropagation()}
            aria-label="Add to cart"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
