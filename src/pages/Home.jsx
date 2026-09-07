import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, MapPin, Instagram, Phone, MessageSquare, ShieldCheck, Scissors } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/products';
import { LOOKBOOK_ITEMS } from '../data/lookbook';
import ProductGrid from '../components/ProductGrid';
import QuickViewModal from '../components/QuickViewModal';
import SizeGuideModal from '../components/SizeGuideModal';

const Home = () => {
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

  const featuredProducts = PRODUCTS.filter((p) => p.isFeatured).slice(0, 8);
  const mainCategories = CATEGORIES.filter((c) => c.id !== 'all');
  const previewLookbook = LOOKBOOK_ITEMS.slice(0, 4);

  return (
    <div className="space-y-20 sm:space-y-28 pb-16">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[88vh] md:min-h-[85vh] lg:min-h-[92vh] flex flex-col justify-end md:justify-center md:items-center overflow-hidden bg-dw-ivory">
        {/* Background Editorial Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=2000&q=90"
            alt="D-wings Couture Editorial Hero"
            className="w-full h-full object-cover object-[center_18%] md:object-top filter brightness-[0.92] scale-105 animate-pulse-slow"
          />
          {/* Mobile-only bottom contrast gradient (leaves model face completely clear at top) */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 via-50% to-transparent md:hidden" />
          {/* Desktop gradient overlays (unchanged) */}
          <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-stone-900/60 via-stone-900/30 to-stone-900/50" />
          <div className="hidden md:block absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-6 text-center text-white space-y-3.5 sm:space-y-6 pb-10 pt-20 md:py-12 w-full">
          
          <div className="inline-flex items-center gap-1.5 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-dw-nude text-[10px] sm:text-xs uppercase tracking-luxury font-medium animate-fadeIn">
            <Sparkles size={11} className="text-dw-gold sm:w-[13px] sm:h-[13px]" />
            <span>{BUSINESS_INFO.tagline}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-6xl md:text-7xl lg:text-8xl font-normal tracking-wide text-white leading-[1.18] sm:leading-tight">
            The Poetry of <br />
            <span className="italic font-light text-dw-nude">Handcrafted Couture</span>
          </h1>

          {/* Desktop Description (Unchanged) */}
          <p className="hidden md:block max-w-xl mx-auto text-xs sm:text-sm md:text-base text-stone-200 font-light tracking-wide leading-relaxed">
            Specializing in Bridal & Aari Couture, Designer Blouses, Pre-pleated Saree Frocks, and Bespoke Stage Costumes crafted at our atelier in Sungam, Coimbatore.
          </p>

          {/* Shortened Mobile Description */}
          <p className="md:hidden text-[11.5px] uppercase tracking-luxury text-stone-200 font-light max-w-xs mx-auto">
            Bridal & Aari Couture • Bespoke Designer Wear
          </p>

          {/* Action CTAs: Full-width stacked on mobile with comfortable margins; side-by-side on desktop */}
          <div className="pt-2 sm:pt-4 flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-4 w-full max-w-sm sm:max-w-none mx-auto">
            <Link
              to="/shop"
              className="w-full sm:w-auto px-8 py-3.5 sm:py-4 bg-white text-dw-dark text-xs uppercase tracking-luxury font-bold hover:bg-dw-blush transition-all duration-300 shadow-elevated flex items-center justify-center gap-2"
            >
              <span>Shop Collection</span>
              <ArrowRight size={14} />
            </Link>

            <Link
              to="/about"
              className="w-full sm:w-auto px-8 py-3.5 sm:py-4 bg-transparent text-white border border-white/70 text-xs uppercase tracking-luxury font-semibold hover:bg-white/15 backdrop-blur-xs transition-all duration-300 flex items-center justify-center gap-2"
            >
              <span>Explore The Studio</span>
            </Link>
          </div>

          {/* 3-Column Info Row: Desktop only (removed from mobile hero overlay) */}
          <div className="hidden md:flex pt-8 items-center justify-center gap-6 text-[11px] text-stone-300 tracking-wider">
            <span className="flex items-center gap-1.5">
              <MapPin size={13} className="text-dw-gold" /> Sungam, Coimbatore
            </span>
            <span>•</span>
            <span>Bespoke Trials Available</span>
            <span>•</span>
            <span>DM to Book</span>
          </div>

        </div>
      </section>

      {/* 2. VERIFIED HIGHLIGHT TICKER / MOBILE INFORMATION STRIP */}
      <section className="bg-dw-blush/60 border-y border-dw-border py-3 sm:py-4">
        <div className="max-w-7xl mx-auto px-4 overflow-hidden">
          {/* Mobile information strip (moved from inside the hero) */}
          <div className="md:hidden flex items-center justify-center gap-2 text-center text-[10.5px] uppercase tracking-wider text-dw-dark font-medium">
            <span className="flex items-center gap-1">
              <MapPin size={12} className="text-dw-gold flex-shrink-0" /> Sungam, Coimbatore
            </span>
            <span className="text-dw-gold">•</span>
            <span>Bespoke Trials</span>
            <span className="text-dw-gold">•</span>
            <span>DM to Book</span>
          </div>

          {/* Desktop highlight ticker (unchanged) */}
          <div className="hidden md:flex flex-wrap items-center justify-around gap-6 text-center text-xs tracking-luxury uppercase text-dw-dark font-medium">
            {BUSINESS_INFO.bioHighlights.map((item, index) => (
              <div key={index} className="flex items-center gap-3">
                <span className="text-dw-gold">✦</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED COLLECTIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <p className="text-xs uppercase tracking-luxury text-dw-gold font-semibold mb-2">
            Curated Specialties
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-dw-dark">
            Signature Collections
          </h2>
          <div className="w-16 h-[1.5px] bg-dw-gold mx-auto mt-4 mb-3" />
          <p className="text-xs sm:text-sm text-dw-muted font-light leading-relaxed">
            Rooted in artisanal South Indian craftsmanship and reimagined with modern silhouettes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {mainCategories.slice(0, 3).map((category) => (
            <Link
              key={category.id}
              to={`/shop?category=${category.id}`}
              className="group relative h-[420px] overflow-hidden bg-dw-dark shadow-soft"
            >
              <img
                src={category.image}
                alt={category.name}
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105 opacity-85 group-hover:opacity-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-white space-y-2 transform transition-transform duration-300">
                <p className="text-[10px] uppercase tracking-luxury text-dw-gold font-semibold">
                  Atelier Line
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-white">
                  {category.name}
                </h3>
                <p className="text-xs text-stone-300 font-light line-clamp-2 leading-relaxed">
                  {category.tagline}
                </p>
                <div className="pt-2 flex items-center gap-2 text-xs uppercase tracking-luxury text-dw-nude font-semibold group-hover:text-white transition-colors">
                  <span>Explore Collection</span>
                  <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* 2 Wider Category Banners below */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {mainCategories.slice(3, 5).map((category) => (
            <Link
              key={category.id}
              to={`/shop?category=${category.id}`}
              className="group relative h-[320px] overflow-hidden bg-dw-dark shadow-soft"
            >
              <img
                src={category.image}
                alt={category.name}
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105 opacity-85 group-hover:opacity-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-white space-y-2">
                <p className="text-[10px] uppercase tracking-luxury text-dw-gold font-semibold">
                  Bespoke Craft
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-white">
                  {category.name}
                </h3>
                <p className="text-xs text-stone-300 font-light line-clamp-1 leading-relaxed">
                  {category.tagline}
                </p>
                <div className="pt-1 flex items-center gap-2 text-xs uppercase tracking-luxury text-dw-nude font-semibold group-hover:text-white transition-colors">
                  <span>Explore Pieces</span>
                  <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. NEW / FEATURED PRODUCTS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-4 border-b border-dw-border">
          <div>
            <p className="text-xs uppercase tracking-luxury text-dw-gold font-semibold mb-1">
              Handpicked Creations
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-dw-dark">
              Featured Studio Pieces
            </h2>
          </div>
          <Link
            to="/shop"
            className="mt-4 md:mt-0 inline-flex items-center gap-2 text-xs uppercase tracking-luxury text-dw-dark hover:text-dw-gold font-semibold transition-colors"
          >
            <span>View All Pieces</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <ProductGrid
          products={featuredProducts}
          onQuickView={(prod) => setQuickViewProduct(prod)}
        />
      </section>

      {/* 5. D-WINGS STUDIO EDITORIAL SECTION */}
      <section className="bg-dw-blush/30 py-16 sm:py-24 border-y border-dw-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            
            {/* Visual Collage */}
            <div className="relative">
              <div className="aspect-[4/5] overflow-hidden bg-dw-dark shadow-elevated">
                <img
                  src="https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1200&q=85"
                  alt="D-wings Tailoring Atelier"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="hidden sm:block absolute -bottom-8 -right-8 w-1/2 aspect-square p-2 bg-white shadow-elevated border border-dw-border">
                <img
                  src="/assets/dwings-logo.jpg"
                  alt="D-wings Brand"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            {/* Editorial Copy */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-luxury text-dw-gold font-semibold">
                <Scissors size={14} />
                <span>The Makeover Atelier</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-dw-dark leading-tight">
                Where Traditional Aari Meets Modern Runway Drama
              </h2>

              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-light">
                Situated in Sungam, Coimbatore, <strong>{BUSINESS_INFO.fullName}</strong> is dedicated to the delicate balance between heirloom craftsmanship and contemporary silhouette architecture. From intricate zardozi bridal wear to dramatic showstopper outfits for fashion shows, every creation is tailored to perfection.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                <div className="border-l-2 border-dw-gold pl-4 space-y-1">
                  <h4 className="font-serif text-lg font-medium text-dw-dark">Bespoke Fit</h4>
                  <p className="text-xs text-stone-500 leading-relaxed">
                    Custom measured to your silhouette with inner seam allowances for life.
                  </p>
                </div>
                <div className="border-l-2 border-dw-gold pl-4 space-y-1">
                  <h4 className="font-serif text-lg font-medium text-dw-dark">Aari Embroidery</h4>
                  <p className="text-xs text-stone-500 leading-relaxed">
                    Centuries-old single-needle threadwork practiced by master artisans.
                  </p>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="px-7 py-3.5 bg-dw-dark text-white text-xs uppercase tracking-luxury font-medium hover:bg-stone-800 transition-colors inline-flex items-center gap-2"
                >
                  <span>Read Studio Story</span>
                  <ArrowRight size={13} />
                </Link>

                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 border border-dw-border bg-white text-stone-700 text-xs uppercase tracking-luxury font-medium hover:border-dw-dark transition-colors inline-flex items-center gap-2"
                >
                  <MapPin size={13} className="text-dw-gold" />
                  <span>Locate Sungam Studio</span>
                </a>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 6. LOOKBOOK PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs uppercase tracking-luxury text-dw-gold font-semibold mb-2">
            Visual Portfolio
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-dw-dark">
            The Lookbook
          </h2>
          <div className="w-16 h-[1.5px] bg-dw-gold mx-auto mt-4 mb-3" />
          <p className="text-xs sm:text-sm text-dw-muted font-light">
            Editorial moments, runway archives, and bespoke bridal commissions.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {previewLookbook.map((item) => (
            <Link
              key={item.id}
              to="/lookbook"
              className="group relative overflow-hidden aspect-[3/4] bg-dw-dark shadow-xs"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-white transform translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <p className="text-[9px] uppercase tracking-luxury text-dw-gold font-semibold">
                  {item.category}
                </p>
                <p className="font-serif text-base font-medium">
                  {item.title}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/lookbook"
            className="inline-flex items-center gap-2 py-3 px-8 border border-dw-dark text-dw-dark text-xs uppercase tracking-luxury font-semibold hover:bg-dw-dark hover:text-white transition-all duration-300"
          >
            <span>View Full Editorial Gallery</span>
            <ArrowRight size={13} />
          </Link>
        </div>
      </section>

      {/* 7. INSTAGRAM SECTION (Strictly verified info) */}
      <section className="bg-dw-ivory-dark/60 py-16 border-y border-dw-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-xl mx-auto mb-10 space-y-3">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-xs text-dw-dark mx-auto">
              <Instagram size={20} className="text-dw-gold" />
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-dw-dark">
              Follow D-wings
            </h2>
            <p className="text-xs uppercase tracking-luxury text-dw-gold font-semibold">
              {BUSINESS_INFO.instagramHandle}
            </p>
            <p className="text-xs text-stone-500 font-light">
              Connect with our live atelier feed for work-in-progress reels, bridal fittings, and fashion show updates.
            </p>
            <div className="pt-2">
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 py-3 px-8 bg-dw-dark text-white text-xs uppercase tracking-luxury font-medium hover:bg-stone-800 transition-colors shadow-sm"
              >
                <span>View Instagram</span>
                <ArrowRight size={13} />
              </a>
            </div>
          </div>

          {/* 4 Instagram Feed Preview Thumbnails */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-5xl mx-auto">
            {[
              "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80",
              "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80",
              "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=600&q=80",
              "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80"
            ].map((img, i) => (
              <a
                key={i}
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square overflow-hidden bg-dw-blush/40 block"
              >
                <img
                  src={img}
                  alt={`D-wings Instagram post ${i + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                  <Instagram size={24} />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 8. VIP STUDIO CONCIERGE CTA (NO EMAIL) */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="bg-dw-dark text-white p-8 sm:p-14 text-center space-y-6 relative overflow-hidden shadow-elevated">
          
          <div className="relative z-10 space-y-4 max-w-2xl mx-auto">
            <p className="text-xs uppercase tracking-luxury text-dw-nude font-medium">
              Bespoke Bridal & Event Consultations
            </p>
            <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal leading-tight">
              Design Your Masterpiece With Our Studio
            </h3>
            <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
              Have an upcoming wedding, reception, or runway fashion event? Connect with our designer studio in Sungam, Coimbatore for custom sketches, embroidery sampling, and precise silhouette tailoring.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={BUSINESS_INFO.phoneDialUrl}
                className="w-full sm:w-auto px-6 py-3.5 bg-white text-dw-dark text-xs uppercase tracking-luxury font-bold hover:bg-dw-blush transition-colors flex items-center justify-center gap-2"
              >
                <Phone size={14} className="text-dw-gold" />
                <span>Call Studio: {BUSINESS_INFO.phoneNumber}</span>
              </a>

              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 bg-[#25D366] text-white text-xs uppercase tracking-luxury font-bold hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
              >
                <MessageSquare size={14} />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            <p className="text-[11px] text-stone-400 pt-2">
              Studio Walk-ins welcome at Sungam, Coimbatore • Monday – Saturday
            </p>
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
