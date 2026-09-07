import React from 'react';
import ProductCard from './ProductCard';

const ProductGrid = ({ products, onQuickView, emptyMessage = "No garments found matching your criteria." }) => {
  if (!products || products.length === 0) {
    return (
      <div className="text-center py-16 px-4 bg-white border border-dw-border-light">
        <p className="font-serif text-xl text-dw-muted italic mb-2">
          {emptyMessage}
        </p>
        <p className="text-xs uppercase tracking-luxury text-dw-gold">
          Explore our other bespoke collections or clear your filters
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-6 w-full">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onQuickView={onQuickView}
        />
      ))}
    </div>
  );
};

export default ProductGrid;
