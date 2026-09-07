import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  Heart, ShoppingBag, ArrowRight, Ruler, ShieldCheck, 
  ChevronDown, ChevronUp, Sparkles, Check, Phone, MessageSquare 
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { BUSINESS_INFO } from '../data/businessInfo';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import SizeGuideModal from '../components/SizeGuideModal';
import ProductGrid from '../components/ProductGrid';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes ? product.sizes[0] : "Custom Measure");
  const [quantity, setQuantity] = useState(1);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

  // Accordion states
  const [openAccordion, setOpenAccordion] = useState('details');

  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const isFavorited = isInWishlist(product.id);

  // Reset scroll and state when product id changes
  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveImageIndex(0);
    if (product.sizes) setSelectedSize(product.sizes[0]);
    setQuantity(1);
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, selectedSize, quantity);
  };

  const handleBuyNow = () => {
    addToCart(product, selectedSize, quantity);
    navigate('/checkout');
  };

  const toggleAccordion = (section) => {
    setOpenAccordion(openAccordion === section ? null : section);
  };

  // Related products from same category or featured
  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && (p.category === product.category || p.isFeatured)
  ).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-16">
      
      {/* Breadcrumb Navigation */}
      <nav className="text-xs text-dw-muted uppercase tracking-wider flex items-center gap-2">
        <Link to="/" className="hover:text-dw-dark">Home</Link>
        <span>/</span>
        <Link to="/shop" className="hover:text-dw-dark">Shop</Link>
        <span>/</span>
        <Link to={`/shop?category=${product.category}`} className="hover:text-dw-dark">
          {product.categoryName}
        </Link>
        <span>/</span>
        <span className="text-dw-dark font-medium truncate max-w-[200px]">{product.name}</span>
      </nav>

      {/* Main Product Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        
        {/* LEFT COLUMN: Image Gallery (7 cols on lg) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Main Large Image */}
          <div className="relative aspect-[3/4] w-full overflow-hidden bg-dw-blush/20 border border-dw-border-light shadow-soft">
            <img
              src={product.images[activeImageIndex] || product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover object-center transition-all duration-300"
            />
            {product.badge && (
              <div className="absolute top-4 left-4 bg-dw-dark text-dw-nude text-[10px] tracking-luxury uppercase px-3 py-1 font-semibold">
                {product.badge}
              </div>
            )}
          </div>

          {/* Thumbnails */}
          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-20 h-24 flex-shrink-0 border overflow-hidden transition-all ${
                    activeImageIndex === idx
                      ? 'border-dw-gold ring-1 ring-dw-gold'
                      : 'border-dw-border opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Verified Studio Consultation Note */}
          <div className="p-4 bg-dw-blush/40 border border-dw-border text-xs text-stone-700 flex items-start gap-3">
            <Sparkles size={16} className="text-dw-gold flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-dw-dark">Bespoke Customization Available</p>
              <p className="mt-0.5 leading-relaxed">
                Color variations, sleeve modifications, neckline adjustments, and bridal initials can be incorporated at our Sungam, Coimbatore studio.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Product Details & Purchase Actions (5 cols on lg) */}
        <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
          
          <div>
            <p className="text-xs uppercase tracking-luxury text-dw-gold font-semibold mb-1.5">
              {product.categoryName}
            </p>
            <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-dw-dark leading-tight">
              {product.name}
            </h1>
            <p className="text-2xl font-bold text-dw-dark mt-3">
              ₹{product.price.toLocaleString('en-IN')}
            </p>
            <p className="text-[11px] text-dw-muted mt-1">
              Inclusive of all taxes • Complimentary insured domestic shipping
            </p>
          </div>

          <div className="w-full h-[1px] bg-dw-border" />

          {/* Description */}
          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-light">
            {product.description}
          </p>

          {/* Fabric & Craftsmanship highlights */}
          <div className="space-y-1 text-xs text-stone-700 bg-dw-ivory-dark/40 p-3.5 border border-dw-border">
            <p><span className="font-semibold text-dw-dark">Fabric:</span> {product.fabric}</p>
            <p><span className="font-semibold text-dw-dark">Artistry:</span> {product.craftsmanship}</p>
          </div>

          {/* Size Selection */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-luxury text-dw-dark">
                Selected Size: <span className="text-dw-gold">{selectedSize}</span>
              </span>
              <button
                type="button"
                onClick={() => setIsSizeGuideOpen(true)}
                className="text-xs text-dw-gold hover:underline flex items-center gap-1 font-medium"
              >
                <Ruler size={13} />
                <span>Size & Measurement Guide</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSelectedSize(s)}
                  className={`py-2.5 px-3 border text-xs tracking-wider transition-all text-center ${
                    selectedSize === s
                      ? 'bg-dw-dark text-white border-dw-dark font-medium shadow-xs'
                      : 'bg-white text-stone-700 border-dw-border hover:border-dw-gold'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            {selectedSize === "Custom Measure" && (
              <p className="text-[11px] text-emerald-800 bg-emerald-50 p-2 border border-emerald-200">
                ✓ Our studio tailor will call or WhatsApp you to obtain your exact measurements before cutting.
              </p>
            )}
          </div>

          {/* Quantity and Primary Action Buttons */}
          <div className="space-y-3 pt-2">
            <div className="flex gap-3">
              {/* Quantity Stepper */}
              <div className="flex items-center border border-dw-border bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2.5 text-stone-600 hover:text-dw-dark text-xs"
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="px-3 text-xs font-bold text-dw-dark min-w-[28px] text-center">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2.5 text-stone-600 hover:text-dw-dark text-xs"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              {/* Add to Bag Button */}
              <button
                type="button"
                onClick={handleAddToCart}
                className="flex-1 py-3 px-4 bg-dw-dark text-white text-xs uppercase tracking-luxury font-semibold hover:bg-stone-800 transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                <ShoppingBag size={14} />
                <span>Add to Bag</span>
              </button>

              {/* Wishlist Heart */}
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className={`p-3 border transition-colors ${
                  isFavorited
                    ? 'border-dw-gold bg-dw-blush text-dw-gold'
                    : 'border-dw-border text-dw-dark hover:border-dw-gold'
                }`}
                aria-label="Toggle Wishlist"
              >
                <Heart size={18} className={isFavorited ? 'fill-current' : ''} />
              </button>
            </div>

            {/* Buy Now Button */}
            <button
              type="button"
              onClick={handleBuyNow}
              className="w-full py-3.5 px-4 bg-dw-gold hover:bg-dw-gold-dark text-white text-xs uppercase tracking-luxury font-bold transition-colors shadow-sm"
            >
              Buy Now (Express Checkout)
            </button>

            {/* Direct Studio WhatsApp Inquiry & Call */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsapp}?text=Hello%20D-wings%20Studio%2C%20I%20am%20interested%20in%20custom%20tailoring%20for%20${encodeURIComponent(product.name)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 border border-[#25D366] text-[#128C7E] hover:bg-[#25D366]/10 text-xs tracking-wider uppercase font-semibold flex items-center justify-center gap-1.5 transition-colors text-center"
              >
                <MessageSquare size={14} />
                <span>WhatsApp Fit</span>
              </a>

              <a
                href={BUSINESS_INFO.phoneDialUrl}
                className="py-2.5 px-3 border border-dw-border text-dw-dark hover:border-dw-gold text-xs tracking-wider uppercase font-semibold flex items-center justify-center gap-1.5 transition-colors text-center"
              >
                <Phone size={13} className="text-dw-gold" />
                <span>Call: {BUSINESS_INFO.phone}</span>
              </a>
            </div>
          </div>

          {/* Accordion Tabs */}
          <div className="border-t border-dw-border pt-4 divide-y divide-dw-border text-xs">
            
            {/* Accordion 1: Product Details */}
            <div className="py-3">
              <button
                type="button"
                onClick={() => toggleAccordion('details')}
                className="w-full flex items-center justify-between font-semibold uppercase tracking-luxury text-dw-dark text-left"
              >
                <span>Product Details & Craftsmanship</span>
                {openAccordion === 'details' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
              {openAccordion === 'details' && (
                <div className="pt-3 pb-1 text-stone-600 space-y-2">
                  <ul className="list-disc pl-4 space-y-1.5">
                    {product.details.map((d, i) => (
                      <li key={i}>{d}</li>
                    ))}
                  </ul>
                  <div className="pt-2 text-[11px] text-stone-500">
                    <span className="font-semibold text-dw-dark">Care:</span> {product.care.join(' • ')}
                  </div>
                </div>
              )}
            </div>

            {/* Accordion 2: Custom Tailoring & Measurements */}
            <div className="py-3">
              <button
                type="button"
                onClick={() => toggleAccordion('tailoring')}
                className="w-full flex items-center justify-between font-semibold uppercase tracking-luxury text-dw-dark text-left"
              >
                <span>Custom Tailoring & Measurements</span>
                {openAccordion === 'tailoring' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
              {openAccordion === 'tailoring' && (
                <div className="pt-3 pb-1 text-stone-600 space-y-2 leading-relaxed">
                  <p>
                    Every D-wings garment is individually sculpted at our studio in Sungam, Coimbatore. We do not mass-produce garments.
                  </p>
                  <p>
                    Choose "Custom Measure" at checkout, and our master patternmaker will coordinate exact measurements via WhatsApp or schedule an in-person studio fitting.
                  </p>
                </div>
              )}
            </div>

            {/* Accordion 3: Delivery & Returns */}
            <div className="py-3">
              <button
                type="button"
                onClick={() => toggleAccordion('delivery')}
                className="w-full flex items-center justify-between font-semibold uppercase tracking-luxury text-dw-dark text-left"
              >
                <span>Delivery & Returns Policy</span>
                {openAccordion === 'delivery' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
              {openAccordion === 'delivery' && (
                <div className="pt-3 pb-1 text-stone-600 space-y-2 leading-relaxed">
                  <p>
                    • Standard Bespoke Dispatch: 7 to 14 business days (due to hand Aari needlework and custom pattern drafting).
                  </p>
                  <p>
                    • Express Bridal Rush Order: Available upon direct WhatsApp consultation.
                  </p>
                  <p>
                    • Alteration Guarantee: Complimentary alterations provided within 14 days of receipt.
                  </p>
                </div>
              )}
            </div>

          </div>

        </div>

      </div>

      {/* Related Products Section */}
      <section className="pt-12 border-t border-dw-border">
        <div className="text-center max-w-xl mx-auto mb-10">
          <p className="text-xs uppercase tracking-luxury text-dw-gold font-semibold mb-1">
            Complementary Creations
          </p>
          <h2 className="font-serif text-3xl font-normal text-dw-dark">
            You May Also Admire
          </h2>
          <div className="w-12 h-[1.5px] bg-dw-gold mx-auto mt-3" />
        </div>

        <ProductGrid products={relatedProducts} />
      </section>

      {/* Size Guide Modal */}
      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
      />

    </div>
  );
};

export default ProductDetails;
