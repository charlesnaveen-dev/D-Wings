import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Eye, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const ProductCard = ({ product, onQuickView, layout = 'grid' }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const isFavorited = isInWishlist(product.id);
  const primaryImg = product.images[0];
  const secondaryImg = product.images[1] || primaryImg;
  const quickSizes = (product.sizes || []).slice(0, 5);

  const handleSizeQuickAdd = (e, size) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, size, 1);
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const handleOpenQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onQuickView) onQuickView(product);
  };

  // List view layout (matching Maybell's 1-column list toggle in collection toolbar)
  if (layout === 'list') {
    return (
      <article className="group flex flex-col sm:flex-row gap-5 sm:gap-7 pb-6 border-b border-dw-border">
        <div className="relative w-full sm:w-[210px] aspect-[2/3] rounded-media overflow-hidden bg-dw-surface flex-shrink-0">
          <Link to={`/product/${product.id}`} className="block w-full h-full">
            <img
              src={primaryImg}
              alt={product.name}
              loading="lazy"
              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
          </Link>
          {(product.isNew || product.badge) && (
            <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-dw-gold-deep text-white text-[11px] font-medium pointer-events-none">
              {product.isNew ? 'New' : product.badge}
            </span>
          )}
        </div>

        <div className="flex-1 flex flex-col justify-between py-1 space-y-4">
          <div className="space-y-2">
            <p className="text-[11px] uppercase tracking-[0.06em] text-dw-muted font-medium">
              {product.categoryName}
            </p>
            <h3 className="font-serif text-xl sm:text-2xl font-normal text-dw-dark leading-snug">
              <Link to={`/product/${product.id}`} className="hover:underline">
                {product.name}
              </Link>
            </h3>
            <p className="text-base font-semibold text-dw-dark">
              ₹{product.price.toLocaleString('en-IN')}
            </p>
            <p className="text-[13px] text-dw-muted leading-relaxed line-clamp-2 max-w-2xl">
              {product.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={(e) => handleSizeQuickAdd(e, product.sizes?.[0] || 'Custom Measure')}
              className="btn-dw-primary h-[40px] min-h-0 px-5 text-xs"
            >
              <ShoppingBag size={13} />
              <span>Add to bag</span>
            </button>
            {onQuickView && (
              <button
                type="button"
                onClick={handleOpenQuickView}
                className="btn-dw-outline h-[40px] min-h-0 px-4 text-xs"
              >
                <Eye size={13} />
                <span>Quick View</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleToggleWishlist}
              aria-label={isFavorited ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
              className={`h-[40px] px-3 border rounded-btn flex items-center gap-1.5 text-xs transition-colors ${
                isFavorited
                  ? 'border-dw-gold-deep text-dw-gold-deep bg-dw-blush/50'
                  : 'border-dw-border text-dw-dark hover:border-dw-dark'
              }`}
            >
              <Heart size={14} className={isFavorited ? 'fill-current' : ''} />
              <span>{isFavorited ? 'Saved' : 'Save'}</span>
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className="group relative flex flex-col"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* 2:3 Portrait Rounded-10px Image Container (Exact Maybell proportions) */}
      <div className="relative aspect-[2/3] w-full overflow-hidden rounded-media bg-dw-surface">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <img
            src={primaryImg}
            alt={product.name}
            loading="lazy"
            className={`w-full h-full object-cover object-center transition-all duration-500 group-hover:scale-[1.03] ${
              isHovered && secondaryImg !== primaryImg ? 'opacity-0' : 'opacity-100'
            }`}
          />
          {secondaryImg !== primaryImg && (
            <img
              src={secondaryImg}
              alt={`${product.name} alternate view`}
              loading="lazy"
              className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-500 group-hover:scale-[1.03] ${
                isHovered ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}
        </Link>

        {/* Top-Right Pill Badge matching Maybell (e.g. "New" or "Signature") */}
        {(product.isNew || product.badge) && (
          <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-dw-gold-deep text-white text-[11px] font-medium leading-tight z-10 pointer-events-none">
            {product.isNew ? 'New' : product.badge}
          </span>
        )}

        {/* Top-Left Subtle Wishlist Heart + Quick View */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 z-10">
          <button
            type="button"
            onClick={handleToggleWishlist}
            aria-label={isFavorited ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
            className={`w-9 h-9 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all ${
              isFavorited
                ? 'bg-dw-dark text-white opacity-100 shadow-sm'
                : 'bg-white/90 text-dw-dark opacity-90 lg:opacity-0 lg:group-hover:opacity-100 hover:bg-white shadow-luxury-sm'
            }`}
          >
            <Heart size={14} className={isFavorited ? 'fill-current' : ''} />
          </button>

          {onQuickView && (
            <button
              type="button"
              onClick={handleOpenQuickView}
              aria-label={`Quick preview for ${product.name}`}
              className="hidden lg:flex w-8 h-8 rounded-full bg-white/90 text-dw-dark items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-white transition-all shadow-luxury-sm"
            >
              <Eye size={14} />
            </button>
          )}
        </div>

        {/* Desktop Hover Frosted Size Strip matching Maybell step_53_shot_1 */}
        {quickSizes.length > 0 && (
          <div
            className={`hidden lg:flex items-center justify-center gap-1 absolute bottom-0 inset-x-0 px-2 py-2 bg-white/85 backdrop-blur-sm transition-all duration-200 z-10 ${
              isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1 pointer-events-none'
            }`}
          >
            {quickSizes.map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={(e) => handleSizeQuickAdd(e, sz)}
                title={`Quick add size ${sz}`}
                className="px-1.5 py-0.5 text-[11px] font-medium text-dw-dark hover:bg-dw-dark hover:text-white rounded-[2px] transition-colors whitespace-nowrap"
              >
                {sz === 'Custom Measure' ? 'Custom' : sz}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Product Title & Price below image (clean Maybell borderless typography) */}
      <div className="pt-2.5 sm:pt-3 space-y-1 text-left">
        <h3 className="font-sans text-[13.5px] sm:text-[14px] font-normal text-dw-dark leading-[1.35] truncate">
          <Link to={`/product/${product.id}`} className="hover:underline underline-offset-2">
            {product.name}
          </Link>
        </h3>
        <div className="flex items-center justify-between gap-2">
          <p className="text-[13.5px] sm:text-[14px] font-semibold text-dw-dark">
            ₹{product.price.toLocaleString('en-IN')}
          </p>
          <span className="text-[11px] text-dw-muted hidden sm:inline truncate">
            {product.categoryName}
          </span>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
