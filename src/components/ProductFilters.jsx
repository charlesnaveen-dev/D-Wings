import React from 'react';
import { Filter, X, RotateCcw, ChevronDown } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { SIZES_AVAILABLE } from '../data/products';

const ProductFilters = ({
  selectedCategory,
  onSelectCategory,
  selectedSize,
  onSelectSize,
  priceRange,
  onPriceRangeChange,
  sortBy,
  onSortChange,
  isMobileDrawerOpen,
  onCloseMobileDrawer,
  onResetFilters,
  totalResults
}) => {
  const categoriesList = CATEGORIES;

  const FilterContent = () => (
    <div className="space-y-8">
      {/* Category Filter */}
      <div>
        <h4 className="text-xs uppercase tracking-luxury text-dw-dark font-semibold mb-3 border-b border-dw-border pb-1.5">
          Collection
        </h4>
        <div className="flex flex-col space-y-2">
          {categoriesList.map((cat) => (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`text-left text-xs py-1.5 px-2 rounded-xs transition-colors flex items-center justify-between ${
                selectedCategory === cat.id
                  ? 'bg-dw-dark text-dw-nude font-semibold'
                  : 'text-stone-600 hover:text-dw-dark hover:bg-dw-blush/40'
              }`}
            >
              <span>{cat.name}</span>
              {selectedCategory === cat.id && (
                <span className="w-1.5 h-1.5 rounded-full bg-dw-gold"></span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Size Filter */}
      <div>
        <h4 className="text-xs uppercase tracking-luxury text-dw-dark font-semibold mb-3 border-b border-dw-border pb-1.5">
          Available Size / Fit
        </h4>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onSelectSize('all')}
            className={`text-xs py-1.5 px-3 border transition-all ${
              selectedSize === 'all'
                ? 'bg-dw-dark text-white border-dw-dark font-semibold'
                : 'bg-white text-stone-700 border-dw-border hover:border-dw-gold'
            }`}
          >
            All Sizes
          </button>
          {SIZES_AVAILABLE.map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => onSelectSize(size)}
              className={`text-xs py-1.5 px-3 border transition-all ${
                selectedSize === size
                  ? 'bg-dw-dark text-white border-dw-dark font-semibold'
                  : 'bg-white text-stone-700 border-dw-border hover:border-dw-gold'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range Filter */}
      <div>
        <div className="flex items-center justify-between mb-3 border-b border-dw-border pb-1.5">
          <h4 className="text-xs uppercase tracking-luxury text-dw-dark font-semibold">
            Max Price
          </h4>
          <span className="text-xs font-semibold text-dw-gold">
            ₹{priceRange.toLocaleString('en-IN')}
          </span>
        </div>
        <input
          type="range"
          min="10000"
          max="60000"
          step="2000"
          value={priceRange}
          onChange={(e) => onPriceRangeChange(Number(e.target.value))}
          className="w-full accent-dw-dark cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-dw-muted mt-1">
          <span>₹10,000</span>
          <span>₹60,000+</span>
        </div>
      </div>

      {/* Reset button */}
      <div className="pt-2">
        <button
          type="button"
          onClick={onResetFilters}
          className="w-full py-2.5 px-4 border border-dw-border text-xs uppercase tracking-luxury text-stone-700 hover:text-dw-dark hover:border-dw-dark flex items-center justify-center gap-2 transition-colors"
        >
          <RotateCcw size={13} />
          <span>Reset All Filters</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar Filters */}
      <aside className="hidden lg:block w-64 flex-shrink-0 pr-8">
        <div className="sticky top-28 bg-dw-ivory/80 p-5 border border-dw-border">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-dw-border">
            <h3 className="font-serif text-lg font-medium text-dw-dark flex items-center gap-2">
              <Filter size={16} className="text-dw-gold" />
              <span>Refine Pieces</span>
            </h3>
            <span className="text-[11px] text-dw-muted font-medium">
              {totalResults} items
            </span>
          </div>
          <FilterContent />
        </div>
      </aside>

      {/* Mobile Filter Drawer */}
      {isMobileDrawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden overflow-hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
            onClick={onCloseMobileDrawer}
          />
          <div className="fixed inset-y-0 right-0 max-w-xs w-full bg-dw-ivory shadow-drawer z-10 flex flex-col justify-between overflow-y-auto">
            <div className="p-5">
              <div className="flex items-center justify-between pb-4 border-b border-dw-border mb-6">
                <div className="flex items-center gap-2">
                  <Filter size={16} className="text-dw-gold" />
                  <h3 className="font-serif text-lg font-medium text-dw-dark">
                    Refine Catalog
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onCloseMobileDrawer}
                  className="p-1.5 text-dw-dark hover:text-dw-gold"
                  aria-label="Close filter drawer"
                >
                  <X size={20} />
                </button>
              </div>

              <FilterContent />
            </div>

            <div className="p-5 border-t border-dw-border bg-white">
              <button
                type="button"
                onClick={onCloseMobileDrawer}
                className="w-full py-3 bg-dw-dark text-white text-xs uppercase tracking-luxury font-medium hover:bg-stone-800 transition-colors"
              >
                View {totalResults} Results
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductFilters;
