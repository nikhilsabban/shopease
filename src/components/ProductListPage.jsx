import React, { useState, useEffect, useMemo } from 'react';
import Header from './Header';
import FilterBar from './FilterBar';
import SortDropdown from './SortDropdown';
import ProductGrid from './ProductGrid';
import ProductDetailModal from './ProductDetailModal';
import Loader from './Loader';
import ErrorDisplay from './ErrorDisplay';
import EmptyState from './EmptyState';
import { MOCK_PRODUCTS } from '../mock/productsData';
import { filterProducts, sortProducts } from '../utils/filterSortUtils';
import { Sparkles, SlidersHorizontal, Package, RefreshCw } from 'lucide-react';

const INITIAL_FILTERS = {
  category: 'All',
  priceRange: [0, 350],
  searchQuery: '',
  minRating: 0,
  inStockOnly: false,
};

export default function ProductListPage() {
  const [products, setProducts] = useState([]);
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [sortOption, setSortOption] = useState('popularity');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isOpenMobileFilters, setIsOpenMobileFilters] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartCount, setCartCount] = useState(0);

  // Initial fetch simulation with state handling
  const fetchProductsData = () => {
    setIsLoading(true);
    setError(null);

    setTimeout(() => {
      try {
        // Simulated dataset load
        setProducts(MOCK_PRODUCTS);
        setIsLoading(false);
      } catch (err) {
        setError("Unable to load products. Please check your connection and try again.");
        setIsLoading(false);
      }
    }, 600);
  };

  useEffect(() => {
    fetchProductsData();
  }, []);

  // Filter & Sort Pipeline
  const filteredProducts = useMemo(() => {
    return filterProducts(products, filters);
  }, [products, filters]);

  const displayedProducts = useMemo(() => {
    return sortProducts(filteredProducts, sortOption);
  }, [filteredProducts, sortOption]);

  // Handlers
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleSortChange = (newSort) => {
    setSortOption(newSort);
  };

  const handleSearchChange = (query) => {
    setFilters((prev) => ({ ...prev, searchQuery: query }));
  };

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS);
  };

  const handleAddToCart = (product) => {
    setCartCount((prev) => prev + 1);
  };

  // Calculate active filters count
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.category !== 'All') count++;
    if (filters.priceRange[0] > 0 || filters.priceRange[1] < 350) count++;
    if (filters.searchQuery.trim() !== '') count++;
    if (filters.minRating > 0) count++;
    if (filters.inStockOnly) count++;
    return count;
  }, [filters]);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Sticky Header Navigation */}
      <Header
        searchQuery={filters.searchQuery}
        onSearchChange={handleSearchChange}
        onToggleMobileFilters={() => setIsOpenMobileFilters(true)}
        cartCount={cartCount}
        activeFilterCount={activeFilterCount}
      />

      {/* Hero / Banner Section */}
      <section className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 text-white py-8 px-4 sm:px-6 lg:px-8 border-b border-indigo-700/50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-200 text-xs font-semibold mb-2 border border-indigo-400/30">
              <Sparkles className="w-3.5 h-3.5" />
              Summer Collection 2026
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">Explore ShopEase Products</h1>
            <p className="text-xs sm:text-sm text-indigo-200 mt-1 max-w-xl">
              Browse top-tier electronics, fashion, and living essentials with instant filters and fast sorting.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/10 text-center">
              <span className="block text-xl font-bold text-white">{products.length}</span>
              <span className="text-[10px] text-indigo-200 font-medium uppercase tracking-wider">Total Items</span>
            </div>
            <div className="bg-white/10 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-white/10 text-center">
              <span className="block text-xl font-bold text-white">{displayedProducts.length}</span>
              <span className="text-[10px] text-indigo-200 font-medium uppercase tracking-wider">Matching</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Layout Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Filter Sidebar (Desktop & Mobile Drawer) */}
          <FilterBar
            filters={filters}
            onFilterChange={handleFilterChange}
            onResetFilters={handleResetFilters}
            isOpenMobile={isOpenMobileFilters}
            onCloseMobile={() => setIsOpenMobileFilters(false)}
            totalProductsCount={products.length}
            filteredCount={displayedProducts.length}
          />

          {/* Main Listing Viewport */}
          <div className="flex-1 min-w-0">
            
            {/* Controls Bar (Filter status count & Sorting Dropdown) */}
            <div className="bg-white border border-slate-200/80 rounded-2xl p-4 mb-6 shadow-sm flex flex-wrap items-center justify-between gap-4">
              
              <div className="flex items-center gap-3">
                <span className="text-xs sm:text-sm font-semibold text-slate-700">
                  Showing <span className="font-bold text-indigo-600">{displayedProducts.length}</span> of {products.length} products
                </span>

                {activeFilterCount > 0 && (
                  <button
                    onClick={handleResetFilters}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-lg border border-indigo-100 transition-colors"
                  >
                    Clear Filters ({activeFilterCount})
                  </button>
                )}
              </div>

              <div className="flex items-center gap-3">
                {/* Mobile Filter Button toggle inside controls */}
                <button
                  onClick={() => setIsOpenMobileFilters(true)}
                  className="lg:hidden inline-flex items-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 rounded-xl text-xs font-semibold text-slate-700"
                >
                  <SlidersHorizontal className="w-4 h-4 text-indigo-600" />
                  <span>Filters</span>
                </button>

                <SortDropdown
                  sortOption={sortOption}
                  onSortChange={handleSortChange}
                />
              </div>

            </div>

            {/* Content Rendering States */}
            {isLoading ? (
              <Loader />
            ) : error ? (
              <ErrorDisplay message={error} onRetry={fetchProductsData} />
            ) : displayedProducts.length === 0 ? (
              <EmptyState onReset={handleResetFilters} />
            ) : (
              <ProductGrid
                products={displayedProducts}
                onQuickView={(prod) => setSelectedProduct(prod)}
                onAddToCart={handleAddToCart}
              />
            )}

          </div>

        </div>
      </main>

      {/* Quick View Detail Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-16 py-8 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Package className="w-4 h-4 text-indigo-600" />
            <span className="font-bold text-slate-800">ShopEase Inc.</span>
            <span>&copy; {new Date().getFullYear()} All rights reserved.</span>
          </div>
          <p className="text-slate-400">Designed with React, Tailwind CSS, and Accessibility Best Practices.</p>
        </div>
      </footer>
    </div>
  );
}
