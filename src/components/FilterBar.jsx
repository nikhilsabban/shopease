import React from 'react';
import { Filter, X, RotateCcw, Star, Check } from 'lucide-react';
import { CATEGORIES } from '../mock/productsData';

export default function FilterBar({ 
  filters, 
  onFilterChange, 
  onResetFilters, 
  isOpenMobile, 
  onCloseMobile,
  totalProductsCount,
  filteredCount
}) {
  const { category, priceRange, minRating, inStockOnly } = filters;

  const handleCategorySelect = (cat) => {
    onFilterChange({ ...filters, category: cat });
  };

  const handlePriceChange = (index, value) => {
    const newPriceRange = [...priceRange];
    newPriceRange[index] = Number(value);
    onFilterChange({ ...filters, priceRange: newPriceRange });
  };

  const handleRatingSelect = (rating) => {
    onFilterChange({ ...filters, minRating: rating });
  };

  const handleInStockToggle = () => {
    onFilterChange({ ...filters, inStockOnly: !inStockOnly });
  };

  const FilterContent = (
    <div className="space-y-6">
      {/* Header / Active Count */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-indigo-600" />
          <h2 className="font-bold text-slate-900 text-sm tracking-tight uppercase">Filters</h2>
        </div>
        <button
          onClick={onResetFilters}
          className="text-xs text-slate-500 hover:text-indigo-600 font-medium flex items-center gap-1 transition-colors"
          title="Reset all filter options"
        >
          <RotateCcw className="w-3 h-3" />
          Reset
        </button>
      </div>

      {/* Category Section */}
      <div>
        <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">Category</h3>
        <div className="space-y-1.5">
          {CATEGORIES.map((cat) => {
            const isSelected = category === cat;
            return (
              <button
                key={cat}
                onClick={() => handleCategorySelect(cat)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                  isSelected
                    ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-100'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <span>{cat}</span>
                {isSelected && <Check className="w-3.5 h-3.5" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range Section */}
      <div className="pt-4 border-t border-slate-100">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Price Range</h3>
          <span className="text-xs font-semibold text-indigo-600">
            ${priceRange[0]} - ${priceRange[1]}
          </span>
        </div>
        
        {/* Dual Inputs */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex-1">
            <span className="text-[10px] text-slate-400 font-medium">Min ($)</span>
            <input
              type="number"
              min="0"
              max={priceRange[1]}
              value={priceRange[0]}
              onChange={(e) => handlePriceChange(0, e.target.value)}
              className="w-full text-xs p-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-500 focus:bg-white font-semibold text-slate-800"
            />
          </div>
          <span className="text-slate-300 font-bold text-xs mt-3">-</span>
          <div className="flex-1">
            <span className="text-[10px] text-slate-400 font-medium">Max ($)</span>
            <input
              type="number"
              min={priceRange[0]}
              max="500"
              value={priceRange[1]}
              onChange={(e) => handlePriceChange(1, e.target.value)}
              className="w-full text-xs p-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-500 focus:bg-white font-semibold text-slate-800"
            />
          </div>
        </div>

        {/* Max Slider */}
        <input
          type="range"
          min="0"
          max="350"
          step="5"
          value={priceRange[1]}
          onChange={(e) => handlePriceChange(1, e.target.value)}
          className="w-full accent-indigo-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
        />
      </div>

      {/* Minimum Rating Section */}
      <div className="pt-4 border-t border-slate-100">
        <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">Rating</h3>
        <div className="space-y-1.5">
          {[
            { label: "All Ratings", value: 0 },
            { label: "4.5★ & above", value: 4.5 },
            { label: "4.0★ & above", value: 4.0 },
            { label: "3.5★ & above", value: 3.5 }
          ].map((r) => {
            const isSelected = minRating === r.value;
            return (
              <button
                key={r.value}
                onClick={() => handleRatingSelect(r.value)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                  isSelected
                    ? 'bg-amber-50 text-amber-900 border border-amber-200 font-semibold'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <Star className={`w-3.5 h-3.5 ${r.value > 0 ? 'fill-amber-400 text-amber-400' : 'text-slate-400'}`} />
                  <span>{r.label}</span>
                </div>
                {isSelected && <Check className="w-3.5 h-3.5 text-amber-600" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Availability Toggle */}
      <div className="pt-4 border-t border-slate-100">
        <label className="flex items-center justify-between cursor-pointer">
          <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">In Stock Only</span>
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={handleInStockToggle}
            className="w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500 cursor-pointer"
          />
        </label>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar View */}
      <aside className="hidden lg:block w-64 bg-white border border-slate-200/80 rounded-2xl p-5 shadow-sm h-fit sticky top-24">
        {FilterContent}
      </aside>

      {/* Mobile Drawer Slide-over */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity" 
            onClick={onCloseMobile} 
          />

          {/* Panel */}
          <div className="relative ml-auto w-full max-w-xs bg-white h-full p-6 shadow-2xl overflow-y-auto flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-200">
                <span className="font-bold text-slate-900 text-base">Filter Options</span>
                <button 
                  onClick={onCloseMobile}
                  className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              {FilterContent}
            </div>

            <div className="pt-6 border-t border-slate-200 mt-6">
              <button
                onClick={onCloseMobile}
                className="w-full bg-indigo-600 text-white font-semibold py-3 rounded-xl shadow-lg hover:bg-indigo-700 text-sm"
              >
                View {filteredCount} Products
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
