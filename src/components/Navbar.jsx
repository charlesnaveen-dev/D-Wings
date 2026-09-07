import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart, Search, Menu, X, Phone, MessageSquare, MapPin } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { BUSINESS_INFO } from '../data/businessInfo';
import MobileDrawer from './MobileDrawer';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const { totalCount, openCart } = useCart();
  const { wishlistCount } = useWishlist();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close search and mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsSearchOpen(false);
  }, [location.pathname]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
      setSearchQuery('');
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'About', path: '/about' },
    { name: 'Lookbook', path: '/lookbook' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      {/* Top verified alert bar (Desktop/Tablet only) */}
      <div className="hidden md:block bg-dw-dark text-dw-nude text-xs tracking-luxury uppercase py-2 px-4 text-center transition-all duration-300">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <a
            href={BUSINESS_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-1 text-[11px] hover:text-white transition-colors"
          >
            <MapPin size={12} className="text-dw-gold" />
            <span>{BUSINESS_INFO.locationShort}</span>
          </a>
          <span className="mx-auto font-medium text-[11px] sm:text-xs">
            {BUSINESS_INFO.bioHighlights[0]} • Sungam Atelier
          </span>
          <span className="hidden md:inline-flex items-center gap-3 text-[11px]">
            <a href={BUSINESS_INFO.phoneDialUrl} className="hover:text-white transition-colors flex items-center gap-1">
              <Phone size={11} className="text-dw-gold" /> Call: {BUSINESS_INFO.phone}
            </a>
            <span className="text-stone-600">|</span>
            <a href={BUSINESS_INFO.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-1">
              <MessageSquare size={11} className="text-dw-gold" /> WhatsApp
            </a>
          </span>
        </div>
      </div>

      {/* Main sticky navigation */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'glass-nav shadow-soft border-b border-dw-border/60 py-2'
            : 'bg-dw-ivory border-b border-dw-border-light py-3'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Mobile Menu Button */}
            <div className="flex items-center lg:hidden">
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(true)}
                className="p-2 -ml-2 text-dw-dark hover:text-dw-gold focus:outline-none"
                aria-label="Open navigation menu"
              >
                <Menu size={24} />
              </button>
              <button
                type="button"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="p-2 text-dw-dark hover:text-dw-gold focus:outline-none"
                aria-label="Open search"
              >
                <Search size={20} />
              </button>
            </div>

            {/* Brand Logo - Preserved Exactly in Proportions and Visual Identity */}
            <div className="flex-shrink-0 flex items-center justify-center lg:justify-start">
              <Link to="/" className="flex items-center gap-3 group">
                <img
                  src="/assets/dwings-logo.jpg"
                  alt="D-wings Designer / Makeover Studio Logo"
                  className="h-12 sm:h-14 w-auto object-contain rounded-sm transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <div className="hidden xl:flex flex-col text-left">
                  <span className="font-serif text-xl font-semibold tracking-wider text-dw-dark leading-none">
                    D-wings
                  </span>
                  <span className="text-[9px] tracking-luxury uppercase text-dw-muted font-medium mt-1">
                    Designer / Makeover Studio
                  </span>
                </div>
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    `text-xs uppercase tracking-luxury transition-colors duration-200 py-2 relative font-medium ${
                      isActive
                        ? 'text-dw-dark font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-dw-gold'
                        : 'text-dw-muted hover:text-dw-dark'
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>

            {/* Right Action Icons */}
            <div className="flex items-center space-x-3 sm:space-x-4">
              {/* Search Toggle (Desktop) */}
              <button
                type="button"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="hidden lg:flex items-center p-2 text-dw-dark hover:text-dw-gold transition-colors"
                aria-label="Search collection"
                title="Search collection"
              >
                <Search size={20} />
              </button>

              {/* Wishlist Link */}
              <Link
                to="/shop"
                className="p-2 text-dw-dark hover:text-dw-gold transition-colors relative"
                aria-label="Wishlist items"
                title="Wishlist"
              >
                <Heart size={20} />
                {wishlistCount > 0 && (
                  <span className="absolute top-1 right-1 bg-dw-gold text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Cart Button */}
              <button
                type="button"
                onClick={openCart}
                className="p-2 text-dw-dark hover:text-dw-gold transition-colors relative"
                aria-label="Shopping bag"
                title="Shopping Bag"
              >
                <ShoppingBag size={20} />
                {totalCount > 0 && (
                  <span className="absolute top-1 right-1 bg-dw-dark text-dw-nude text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                    {totalCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Expandable Search Input Bar */}
          {isSearchOpen && (
            <div className="py-3 px-2 border-t border-dw-border animate-fadeIn">
              <form onSubmit={handleSearchSubmit} className="relative max-w-xl mx-auto flex items-center">
                <input
                  type="text"
                  placeholder="Search bridal lehengas, aari blouses, kurthis, saree frocks..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                  className="w-full bg-white border border-dw-border rounded-none py-2.5 pl-4 pr-12 text-sm text-dw-dark placeholder-dw-muted focus:outline-none focus:border-dw-gold shadow-sm"
                />
                <button
                  type="submit"
                  className="absolute right-3 text-dw-dark hover:text-dw-gold p-1"
                  aria-label="Submit search"
                >
                  <Search size={18} />
                </button>
              </form>
            </div>
          )}
        </div>
      </header>

      {/* Mobile slide-out drawer */}
      <MobileDrawer
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        navLinks={navLinks}
      />
    </>
  );
};

export default Navbar;
