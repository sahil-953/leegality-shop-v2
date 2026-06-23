import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProduct } from '../hooks/useApi';
import StarRating from '../components/StarRating';
import Navbar from '../components/Navbar';
import styles from './ProductDetailPage.module.css';

const ReviewCard = ({ review, index }) => (
  <div className={styles.reviewCard} style={{ animationDelay: `${index * 0.06}s` }}>
    <div className={styles.reviewTop}>
      <div className={styles.avatar}>{review.reviewerName?.[0]?.toUpperCase() || '?'}</div>
      <div className={styles.reviewerInfo}>
        <p className={styles.reviewerName}>{review.reviewerName}</p>
        <p className={styles.reviewDate}>
          {review.date ? new Date(review.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : ''}
        </p>
        <div className={styles.reviewRating}><StarRating rating={review.rating} size={13} /></div>
      </div>
    </div>
    <p className={styles.reviewBody}>{review.comment}</p>
  </div>
);

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { product, loading, error } = useProduct(id);
  const [activeImg, setActiveImg] = useState(0);
  const [imgError, setImgError] = useState(false);
  const [wished, setWished] = useState(false);

  const images = product?.images?.length > 0 ? product.images : [product?.thumbnail].filter(Boolean);
  const avgRating = product?.reviews?.length
    ? (product.reviews.reduce((s, r) => s + r.rating, 0) / product.reviews.length).toFixed(1)
    : product?.rating?.toFixed(1);

  // ── Loading skeleton ──
  if (loading) {
    return (
      <>
        <Navbar />
        <div className={styles.page}>
          <div className={styles.skelPage}>
            <div className={styles.skelBack} style={{ background: 'linear-gradient(90deg,var(--ivory-2) 25%,var(--ivory-3) 50%,var(--ivory-2) 75%)', backgroundSize: '200% 100%', animation: 'shimmer 1.6s infinite' }} />
            <div className={styles.skelContent}>
              <div className={styles.skelImgMain} />
              <div className={styles.skelInfoLines}>
                {[['40%', 14], ['75%', 28], ['55%', 14], ['30%', 32], ['90%', 12], ['80%', 12], ['65%', 12]].map(([w, h], i) => (
                  <div key={i} className={styles.skelL} style={{ width: w, height: h }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  // ── Error ──
  if (error || (!loading && !product)) {
    return (
      <>
        <Navbar />
        <div className={styles.page}>
          <div className={styles.errorFull}>
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" style={{ color: 'var(--red)' }}>
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M12 8v4M12 16h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <h2>Product not found</h2>
            <p>{error || 'This product does not exist.'}</p>
            <button className={styles.backBtn} onClick={() => navigate('/')}>← Back to products</button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className={styles.page}>
        {/* Top bar */}
        <div className={styles.topBar}>
          <button className={styles.backBtn} onClick={() => navigate(-1)}>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
              <path d="m15 18-6-6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Back
          </button>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <span className={styles.breadLink} onClick={() => navigate('/')}>Products</span>
            <span className={styles.breadSep}>/</span>
            <span className={styles.breadCurrent}>{product.category}</span>
            <span className={styles.breadSep}>/</span>
            <span className={styles.breadCurrent}>{product.title}</span>
          </nav>
        </div>

        {/* Main grid */}
        <div className={styles.content}>
          {/* ── Gallery ── */}
          <div className={styles.gallery}>
            <div className={styles.mainImgWrap}>
              {product.discountPercentage > 0 && (
                <span className={styles.discountBadge}>-{Math.round(product.discountPercentage)}% OFF</span>
              )}
              {product.stock !== undefined && (
                <span className={`${styles.stockBadge} ${product.stock > 0 ? styles.inStockBadge : styles.outStockBadge}`}>
                  {product.stock > 0 ? '● In Stock' : '○ Out of Stock'}
                </span>
              )}
              {imgError ? (
                <div className={styles.imgPlaceholder}>
                  <svg width="60" height="60" viewBox="0 0 24 24" fill="none" style={{ color: 'var(--slate-3)' }}>
                    <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.5"/>
                    <circle cx="8.5" cy="8.5" r="1.5" fill="currentColor"/>
                    <path d="m21 15-5-5L5 21" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
                  </svg>
                </div>
              ) : (
                <img
                  src={images[activeImg]}
                  alt={`${product.title} – image ${activeImg + 1}`}
                  onError={() => setImgError(true)}
                />
              )}
            </div>

            {images.length > 1 && (
              <div className={styles.thumbs}>
                {images.map((img, i) => (
                  <button
                    key={i}
                    className={`${styles.thumb} ${i === activeImg ? styles.thumbActive : ''}`}
                    onClick={() => { setActiveImg(i); setImgError(false); }}
                    aria-label={`View image ${i + 1}`}
                  >
                    <img src={img} alt={`Thumbnail ${i + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ── Info ── */}
          <div className={styles.info}>
            <span className={styles.categoryPill}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="12" cy="12" r="5"/>
              </svg>
              {product.category}
            </span>

            <h1 className={styles.title}>{product.title}</h1>

            <div className={styles.ratingRow}>
              <StarRating rating={product.rating} size={16} />
              <span className={styles.ratingNum}>{product.rating?.toFixed(1)}</span>
              {product.reviews?.length > 0 && (
                <span className={styles.reviewCount}>· {product.reviews.length} reviews</span>
              )}
            </div>

            <div className={styles.priceBlock}>
              <span className={styles.price}>${product.price?.toFixed(2)}</span>
              {product.discountPercentage > 0 && (
                <>
                  <span className={styles.originalPrice}>
                    ${(product.price / (1 - product.discountPercentage / 100)).toFixed(2)}
                  </span>
                  <span className={styles.savePill}>Save {Math.round(product.discountPercentage)}%</span>
                </>
              )}
            </div>

            <p className={styles.description}>{product.description}</p>

            {/* Meta */}
            <div className={styles.metaGrid}>
              {product.brand && (
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>Brand</span>
                  <span className={styles.metaValue}>{product.brand}</span>
                </div>
              )}
              <div className={styles.metaItem}>
                <span className={styles.metaLabel}>Category</span>
                <span className={styles.metaValue}>{product.category}</span>
              </div>
              {product.stock !== undefined && (
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>Availability</span>
                  <span className={`${styles.metaValue} ${product.stock > 0 ? styles.metaInStock : styles.metaOutStock}`}>
                    {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                  </span>
                </div>
              )}
              {product.sku && (
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>SKU</span>
                  <span className={styles.metaValue}>{product.sku}</span>
                </div>
              )}
              {product.warrantyInformation && (
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>Warranty</span>
                  <span className={styles.metaValue}>{product.warrantyInformation}</span>
                </div>
              )}
              {product.shippingInformation && (
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>Shipping</span>
                  <span className={styles.metaValue}>{product.shippingInformation}</span>
                </div>
              )}
              {product.returnPolicy && (
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>Returns</span>
                  <span className={styles.metaValue}>{product.returnPolicy}</span>
                </div>
              )}
              {product.minimumOrderQuantity && (
                <div className={styles.metaItem}>
                  <span className={styles.metaLabel}>Min. Order</span>
                  <span className={styles.metaValue}>{product.minimumOrderQuantity} unit{product.minimumOrderQuantity > 1 ? 's' : ''}</span>
                </div>
              )}
            </div>

            {/* CTA buttons */}
            <div className={styles.actions}>
              <button className={styles.addToCart}>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
                  <line x1="3" y1="6" x2="21" y2="6" stroke="currentColor" strokeWidth="1.8"/>
                  <path d="M16 10a4 4 0 0 1-8 0" stroke="currentColor" strokeWidth="1.8"/>
                </svg>
                Add to Cart
              </button>
              <button className={styles.buyNow}>
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round"/>
                </svg>
                Buy Now
              </button>
              <button
                className={`${styles.wishBtn} ${wished ? styles.wished : ''}`}
                onClick={() => setWished(w => !w)}
                aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill={wished ? 'currentColor' : 'none'}>
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* ── Reviews ── */}
        {product.reviews?.length > 0 && (
          <section className={styles.reviews}>
            <div className={styles.reviewsHeader}>
              <h2 className={styles.reviewsTitle}>
                Customer Reviews
                <span className={styles.reviewsBadge}>{product.reviews.length}</span>
              </h2>
              <div className={styles.avgRatingBlock}>
                <span className={styles.avgNum}>{avgRating}</span>
                <div>
                  <StarRating rating={parseFloat(avgRating)} size={16} />
                  <p style={{ fontSize: '0.72rem', color: 'var(--slate-2)', marginTop: 2 }}>Average rating</p>
                </div>
              </div>
            </div>
            <div className={styles.reviewsGrid}>
              {product.reviews.map((review, i) => (
                <ReviewCard key={i} review={review} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
};

export default ProductDetailPage;
