import React from 'react';
import { NavLink } from 'react-router-dom';
import { X, Phone, MessageSquare, MapPin, Instagram, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';

const MobileDrawer = ({ isOpen, onClose, navLinks }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden overflow-hidden">
      {/* Backdrop overlay */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity duration-300"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-out drawer */}
      <div className="fixed inset-y-0 left-0 max-w-xs w-full bg-dw-ivory shadow-drawer flex flex-col justify-between z-10 transition-transform duration-300 overflow-y-auto">
        <div>
          {/* Header with original logo and close icon */}
          <div className="flex items-center justify-between p-5 border-b border-dw-border">
            <div className="flex items-center gap-3">
              <img
                src="/assets/dwings-logo.jpg"
                alt="D-wings Logo"
                className="h-10 w-auto object-contain rounded-sm"
              />
              <div>
                <p className="font-serif font-semibold text-lg leading-tight text-dw-dark">
                  D-wings
                </p>
                <p className="text-[8px] uppercase tracking-luxury text-dw-muted">
                  Designer / Makeover Studio
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-dw-dark hover:text-dw-gold focus:outline-none"
              aria-label="Close menu"
            >
              <X size={22} />
            </button>
          </div>

          {/* Navigation links */}
          <nav className="px-5 py-6 space-y-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center justify-between text-sm uppercase tracking-luxury py-2.5 border-b border-dw-border/40 font-medium ${
                    isActive ? 'text-dw-dark font-bold text-dw-gold' : 'text-dw-muted hover:text-dw-dark'
                  }`
                }
              >
                <span>{link.name}</span>
                <ArrowRight size={14} className="opacity-40" />
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Bottom Verified Contact Actions */}
        <div className="p-5 border-t border-dw-border bg-dw-blush/40 space-y-3">
          <p className="text-[10px] uppercase tracking-luxury text-dw-muted font-semibold">
            Sungam Studio Concierge
          </p>

          <div className="grid grid-cols-2 gap-2">
            <a
              href={BUSINESS_INFO.phoneDialUrl}
              className="flex flex-col items-center justify-center py-2 px-2 bg-dw-dark text-white text-[11px] tracking-wider uppercase font-medium hover:bg-stone-800 transition-colors text-center"
            >
              <div className="flex items-center gap-1">
                <Phone size={12} className="text-dw-gold" />
                <span>Call Now</span>
              </div>
              <span className="text-[9px] text-dw-nude font-mono">{BUSINESS_INFO.phone}</span>
            </a>
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center py-2 px-2 bg-[#25D366] text-white text-[11px] tracking-wider uppercase font-medium hover:opacity-90 transition-opacity text-center"
            >
              <div className="flex items-center gap-1">
                <MessageSquare size={12} />
                <span>WhatsApp</span>
              </div>
              <span className="text-[9px] text-emerald-100 font-mono">{BUSINESS_INFO.whatsappNumber}</span>
            </a>
          </div>

          <a
            href={BUSINESS_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 py-2.5 px-3 text-[11px] text-dw-dark border border-dw-border bg-white hover:border-dw-gold transition-colors font-medium text-center"
          >
            <MapPin size={13} className="text-dw-gold flex-shrink-0" />
            <span className="truncate">Directions: Ratha Krishna Complex, Sungam</span>
          </a>

          <a
            href={BUSINESS_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 py-2 text-xs text-stone-700 hover:text-dw-gold transition-colors"
          >
            <Instagram size={14} />
            <span className="font-medium">{BUSINESS_INFO.instagramHandle}</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default MobileDrawer;
