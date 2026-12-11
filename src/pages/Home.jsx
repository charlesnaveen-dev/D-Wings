import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Scissors,
  Award,
  MapPin,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Phone,
  MessageSquare,
  Instagram,
  Sparkles,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { CATEGORIES, OCCASIONS, getCategoryItemCount } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { LOOKBOOK_ITEMS } from '../data/lookbook';
import CategoryStoryBar from '../components/CategoryStoryBar';
import ProductGrid from '../components/ProductGrid';
import QuickViewModal from '../components/QuickViewModal';
import SizeGuideModal from '../components/SizeGuideModal';

const Home = () => {
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('all');
  const socialStripRef = useRef(null);

  const mainCategories = CATEGORIES.filter((c) => c.id !== 'all');

  const showcasedProducts =
    activeTab === 'all'
      ? PRODUCTS.slice(0, 8)
      : PRODUCTS.filter((p) => p.category === activeTab).slice(0, 8);

  const trustPillars = [
    {
      icon: Scissors,
      title: 'Bespoke Tailoring & Perfect Fit',
    },
    {
      icon: Award,
      title: 'Handcrafted Aari & Zardozi',
    },
    {
      icon: MapPin,
      title: 'In-Studio Trials in Sungam',
    },
    {
      icon: ShieldCheck,
      title: 'Insured Pan-India Delivery',
    },
  ];

  const scrollSocialStrip = (direction) => {
    if (!socialStripRef.current) return;
    const offset = direction === 'left' ? -320 : 320;
    socialStripRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  return (
    <div className="bg-white">
      {/* 1. CIRCLE CATEGORY BAR (Matches Maybell Circle Menu directly under Header) */}
      <CategoryStoryBar />

      {/* 2. FULL-BLEED CAMPAIGN HERO BANNER */}
      <section className="relative w-full h-[520px] sm:h-[620px] lg:h-[700px] overflow-hidden bg-dw-dark">
        <img
          src="https://images.unsplash.com/photo-1743015496838-0b4a7fd671d2?ixid=NHwxMjA3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=2000&q=85"
          alt="D-wings Ethnic Couture Outdoor Lifestyle Campaign"
          fetchPriority="high"
          className="w-full h-full object-cover object-[28%_22%] md:object-[50%_22%]"
        />

        {/* Directional Contrast Scrim: keeps portrait subject crisp while making right/bottom typography sharp */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent md:bg-gradient-to-r md:from-black/15 md:via-black/45 md:to-black/80" />

        <div className="absolute inset-0 site-container flex flex-col justify-end md:justify-center items-center md:items-end pb-10 md:pb-0">
          <div className="w-full max-w-[460px] lg:max-w-[520px] text-center text-white space-y-3 sm:space-y-4">
            <p className="text-[11px] sm:text-[12px] uppercase tracking-[0.22em] text-dw-nude font-medium">
              {BUSINESS_INFO.tagline}
            </p>

            <h1 className="font-serif font-normal text-[30px] sm:text-[42px] lg:text-[52px] leading-[1.15] tracking-[0.02em] text-white">
              THE POETRY OF{' '}
              <span className="font-editorial italic font-normal text-dw-nude block sm:inline">
                Couture
              </span>
              <span className="block text-[18px] sm:text-[22px] lg:text-[25px] font-light text-white/90 mt-1">
                &amp; bespoke craftsmanship
              </span>
            </h1>

            {/* Ornamental divider echoing Maybell hero */}
            <div className="flex items-center justify-center py-1" aria-hidden="true">
              <Sparkles size={16} className="text-dw-gold-light" />
            </div>

            <p className="text-[10px] sm:text-[12px] uppercase tracking-[0.12em] sm:tracking-[0.2em] text-white/90 font-medium">
              Bridal · Aari Blouses · Saree Frocks · Sungam
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/shop"
                className="py-1.5 text-[12.5px] sm:text-[14px] uppercase tracking-[0.14em] font-medium text-white underline underline-offset-8 decoration-white/80 hover:text-dw-nude hover:decoration-dw-nude transition-colors"
              >
                SHOP NOW
              </Link>
              <span className="text-white/40" aria-hidden="true">|</span>
              <Link
                to="/contact"
                className="py-1.5 text-[12.5px] sm:text-[14px] uppercase tracking-[0.14em] font-medium text-dw-nude hover:text-white transition-colors"
              >
                BOOK STUDIO TRIAL
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SHOP BY CATEGORIES (Mobile horizontal snap carousel; Desktop 5-col 2:3 Portrait Cards) */}
      <section className="py-8 sm:py-12">
        <div className="site-container">
          <h2 className="font-serif text-[20px] sm:text-[26px] lg:text-[30px] font-normal uppercase tracking-[0.08em] text-dw-dark text-center mb-5 sm:mb-8">
            SHOP BY CATEGORIES
          </h2>

          <div className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-3 -mx-[15px] px-[15px] scroll-pl-[15px] md:mx-0 md:px-0 md:grid md:grid-cols-3 lg:grid-cols-5 md:gap-4">
            {mainCategories.map((cat, idx) => {
              const count = getCategoryItemCount(cat.id);
              const archClass = `category-arch-${(idx % 5) + 1}`;
              return (
                <Link
                  key={cat.id}
                  to={`/shop?category=${cat.id}`}
                  className="group flex flex-col text-center w-[42vw] min-w-[148px] max-w-[184px] flex-shrink-0 snap-start md:w-auto md:min-w-0 md:max-w-none"
                >
                  <div
                    className={`aspect-[2/3] w-full overflow-hidden bg-dw-surface ${archClass} transition-transform duration-500`}
                  >
                    <img
                      src={cat.image}
                      alt={cat.name}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-3 text-[12px] sm:text-[13px] font-semibold uppercase tracking-[0.06em] text-dw-dark group-hover:text-dw-gold-deep transition-colors">
                    {cat.shortName || cat.name}
                  </h3>
                  <p className="text-[11px] text-dw-muted mt-0.5">
                    {count} {count === 1 ? 'item' : 'items'}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. ~SHOP BY OCCASION~ (Matches Maybell 2x2 Square Rounded Editorial Grids) */}
      <section className="py-4 sm:py-6">
        <div className="px-[15px] sm:px-3">
          <h2 className="font-serif text-[20px] sm:text-[26px] lg:text-[30px] font-normal uppercase tracking-[0.08em] text-dw-dark text-center mb-5 sm:mb-8">
            ~SHOP BY OCCASION~
          </h2>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
            {OCCASIONS.map((occ) => (
              <Link
                key={occ.id}
                to={`/shop?category=${occ.category}`}
                className="group relative aspect-square overflow-hidden rounded-media bg-dw-dark block"
              >
                <img
                  src={occ.image}
                  alt={occ.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-3 sm:p-7 lg:p-9 text-white">
                  <p className="text-[9.5px] sm:text-[11px] uppercase tracking-[0.1em] sm:tracking-[0.12em] text-dw-nude font-medium line-clamp-1">
                    {occ.subtitle}
                  </p>
                  <h3 className="font-serif text-[16px] sm:text-[28px] lg:text-[34px] font-normal text-white leading-tight mt-0.5">
                    {occ.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CURATED STUDIO PIECES (4-Column Maybell Product Grid) */}
      <section className="py-9 sm:py-16">
        <div className="site-container">
          <div className="text-center space-y-4 mb-6 sm:mb-10">
            <h2 className="font-serif text-[20px] sm:text-[26px] lg:text-[30px] font-normal uppercase tracking-[0.08em] text-dw-dark">
              CURATED STUDIO PIECES
            </h2>

            {/* Minimal Category Filter Tabs (Horizontally scrollable on mobile) */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar -mx-[15px] px-[15px] pb-1 md:mx-0 md:px-0 md:flex-wrap md:justify-center">
              {[
                { id: 'all', label: 'All Creations' },
                { id: 'bridal-aari', label: 'Bridal & Aari' },
                { id: 'designer-blouses', label: 'Designer Blouses' },
                { id: 'saree-frocks', label: 'Saree Frocks' },
                { id: 'kurthi-sets', label: 'Kurthi Sets' },
                { id: 'fashion-shows', label: 'Runway & Events' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 text-[12px] font-medium rounded-btn border transition-colors whitespace-nowrap flex-shrink-0 min-h-[38px] ${
                    activeTab === tab.id
                      ? 'bg-dw-dark text-white border-dw-dark'
                      : 'bg-white text-dw-dark border-dw-border hover:border-dw-dark'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <ProductGrid
            products={showcasedProducts}
            onQuickView={(prod) => setQuickViewProduct(prod)}
            columns={4}
          />

          <div className="text-center mt-10">
            <Link to="/shop" className="btn-dw-outline px-9">
              View All Creations
            </Link>
          </div>
        </div>
      </section>

      {/* 6. WHY D-WINGS ? (4-Col Bordered Trust Icon Box matching Maybell Why Maybell ?) */}
      <section className="py-7 sm:py-12 bg-white">
        <div className="site-container">
          <h2 className="font-serif text-[20px] sm:text-[26px] lg:text-[28px] font-normal text-dw-dark text-center mb-5 sm:mb-9">
            Why D-Wings ?
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {trustPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="bg-white border border-dw-border rounded-box py-5 sm:py-9 px-3 sm:px-6 text-center flex flex-col items-center justify-center gap-2.5 sm:gap-3.5"
                >
                  <Icon size={24} strokeWidth={1.35} className="text-dw-dark sm:w-[26px] sm:h-[26px]" aria-hidden="true" />
                  <p className="font-serif text-[13px] sm:text-[16px] font-normal text-dw-dark leading-snug max-w-[200px]">
                    {pillar.title}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. @dwingsfashion LOOKBOOK / STUDIO CHRONICLES STRIP (Matches Maybell @maybell_india 6-tile row) */}
      <section className="py-8 sm:py-14 bg-white">
        <div className="site-container">
          <div className="text-center mb-5 sm:mb-9 space-y-1.5">
            <h2 className="font-serif text-[24px] sm:text-[34px] font-normal text-dw-dark">
              {BUSINESS_INFO.instagramHandle}
            </h2>
            <p className="text-[12px] sm:text-[12.5px] text-dw-muted max-w-md mx-auto">
              From our Sungam, Coimbatore tailoring studio to bridal stages and fashion runways
            </p>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => scrollSocialStrip('left')}
              aria-label="Scroll studio gallery left"
              className="hidden sm:flex absolute left-2 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/95 border border-dw-border shadow-soft items-center justify-center text-dw-dark hover:bg-white transition-colors"
            >
              <ChevronLeft size={18} />
            </button>

            <div
              ref={socialStripRef}
              className="flex lg:grid lg:grid-cols-6 gap-2.5 overflow-x-auto no-scrollbar scroll-smooth snap-x snap-mandatory lg:snap-none -mx-[15px] px-[15px] scroll-pl-[15px] lg:mx-0 lg:px-0"
            >
              {LOOKBOOK_ITEMS.slice(0, 6).map((item) => (
                <Link
                  key={item.id}
                  to="/lookbook"
                  className="group relative w-[44vw] min-w-[160px] max-w-[200px] lg:w-auto lg:min-w-0 lg:max-w-none aspect-square overflow-hidden bg-dw-surface flex-shrink-0 snap-start rounded-[6px] lg:rounded-none"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-3 text-center text-white">
                    <Instagram size={18} className="mb-1.5" />
                    <span className="text-[11px] font-medium line-clamp-2">{item.title}</span>
                  </div>
                </Link>
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollSocialStrip('right')}
              aria-label="Scroll studio gallery right"
              className="hidden sm:flex absolute right-2 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/95 border border-dw-border shadow-soft items-center justify-center text-dw-dark hover:bg-white transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* 8. SUNGAM ATELIER STUDIO CONSULTATION STRIP (Preserves D-Wings bespoke salon & WhatsApp identity cleanly) */}
      <section className="pb-10 sm:pb-16">
        <div className="site-container">
          <div className="bg-dw-surface border border-dw-border rounded-media p-5 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center">
            <div className="lg:col-span-7 space-y-2.5 sm:space-y-3">
              <p className="text-[10.5px] sm:text-[11px] uppercase tracking-[0.14em] text-dw-gold-deep font-semibold">
                Sungam Atelier · Coimbatore
              </p>
              <h2 className="font-serif text-[22px] sm:text-3xl font-normal text-dw-dark leading-snug">
                Custom Bridal Fittings, Aari Embroidery &amp; Runway Couture
              </h2>
              <p className="text-[13px] sm:text-[13.5px] text-dw-muted leading-relaxed max-w-2xl">
                Visit {BUSINESS_INFO.brandName} at {BUSINESS_INFO.address} for personal measurements, fabric selection, and bespoke garment consultations.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end gap-3">
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-dw-primary bg-[#25D366] border-[#25D366] hover:bg-[#1fb857] hover:border-[#1fb857]"
              >
                <MessageSquare size={15} />
                <span>WhatsApp Atelier</span>
              </a>
              <a
                href={BUSINESS_INFO.phoneDialUrl}
                className="btn-dw-outline bg-white"
              >
                <Phone size={15} />
                <span>{BUSINESS_INFO.phone}</span>
              </a>
              <Link to="/about" className="btn-dw-outline bg-white">
                <span>Our Story</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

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

export default Home;
