import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ShoppingBag, Heart, Search, Menu, ChevronDown } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import AnnouncementBar from './AnnouncementBar';
import MobileDrawer from './MobileDrawer';
import SearchOverlay from './SearchOverlay';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);

  const { totalCount, openCart } = useCart();
  const { wishlistCount } = useWishlist();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsSearchOpen(false);
    setOpenDropdown(null);
  }, [location.pathname, location.search]);

  const bridalSubLinks = [
    { label: 'All Collections', to: '/shop' },
    { label: 'Bridal & Aari Couture', to: '/shop?category=bridal-aari' },
    { label: 'Designer Blouses', to: '/shop?category=designer-blouses' },
    { label: 'Saree Frocks & Gowns', to: '/shop?category=saree-frocks' },
    { label: 'Kurthi Sets', to: '/shop?category=kurthi-sets' },
    { label: 'Fashion Shows & Events', to: '/shop?category=fashion-shows' },
  ];

  const studioSubLinks = [
    { label: 'The Atelier Story', to: '/about' },
    { label: 'Editorial Lookbook', to: '/lookbook' },
    { label: 'Studio Appointments', to: '/contact' },
    { label: 'Size & Measurement Guide', to: '/faq' },
  ];

  return (
    <>
      <AnnouncementBar />

      {/* Main Sticky Header matching Maybell 140px desktop (80px + 60px) / 60px mobile */}
      <header
        className={`sticky top-0 z-40 w-full bg-white transition-shadow duration-200 ${
          isScrolled ? 'shadow-soft' : ''
        }`}
      >
        {/* Top Row: 60px mobile/tablet, 80px desktop */}
        <div className="site-container h-[60px] lg:h-[80px] grid grid-cols-3 items-center">
          {/* Left: Hamburger on mobile/tablet, empty spacer on desktop */}
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden min-w-[44px] min-h-[44px] -ml-2.5 flex items-center justify-center text-dw-dark hover:text-dw-gold-deep transition-colors"
              aria-label="Open navigation menu"
            >
              <Menu size={22} strokeWidth={1.75} />
            </button>
          </div>

          {/* Center: Brand Logo Lockup */}
          <div className="flex items-center justify-center">
            <Link
              to="/"
              className="inline-flex items-center gap-2 sm:gap-2.5 group whitespace-nowrap"
              aria-label="D-wings Fashion Home"
            >
              <img
                src="/assets/dwings-logo.jpg"
                alt="D-wings Designer / Makeover Studio"
                className="h-9 w-9 sm:h-10 sm:w-10 lg:h-[52px] lg:w-[52px] object-cover rounded-[3px] border border-dw-border-warm flex-shrink-0"
              />
              <div className="flex flex-col text-left">
                <span className="font-serif text-lg sm:text-xl lg:text-[26px] font-medium tracking-[0.04em] text-dw-dark leading-none whitespace-nowrap">
                  D-wings
                </span>
                <span className="hidden sm:block text-[8.5px] uppercase tracking-[0.18em] text-dw-muted font-medium mt-1 whitespace-nowrap">
                  Designer / Makeover Studio
                </span>
              </div>
            </Link>
          </div>

          {/* Right: Search, Wishlist (desktop), Bag */}
          <div className="flex items-center justify-end gap-0.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center text-dw-dark hover:text-dw-gold-deep transition-colors"
              aria-label="Search garments"
            >
              <Search size={19} strokeWidth={1.75} />
            </button>

            <Link
              to="/wishlist"
              className="hidden sm:inline-flex min-w-[44px] min-h-[44px] items-center justify-center text-dw-dark hover:text-dw-gold-deep transition-colors relative"
              aria-label={`Wishlist (${wishlistCount} saved)`}
            >
              <Heart size={19} strokeWidth={1.75} />
              {wishlistCount > 0 && (
                <span className="absolute top-1.5 right-1.5 min-w-[17px] h-[17px] px-1 rounded-full bg-dw-gold-deep text-white text-[10px] font-semibold flex items-center justify-center leading-none">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={openCart}
              className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center text-dw-dark hover:text-dw-gold-deep transition-colors relative"
              aria-label={`Shopping bag (${totalCount} items)`}
            >
              <ShoppingBag size={19} strokeWidth={1.75} />
              <span className="absolute top-1.5 right-1.5 min-w-[17px] h-[17px] px-1 rounded-full bg-dw-dark text-white text-[10px] font-semibold flex items-center justify-center leading-none">
                {totalCount}
              </span>
            </button>
          </div>
        </div>

        {/* Desktop Bottom Navigation Row: 60px subtle warm grey strip matching Maybell */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center justify-center h-[60px] bg-dw-surface border-y border-dw-border"
        >
          <ul className="flex items-center justify-center gap-7 xl:gap-8 text-[12.5px] font-medium uppercase tracking-[0.06em]">
            <li>
              <NavLink
                to="/shop?sort=newest"
                className={({ isActive }) =>
                  `py-4 transition-colors font-bold ${
                    isActive ? 'text-dw-dark underline underline-offset-4' : 'text-dw-gold-deep hover:text-dw-dark'
                  }`
                }
              >
                NEW
              </NavLink>
            </li>

            {/* Collections Dropdown */}
            <li
              className="relative"
              onMouseEnter={() => setOpenDropdown('collections')}
              onMouseLeave={() => setOpenDropdown(null)}
              onFocus={() => setOpenDropdown('collections')}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) {
                  setOpenDropdown(null);
                }
              }}
            >
              <div className="flex items-center">
                <Link
                  to="/shop"
                  className="py-4 inline-flex items-center gap-1 text-dw-dark hover:text-dw-gold-deep transition-colors"
                >
                  <span>COLLECTIONS</span>
                  <ChevronDown
                    size={13}
                    className={`transition-transform duration-150 ${
                      openDropdown === 'collections' ? 'rotate-180' : ''
                    }`}
                  />
                </Link>
              </div>

              {openDropdown === 'collections' && (
                <div className="absolute left-0 top-full w-[240px] bg-white border border-dw-border shadow-dropdown py-3 px-5 z-50">
                  <ul className="space-y-2.5 normal-case tracking-normal text-[13px]">
                    {bridalSubLinks.map((item) => (
                      <li key={item.to}>
                        <Link
                          to={item.to}
                          onClick={() => setOpenDropdown(null)}
                          className="block text-dw-dark hover:text-dw-gold-deep transition-colors py-0.5"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>

            <li>
              <NavLink
                to="/shop?category=bridal-aari"
                className="py-4 text-dw-dark hover:text-dw-gold-deep transition-colors"
              >
                BRIDAL & AARI
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/shop?category=designer-blouses"
                className="py-4 text-dw-dark hover:text-dw-gold-deep transition-colors"
              >
                DESIGNER BLOUSES
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/shop?category=saree-frocks"
                className="py-4 text-dw-dark hover:text-dw-gold-deep transition-colors"
              >
                SAREE FROCKS
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/shop?category=kurthi-sets"
                className="py-4 text-dw-dark hover:text-dw-gold-deep transition-colors"
              >
                KURTHI SETS
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/shop?category=fashion-shows"
                className="py-4 text-dw-dark hover:text-dw-gold-deep transition-colors"
              >
                RUNWAY
              </NavLink>
            </li>

            {/* Studio Dropdown */}
            <li
              className="relative"
              onMouseEnter={() => setOpenDropdown('studio')}
              onMouseLeave={() => setOpenDropdown(null)}
              onFocus={() => setOpenDropdown('studio')}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) {
                  setOpenDropdown(null);
                }
              }}
            >
              <Link
                to="/about"
                className="py-4 inline-flex items-center gap-1 text-dw-dark hover:text-dw-gold-deep transition-colors"
              >
                <span>ATELIER</span>
                <ChevronDown
                  size={13}
                  className={`transition-transform duration-150 ${
                    openDropdown === 'studio' ? 'rotate-180' : ''
                  }`}
                />
              </Link>

              {openDropdown === 'studio' && (
                <div className="absolute right-0 top-full w-[220px] bg-white border border-dw-border shadow-dropdown py-3 px-5 z-50">
                  <ul className="space-y-2.5 normal-case tracking-normal text-[13px]">
                    {studioSubLinks.map((item) => (
                      <li key={item.to}>
                        <Link
                          to={item.to}
                          onClick={() => setOpenDropdown(null)}
                          className="block text-dw-dark hover:text-dw-gold-deep transition-colors py-0.5"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          </ul>
        </nav>
      </header>

      {/* Mobile Navigation Drawer */}
      <MobileDrawer
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      {/* Top Search Overlay */}
      <SearchOverlay
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />
    </>
  );
};

export default Navbar;
