import React, { useState, useEffect, useRef } from 'react';
import { X, ZoomIn, Instagram, MessageSquare } from 'lucide-react';
import { LOOKBOOK_ITEMS } from '../data/lookbook';
import { BUSINESS_INFO } from '../data/businessInfo';

const Lookbook = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeLightboxItem, setActiveLightboxItem] = useState(null);
  const dialogRef = useRef(null);

  const categories = [
    'All',
    'Bridal Couture',
    'Designer Blouses',
    'Saree Frocks',
    'Fashion Shows & Events',
    'Ethnic Couture',
  ];

  const filteredItems =
    selectedCategory === 'All'
      ? LOOKBOOK_ITEMS
      : LOOKBOOK_ITEMS.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeLightboxItem) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeLightboxItem]);

  return (
    <div className="bg-white pb-16">
      <div className="site-container pt-10 sm:pt-14 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <p className="text-[11px] uppercase tracking-[0.14em] text-dw-gold-deep font-semibold">
            Editorial Portfolio
          </p>
          <h1 className="font-serif text-[30px] sm:text-[42px] font-normal text-dw-dark">
            The Atelier Lookbook
          </h1>
          <p className="text-[13.5px] text-dw-muted leading-relaxed">
            A visual chronicle of bridal commissions, hand Aari needlecraft, and runway couture created at D-wings Studio, Coimbatore.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-xs font-medium rounded-btn border transition-colors ${
                selectedCategory === cat
                  ? 'bg-dw-dark text-white border-dw-dark'
                  : 'bg-white text-dw-dark border-dw-border hover:border-dw-dark'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid matching Maybell rounded-10px 2:3 cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveLightboxItem(item)}
              className="group relative aspect-[2/3] w-full rounded-media overflow-hidden bg-dw-surface text-left"
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4 sm:p-5 text-white">
                <span className="self-end w-8 h-8 rounded-full bg-white/90 text-dw-dark flex items-center justify-center">
                  <ZoomIn size={15} />
                </span>
                <div className="space-y-1">
                  <span className="text-[10px] uppercase tracking-wider text-dw-nude font-medium block">
                    {item.category}
                  </span>
                  <span className="font-serif text-lg font-normal block leading-snug">
                    {item.title}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Instagram CTA Strip */}
        <div className="bg-dw-surface border border-dw-border rounded-media p-8 text-center space-y-3 max-w-2xl mx-auto">
          <h2 className="font-serif text-2xl font-normal text-dw-dark">
            Follow Live Studio Chronicles
          </h2>
          <p className="text-[13px] text-dw-muted">
            View behind-the-scenes Aari embroidery work, real bride fittings, and runway archives on Instagram.
          </p>
          <div className="pt-1">
            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-dw-primary px-7"
            >
              <Instagram size={15} />
              <span>Follow {BUSINESS_INFO.instagramHandle}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Native <dialog> Lightbox */}
      <dialog
        ref={dialogRef}
        onClose={() => setActiveLightboxItem(null)}
        onCancel={(e) => {
          e.preventDefault();
          setActiveLightboxItem(null);
        }}
        onPointerDown={(e) => {
          if (e.target === dialogRef.current) setActiveLightboxItem(null);
        }}
        aria-labelledby="lightbox-title"
        className="m-auto w-[calc(100%-24px)] max-w-4xl bg-white p-0 rounded-media border border-dw-border shadow-elevated overflow-hidden"
      >
        {activeLightboxItem && (
          <div className="relative flex flex-col md:flex-row max-h-[88dvh]">
            <button
              type="button"
              onClick={() => setActiveLightboxItem(null)}
              autoFocus
              aria-label="Close lookbook preview"
              className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/90 text-dw-dark border border-dw-border flex items-center justify-center z-10"
            >
              <X size={16} />
            </button>

            <div className="md:w-3/5 bg-dw-surface overflow-hidden">
              <img
                src={activeLightboxItem.image}
                alt={activeLightboxItem.title}
                className="w-full h-full max-h-[50dvh] md:max-h-[88dvh] object-cover"
              />
            </div>

            <div className="md:w-2/5 p-6 sm:p-8 flex flex-col justify-between space-y-5 overflow-y-auto">
              <div className="space-y-2.5">
                <p className="text-[11px] uppercase tracking-[0.12em] text-dw-gold-deep font-semibold">
                  {activeLightboxItem.category}
                </p>
                <h2 id="lightbox-title" className="font-serif text-2xl sm:text-3xl font-normal text-dw-dark leading-snug">
                  {activeLightboxItem.title}
                </h2>
                <p className="text-[13.5px] text-dw-muted leading-relaxed pt-1">
                  {activeLightboxItem.description}
                </p>
              </div>

              <div className="pt-4 border-t border-dw-border space-y-2.5">
                <p className="text-xs text-dw-muted">
                  Commission a bespoke outfit inspired by this silhouette:
                </p>
                <a
                  href={`https://wa.me/919500364549?text=${encodeURIComponent(
                    `Hello D-wings Studio! I saw "${activeLightboxItem.title}" (${activeLightboxItem.category}) in your lookbook and would like to inquire about a custom garment.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-dw-primary w-full bg-[#25D366] border-[#25D366] hover:bg-[#1fb857] hover:border-[#1fb857]"
                >
                  <MessageSquare size={15} />
                  <span>Inquire on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
};

export default Lookbook;
