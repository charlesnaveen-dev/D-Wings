import React from 'react';
import ProductCard from './ProductCard';

const ProductGrid = ({
  products,
  onQuickView,
  columns = 4,
  emptyMessage = "No garments found matching your criteria."
}) => {
  if (!products || products.length === 0) {
    return (
      <div className="text-center py-16 px-4 bg-dw-surface border border-dw-border rounded-media">
        <p className="font-serif text-xl sm:text-2xl text-dw-dark mb-2">
          {emptyMessage}
        </p>
        <p className="text-xs uppercase tracking-luxury text-dw-gold-deep font-medium">
          Explore our other bespoke collections or clear your active filters
        </p>
      </div>
    );
  }

  if (columns === 1) {
    return (
      <div className="flex flex-col gap-6 w-full">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onQuickView={onQuickView}
            layout="list"
          />
        ))}
      </div>
    );
  }

  const gridColsClass =
    columns === 2
      ? 'grid grid-cols-2 gap-x-[15px] gap-y-[30px] sm:gap-[30px]'
      : columns === 3
      ? 'grid grid-cols-2 md:grid-cols-3 gap-x-[15px] gap-y-[30px] sm:gap-[30px]'
      : 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-[15px] gap-y-[30px] sm:gap-[30px]';

  return (
    <div className={`${gridColsClass} w-full`}>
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
