import React from 'react';
import { ArrowUpDown } from 'lucide-react';

export default function SortDropdown({ sortOption, onSortChange }) {
  return (
    <div className="flex items-center gap-2">
      <label htmlFor="sort-select" className="text-xs font-semibold text-slate-500 uppercase tracking-wider hidden sm:inline-block">
        Sort by:
      </label>
      <div className="relative inline-block text-left">
        <select
          id="sort-select"
          value={sortOption}
          onChange={(e) => onSortChange(e.target.value)}
          className="appearance-none bg-white border border-slate-200 hover:border-slate-300 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100 rounded-xl px-4 py-2 pr-9 text-xs sm:text-sm font-semibold text-slate-700 shadow-sm cursor-pointer transition-all"
          aria-label="Sort products options"
        >
          <option value="popularity">Most Popular</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="name-asc">Name: A to Z</option>
          <option value="name-desc">Name: Z to A</option>
          <option value="rating-desc">Highest Rated</option>
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-400">
          <ArrowUpDown className="w-3.5 h-3.5" />
        </div>
      </div>
    </div>
  );
}
