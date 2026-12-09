import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { CATEGORIES } from '../data/categories';

const SearchOverlay = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 50);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const matchingProducts = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return PRODUCTS.slice(0, 4);
    }
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(trimmed) ||
        p.categoryName.toLowerCase().includes(trimmed) ||
        p.description.toLowerCase().includes(trimmed) ||
        p.fabric.toLowerCase().includes(trimmed)
    ).slice(0, 4);
  }, [query]);

  if (!isOpen) return null;

  const quickLinks = CATEGORIES.filter((c) => c.id !== 'all');

  const handleSubmit = (e) => {
    e.preventDefault();
    const q = query.trim();
    onClose();
    if (q) {
      navigate(`/search?q=${encodeURIComponent(q)}`);
    } else {
      navigate('/search');
    }
    setQuery('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label="Search our atelier"
    >
      {/* Dimmed backdrop */}
      <div
        className="fixed inset-0 bg-black/50 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Full-width top search panel matching Maybell Search Drawer */}
      <div className="relative z-10 w-full bg-white border-b border-dw-border shadow-elevated max-h-[88dvh] overflow-y-auto overscroll-contain">
        <div className="site-container py-7 sm:py-10 relative">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-5 right-4 sm:right-8 lg:right-[50px] p-2 text-dw-dark hover:text-dw-gold-deep transition-colors"
            aria-label="Close search"
          >
            <X size={22} />
          </button>

          {/* Centered Title & Input */}
          <div className="max-w-2xl mx-auto text-center space-y-5">
            <h2 className="font-serif text-2xl sm:text-[28px] font-normal text-dw-dark">
              Search our atelier
            </h2>

            <search>
              <form onSubmit={handleSubmit} className="relative flex items-center">
                <Search
                  size={17}
                  className="absolute left-3.5 text-dw-muted pointer-events-none"
                  aria-hidden="true"
                />
                <label htmlFor="overlay-search-input" className="sr-only">
                  Search garments, fabrics, or collections
                </label>
                <input
                  ref={inputRef}
                  id="overlay-search-input"
                  type="search"
                  name="q"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search bridal lehengas, aari blouses, saree frocks, kurthi sets..."
                  className="w-full h-[46px] bg-white border border-[#D4D4D4] rounded-input pl-11 pr-24 text-sm text-dw-dark placeholder:text-dw-muted focus:outline-none focus:border-dw-dark"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 h-[34px] px-4 bg-dw-dark text-white text-xs font-semibold uppercase tracking-[0.06em] rounded-btn hover:bg-dw-charcoal transition-colors"
                >
                  Search
                </button>
              </form>
            </search>
          </div>

          {/* 2-Column Content: Quick Links Left + Inspiration/Results Right */}
          <div className="mt-8 pt-6 border-t border-dw-border grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Quick Links */}
            <div className="lg:col-span-3 space-y-3">
              <p className="font-serif text-base font-medium text-dw-dark">
                Quick links
              </p>
              <ul className="space-y-2 text-[13px] tracking-[0.04em]">
                <li>
                  <Link
                    to="/shop?sort=newest"
                    onClick={onClose}
                    className="font-semibold text-dw-gold-deep hover:text-dw-dark transition-colors uppercase"
                  >
                    New Arrivals
                  </Link>
                </li>
                {quickLinks.map((cat) => (
                  <li key={cat.id}>
                    <Link
                      to={`/shop?category=${cat.id}`}
                      onClick={onClose}
                      className="text-dw-dark/85 hover:text-dw-dark hover:underline uppercase text-xs font-medium transition-colors"
                    >
                      {cat.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    to="/lookbook"
                    onClick={onClose}
                    className="text-dw-dark/85 hover:text-dw-dark hover:underline uppercase text-xs font-medium transition-colors"
                  >
                    Editorial Lookbook
                  </Link>
                </li>
              </ul>
            </div>

            {/* Product Results / Inspiration */}
            <div className="lg:col-span-9 space-y-4">
              <div className="flex items-center justify-between">
                <p className="font-serif text-base font-medium text-dw-dark">
                  {query.trim() ? 'Matching Creations' : 'Need some inspiration?'}
                </p>
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-dw-dark hover:text-dw-gold-deep underline underline-offset-4 transition-colors"
                >
                  <span>{query.trim() ? 'View all results' : 'Browse full catalogue'}</span>
                  <ArrowRight size={13} />
                </button>
              </div>

              {matchingProducts.length === 0 ? (
                <p className="text-sm text-dw-muted py-6">
                  No garments matched "{query}". Try searching for "Aari", "Blouse", "Lehenga", "Saree", or "Kurthi".
                </p>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5">
                  {matchingProducts.map((product) => (
                    <Link
                      key={product.id}
                      to={`/product/${product.id}`}
                      onClick={onClose}
                      className="group block"
                    >
                      <div className="aspect-[2/3] rounded-media overflow-hidden bg-dw-surface mb-2.5">
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <p className="text-[13px] text-dw-dark font-normal truncate group-hover:underline">
                        {product.name}
                      </p>
                      <p className="text-[13px] font-semibold text-dw-dark mt-0.5">
                        ₹{product.price.toLocaleString('en-IN')}
                      </p>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchOverlay;
