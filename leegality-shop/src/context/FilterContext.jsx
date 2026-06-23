import React, { createContext, useContext, useState } from 'react';

const FilterContext = createContext(null);

export const FilterProvider = ({ children }) => {
  const [filters, setFilters] = useState({
    category: '',
    minPrice: '',
    maxPrice: '',
    brands: [],
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');

  const updateFilters = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
    setCurrentPage(1); // reset pagination on filter change
  };

  const resetFilters = () => {
    setFilters({ category: '', minPrice: '', maxPrice: '', brands: [] });
    setCurrentPage(1);
    setSearchQuery('');
  };

  return (
    <FilterContext.Provider value={{
      filters, updateFilters, resetFilters,
      currentPage, setCurrentPage,
      searchQuery, setSearchQuery,
    }}>
      {children}
    </FilterContext.Provider>
  );
};

export const useFilters = () => {
  const ctx = useContext(FilterContext);
  if (!ctx) throw new Error('useFilters must be used within FilterProvider');
  return ctx;
};
