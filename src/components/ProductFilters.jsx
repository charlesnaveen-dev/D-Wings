import React, { useState, useEffect } from 'react';
import { X, ChevronUp, ChevronDown, RotateCcw } from 'lucide-react';
import { CATEGORIES, getCategoryItemCount } from '../data/categories';
import { PRODUCTS, SIZES_AVAILABLE } from '../data/products';

const FilterGroup = ({ title, defaultOpen = true, children }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-dw-border py-4 first:pt-0">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="w-full flex items-center justify-between text-left py-1"
      >
        <span className="font-serif text-[16px] font-normal text-dw-dark">
          {title}
        </span>
        {isOpen ? (
          <ChevronUp size={16} className="text-dw-dark" />
        ) : (
          <ChevronDown size={16} className="text-dw-dark" />
        )}
      </button>
      {isOpen && <div className="pt-3">{children}</div>}
    </div>
  );
};

const ProductFilters = ({
  selectedCategory,
  onSelectCategory,
  selectedSize,
  onSelectSize,
  priceRange,
  onPriceRangeChange,
  onlyNew,
  onToggleOnlyNew,
  onlyFeatured,
  onToggleOnlyFeatured,
  isDesktopSidebarOpen = true,
  isMobileDrawerOpen,
  onCloseMobileDrawer,
  onResetFilters,
  totalResults,
}) => {
  useEffect(() => {
    if (!isMobileDrawerOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onCloseMobileDrawer();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isMobileDrawerOpen, onCloseMobileDrawer]);

  const sizeCounts = SIZES_AVAILABLE.reduce((acc, size) => {
    acc[size] = PRODUCTS.filter((p) => p.sizes && p.sizes.includes(size)).length;
    return acc;
  }, {});

  const newArrivalsCount = PRODUCTS.filter((p) => p.isNew).length;
  const featuredCount = PRODUCTS.filter((p) => p.isFeatured || p.badge === 'Best Seller').length;

  const renderFilterGroups = () => (
    <div>
      {/* Collections / Product Type */}
      <FilterGroup title="Product type">
        <div className="space-y-2">
          {CATEGORIES.map((cat) => {
            const count = getCategoryItemCount(cat.id);
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className="w-full flex items-center gap-2.5 text-left text-[13px] py-0.5 group"
              >
                <span
                  className={`w-4 h-4 rounded-[2px] border flex items-center justify-center flex-shrink-0 transition-colors ${
                    active
                      ? 'bg-dw-dark border-dw-dark text-white'
                      : 'border-[#CCCCCC] bg-white group-hover:border-dw-dark'
                  }`}
                >
                  {active && <span className="w-1.5 h-1.5 bg-white rounded-[1px]" />}
                </span>
                <span className={active ? 'font-semibold text-dw-dark' : 'text-dw-dark/85 group-hover:text-dw-dark'}>
                  {cat.name} ({count})
                </span>
              </button>
            );
          })}
        </div>
      </FilterGroup>

      {/* Size Filter */}
      <FilterGroup title="Size">
        <div className="space-y-2 max-h-[260px] overflow-y-auto pr-1">
          <button
            type="button"
            onClick={() => onSelectSize('all')}
            className="w-full flex items-center gap-2.5 text-left text-[13px] py-0.5 group"
          >
            <span
              className={`w-4 h-4 rounded-[2px] border flex items-center justify-center flex-shrink-0 transition-colors ${
                selectedSize === 'all'
                  ? 'bg-dw-dark border-dw-dark text-white'
                  : 'border-[#CCCCCC] bg-white group-hover:border-dw-dark'
              }`}
            >
              {selectedSize === 'all' && <span className="w-1.5 h-1.5 bg-white rounded-[1px]" />}
            </span>
            <span className={selectedSize === 'all' ? 'font-semibold text-dw-dark' : 'text-dw-dark/85'}>
              All Sizes ({PRODUCTS.length})
            </span>
          </button>

          {SIZES_AVAILABLE.map((size) => {
            const active = selectedSize === size;
            return (
              <button
                key={size}
                type="button"
                onClick={() => onSelectSize(active ? 'all' : size)}
                className="w-full flex items-center gap-2.5 text-left text-[13px] py-0.5 group"
              >
                <span
                  className={`w-4 h-4 rounded-[2px] border flex items-center justify-center flex-shrink-0 transition-colors ${
                    active
                      ? 'bg-dw-dark border-dw-dark text-white'
                      : 'border-[#CCCCCC] bg-white group-hover:border-dw-dark'
                  }`}
                >
                  {active && <span className="w-1.5 h-1.5 bg-white rounded-[1px]" />}
                </span>
                <span className={active ? 'font-semibold text-dw-dark' : 'text-dw-dark/85 group-hover:text-dw-dark'}>
                  {size} ({sizeCounts[size]})
                </span>
              </button>
            );
          })}
        </div>
      </FilterGroup>

      {/* Availability & Edition */}
      <FilterGroup title="Availability & Edition">
        <div className="space-y-2">
          <button
            type="button"
            onClick={onToggleOnlyNew}
            className="w-full flex items-center gap-2.5 text-left text-[13px] py-0.5 group"
          >
            <span
              className={`w-4 h-4 rounded-[2px] border flex items-center justify-center flex-shrink-0 transition-colors ${
                onlyNew
                  ? 'bg-dw-dark border-dw-dark text-white'
                  : 'border-[#CCCCCC] bg-white group-hover:border-dw-dark'
              }`}
            >
              {onlyNew && <span className="w-1.5 h-1.5 bg-white rounded-[1px]" />}
            </span>
            <span className={onlyNew ? 'font-semibold text-dw-dark' : 'text-dw-dark/85 group-hover:text-dw-dark'}>
              New Arrivals ({newArrivalsCount})
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleOnlyFeatured}
            className="w-full flex items-center gap-2.5 text-left text-[13px] py-0.5 group"
          >
            <span
              className={`w-4 h-4 rounded-[2px] border flex items-center justify-center flex-shrink-0 transition-colors ${
                onlyFeatured
                  ? 'bg-dw-dark border-dw-dark text-white'
                  : 'border-[#CCCCCC] bg-white group-hover:border-dw-dark'
              }`}
            >
              {onlyFeatured && <span className="w-1.5 h-1.5 bg-white rounded-[1px]" />}
            </span>
            <span className={onlyFeatured ? 'font-semibold text-dw-dark' : 'text-dw-dark/85 group-hover:text-dw-dark'}>
              Featured & Best Sellers ({featuredCount})
            </span>
          </button>
        </div>
      </FilterGroup>

      {/* Price Filter */}
      <FilterGroup title="Price">
        <div className="space-y-3">
          <div className="flex items-center justify-between text-[13px]">
            <span className="text-dw-muted">Up to</span>
            <span className="font-semibold text-dw-dark">₹{priceRange.toLocaleString('en-IN')}</span>
          </div>
          <label htmlFor="price-range-slider" className="sr-only">
            Maximum price filter
          </label>
          <input
            id="price-range-slider"
            type="range"
            min="10000"
            max="60000"
            step="2000"
            value={priceRange}
            onChange={(e) => onPriceRangeChange(Number(e.target.value))}
            className="w-full accent-dw-dark cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-dw-muted">
            <span>₹10,000</span>
            <span>₹60,000+</span>
          </div>
        </div>
      </FilterGroup>

      {/* Clear All */}
      <div className="pt-4">
        <button
          type="button"
          onClick={onResetFilters}
          className="w-full h-[40px] border border-dw-border rounded-btn bg-white text-[12px] font-medium text-dw-dark hover:border-dw-dark flex items-center justify-center gap-2 transition-colors"
        >
          <RotateCcw size={13} />
          <span>Clear all filters</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar (280px / 320px matching Maybell 320px sidebar) */}
      {isDesktopSidebarOpen && (
        <aside className="hidden lg:block w-[270px] xl:w-[320px] flex-shrink-0">
          <div className="sticky top-[160px] pr-2">
            {renderFilterGroups()}
          </div>
        </aside>
      )}

      {/* Mobile / Tablet Slide-Over Filter Drawer matching Maybell step_86_shot_3 */}
      {isMobileDrawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Collection filters"
        >
          <div
            className="fixed inset-0 bg-black/45 transition-opacity"
            onClick={onCloseMobileDrawer}
            aria-hidden="true"
          />
          <div className="fixed inset-y-0 left-0 w-[86vw] max-w-[330px] bg-white shadow-drawer z-10 flex flex-col">
            <div className="px-5 py-4 border-b border-dw-border flex items-center justify-between">
              <span className="text-[13px] font-semibold uppercase tracking-[0.06em] text-dw-dark">
                Filter
              </span>
              <button
                type="button"
                onClick={onCloseMobileDrawer}
                className="p-1.5 -mr-1.5 text-dw-dark hover:text-dw-gold-deep"
                aria-label="Close filters"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-4">
              {renderFilterGroups()}
            </div>

            <div className="p-4 border-t border-dw-border bg-white">
              <button
                type="button"
                onClick={onCloseMobileDrawer}
                className="btn-dw-primary w-full"
              >
                Show {totalResults} {totalResults === 1 ? 'Creation' : 'Creations'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductFilters;
