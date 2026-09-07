import React, { useState } from 'react';
import { X, ZoomIn, Instagram, ArrowRight, Sparkles } from 'lucide-react';
import { LOOKBOOK_ITEMS } from '../data/lookbook';
import { BUSINESS_INFO } from '../data/businessInfo';

const Lookbook = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeLightboxItem, setActiveLightboxItem] = useState(null);

  const categories = ['All', 'Bridal Couture', 'Designer Blouses', 'Saree Frocks', 'Fashion Shows & Events', 'Ethnic Couture'];

  const filteredItems = selectedCategory === 'All'
    ? LOOKBOOK_ITEMS
    : LOOKBOOK_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-12">
      
      {/* Editorial Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <p className="text-xs uppercase tracking-luxury text-dw-gold font-semibold">
          Editorial Gallery
        </p>
        <h1 className="font-serif text-3xl sm:text-5xl font-normal text-dw-dark">
          The Atelier Lookbook
        </h1>
        <div className="w-16 h-[1.5px] bg-dw-gold mx-auto" />
        <p className="text-xs sm:text-sm text-dw-muted font-light leading-relaxed">
          A visual chronicle of bridal commissions, delicate Aari needlecraft, and stage couture created by D-wings.
        </p>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`text-xs uppercase tracking-luxury py-2 px-4 transition-all duration-200 border ${
              selectedCategory === cat
                ? 'bg-dw-dark text-white border-dw-dark font-medium shadow-xs'
                : 'bg-white text-stone-600 border-dw-border hover:border-dw-gold hover:text-dw-dark'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Masonry / Editorial Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            onClick={() => setActiveLightboxItem(item)}
            className="group relative cursor-pointer overflow-hidden bg-dw-dark shadow-soft transition-all duration-500 hover:-translate-y-1"
          >
            {/* Image */}
            <div className={`w-full ${item.aspectRatio} overflow-hidden bg-dw-blush/20`}>
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-95 group-hover:opacity-85"
              />
            </div>

            {/* Hover Caption Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6 text-white">
              <div className="self-end p-2 bg-white/20 backdrop-blur-xs rounded-full">
                <ZoomIn size={16} />
              </div>

              <div className="space-y-1 transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-[10px] uppercase tracking-luxury text-dw-gold font-semibold">
                  {item.category}
                </p>
                <h3 className="font-serif text-2xl font-normal">
                  {item.title}
                </h3>
                <p className="text-xs text-stone-300 font-light line-clamp-2">
                  {item.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Instagram Invitation Strip */}
      <div className="bg-dw-blush/40 border border-dw-border p-8 text-center space-y-4 max-w-3xl mx-auto">
        <Sparkles size={20} className="text-dw-gold mx-auto" />
        <h3 className="font-serif text-2xl font-medium text-dw-dark">
          Explore Live Runway Archives & Reels
        </h3>
        <p className="text-xs text-stone-600 font-light leading-relaxed">
          Follow our Instagram handle for real bride stories, custom sleeve designs, customer trial fittings, and fashion show chronicles.
        </p>
        <a
          href={BUSINESS_INFO.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 py-3 px-6 bg-dw-dark text-white text-xs uppercase tracking-luxury font-medium hover:bg-stone-800 transition-colors"
        >
          <Instagram size={14} className="text-dw-gold" />
          <span>Follow {BUSINESS_INFO.instagramHandle}</span>
        </a>
      </div>

      {/* Lightbox Modal */}
      {activeLightboxItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
          <button
            type="button"
            onClick={() => setActiveLightboxItem(null)}
            className="absolute top-6 right-6 p-2 text-white hover:text-dw-gold z-10"
            aria-label="Close lightbox"
          >
            <X size={28} />
          </button>

          <div className="max-w-4xl max-h-[90vh] flex flex-col md:flex-row bg-dw-dark text-white overflow-hidden shadow-2xl border border-stone-800">
            {/* Image */}
            <div className="md:w-3/5 bg-black flex items-center justify-center">
              <img
                src={activeLightboxItem.image}
                alt={activeLightboxItem.title}
                className="max-h-[75vh] w-full object-contain"
              />
            </div>

            {/* Info */}
            <div className="md:w-2/5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <p className="text-xs uppercase tracking-luxury text-dw-gold font-semibold">
                  {activeLightboxItem.category}
                </p>
                <h3 className="font-serif text-3xl font-medium leading-tight">
                  {activeLightboxItem.title}
                </h3>
                <div className="w-12 h-[1.5px] bg-dw-gold" />
                <p className="text-xs text-stone-300 leading-relaxed font-light">
                  {activeLightboxItem.description}
                </p>
              </div>

              <div className="space-y-3 pt-6 border-t border-stone-800">
                <p className="text-[11px] text-stone-400">
                  Interested in commissioning a similar piece for your wedding or event?
                </p>
                <a
                  href={`https://wa.me/${BUSINESS_INFO.whatsapp}?text=Hello%20D-wings%20Studio%2C%20I%20saw%20${encodeURIComponent(activeLightboxItem.title)}%20in%20your%20Lookbook%20and%20would%20like%20to%20inquire%20about%20customization.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 bg-[#25D366] text-white text-xs uppercase tracking-luxury font-semibold hover:opacity-90 flex items-center justify-center gap-2 transition-opacity"
                >
                  <span>Inquire on WhatsApp ({BUSINESS_INFO.phone})</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Lookbook;
