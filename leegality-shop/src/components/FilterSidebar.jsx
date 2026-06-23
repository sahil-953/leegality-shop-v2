import React, { useState } from 'react';
import { useFilters } from '../context/FilterContext';
import styles from './FilterSidebar.module.css';

const Section = ({ title, defaultOpen = true, children }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={styles.section}>
      <button className={styles.sectionHeader} onClick={() => setOpen(o => !o)}>
        <span>{title}</span>
        <svg className={`${styles.chevron} ${open ? styles.chevronOpen : ''}`} width="14" height="14" viewBox="0 0 24 24" fill="none">
          <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
      {open && <div className={styles.sectionBody}>{children}</div>}
    </div>
  );
};

const SidebarContent = ({ categories, allBrands, categoriesLoading }) => {
  const { filters, updateFilters, resetFilters } = useFilters();
  const [minInput, setMinInput] = useState(filters.minPrice);
  const [maxInput, setMaxInput] = useState(filters.maxPrice);

  const hasActive = filters.category || filters.minPrice || filters.maxPrice || filters.brands.length > 0;

  const handleCategory = (slug) => {
    updateFilters({ category: slug === filters.category ? '' : slug, brands: [] });
  };
  const handleBrand = (brand) => {
    const next = filters.brands.includes(brand)
      ? filters.brands.filter(b => b !== brand)
      : [...filters.brands, brand];
    updateFilters({ brands: next });
  };
  const applyPrice = () => updateFilters({ minPrice: minInput, maxPrice: maxInput });
  const handleReset = () => { resetFilters(); setMinInput(''); setMaxInput(''); };

  return (
    <>
      <div className={styles.header}>
        <span className={styles.title}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
            <path d="M3 6h18M7 12h10M11 18h2" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
          </svg>
          Filters
        </span>
        {hasActive && <button className={styles.resetBtn} onClick={handleReset}>Clear all</button>}
      </div>

      <Section title="Category">
        {categoriesLoading ? (
          <div className={styles.skelList}>
            {[...Array(6)].map((_, i) => <div key={i} className={styles.skelRow} style={{ width: `${55 + i * 7}%` }} />)}
          </div>
        ) : (
          <ul className={styles.categoryList}>
            {categories.map(cat => {
              const slug = cat.slug || cat;
              const name = cat.name || cat;
              return (
                <li key={slug}>
                  <button
                    className={`${styles.categoryBtn} ${filters.category === slug ? styles.active : ''}`}
                    onClick={() => handleCategory(slug)}
                  >
                    <span className={styles.catDot} />
                    {name}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </Section>

      <Section title="Price Range">
        <div className={styles.priceWrap}>
          <div className={styles.priceInputs}>
            <div className={styles.priceField}>
              <label>Min $</label>
              <input type="number" min="0" placeholder="0" value={minInput} onChange={e => setMinInput(e.target.value)} />
            </div>
            <span className={styles.priceSep}>–</span>
            <div className={styles.priceField}>
              <label>Max $</label>
              <input type="number" min="0" placeholder="Any" value={maxInput} onChange={e => setMaxInput(e.target.value)} />
            </div>
          </div>
          <button className={styles.applyBtn} onClick={applyPrice}>Apply</button>
        </div>
      </Section>

      {allBrands.length > 0 && (
        <Section title="Brand" defaultOpen={allBrands.length <= 8}>
          <ul className={styles.brandList}>
            {allBrands.map(brand => (
              <li key={brand}>
                <label className={styles.checkLabel}>
                  <input type="checkbox" checked={filters.brands.includes(brand)} onChange={() => handleBrand(brand)} />
                  <span className={styles.checkBox} />
                  <span className={styles.brandName}>{brand}</span>
                </label>
              </li>
            ))}
          </ul>
        </Section>
      )}
    </>
  );
};

const FilterSidebar = ({ categories, allBrands, categoriesLoading, mobileOpen, onClose }) => {
  return (
    <>
      {/* Desktop sidebar */}
      <aside className={styles.sidebar}>
        <SidebarContent categories={categories} allBrands={allBrands} categoriesLoading={categoriesLoading} />
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <>
          <div className={styles.overlay} onClick={onClose} />
          <div className={styles.drawer}>
            <div className={styles.drawerHeader}>
              <span className={styles.title}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                  <path d="M3 6h18M7 12h10M11 18h2" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
                </svg>
                Filters
              </span>
              <button className={styles.drawerClose} onClick={onClose} aria-label="Close filters">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M18 6 6 18M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
            </div>
            <SidebarContent categories={categories} allBrands={allBrands} categoriesLoading={categoriesLoading} />
          </div>
        </>
      )}
    </>
  );
};

export default FilterSidebar;
