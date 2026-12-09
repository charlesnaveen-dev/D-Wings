import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { X, ShoppingBag, Heart, Ruler } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

const QuickViewModal = ({ product, isOpen, onClose, onOpenSizeGuide }) => {
  const dialogRef = useRef(null);
  const [selectedImg, setSelectedImg] = useState(0);
  const [selectedSize, setSelectedSize] = useState('Custom Measure');
  const [quantity, setQuantity] = useState(1);

  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  useEffect(() => {
    if (product) {
      setSelectedImg(0);
      setSelectedSize(product.sizes ? product.sizes[0] : 'Custom Measure');
      setQuantity(1);
    }
  }, [product]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && product) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen, product]);

  const handleBackdropPointerDown = (e) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  if (!isOpen || !product) {
    return <dialog ref={dialogRef} className="hidden" aria-hidden="true" />;
  }

  const isFavorited = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, selectedSize, quantity);
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onPointerDown={handleBackdropPointerDown}
      aria-labelledby="quickview-title"
      className="m-auto w-[calc(100%-24px)] max-w-3xl bg-white p-0 border border-dw-border rounded-media shadow-elevated overflow-hidden"
    >
      <div className="relative grid grid-cols-1 md:grid-cols-2 max-h-[88dvh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          autoFocus
          className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/90 text-dw-dark hover:bg-dw-surface flex items-center justify-center z-10 border border-dw-border"
          aria-label="Close quick view"
        >
          <X size={18} />
        </button>

        {/* Left Image Column */}
        <div className="p-5 sm:p-6 bg-dw-surface">
          <div className="aspect-[2/3] w-full rounded-media overflow-hidden bg-white mb-3">
            <img
              src={product.images[selectedImg] || product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover object-center"
            />
          </div>

          {product.images.length > 1 && (
            <div className="flex gap-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedImg(idx)}
                  className={`w-14 aspect-[2/3] rounded-[4px] overflow-hidden border transition-all ${
                    selectedImg === idx
                      ? 'border-dw-dark ring-1 ring-dw-dark'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`${product.name} view ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Product Details */}
        <div className="p-6 sm:p-7 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <p className="text-[11px] uppercase tracking-[0.08em] text-dw-gold-deep font-semibold">
              {product.categoryName}
            </p>
            <h1 id="quickview-title" className="font-serif text-2xl font-normal text-dw-dark leading-snug">
              {product.name}
            </h1>
            <p className="text-xl font-semibold text-dw-dark">
              ₹{product.price.toLocaleString('en-IN')}
            </p>
            <p className="text-[13px] text-dw-muted leading-relaxed line-clamp-3">
              {product.description}
            </p>

            {/* Size Selector */}
            <div className="pt-2 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-dw-dark">
                  Size: <strong className="font-semibold">{selectedSize}</strong>
                </span>
                {onOpenSizeGuide && (
                  <button
                    type="button"
                    onClick={onOpenSizeGuide}
                    className="inline-flex items-center gap-1 text-dw-dark underline underline-offset-2 hover:text-dw-gold-deep font-medium"
                  >
                    <Ruler size={13} />
                    <span>Size Chart</span>
                  </button>
                )}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSelectedSize(s)}
                    className={`min-h-[36px] px-3 py-1.5 text-xs rounded-btn border transition-colors ${
                      selectedSize === s
                        ? 'bg-dw-dark text-white border-dw-dark font-semibold'
                        : 'bg-white text-dw-dark border-dw-border hover:border-dw-dark'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-dw-border">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleAddToCart}
                className="btn-dw-primary flex-1"
              >
                <ShoppingBag size={14} />
                <span>Add to bag — ₹{product.price.toLocaleString('en-IN')}</span>
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                className={`w-[46px] h-[46px] border rounded-btn flex items-center justify-center transition-colors ${
                  isFavorited
                    ? 'border-dw-gold-deep bg-dw-blush/60 text-dw-gold-deep'
                    : 'border-dw-border text-dw-dark hover:border-dw-dark'
                }`}
                aria-label="Toggle wishlist"
              >
                <Heart size={18} className={isFavorited ? 'fill-current' : ''} />
              </button>
            </div>

            <Link
              to={`/product/${product.id}`}
              onClick={onClose}
              className="block text-center text-xs font-medium text-dw-dark underline underline-offset-4 hover:text-dw-gold-deep"
            >
              View full garment details
            </Link>
          </div>
        </div>
      </div>
    </dialog>
  );
};

export default QuickViewModal;
