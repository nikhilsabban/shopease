import React, { useState } from 'react';
import { Star, Eye, ShoppingCart, Check, ImageOff } from 'lucide-react';

export default function ProductCard({ product, onQuickView, onAddToCart }) {
  const [imageError, setImageError] = useState(false);
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    setIsAdded(true);
    onAddToCart(product);
    setTimeout(() => setIsAdded(false), 1500);
  };

  // SVG Fallback Placeholder when image fails to load
  const renderFallbackImage = () => (
    <div className="w-full h-full bg-slate-100 flex flex-col items-center justify-center text-slate-400 p-4 border border-dashed border-slate-200">
      <ImageOff className="w-10 h-10 mb-2 opacity-50 text-slate-400" />
      <span className="text-xs font-medium text-slate-500">Image unavailable</span>
      <span className="text-[10px] text-slate-400 mt-1">{product.name}</span>
    </div>
  );

  return (
    <article 
      className="group bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col overflow-hidden relative"
      tabIndex={0}
      aria-label={`Product card for ${product.name}`}
    >
      {/* Product Image Container */}
      <div className="relative aspect-square w-full bg-slate-50 overflow-hidden cursor-pointer" onClick={() => onQuickView(product)}>
        {!imageError ? (
          <img
            src={product.image}
            alt={product.name}
            onError={() => setImageError(true)}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          renderFallbackImage()
        )}

        {/* Badge Tag */}
        {product.badge && (
          <span className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-bold shadow-sm backdrop-blur-md ${
            product.badge === 'Sold Out' 
              ? 'bg-rose-500 text-white' 
              : product.badge === 'Bestseller' 
              ? 'bg-amber-500 text-white' 
              : 'bg-indigo-600 text-white'
          }`}>
            {product.badge}
          </span>
        )}

        {/* Category Pill */}
        <span className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-md text-slate-700 text-[11px] font-semibold px-2.5 py-1 rounded-lg border border-slate-200/60 shadow-sm">
          {product.category}
        </span>

        {/* Overlay Quick View Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onQuickView(product);
          }}
          className="absolute inset-0 bg-slate-900/20 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center"
          aria-label={`Quick view ${product.name}`}
        >
          <span className="bg-white text-slate-900 text-xs font-semibold px-4 py-2 rounded-full shadow-lg flex items-center gap-1.5 transform hover:scale-105 transition-transform">
            <Eye className="w-3.5 h-3.5" />
            Quick View
          </span>
        </button>
      </div>

      {/* Product Details Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Rating */}
          <div className="flex items-center gap-1 mb-2">
            <div className="flex items-center text-amber-400">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            </div>
            <span className="text-xs font-semibold text-slate-800">{product.rating}</span>
            <span className="text-xs text-slate-400">({product.reviewCount})</span>
          </div>

          {/* Product Name */}
          <h3 
            className="font-semibold text-slate-900 text-base line-clamp-1 group-hover:text-indigo-600 transition-colors cursor-pointer"
            onClick={() => onQuickView(product)}
            title={product.name}
          >
            {product.name}
          </h3>

          {/* Description snippet */}
          <p className="text-slate-500 text-xs mt-1 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Price & Action Button */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 block font-medium">Price</span>
            <span className="text-lg font-bold text-slate-900">${product.price.toFixed(2)}</span>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all duration-200 ${
              !product.inStock
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'
                : isAdded
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-100 hover:shadow-indigo-200 active:scale-95'
            }`}
            aria-label={`Add ${product.name} to cart`}
          >
            {isAdded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Added</span>
              </>
            ) : !product.inStock ? (
              <span>Out of Stock</span>
            ) : (
              <>
                <ShoppingCart className="w-3.5 h-3.5" />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
