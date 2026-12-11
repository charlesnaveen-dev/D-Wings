import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { X, Plus, Minus, Heart, Search, Phone, MessageSquare, MapPin, Instagram } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { CATEGORIES } from '../data/categories';
import { useWishlist } from '../context/WishlistContext';

const MobileDrawer = ({ isOpen, onClose, onOpenSearch }) => {
  const [openSection, setOpenSection] = useState('bridal');
  const { wishlistCount } = useWishlist();

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const mainCategories = CATEGORIES.filter((c) => c.id !== 'all');

  const toggleSection = (key) => {
    setOpenSection((prev) => (prev === key ? null : key));
  };

  return (
    <div
      className="fixed inset-0 z-50 lg:hidden overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-out Panel matching Maybell clean white drawer */}
      <div className="fixed inset-y-0 left-0 w-[86vw] max-w-[340px] bg-white shadow-drawer z-10 flex flex-col overflow-y-auto overscroll-contain">
        {/* Top Close Row */}
        <div className="px-5 pt-4 pb-2 flex items-center justify-between">
          <Link to="/" onClick={onClose} className="flex items-center gap-2.5">
            <img
              src="/assets/dwings-logo.jpg"
              alt="D-wings Logo"
              className="w-9 h-9 object-cover rounded-[3px] border border-dw-border-warm"
            />
            <span className="font-serif text-lg font-medium text-dw-dark">D-wings</span>
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center text-dw-dark hover:text-dw-gold-deep"
            aria-label="Close navigation menu"
          >
            <X size={20} />
          </button>
        </div>

        {/* Nav List */}
        <nav aria-label="Mobile" className="px-5 pt-2 pb-4 divide-y divide-dw-border">
          <NavLink
            to="/shop?sort=newest"
            onClick={onClose}
            className="block py-3.5 text-[13px] font-bold uppercase tracking-[0.06em] text-dw-gold-deep"
          >
            New Arrivals
          </NavLink>

          {/* Expandable Collections */}
          <div>
            <button
              type="button"
              onClick={() => toggleSection('collections')}
              aria-expanded={openSection === 'collections'}
              className="w-full py-3.5 flex items-center justify-between text-[13px] font-medium uppercase tracking-[0.06em] text-dw-dark"
            >
              <span>Collections</span>
              {openSection === 'collections' ? <Minus size={16} /> : <Plus size={16} />}
            </button>
            {openSection === 'collections' && (
              <div className="pb-3 pl-3 space-y-2.5">
                <Link
                  to="/shop"
                  onClick={onClose}
                  className="block text-[13px] text-dw-dark font-medium py-0.5"
                >
                  All Collections
                </Link>
                {mainCategories.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/shop?category=${cat.id}`}
                    onClick={onClose}
                    className="block text-[13px] text-dw-muted hover:text-dw-dark py-0.5"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/shop?category=bridal-aari"
            onClick={onClose}
            className="block py-3.5 text-[13px] font-medium uppercase tracking-[0.06em] text-dw-dark"
          >
            Bridal & Aari
          </Link>

          <Link
            to="/shop?category=designer-blouses"
            onClick={onClose}
            className="block py-3.5 text-[13px] font-medium uppercase tracking-[0.06em] text-dw-dark"
          >
            Designer Blouses
          </Link>

          <Link
            to="/shop?category=saree-frocks"
            onClick={onClose}
            className="block py-3.5 text-[13px] font-medium uppercase tracking-[0.06em] text-dw-dark"
          >
            Saree Frocks
          </Link>

          <Link
            to="/shop?category=kurthi-sets"
            onClick={onClose}
            className="block py-3.5 text-[13px] font-medium uppercase tracking-[0.06em] text-dw-dark"
          >
            Kurthi Sets
          </Link>

          <Link
            to="/shop?category=fashion-shows"
            onClick={onClose}
            className="block py-3.5 text-[13px] font-medium uppercase tracking-[0.06em] text-dw-dark"
          >
            Runway &amp; Events
          </Link>

          <Link
            to="/lookbook"
            onClick={onClose}
            className="block py-3.5 text-[13px] font-medium uppercase tracking-[0.06em] text-dw-dark"
          >
            Lookbook
          </Link>

          <Link
            to="/about"
            onClick={onClose}
            className="block py-3.5 text-[13px] font-medium uppercase tracking-[0.06em] text-dw-dark"
          >
            Studio Story
          </Link>

          <Link
            to="/contact"
            onClick={onClose}
            className="block py-3.5 text-[13px] font-medium uppercase tracking-[0.06em] text-dw-dark"
          >
            Appointments
          </Link>
        </nav>

        {/* Action Pills: Wishlist & Search matching Maybell mobile drawer */}
        <div className="px-5 py-3 flex items-center gap-2.5">
          <Link
            to="/wishlist"
            onClick={onClose}
            className="flex-1 h-[42px] bg-dw-dark text-white rounded-btn text-[12.5px] font-medium flex items-center justify-center gap-2"
          >
            <Heart size={15} />
            <span>Wishlist{wishlistCount > 0 ? ` (${wishlistCount})` : ''}</span>
          </Link>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenSearch();
            }}
            className="flex-1 h-[42px] bg-dw-dark text-white rounded-btn text-[12.5px] font-medium flex items-center justify-center gap-2"
          >
            <Search size={15} />
            <span>Search</span>
          </button>
        </div>

        {/* Need help? Section (Strictly no email per client policy) */}
        <div className="px-5 py-5 mt-2 border-t border-dw-border space-y-3 text-[13px] text-dw-dark">
          <p className="font-medium underline underline-offset-4">Need help ?</p>
          <p className="text-xs leading-relaxed text-dw-muted">
            <strong className="text-dw-dark font-medium">Address:</strong> {BUSINESS_INFO.address}
          </p>
          <p className="text-xs">
            <strong className="font-medium">Phone:</strong>{' '}
            <a href={BUSINESS_INFO.phoneDialUrl} className="underline">
              {BUSINESS_INFO.phone}
            </a>
          </p>
          <div className="pt-2 flex items-center gap-2">
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-2.5 px-3 bg-[#25D366] text-white text-xs font-semibold rounded-btn flex items-center justify-center gap-1.5"
            >
              <MessageSquare size={13} />
              <span>WhatsApp</span>
            </a>
            <a
              href={BUSINESS_INFO.phoneDialUrl}
              className="flex-1 py-2.5 px-3 border border-dw-dark text-dw-dark text-xs font-semibold rounded-btn flex items-center justify-center gap-1.5"
            >
              <Phone size={13} />
              <span>Call</span>
            </a>
          </div>
          <div className="flex items-center justify-between pt-1 text-xs text-dw-muted">
            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-dw-dark"
            >
              <MapPin size={13} />
              <span>Directions</span>
            </a>
            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-dw-dark"
            >
              <Instagram size={13} />
              <span>{BUSINESS_INFO.instagramHandle}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileDrawer;
