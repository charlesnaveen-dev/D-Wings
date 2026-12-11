import React, { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams, useParams, useNavigate } from 'react-router-dom';
import { SlidersHorizontal, X, List, Grid2X2, Grid3X3, LayoutGrid, ChevronRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { CATEGORIES } from '../data/categories';
import ProductGrid from '../components/ProductGrid';
import ProductFilters from '../components/ProductFilters';
import QuickViewModal from '../components/QuickViewModal';
import SizeGuideModal from '../components/SizeGuideModal';

const Shop = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || slug || 'all';
  const initialSearch = searchParams.get('search') || searchParams.get('q') || '';
  const initialSort = searchParams.get('sort') || 'featured';

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedSize, setSelectedSize] = useState('all');
  const [priceRange, setPriceRange] = useState(60000);
  const [onlyNew, setOnlyNew] = useState(false);
  const [onlyFeatured, setOnlyFeatured] = useState(false);
  const [sortBy, setSortBy] = useState(initialSort);
  const [searchQuery, setSearchQuery] = useState(initialSearch);

  const [isDesktopSidebarOpen, setIsDesktopSidebarOpen] = useState(true);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);
  const [gridColumns, setGridColumns] = useState(4); // 1 (list), 2, 3, or 4

  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

  // Sync URL params when route or query changes
  useEffect(() => {
    const cat = searchParams.get('category') || slug || 'all';
    setSelectedCategory(cat);

    const q = searchParams.get('search') || searchParams.get('q') || '';
    setSearchQuery(q);

    const sort = searchParams.get('sort') || 'featured';
    setSortBy(sort);
  }, [searchParams, slug]);

  const handleCategorySelect = (catId) => {
    setSelectedCategory(catId);
    const next = new URLSearchParams(searchParams);
    if (catId === 'all') {
      next.delete('category');
    } else {
      next.set('category', catId);
    }

    if (slug) {
      const qs = next.toString();
      navigate(qs ? `/shop?${qs}` : '/shop');
      return;
    }
    setSearchParams(next);
  };

  const handleSortChange = (value) => {
    setSortBy(value);
    const next = new URLSearchParams(searchParams);
    if (value === 'featured') {
      next.delete('sort');
    } else {
      next.set('sort', value);
    }
    setSearchParams(next);
  };

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSelectedSize('all');
    setPriceRange(60000);
    setOnlyNew(false);
    setOnlyFeatured(false);
    setSortBy('featured');
    setSearchQuery('');
    if (slug) {
      navigate('/shop');
    } else {
      setSearchParams({});
    }
  };

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }
      if (selectedSize !== 'all') {
        if (!product.sizes.includes(selectedSize)) {
          return false;
        }
      }
      if (onlyNew && !product.isNew) {
        return false;
      }
      if (onlyFeatured && !product.isFeatured && product.badge !== 'Best Seller') {
        return false;
      }
      if (product.price > priceRange) {
        return false;
      }
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchName = product.name.toLowerCase().includes(query);
        const matchDesc = product.description.toLowerCase().includes(query);
        const matchCategory = product.categoryName.toLowerCase().includes(query);
        const matchFabric = (product.fabric || '').toLowerCase().includes(query);
        if (!matchName && !matchDesc && !matchCategory && !matchFabric) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      if (sortBy === 'title-asc') return a.name.localeCompare(b.name);
      if (sortBy === 'title-desc') return b.name.localeCompare(a.name);
      if (sortBy === 'best-selling') {
        const rankA = (a.badge === 'Best Seller' ? 2 : 0) + (a.isFeatured ? 1 : 0);
        const rankB = (b.badge === 'Best Seller' ? 2 : 0) + (b.isFeatured ? 1 : 0);
        return rankB - rankA;
      }
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [selectedCategory, selectedSize, onlyNew, onlyFeatured, priceRange, sortBy, searchQuery]);

  const currentCategoryObj = CATEGORIES.find((c) => c.id === selectedCategory) || CATEGORIES[0];

  const activeFilterCount =
    (selectedCategory !== 'all' ? 1 : 0) +
    (selectedSize !== 'all' ? 1 : 0) +
    (onlyNew ? 1 : 0) +
    (onlyFeatured ? 1 : 0) +
    (priceRange < 60000 ? 1 : 0) +
    (searchQuery.trim() !== '' ? 1 : 0);

  const isAnyFilterActive = activeFilterCount > 0;

  const bannerImage = currentCategoryObj?.heroImage || currentCategoryObj?.image;
  const heroAlign = currentCategoryObj?.heroAlign || 'left';
  const heroPosition = currentCategoryObj?.heroPosition || 'object-center';

  return (
    <div className="bg-white pb-16">
      {/* 1. FULL-WIDTH COLLECTION HERO BANNER (~3:1 Desktop Aspect Ratio matching Maybell 1440x432) */}
      <section className="relative w-full h-[220px] sm:h-[290px] lg:aspect-[3/1] lg:h-auto lg:max-h-[460px] overflow-hidden bg-dw-surface">
        <img
          src={bannerImage}
          alt={currentCategoryObj.name}
          fetchPriority="high"
          className={`w-full h-full object-cover ${heroPosition}`}
        />
        {/* Mobile: clean bottom fade so faces & necklines stay unobstructed */}
        <div className="sm:hidden absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
        {/* Tablet/Desktop: directional scrim strictly behind left/right copy */}
        <div
          className={`hidden sm:block absolute inset-0 ${
            heroAlign === 'right'
              ? 'bg-gradient-to-l from-black/70 via-black/30 to-transparent'
              : 'bg-gradient-to-r from-black/70 via-black/30 to-transparent'
          }`}
        />

        <div
          className={`absolute inset-0 site-container flex items-end pb-4 sm:pb-0 sm:items-center justify-start ${
            heroAlign === 'right' ? 'sm:justify-end' : 'sm:justify-start'
          }`}
        >
          <div className="max-w-[330px] sm:max-w-[440px] text-white space-y-1 sm:space-y-2.5 text-left">
            <h1 className="font-serif text-[24px] sm:text-[40px] lg:text-[48px] font-normal leading-[1.12] text-white drop-shadow-sm">
              {currentCategoryObj.name}
            </h1>
            <p className="text-[11.5px] sm:text-[14px] text-white/95 leading-snug sm:leading-relaxed max-w-[380px] drop-shadow-sm">
              {currentCategoryObj.description || currentCategoryObj.tagline}
            </p>
          </div>
        </div>
      </section>

      {/* 2. COLLECTION INFORMATION HEADER (Clean White Strip: Breadcrumbs + Title Left, Count Right) */}
      <div className="bg-white border-b border-dw-border">
        <div className="site-container py-5 sm:py-6 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[12px] text-dw-muted mb-1.5">
              <Link to="/" className="hover:text-dw-dark transition-colors">
                Home
              </Link>
              <ChevronRight size={12} />
              <Link to="/shop" className="hover:text-dw-dark transition-colors">
                Collections
              </Link>
              {currentCategoryObj.id !== 'all' && (
                <>
                  <ChevronRight size={12} />
                  <span className="text-dw-dark font-medium">{currentCategoryObj.name}</span>
                </>
              )}
            </nav>
            <h2 className="font-serif text-[22px] sm:text-[26px] font-normal text-dw-dark leading-tight">
              {currentCategoryObj.name}
            </h2>
          </div>

          <p className="text-[12px] sm:text-[13px] font-medium text-dw-muted tracking-wide sm:text-right">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'Creation' : 'Creations'}
          </p>
        </div>
      </div>

      <div className="site-container pt-4 sm:pt-6">
        {/* Mobile Quick Category Switcher */}
        <div className="md:hidden flex items-center gap-2 overflow-x-auto no-scrollbar -mx-[15px] px-[15px] pb-4">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategorySelect(cat.id)}
                className={`px-3.5 py-1.5 text-[12px] font-medium rounded-btn border whitespace-nowrap flex-shrink-0 min-h-[36px] transition-colors ${
                  active
                    ? 'bg-dw-dark text-white border-dw-dark'
                    : 'bg-white text-dw-dark border-dw-border hover:border-dw-dark'
                }`}
              >
                {cat.shortName || cat.name}
              </button>
            );
          })}
        </div>

        {/* 3. TOOLBAR: Filter Button Left | Column Switcher Center | Sort Select Right */}
        <div className="flex items-center justify-between gap-2 sm:gap-3 pb-4 sm:pb-5 mb-5 sm:mb-6">
          {/* Left: Filter Drawer / Sidebar Toggle */}
          <button
            type="button"
            onClick={() => {
              if (window.innerWidth < 1024) {
                setIsMobileDrawerOpen(true);
              } else {
                setIsDesktopSidebarOpen((prev) => !prev);
              }
            }}
            className="h-[42px] px-3 sm:px-4 border border-dw-border rounded-btn bg-white text-dw-dark hover:border-dw-dark inline-flex items-center gap-1.5 sm:gap-2 text-[11.5px] sm:text-[12px] font-semibold uppercase tracking-[0.06em] transition-colors"
          >
            <SlidersHorizontal size={14} />
            <span>Filter</span>
            {activeFilterCount > 0 && (
              <span className="ml-0.5 text-[11px] font-medium text-dw-muted">
                ({activeFilterCount})
              </span>
            )}
          </button>

          {/* Center: Column View Switcher */}
          <div className="flex items-center gap-1.5 sm:gap-2" role="group" aria-label="Grid layout">
            <button
              type="button"
              onClick={() => setGridColumns(1)}
              aria-label="List view"
              aria-pressed={gridColumns === 1}
              className={`p-1.5 rounded-[3px] transition-colors ${
                gridColumns === 1 ? 'text-dw-dark' : 'text-dw-muted-light hover:text-dw-dark'
              }`}
            >
              <List size={18} />
            </button>
            <button
              type="button"
              onClick={() => setGridColumns(2)}
              aria-label="2 columns view"
              aria-pressed={gridColumns === 2}
              className={`p-1.5 rounded-[3px] transition-colors ${
                gridColumns === 2 ? 'text-dw-dark' : 'text-dw-muted-light hover:text-dw-dark'
              }`}
            >
              <Grid2X2 size={17} />
            </button>
            <button
              type="button"
              onClick={() => setGridColumns(3)}
              aria-label="3 columns view"
              aria-pressed={gridColumns === 3}
              className={`hidden md:inline-flex p-1.5 rounded-[3px] transition-colors ${
                gridColumns === 3 ? 'text-dw-dark' : 'text-dw-muted-light hover:text-dw-dark'
              }`}
            >
              <Grid3X3 size={17} />
            </button>
            <button
              type="button"
              onClick={() => setGridColumns(4)}
              aria-label="4 columns view"
              aria-pressed={gridColumns === 4}
              className={`hidden lg:inline-flex p-1.5 rounded-[3px] transition-colors ${
                gridColumns === 4 ? 'text-dw-dark' : 'text-dw-muted-light hover:text-dw-dark'
              }`}
            >
              <LayoutGrid size={17} />
            </button>
          </div>

          {/* Right: Sort Select */}
          <div className="flex items-center">
            <label htmlFor="shop-sort-select" className="sr-only">
              Sort creations
            </label>
            <select
              id="shop-sort-select"
              value={sortBy}
              onChange={(e) => handleSortChange(e.target.value)}
              className="h-[42px] min-w-[130px] sm:min-w-[195px] bg-white border border-dw-border rounded-btn px-2.5 sm:px-3.5 py-0 text-[12.5px] sm:text-[13px] leading-[40px] text-dw-dark focus:outline-none focus:border-dw-dark cursor-pointer"
            >
              <option value="featured">Featured</option>
              <option value="best-selling">Best Selling</option>
              <option value="title-asc">Alphabetically, A-Z</option>
              <option value="title-desc">Alphabetically, Z-A</option>
              <option value="price-asc">Price, low to high</option>
              <option value="price-desc">Price, high to low</option>
              <option value="newest">Date, new to old</option>
            </select>
          </div>
        </div>

        {/* Active Filter Badges */}
        {isAnyFilterActive && (
          <div className="flex flex-wrap items-center gap-2 mb-6 text-xs">
            {selectedCategory !== 'all' && (
              <span className="inline-flex items-center gap-1.5 py-1 px-3 bg-dw-surface border border-dw-border rounded-full text-dw-dark">
                <span>{currentCategoryObj.name}</span>
                <button
                  type="button"
                  onClick={() => handleCategorySelect('all')}
                  aria-label="Remove category filter"
                  className="hover:text-dw-gold-deep"
                >
                  <X size={12} />
                </button>
              </span>
            )}
            {selectedSize !== 'all' && (
              <span className="inline-flex items-center gap-1.5 py-1 px-3 bg-dw-surface border border-dw-border rounded-full text-dw-dark">
                <span>Size: {selectedSize}</span>
                <button
                  type="button"
                  onClick={() => setSelectedSize('all')}
                  aria-label="Remove size filter"
                  className="hover:text-dw-gold-deep"
                >
                  <X size={12} />
                </button>
              </span>
            )}
            {onlyNew && (
              <span className="inline-flex items-center gap-1.5 py-1 px-3 bg-dw-surface border border-dw-border rounded-full text-dw-dark">
                <span>New Arrivals</span>
                <button
                  type="button"
                  onClick={() => setOnlyNew(false)}
                  aria-label="Remove new arrivals filter"
                  className="hover:text-dw-gold-deep"
                >
                  <X size={12} />
                </button>
              </span>
            )}
            {onlyFeatured && (
              <span className="inline-flex items-center gap-1.5 py-1 px-3 bg-dw-surface border border-dw-border rounded-full text-dw-dark">
                <span>Featured & Best Sellers</span>
                <button
                  type="button"
                  onClick={() => setOnlyFeatured(false)}
                  aria-label="Remove featured filter"
                  className="hover:text-dw-gold-deep"
                >
                  <X size={12} />
                </button>
              </span>
            )}
            {priceRange < 60000 && (
              <span className="inline-flex items-center gap-1.5 py-1 px-3 bg-dw-surface border border-dw-border rounded-full text-dw-dark">
                <span>Under ₹{priceRange.toLocaleString('en-IN')}</span>
                <button
                  type="button"
                  onClick={() => setPriceRange(60000)}
                  aria-label="Remove price filter"
                  className="hover:text-dw-gold-deep"
                >
                  <X size={12} />
                </button>
              </span>
            )}
            {searchQuery.trim() !== '' && (
              <span className="inline-flex items-center gap-1.5 py-1 px-3 bg-dw-surface border border-dw-border rounded-full text-dw-dark">
                <span>Search: "{searchQuery}"</span>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                  className="hover:text-dw-gold-deep"
                >
                  <X size={12} />
                </button>
              </span>
            )}
            <button
              type="button"
              onClick={handleResetFilters}
              className="text-xs font-medium text-dw-dark underline underline-offset-4 hover:text-dw-gold-deep ml-1"
            >
              Clear all
            </button>
          </div>
        )}

        {/* 4. MAIN SPLIT: 320px Sidebar + 30px Gap + Grid */}
        <div className="flex items-start gap-[30px]">
          <ProductFilters
            selectedCategory={selectedCategory}
            onSelectCategory={handleCategorySelect}
            selectedSize={selectedSize}
            onSelectSize={setSelectedSize}
            priceRange={priceRange}
            onPriceRangeChange={setPriceRange}
            onlyNew={onlyNew}
            onToggleOnlyNew={() => setOnlyNew((prev) => !prev)}
            onlyFeatured={onlyFeatured}
            onToggleOnlyFeatured={() => setOnlyFeatured((prev) => !prev)}
            isDesktopSidebarOpen={isDesktopSidebarOpen}
            isMobileDrawerOpen={isMobileDrawerOpen}
            onCloseMobileDrawer={() => setIsMobileDrawerOpen(false)}
            onResetFilters={handleResetFilters}
            totalResults={filteredProducts.length}
          />

          <div className="flex-1 min-w-0">
            <ProductGrid
              products={filteredProducts}
              onQuickView={(prod) => setQuickViewProduct(prod)}
              columns={gridColumns}
            />
          </div>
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
