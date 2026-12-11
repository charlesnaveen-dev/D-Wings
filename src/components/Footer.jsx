import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageSquare, MapPin, Instagram, ArrowUpRight, ChevronUp, Plus, Minus } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';

const FooterColumn = ({ title, links, isOpen, onToggle }) => {
  return (
    <div className="border-b border-dw-border md:border-b-0">
      {/* Mobile Accordion Header */}
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full min-h-[48px] py-3.5 flex items-center justify-between md:hidden text-left"
      >
        <span className="font-serif text-[14px] tracking-[0.08em] uppercase text-dw-dark font-medium">
          {title}
        </span>
        {isOpen ? <Minus size={16} /> : <Plus size={16} />}
      </button>

      {/* Desktop Column Title */}
      <h3 className="hidden md:block font-serif text-[14px] tracking-[0.08em] uppercase text-dw-dark font-medium mb-4">
        {title}
      </h3>

      {/* Links List */}
      <ul className={`${isOpen ? 'block pb-4' : 'hidden'} md:block space-y-2.5 text-[13px] text-dw-dark/85`}>
        {links.map((link) => (
          <li key={link.to + link.label}>
            <Link to={link.to} className="hover:text-dw-gold-deep hover:underline underline-offset-4 transition-colors">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

const Footer = () => {
  const [openCol, setOpenCol] = useState(null);

  const infoLinks = [
    { label: 'About Us', to: '/about' },
    { label: 'Editorial Lookbook', to: '/lookbook' },
    { label: 'Studio Concierge', to: '/contact' },
    { label: 'Appointments & Trials', to: '/contact' },
    { label: 'Saved Wishlist', to: '/wishlist' },
    { label: 'Shopping Bag', to: '/cart' },
  ];

  const shopLinks = [
    { label: 'All Collections', to: '/shop' },
    { label: 'New Arrivals', to: '/shop?sort=newest' },
    { label: 'Bridal & Aari Couture', to: '/shop?category=bridal-aari' },
    { label: 'Designer Blouses', to: '/shop?category=designer-blouses' },
    { label: 'Saree Frocks & Gowns', to: '/shop?category=saree-frocks' },
    { label: 'Kurthi Sets', to: '/shop?category=kurthi-sets' },
    { label: 'Fashion Shows & Events', to: '/shop?category=fashion-shows' },
  ];

  const policyLinks = [
    { label: 'FAQ & Size Guide', to: '/faq' },
    { label: 'Shipping Policy', to: '/shipping-policy' },
    { label: 'Return & Exchange Policy', to: '/return-exchange-policy' },
    { label: 'Privacy Policy', to: '/privacy-policy' },
    { label: 'Terms & Conditions', to: '/terms-and-conditions' },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white text-dw-dark border-t border-dw-border pt-9 sm:pt-14 pb-6 sm:pb-8">
      <div className="site-container">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 lg:gap-10 pb-8 sm:pb-10 border-b border-dw-border">
          {/* Col 1: Brand Lockup & Studio Contact (Strictly NO EMAIL per client instruction) */}
          <div className="md:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <img
                src="/assets/dwings-logo.jpg"
                alt="D-wings Logo"
                className="h-12 w-12 object-cover rounded-[3px] border border-dw-border-warm"
              />
              <div>
                <span className="font-serif text-2xl font-medium text-dw-dark block leading-none">
                  {BUSINESS_INFO.brandName}
                </span>
                <span className="text-[9px] uppercase tracking-[0.16em] text-dw-muted font-medium mt-1 block">
                  {BUSINESS_INFO.tagline}
                </span>
              </div>
            </Link>

            <div className="space-y-1.5 text-[13px] text-dw-dark/85 pt-1">
              <p>
                <strong className="font-semibold text-dw-dark">Phone:</strong>{' '}
                <a href={BUSINESS_INFO.phoneDialUrl} className="hover:underline">
                  {BUSINESS_INFO.phone}
                </a>
              </p>
              <p className="text-dw-muted text-[12.5px]">
                (Mon - Sat 10:00 AM - 8:00 PM IST)
              </p>
              <p className="text-[12.5px] text-dw-muted leading-relaxed pt-1 max-w-xs">
                {BUSINESS_INFO.address}
              </p>
            </div>

            <div className="pt-1">
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.06em] text-dw-dark underline underline-offset-4 hover:text-dw-gold-deep transition-colors"
              >
                <span>STUDIO LOCATION</span>
                <ArrowUpRight size={13} />
              </a>
            </div>

            {/* Circular Social / Concierge Icons matching Maybell */}
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="D-wings Instagram"
                className="w-9 h-9 rounded-full border border-dw-dark/30 flex items-center justify-center text-dw-dark hover:border-dw-dark hover:bg-dw-dark hover:text-white transition-colors"
              >
                <Instagram size={15} />
              </a>
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="w-9 h-9 rounded-full border border-dw-dark/30 flex items-center justify-center text-dw-dark hover:border-[#25D366] hover:bg-[#25D366] hover:text-white transition-colors"
              >
                <MessageSquare size={15} />
              </a>
              <a
                href={BUSINESS_INFO.phoneDialUrl}
                aria-label="Call D-wings Studio"
                className="w-9 h-9 rounded-full border border-dw-dark/30 flex items-center justify-center text-dw-dark hover:border-dw-dark hover:bg-dw-dark hover:text-white transition-colors"
              >
                <Phone size={15} />
              </a>
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Sungam Studio Directions"
                className="w-9 h-9 rounded-full border border-dw-dark/30 flex items-center justify-center text-dw-dark hover:border-dw-dark hover:bg-dw-dark hover:text-white transition-colors"
              >
                <MapPin size={15} />
              </a>
            </div>
          </div>

          {/* Col 2: INFO */}
          <div className="md:col-span-3">
            <FooterColumn
              title="INFO"
              links={infoLinks}
              isOpen={openCol === 'info'}
              onToggle={() => setOpenCol(openCol === 'info' ? null : 'info')}
            />
          </div>

          {/* Col 3: SHOP */}
          <div className="md:col-span-2">
            <FooterColumn
              title="SHOP"
              links={shopLinks}
              isOpen={openCol === 'shop'}
              onToggle={() => setOpenCol(openCol === 'shop' ? null : 'shop')}
            />
          </div>

          {/* Col 4: POLICIES */}
          <div className="md:col-span-3">
            <FooterColumn
              title="POLICIES"
              links={policyLinks}
              isOpen={openCol === 'policies'}
              onToggle={() => setOpenCol(openCol === 'policies' ? null : 'policies')}
            />
          </div>
        </div>

        {/* Bottom Copyright & Payment / Scroll-Top Row */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[12px] text-dw-muted">
          <p className="text-center md:text-left">
            © {new Date().getFullYear()} {BUSINESS_INFO.brandName} Fashion · Sungam, Coimbatore. All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 text-[10px] font-semibold tracking-wider uppercase text-dw-dark">
              <span className="px-2 py-1 border border-dw-border rounded-[2px] bg-dw-surface">UPI</span>
              <span className="px-2 py-1 border border-dw-border rounded-[2px] bg-dw-surface">VISA</span>
              <span className="px-2 py-1 border border-dw-border rounded-[2px] bg-dw-surface">RUPAY</span>
              <span className="px-2 py-1 border border-dw-border rounded-[2px] bg-dw-surface">STUDIO PAY</span>
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="w-9 h-9 border border-dw-border rounded-[3px] flex items-center justify-center text-dw-dark hover:border-dw-dark transition-colors bg-white"
            >
              <ChevronUp size={16} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
