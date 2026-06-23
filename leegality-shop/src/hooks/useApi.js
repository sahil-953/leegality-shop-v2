import { useState, useEffect, useCallback } from 'react';

const BASE = 'https://dummyjson.com';
const LIMIT = 12;

export const useProducts = (filters, page, searchQuery) => {
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [allBrands, setAllBrands] = useState([]);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      let url;
      const skip = (page - 1) * LIMIT;

      if (searchQuery.trim()) {
        url = `${BASE}/products/search?q=${encodeURIComponent(searchQuery)}&limit=200&skip=0`;
      } else if (filters.category) {
        url = `${BASE}/products/category/${encodeURIComponent(filters.category)}?limit=200&skip=0`;
      } else {
        url = `${BASE}/products?limit=200&skip=0`;
      }

      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      let items = data.products || [];

      // extract all unique brands from current set
      const brands = [...new Set(items.map(p => p.brand).filter(Boolean))].sort();
      setAllBrands(brands);

      // client-side filtering
      if (filters.brands && filters.brands.length > 0) {
        items = items.filter(p => filters.brands.includes(p.brand));
      }
      if (filters.minPrice !== '') {
        items = items.filter(p => p.price >= Number(filters.minPrice));
      }
      if (filters.maxPrice !== '') {
        items = items.filter(p => p.price <= Number(filters.maxPrice));
      }

      setTotal(items.length);
      // paginate the filtered results
      setProducts(items.slice(skip, skip + LIMIT));
    } catch (e) {
      setError(e.message || 'Failed to load products');
    } finally {
      setLoading(false);
    }
  }, [filters, page, searchQuery]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return { products, total, loading, error, allBrands, limit: LIMIT };
};

export const useCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch(`${BASE}/products/categories`)
      .then(r => r.json())
      .then(data => {
        // API returns array of objects {slug, name, url} in newer versions
        const cats = Array.isArray(data)
          ? data.map(c => typeof c === 'string' ? { slug: c, name: c } : c)
          : [];
        setCategories(cats);
      })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return { categories, loading, error };
};

export const useProduct = (id) => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError(null);
    fetch(`${BASE}/products/${id}`)
      .then(r => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); })
      .then(setProduct)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, [id]);

  return { product, loading, error };
};
