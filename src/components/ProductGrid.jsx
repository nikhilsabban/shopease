import React from 'react';
import ProductCard from './ProductCard';

export default function ProductGrid({ products, onQuickView, onAddToCart }) {
  return (
    <section 
      aria-label="Product listing grid" 
      className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
    >
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onQuickView={onQuickView}
          onAddToCart={onAddToCart}
        />
      ))}
    </section>
  );
}
