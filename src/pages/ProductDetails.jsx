import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Heart,
  Ruler,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Share2,
  Truck,
  Sparkles,
  ShieldCheck,
  Plus,
  Minus,
  Check,
  MessageSquare,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import SizeGuideModal from '../components/SizeGuideModal';
import ProductGrid from '../components/ProductGrid';
import QuickViewModal from '../components/QuickViewModal';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(
    product.sizes ? product.sizes[0] : 'Custom Measure'
  );
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('description');
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  const atcSectionRef = useRef(null);

  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const isFavorited = isInWishlist(product.id);

  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveImageIndex(0);
    setSelectedSize(product.sizes ? product.sizes[0] : 'Custom Measure');
    setQuantity(1);
  }, [id, product]);

  // Show sticky bottom bar when main ATC button scrolls out of view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowStickyBar(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0 }
    );
    const el = atcSectionRef.current;
    if (el) observer.observe(el);
    return () => {
      if (el) observer.unobserve(el);
    };
  }, []);

  const handlePrevImage = () => {
    setActiveImageIndex((prev) => (prev === 0 ? product.images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setActiveImageIndex((prev) => (prev === product.images.length - 1 ? 0 : prev + 1));
  };

  const handleAddToCart = () => {
    addToCart(product, selectedSize, quantity);
  };

  const handleBuyNow = () => {
    addToCart(product, selectedSize, quantity);
    navigate('/checkout');
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: product.name, url: shareUrl });
        return;
      } catch {
        // fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2000);
    } catch {
      // ignore
    }
  };

  const whatsappProductUrl = `https://wa.me/919500364549?text=${encodeURIComponent(
    `Hello D-wings Studio! I am interested in "${product.name}" (SKU: ${
      product.sku || product.id.toUpperCase()
    }, Price: ₹${product.price.toLocaleString('en-IN')}). Could you help me with customization and measurements?`
  )}`;

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.isFeatured)
  ).slice(0, 4);

  return (
    <div className="bg-white pb-24">
      <div className="site-container pt-4 sm:pt-6 space-y-12 sm:space-y-16">
        {/* Breadcrumbs matching Maybell PDP */}
        <nav aria-label="Breadcrumb" className="text-[12.5px] text-dw-muted flex items-center gap-2 flex-wrap">
          <Link to="/" className="hover:text-dw-dark">Home</Link>
          <ChevronRight size={13} />
          <Link to={`/shop?category=${product.category}`} className="hover:text-dw-dark">
            {product.categoryName}
          </Link>
          <ChevronRight size={13} />
          <span className="text-dw-dark font-normal truncate">{product.name}</span>
        </nav>

        {/* Main 2-Column Split (Gallery Left 50% | Info Right 50% matching Maybell 655px/655px) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* LEFT GALLERY (6 cols) */}
          <div className="md:col-span-6 space-y-3">
            <div className="relative aspect-[2/3] w-full rounded-media overflow-hidden bg-dw-surface">
              <img
                src={product.images[activeImageIndex] || product.images[0]}
                alt={product.name}
                fetchPriority="high"
                className="w-full h-full object-cover object-center"
              />

              {product.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevImage}
                    aria-label="Previous product image"
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-dw-dark shadow-soft flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextImage}
                    aria-label="Next product image"
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-dw-dark shadow-soft flex items-center justify-center transition-colors"
                  >
                    <ChevronRight size={18} />
                  </button>
                </>
              )}
            </div>

            {/* Horizontal Thumbnail Strip */}
            {product.images.length > 1 && (
              <div className="grid grid-cols-5 gap-2.5">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImageIndex(idx)}
                    aria-label={`View image ${idx + 1}`}
                    className={`aspect-[2/3] rounded-[6px] overflow-hidden border transition-all ${
                      activeImageIndex === idx
                        ? 'border-dw-dark ring-1 ring-dw-dark'
                        : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} view ${idx + 1}`}
                      className="w-full h-full object-cover object-center"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT PRODUCT INFO (6 cols) */}
          <div className="md:col-span-6 space-y-5">
            {/* Title + SKU + Studio Availability Bar */}
            <div className="space-y-2.5">
              <h1 className="font-serif text-[26px] sm:text-[32px] font-normal text-dw-dark leading-[1.2]">
                {product.name}
              </h1>
              <p className="text-[12px] font-semibold uppercase tracking-[0.04em] text-dw-dark">
                SKU: {product.sku || product.id.toUpperCase()}
              </p>

              {/* Green Availability Indicator matching Maybell */}
              <div className="space-y-1.5 pt-0.5">
                <div className="flex items-center gap-2 text-[12.5px] font-semibold text-dw-dark">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#428445] inline-block" aria-hidden="true" />
                  <span>Made to Order · Available at Sungam Studio</span>
                </div>
                <div className="w-full h-[3px] bg-dw-border rounded-full overflow-hidden">
                  <div className="w-full h-full bg-[#428445]" />
                </div>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-baseline justify-between flex-wrap gap-2">
              <p className="text-[24px] font-semibold text-dw-dark">
                ₹{product.price.toLocaleString('en-IN')}
              </p>
              <button
                type="button"
                onClick={() => setIsSizeGuideOpen(true)}
                className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-dw-dark underline underline-offset-4 hover:text-dw-gold-deep transition-colors"
              >
                <Ruler size={15} />
                <span>Size Chart</span>
              </button>
            </div>

            {/* Size Selector */}
            <div className="space-y-2.5 pt-1">
              <p className="text-[13px] text-dw-dark">
                Size: <strong className="font-semibold">{selectedSize}</strong>
              </p>

              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-h-[40px] px-4 py-2 text-[13px] rounded-btn border transition-colors ${
                        active
                          ? 'bg-dw-dark text-white border-dw-dark font-semibold'
                          : 'bg-white text-dw-dark border-dw-border hover:border-dw-dark'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>

              {selectedSize === 'Custom Measure' && (
                <p className="text-[12px] text-[#428445] bg-[#E8F0E9] px-3.5 py-2.5 rounded-btn">
                  Our Coimbatore master tailor will contact you via phone or WhatsApp to confirm your posture and blouse/gown measurements prior to fabric cutting.
                </p>
              )}
            </div>

            {/* Quantity Stepper */}
            <div className="space-y-2">
              <p className="text-[13px] font-medium text-dw-dark">Quantity</p>
              <div className="inline-flex items-center bg-dw-surface-alt rounded-btn h-[44px]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-11 h-full flex items-center justify-center text-dw-dark hover:text-dw-gold-deep"
                  aria-label="Decrease quantity"
                >
                  <Minus size={14} />
                </button>
                <span className="w-10 text-center text-sm font-semibold text-dw-dark">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-11 h-full flex items-center justify-center text-dw-dark hover:text-dw-gold-deep"
                  aria-label="Increase quantity"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            {/* Primary Add to Cart + Wishlist + Buy It Now */}
            <div ref={atcSectionRef} className="space-y-3 pt-1">
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className="btn-dw-primary flex-1 h-[48px]"
                >
                  Add to bag — ₹{(product.price * quantity).toLocaleString('en-IN')}
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={isFavorited ? 'Remove from wishlist' : 'Save to wishlist'}
                  className={`w-[48px] h-[48px] border rounded-btn flex items-center justify-center transition-colors ${
                    isFavorited
                      ? 'border-dw-gold-deep bg-dw-blush/50 text-dw-gold-deep'
                      : 'border-dw-border text-dw-dark hover:border-dw-dark'
                  }`}
                >
                  <Heart size={18} className={isFavorited ? 'fill-current' : ''} />
                </button>
              </div>

              <button
                type="button"
                onClick={handleBuyNow}
                className="btn-dw-accent w-full h-[44px]"
              >
                BUY IT NOW
              </button>
            </div>

            {/* Atelier Bespoke Perks Box (replaces Maybell's special offers box with genuine D-Wings studio perks) */}
            <div className="bg-[#FAF6EE] border border-[#EFE5D2] rounded-box p-4 space-y-2">
              <p className="font-serif text-[16px] font-medium text-dw-gold-deep text-center">
                Atelier Bespoke Services Included
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-center">
                <div className="bg-white border border-[#E6DFD5] rounded-btn px-3 py-2.5">
                  <p className="text-[11px] uppercase tracking-wider text-dw-muted">Tailoring Assurance</p>
                  <p className="text-[12.5px] font-semibold text-dw-dark mt-0.5">2-inch Seam Allowances</p>
                </div>
                <div className="bg-white border border-[#E6DFD5] rounded-btn px-3 py-2.5">
                  <p className="text-[11px] uppercase tracking-wider text-dw-muted">Pan-India Delivery</p>
                  <p className="text-[12.5px] font-semibold text-dw-dark mt-0.5">Complimentary Above ₹4,000</p>
                </div>
              </div>
            </div>

            {/* Utility Row: Ask a question on WhatsApp & Share */}
            <div className="flex items-center gap-6 text-[13px] font-medium text-dw-dark pt-1">
              <a
                href={whatsappProductUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-dw-gold-deep transition-colors"
              >
                <HelpCircle size={16} />
                <span>Ask a question (WhatsApp)</span>
              </a>

              <button
                type="button"
                onClick={handleShare}
                className="inline-flex items-center gap-2 hover:text-dw-gold-deep transition-colors"
              >
                {copiedShare ? <Check size={16} className="text-[#428445]" /> : <Share2 size={16} />}
                <span>{copiedShare ? 'Link copied' : 'Share'}</span>
              </button>
            </div>

            {/* 2-Column Bordered Dispatch & Studio Trial Cards matching Maybell step_23_shot_1 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              <div className="border border-dw-border rounded-box p-5 text-center space-y-2.5">
                <Truck size={22} strokeWidth={1.5} className="mx-auto text-dw-dark" />
                <p className="text-[12.5px] text-dw-dark leading-relaxed">
                  Custom-tailored pieces dispatched within <strong>7–14 days</strong> with insured delivery across India.
                </p>
              </div>
              <div className="border border-dw-border rounded-box p-5 text-center space-y-2.5">
                <Sparkles size={22} strokeWidth={1.5} className="mx-auto text-dw-dark" />
                <p className="text-[12.5px] text-dw-dark leading-relaxed">
                  In-person studio trials &amp; alterations welcome at <strong>Sungam, Coimbatore</strong>.
                </p>
              </div>
            </div>

            {/* Guarantee Safe Checkout */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <div className="inline-flex items-center gap-2 text-[13px] font-semibold text-dw-dark">
                <ShieldCheck size={18} />
                <span>Guarantee Safe Checkout</span>
              </div>
              <div className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-dw-dark">
                <span className="px-2 py-1 border border-dw-border rounded-[2px] bg-dw-surface">UPI</span>
                <span className="px-2 py-1 border border-dw-border rounded-[2px] bg-dw-surface">VISA</span>
                <span className="px-2 py-1 border border-dw-border rounded-[2px] bg-dw-surface">RUPAY</span>
                <span className="px-2 py-1 border border-dw-border rounded-[2px] bg-dw-surface">COD / TRIAL</span>
              </div>
            </div>
          </div>
        </div>

        {/* Lower Tabbed Details Section matching Maybell Description / Product Info / Shipping */}
        <section className="pt-4">
          <div className="flex items-center gap-6 sm:gap-8 border-b border-dw-border overflow-x-auto no-scrollbar">
            {[
              { id: 'description', label: 'Description' },
              { id: 'info', label: 'Craftsmanship & Fabric' },
              { id: 'shipping', label: 'Care & Delivery' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`pb-3 text-[15px] font-semibold whitespace-nowrap border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-dw-dark text-dw-dark'
                    : 'border-transparent text-dw-muted hover:text-dw-dark'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="mt-5 border border-dw-border rounded-box p-6 sm:p-8 text-[13.5px] text-dw-dark leading-relaxed space-y-3">
            {activeTab === 'description' && (
              <>
                <p>{product.description}</p>
                {product.details && (
                  <ul className="list-disc pl-5 space-y-1.5 text-dw-muted pt-2">
                    {product.details.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                )}
              </>
            )}

            {activeTab === 'info' && (
              <div className="space-y-2.5">
                <p><strong>Category:</strong> {product.categoryName}</p>
                <p><strong>Fabric:</strong> {product.fabric}</p>
                <p><strong>Craftsmanship:</strong> {product.craftsmanship}</p>
                <p><strong>Sizes Available:</strong> {product.sizes.join(', ')}</p>
                <p><strong>Studio Atelier:</strong> D-wings Designer / Makeover Studio, Sungam, Coimbatore</p>
              </div>
            )}

            {activeTab === 'shipping' && (
              <div className="space-y-2.5">
                <p><strong>Garment Care:</strong> {product.care ? product.care.join(' · ') : 'Dry Clean Only.'}</p>
                <p><strong>Dispatch Timeline:</strong> Standard &amp; custom-measured couture orders are completed and dispatched within 7–14 days.</p>
                <p><strong>Studio Fittings:</strong> Walk-in trials and fitting refinements available Monday – Saturday (10:00 AM – 8:00 PM) at Sungam, Coimbatore.</p>
                <div className="pt-2">
                  <a
                    href={whatsappProductUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-dw-gold-deep underline underline-offset-4"
                  >
                    <MessageSquare size={14} />
                    <span>Discuss customization on WhatsApp</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* People Also Admire (4-Column Grid matching Maybell People Also Bought) */}
        {relatedProducts.length > 0 && (
          <section className="pt-4">
            <h2 className="font-serif text-[24px] sm:text-[30px] font-normal text-dw-dark text-center mb-8">
              People Also Admire
            </h2>
            <ProductGrid
              products={relatedProducts}
              onQuickView={(prod) => setQuickViewProduct(prod)}
              columns={4}
            />
          </section>
        )}
      </div>

      {/* Sticky Bottom Add-to-Cart Bar matching Maybell step_71_shot_2 & step_92_shot_1 */}
      {showStickyBar && (
        <div className="fixed bottom-0 inset-x-0 z-30 bg-white border-t border-dw-border shadow-elevated py-2.5">
          <div className="site-container flex items-center justify-between gap-3">
            <div className="hidden md:flex items-center gap-3 min-w-0">
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-10 h-12 rounded-[4px] object-cover flex-shrink-0"
              />
              <span className="font-serif text-sm font-medium text-dw-dark truncate">
                {product.name}
              </span>
            </div>

            <div className="flex items-center gap-2 sm:gap-3 w-full md:w-auto justify-end">
              <label htmlFor="sticky-size-select" className="sr-only">
                Select size
              </label>
              <select
                id="sticky-size-select"
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
                className="h-[42px] bg-white border border-dw-border rounded-btn px-2.5 text-xs text-dw-dark max-w-[160px] flex-1 sm:flex-none"
              >
                {product.sizes.map((s) => (
                  <option key={s} value={s}>
                    {s} — ₹{product.price.toLocaleString('en-IN')}
                  </option>
                ))}
              </select>

              <div className="hidden sm:inline-flex items-center bg-dw-surface-alt rounded-btn h-[42px]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-9 h-full flex items-center justify-center text-dw-dark"
                  aria-label="Decrease sticky quantity"
                >
                  <Minus size={12} />
                </button>
                <span className="w-7 text-center text-xs font-semibold text-dw-dark">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-9 h-full flex items-center justify-center text-dw-dark"
                  aria-label="Increase sticky quantity"
                >
                  <Plus size={12} />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="btn-dw-primary h-[42px] min-h-0 px-5 sm:px-7 whitespace-nowrap"
              >
                Add to bag
              </button>
            </div>
          </div>
        </div>
      )}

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

export default ProductDetails;
