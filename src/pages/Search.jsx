import React, { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search as SearchIcon, X, List, Grid2X2, Grid3X3, LayoutGrid } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { CATEGORIES } from '../data/categories';
import ProductGrid from '../components/ProductGrid';
import QuickViewModal from '../components/QuickViewModal';
import SizeGuideModal from '../components/SizeGuideModal';

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || searchParams.get('search') || '';

  const [inputValue, setInputValue] = useState(initialQuery);
  const [sortBy, setSortBy] = useState('relevance');
  const [gridColumns, setGridColumns] = useState(4);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

  const activeQuery = (searchParams.get('q') || searchParams.get('search') || '').trim();

  useEffect(() => {
    setInputValue(activeQuery);
  }, [activeQuery]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const q = inputValue.trim();
    if (q) {
      setSearchParams({ q });
    } else {
      setSearchParams({});
    }
  };

  const results = useMemo(() => {
    const q = activeQuery.toLowerCase();
    const matched = !q
      ? PRODUCTS
      : PRODUCTS.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.categoryName.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            (p.fabric && p.fabric.toLowerCase().includes(q)) ||
            (p.craftsmanship && p.craftsmanship.toLowerCase().includes(q))
        );

    return [...matched].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [activeQuery, sortBy]);

  return (
    <div className="bg-white pb-16">
      <div className="site-container pt-10 sm:pt-14">
        {/* Centered Serif Heading matching Maybell step_28_shot_4 */}
        <div className="text-center max-w-2xl mx-auto space-y-5 mb-10">
          <h1 className="font-serif text-[26px] sm:text-[34px] font-normal text-dw-dark leading-tight">
            {activeQuery
              ? `${results.length} Search ${results.length === 1 ? 'Result' : 'Results'} for: “${activeQuery}”`
              : 'Search Our Atelier'}
          </h1>

          <search>
            <form onSubmit={handleSubmit} className="relative flex items-center max-w-xl mx-auto">
              <SearchIcon
                size={16}
                className="absolute left-3.5 text-dw-muted pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="page-search-input" className="sr-only">
                Search D-wings creations
              </label>
              <input
                id="page-search-input"
                type="search"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Search bridal lehengas, aari blouses, saree frocks, kurthis..."
                className="w-full h-[46px] bg-white border border-[#D4D4D4] rounded-input pl-10 pr-28 text-sm text-dw-dark placeholder:text-dw-muted focus:outline-none focus:border-dw-dark"
              />
              {inputValue && (
                <button
                  type="button"
                  onClick={() => {
                    setInputValue('');
                    setSearchParams({});
                  }}
                  className="absolute right-24 p-1.5 text-dw-muted hover:text-dw-dark"
                  aria-label="Clear search"
                >
                  <X size={15} />
                </button>
              )}
              <button
                type="submit"
                className="absolute right-1.5 h-[34px] px-4 bg-dw-dark text-white text-xs font-semibold uppercase tracking-[0.06em] rounded-btn hover:bg-dw-charcoal transition-colors"
              >
                Search
              </button>
            </form>
          </search>
        </div>

        {/* Toolbar */}
        <div className="flex items-center justify-between gap-3 pb-6 border-b border-dw-border mb-8">
          <Link
            to="/shop"
            className="h-[42px] px-4 border border-dw-border rounded-btn bg-white text-dw-dark hover:border-dw-dark inline-flex items-center text-[12px] font-semibold uppercase tracking-[0.06em] transition-colors"
          >
            All Collections
          </Link>

          <div className="flex items-center gap-2" role="group" aria-label="Grid layout">
            <button
              type="button"
              onClick={() => setGridColumns(1)}
              aria-label="List view"
              className={`p-1.5 ${gridColumns === 1 ? 'text-dw-dark' : 'text-dw-muted-light'}`}
            >
              <List size={18} />
            </button>
            <button
              type="button"
              onClick={() => setGridColumns(2)}
              aria-label="2 columns"
              className={`p-1.5 ${gridColumns === 2 ? 'text-dw-dark' : 'text-dw-muted-light'}`}
            >
              <Grid2X2 size={17} />
            </button>
            <button
              type="button"
              onClick={() => setGridColumns(3)}
              aria-label="3 columns"
              className={`hidden md:inline-flex p-1.5 ${gridColumns === 3 ? 'text-dw-dark' : 'text-dw-muted-light'}`}
            >
              <Grid3X3 size={17} />
            </button>
            <button
              type="button"
              onClick={() => setGridColumns(4)}
              aria-label="4 columns"
              className={`hidden lg:inline-flex p-1.5 ${gridColumns === 4 ? 'text-dw-dark' : 'text-dw-muted-light'}`}
            >
              <LayoutGrid size={17} />
            </button>
          </div>

          <div>
            <label htmlFor="search-sort" className="sr-only">
              Sort results
            </label>
            <select
              id="search-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="h-[42px] min-w-[140px] sm:min-w-[180px] bg-white border border-dw-border rounded-btn px-3 text-[13px] text-dw-dark focus:outline-none focus:border-dw-dark"
            >
              <option value="relevance">Relevance</option>
              <option value="newest">New Arrivals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Results or Empty State */}
        {results.length === 0 ? (
          <div className="text-center py-14 px-4 bg-dw-surface border border-dw-border rounded-media space-y-5">
            <div className="space-y-2">
              <p className="font-serif text-2xl text-dw-dark">
                No creations matched “{activeQuery}”
              </p>
              <p className="text-[13px] text-dw-muted max-w-md mx-auto">
                Try searching by silhouette or embroidery craft — or explore one of our studio collections below.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                <Link
                  key={cat.id}
                  to={`/shop?category=${cat.id}`}
                  className="px-4 py-2 bg-white border border-dw-border rounded-btn text-xs font-medium text-dw-dark hover:border-dw-dark transition-colors"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
        ) : (
          <ProductGrid
            products={results}
            onQuickView={(prod) => setQuickViewProduct(prod)}
            columns={gridColumns}
          />
        )}
      </div>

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

export default Search;
