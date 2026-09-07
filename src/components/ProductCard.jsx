import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const ProductCard = ({ product, onQuickView }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const isFavorited = isInWishlist(product.id);
  const primaryImg = product.images[0];
  const secondaryImg = product.images[1] || primaryImg;

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    // Quick add default size
    const defaultSize = product.sizes ? product.sizes[0] : "Custom Measure";
    addToCart(product, defaultSize, 1);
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

  return (
    <div
      className="group relative flex flex-col bg-white border border-dw-border-light hover:border-dw-nude transition-all duration-300 shadow-xs hover:shadow-soft"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container with Dual Image Swap */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-dw-blush/30">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <img
            src={primaryImg}
            alt={product.name}
            loading="lazy"
            className={`w-full h-full object-cover object-center transition-opacity duration-500 ${
              isHovered && secondaryImg !== primaryImg ? 'opacity-0' : 'opacity-100'
            }`}
          />
          {secondaryImg !== primaryImg && (
            <img
              src={secondaryImg}
              alt={`${product.name} alternate view`}
              loading="lazy"
              className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ${
                isHovered ? 'opacity-100' : 'opacity-0'
              }`}
            />
          )}
        </Link>

        {/* Badge */}
        {product.badge && (
          <div className="absolute top-3 left-3 bg-dw-dark/90 backdrop-blur-xs text-dw-nude text-[10px] tracking-luxury uppercase px-2.5 py-1 font-medium z-10 pointer-events-none">
            {product.badge}
          </div>
        )}

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-label={isFavorited ? "Remove from wishlist" : "Add to wishlist"}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all z-10 ${
            isFavorited
              ? 'bg-dw-gold text-white shadow-sm'
              : 'bg-white/80 backdrop-blur-xs text-dw-dark hover:bg-white hover:text-dw-gold'
          }`}
        >
          <Heart size={15} className={isFavorited ? 'fill-current' : ''} />
        </button>

        {/* Desktop Quick Actions Overlay */}
        <div
          className={`hidden lg:flex absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-black/60 to-transparent items-center justify-between gap-2 transition-opacity duration-300 z-10 ${
            isHovered ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <button
            type="button"
            onClick={handleQuickAdd}
            className="flex-1 py-2 px-3 bg-dw-dark text-white text-[11px] uppercase tracking-luxury font-medium hover:bg-stone-800 transition-colors flex items-center justify-center gap-1.5 shadow-sm"
          >
            <ShoppingBag size={13} />
            <span>Quick Add</span>
          </button>
          
          <button
            type="button"
            onClick={handleOpenQuickView}
            className="p-2 bg-white/90 text-dw-dark hover:bg-white hover:text-dw-gold transition-colors text-xs"
            aria-label="Quick preview"
            title="Quick Preview"
          >
            <Eye size={15} />
          </button>
        </div>
      </div>

      {/* Product Details info */}
      <div className="p-3.5 sm:p-4 flex flex-col flex-grow justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-luxury text-dw-muted font-medium mb-1 truncate">
            {product.categoryName}
          </p>
          <h3 className="font-serif text-base sm:text-lg font-medium text-dw-dark leading-snug line-clamp-2 hover:text-dw-gold transition-colors">
            <Link to={`/product/${product.id}`}>{product.name}</Link>
          </h3>
        </div>

        <div className="mt-3 pt-2 border-t border-dw-border-light flex items-center justify-between">
          <p className="text-sm sm:text-base font-semibold text-dw-dark">
            ₹{product.price.toLocaleString('en-IN')}
          </p>

          {/* Available Sizes Hint */}
          <div className="text-[10px] text-dw-muted font-medium tracking-wider">
            {product.sizes ? `${product.sizes.length} Sizes` : 'Custom Fit'}
          </div>
        </div>

        {/* Mobile Quick Add Button (Visible on mobile & tablet) */}
        <div className="mt-3 lg:hidden flex items-center gap-2">
          <button
            type="button"
            onClick={handleQuickAdd}
            className="w-full py-2 bg-dw-ivory-dark hover:bg-dw-blush text-dw-dark text-[11px] uppercase tracking-luxury font-semibold border border-dw-border transition-colors flex items-center justify-center gap-1.5"
          >
            <ShoppingBag size={12} />
            <span>Add to Bag</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
