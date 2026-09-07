import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, ShoppingBag, Heart, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const QuickViewModal = ({ product, isOpen, onClose, onOpenSizeGuide }) => {
  if (!isOpen || !product) return null;

  const [selectedImg, setSelectedImg] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes ? product.sizes[0] : "Custom Measure");
  const [quantity, setQuantity] = useState(1);

  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const isFavorited = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, selectedSize, quantity);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />
      <div className="flex min-h-full items-center justify-center p-4 text-center">
        <div className="w-full max-w-3xl transform overflow-hidden bg-white text-left align-middle shadow-2xl transition-all border border-dw-border relative">
          
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-stone-400 hover:text-dw-dark z-10"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-2">
            
            {/* Gallery Left */}
            <div className="p-6 bg-dw-blush/20 flex flex-col justify-between">
              <div className="aspect-[3/4] w-full overflow-hidden bg-white mb-3">
                <img
                  src={product.images[selectedImg] || product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex gap-2">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedImg(idx)}
                      className={`w-14 h-16 border overflow-hidden transition-all ${
                        selectedImg === idx ? 'border-dw-gold ring-1 ring-dw-gold' : 'border-dw-border opacity-70'
                      }`}
                    >
                      <img src={img} alt="thumb" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info Right */}
            <div className="p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-luxury text-dw-muted font-medium mb-1">
                  {product.categoryName}
                </p>
                <h3 className="font-serif text-2xl font-medium text-dw-dark mb-2">
                  {product.name}
                </h3>
                <p className="text-xl font-bold text-dw-dark mb-4">
                  ₹{product.price.toLocaleString('en-IN')}
                </p>
                <p className="text-xs text-stone-600 leading-relaxed line-clamp-3 mb-6">
                  {product.description}
                </p>

                {/* Size Selector */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold uppercase tracking-luxury text-dw-dark">
                      Select Size: {selectedSize}
                    </span>
                    {onOpenSizeGuide && (
                      <button
                        type="button"
                        onClick={onOpenSizeGuide}
                        className="text-[11px] text-dw-gold hover:underline font-medium"
                      >
                        Size Guide
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSelectedSize(s)}
                        className={`text-xs py-1.5 px-3 border transition-all ${
                          selectedSize === s
                            ? 'bg-dw-dark text-white border-dw-dark font-medium'
                            : 'bg-white text-stone-700 border-dw-border hover:border-dw-gold'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-3 pt-4 border-t border-dw-border">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="flex-1 py-3 bg-dw-dark text-white text-xs uppercase tracking-luxury font-semibold hover:bg-stone-800 transition-colors flex items-center justify-center gap-2"
                  >
                    <ShoppingBag size={14} />
                    <span>Add to Bag</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    className={`p-3 border transition-colors ${
                      isFavorited
                        ? 'border-dw-gold bg-dw-blush text-dw-gold'
                        : 'border-dw-border text-dw-dark hover:border-dw-gold'
                    }`}
                    aria-label="Wishlist"
                  >
                    <Heart size={16} className={isFavorited ? 'fill-current' : ''} />
                  </button>
                </div>

                <Link
                  to={`/product/${product.id}`}
                  onClick={onClose}
                  className="w-full py-2 text-center text-xs uppercase tracking-luxury text-stone-600 hover:text-dw-dark flex items-center justify-center gap-1.5"
                >
                  <span>View Full Product Details</span>
                  <ArrowRight size={12} />
                </Link>
              </div>

            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;
