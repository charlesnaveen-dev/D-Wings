import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, Search, X, ChevronDown, Sparkles } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { CATEGORIES } from '../data/categories';
import ProductGrid from '../components/ProductGrid';
import ProductFilters from '../components/ProductFilters';
import QuickViewModal from '../components/QuickViewModal';
import SizeGuideModal from '../components/SizeGuideModal';

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const initialSearch = searchParams.get('search') || '';

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedSize, setSelectedSize] = useState('all');
  const [priceRange, setPriceRange] = useState(60000);
  const [sortBy, setSortBy] = useState('featured');
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

  // Sync category or search from URL if changed externally
  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) setSelectedCategory(cat);
    const q = searchParams.get('search');
    if (q !== null) setSearchQuery(q);
  }, [searchParams]);

  // Update URL params
  const handleCategorySelect = (catId) => {
    setSelectedCategory(catId);
    if (catId === 'all') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', catId);
    }
    setSearchParams(searchParams);
  };

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSelectedSize('all');
    setPriceRange(60000);
    setSortBy('featured');
    setSearchQuery('');
    setSearchParams({});
  };

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      // Category match
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }
      // Size match
      if (selectedSize !== 'all') {
        if (!product.sizes.includes(selectedSize) && !product.sizes.includes("Custom Measure")) {
          return false;
        }
      }
      // Price match
      if (product.price > priceRange) {
        return false;
      }
      // Search match
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchName = product.name.toLowerCase().includes(query);
        const matchDesc = product.description.toLowerCase().includes(query);
        const matchCategory = product.categoryName.toLowerCase().includes(query);
        if (!matchName && !matchDesc && !matchCategory) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [selectedCategory, selectedSize, priceRange, sortBy, searchQuery]);

  const currentCategoryObj = CATEGORIES.find((c) => c.id === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
        <p className="text-xs uppercase tracking-luxury text-dw-gold font-semibold">
          {currentCategoryObj ? currentCategoryObj.name : "Atelier Creations"}
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-dw-dark">
          {currentCategoryObj && currentCategoryObj.id !== 'all'
            ? currentCategoryObj.name
            : "The Fashion Collection"}
        </h1>
        <div className="w-16 h-[1.5px] bg-dw-gold mx-auto" />
        <p className="text-xs sm:text-sm text-dw-muted font-light leading-relaxed">
          {currentCategoryObj && currentCategoryObj.description
            ? currentCategoryObj.description
            : "Browse bespoke bridal lehengas, authentic hand-embellished Aari blouses, pre-pleated saree frocks, and runway ensembles."}
        </p>
      </div>

      {/* Control Bar: Search, Mobile Filter Toggle, Sort */}
      <div className="bg-white border border-dw-border p-4 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Search Input */}
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            placeholder="Search within collection..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-dw-ivory border border-dw-border text-xs py-2.5 pl-9 pr-8 text-dw-dark placeholder-dw-muted focus:outline-none focus:border-dw-gold"
          />
          <Search size={14} className="absolute left-3 top-3 text-stone-400" />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-2.5 text-stone-400 hover:text-dw-dark"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Mobile Filter Button */}
        <div className="flex items-center justify-between w-full sm:w-auto gap-4">
          <button
            type="button"
            onClick={() => setIsMobileDrawerOpen(true)}
            className="lg:hidden flex-1 sm:flex-none flex items-center justify-center gap-2 py-2.5 px-4 bg-dw-dark text-white text-xs uppercase tracking-luxury font-medium"
          >
            <Filter size={14} className="text-dw-gold" />
            <span>Filters & Sort</span>
          </button>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2">
            <span className="hidden md:inline text-xs text-dw-muted uppercase tracking-luxury">
              Sort By:
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-dw-ivory border border-dw-border text-xs py-2.5 px-3 text-dw-dark focus:outline-none focus:border-dw-gold cursor-pointer"
            >
              <option value="featured">Featured Pieces</option>
              <option value="newest">New Arrivals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

      </div>

      {/* Active Filter Chips */}
      {(selectedCategory !== 'all' || selectedSize !== 'all' || priceRange < 60000 || searchQuery) && (
        <div className="flex flex-wrap items-center gap-2 mb-6 text-xs">
          <span className="text-dw-muted uppercase tracking-wider text-[11px]">Active Filters:</span>

          {selectedCategory !== 'all' && (
            <span className="inline-flex items-center gap-1.5 py-1 px-2.5 bg-dw-blush text-dw-dark border border-dw-border">
              <span>{currentCategoryObj?.name}</span>
              <button onClick={() => handleCategorySelect('all')}>
                <X size={12} />
              </button>
            </span>
          )}

          {selectedSize !== 'all' && (
            <span className="inline-flex items-center gap-1.5 py-1 px-2.5 bg-dw-blush text-dw-dark border border-dw-border">
              <span>Size: {selectedSize}</span>
              <button onClick={() => setSelectedSize('all')}>
                <X size={12} />
              </button>
            </span>
          )}

          {priceRange < 60000 && (
            <span className="inline-flex items-center gap-1.5 py-1 px-2.5 bg-dw-blush text-dw-dark border border-dw-border">
              <span>Under ₹{priceRange.toLocaleString('en-IN')}</span>
              <button onClick={() => setPriceRange(60000)}>
                <X size={12} />
              </button>
            </span>
          )}

          {searchQuery && (
            <span className="inline-flex items-center gap-1.5 py-1 px-2.5 bg-dw-blush text-dw-dark border border-dw-border">
              <span>"{searchQuery}"</span>
              <button onClick={() => setSearchQuery('')}>
                <X size={12} />
              </button>
            </span>
          )}

          <button
            onClick={handleResetFilters}
            className="text-[11px] text-dw-gold underline hover:text-dw-dark ml-2 uppercase tracking-wider"
          >
            Clear All
          </button>
        </div>
      )}

      {/* Main Layout: Filters Sidebar + Products Grid */}
      <div className="flex flex-col lg:flex-row items-start">
        <ProductFilters
          selectedCategory={selectedCategory}
          onSelectCategory={handleCategorySelect}
          selectedSize={selectedSize}
          onSelectSize={setSelectedSize}
          priceRange={priceRange}
          onPriceRangeChange={setPriceRange}
          sortBy={sortBy}
          onSortChange={setSortBy}
          isMobileDrawerOpen={isMobileDrawerOpen}
          onCloseMobileDrawer={() => setIsMobileDrawerOpen(false)}
          onResetFilters={handleResetFilters}
          totalResults={filteredProducts.length}
        />

        <div className="flex-1 w-full">
          <ProductGrid
            products={filteredProducts}
            onQuickView={(prod) => setQuickViewProduct(prod)}
            emptyMessage="No pieces match your selected refinement."
          />
        </div>
      </div>

      {/* Modals */}
      <QuickViewModal
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onOpenSizeGuide={() => setIsSizeGuideOpen(true)}
      />

      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
      />

    </div>
  );
};

export default Shop;
