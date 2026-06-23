import React, { useState } from 'react';
import { useFilters } from '../context/FilterContext';
import { useProducts, useCategories } from '../hooks/useApi';
import FilterSidebar from '../components/FilterSidebar';
import ProductCard from '../components/ProductCard';
import Pagination from '../components/Pagination';
import Navbar from '../components/Navbar';
import styles from './ProductListingPage.module.css';

const SkeletonCard = ({ i }) => (
  <div className={styles.skeleton} style={{ animationDelay: `${i * 0.04}s` }}>
    <div className={styles.skelImg} />
    <div className={styles.skelBody}>
      <div className={styles.skelLine} style={{ width: '38%', height: 9 }} />
      <div className={styles.skelLine} style={{ width: '85%', height: 13 }} />
      <div className={styles.skelLine} style={{ width: '55%', height: 13 }} />
      <div className={styles.skelLine} style={{ width: '32%', height: 16 }} />
    </div>
  </div>
);

const ProductListingPage = () => {
  const { filters, updateFilters, currentPage, setCurrentPage, searchQuery } = useFilters();
  const { products, total, loading, error, allBrands, limit } = useProducts(filters, currentPage, searchQuery);
  const { categories, loading: catsLoading } = useCategories();
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const totalPages = Math.ceil(total / limit);

  const activeFilterCount = [
    filters.category,
    filters.minPrice,
    filters.maxPrice,
    ...filters.brands,
  ].filter(Boolean).length;

  // Active filter chips
  const chips = [];
  if (filters.category) chips.push({ key: 'category', label: filters.category, remove: () => updateFilters({ category: '' }) });
  if (filters.minPrice) chips.push({ key: 'min', label: `Min $${filters.minPrice}`, remove: () => updateFilters({ minPrice: '' }) });
  if (filters.maxPrice) chips.push({ key: 'max', label: `Max $${filters.maxPrice}`, remove: () => updateFilters({ maxPrice: '' }) });
  filters.brands.forEach(b => chips.push({ key: b, label: b, remove: () => updateFilters({ brands: filters.brands.filter(x => x !== b) }) }));

  return (
    <>
      <Navbar
        onFilterToggle={() => setMobileFilterOpen(o => !o)}
        activeFilterCount={activeFilterCount}
      />
      <div className={styles.page}>
        <div className={styles.layout}>
          <FilterSidebar
            categories={categories}
            allBrands={allBrands}
            categoriesLoading={catsLoading}
            mobileOpen={mobileFilterOpen}
            onClose={() => setMobileFilterOpen(false)}
          />

          <main className={styles.main}>
            {/* Hero */}
            <div className={styles.hero}>
              <div className={styles.heroText}>
                <p className={styles.heroEyebrow}>Discover · Explore · Shop</p>
                <h1 className={styles.heroTitle}>
                  Find your <em>perfect</em><br />product
                </h1>
                <p className={styles.heroSub}>Browse {total > 0 ? total.toLocaleString() : '194+'} products across all categories</p>
              </div>
              <div className={styles.heroStats}>
                <div className={styles.heroStat}>
                  <span className={styles.heroStatNum}>194+</span>
                  <span className={styles.heroStatLabel}>Products</span>
                </div>
                <div className={styles.heroStat}>
                  <span className={styles.heroStatNum}>30+</span>
                  <span className={styles.heroStatLabel}>Categories</span>
                </div>
                <div className={styles.heroStat}>
                  <span className={styles.heroStatNum}>4.5★</span>
                  <span className={styles.heroStatLabel}>Avg Rating</span>
                </div>
              </div>
            </div>

            {/* Results bar */}
            <div className={styles.resultsBar}>
              <div className={styles.resultsInfo}>
                {loading ? (
                  <span className={styles.loadingText}>
                    <span className={styles.spinner} />
                    Loading…
                  </span>
                ) : !error && (
                  <>
                    <span className={styles.count}>{total.toLocaleString()}</span>
                    <span className={styles.countLabel}>
                      {total === 1 ? 'product' : 'products'}
                      {searchQuery && <> for <em>"{searchQuery}"</em></>}
                    </span>
                  </>
                )}
              </div>
              {chips.length > 0 && (
                <div className={styles.activeTags}>
                  {chips.map(chip => (
                    <span key={chip.key} className={styles.activeTag}>
                      {chip.label}
                      <button className={styles.tagRemove} onClick={chip.remove} aria-label={`Remove ${chip.label} filter`}>
                        <svg width="7" height="7" viewBox="0 0 24 24" fill="none">
                          <path d="M18 6 6 18M6 6l12 12" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                        </svg>
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Error */}
            {error && (
              <div className={styles.errorState}>
                <div className={styles.stateIcon}>
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.8"/>
                    <path d="M12 8v4M12 16h.01" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
                  </svg>
                </div>
                <h3>Couldn't load products</h3>
                <p>{error}</p>
                <button className={styles.retryBtn} onClick={() => window.location.reload()}>Try again</button>
              </div>
            )}

            {!error && (
              <>
                {loading ? (
                  <div className={styles.grid}>
                    {[...Array(12)].map((_, i) => <SkeletonCard key={i} i={i} />)}
                  </div>
                ) : products.length === 0 ? (
                  <div className={styles.emptyState}>
                    <div className={styles.stateIcon}>
                      <svg width="36" height="36" viewBox="0 0 24 24" fill="none">
                        <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                      </svg>
                    </div>
                    <h3>No products found</h3>
                    <p>Try adjusting your filters or searching for something else.</p>
                  </div>
                ) : (
                  <div className={styles.grid}>
                    {products.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
                  </div>
                )}
                <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={p => { setCurrentPage(p); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />
              </>
            )}
          </main>
        </div>
      </div>
    </>
  );
};

export default ProductListingPage;
