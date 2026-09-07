import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, ShieldCheck, Sparkles } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    subtotal,
    shipping,
    total,
    totalCount
  } = useCart();

  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-dw-blush mx-auto flex items-center justify-center text-dw-dark">
          <ShoppingBag size={28} />
        </div>
        <h1 className="font-serif text-3xl sm:text-4xl font-normal text-dw-dark">
          Your Shopping Bag is Empty
        </h1>
        <p className="text-xs sm:text-sm text-dw-muted max-w-md mx-auto leading-relaxed">
          You haven’t added any bespoke couture or designer blouses to your bag yet.
        </p>
        <div className="pt-4">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 py-3.5 px-8 bg-dw-dark text-white text-xs uppercase tracking-luxury font-semibold hover:bg-stone-800 transition-colors shadow-sm"
          >
            <span>Explore The Collection</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-10">
      
      {/* Page Title */}
      <div className="border-b border-dw-border pb-4 flex items-baseline justify-between">
        <div>
          <p className="text-xs uppercase tracking-luxury text-dw-gold font-semibold mb-1">
            Review Selection
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-normal text-dw-dark">
            Your Shopping Bag
          </h1>
        </div>
        <span className="text-xs text-dw-muted font-medium">
          {totalCount} {totalCount === 1 ? 'Garment' : 'Garments'}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        
        {/* Cart Items List (8 cols on lg) */}
        <div className="lg:col-span-8 space-y-4">
          {cartItems.map((item) => (
            <div
              key={item.cartItemId}
              className="flex flex-col sm:flex-row gap-4 sm:gap-6 p-4 sm:p-5 bg-white border border-dw-border shadow-xs"
            >
              {/* Product Thumbnail */}
              <div className="w-24 h-32 sm:w-28 sm:h-36 flex-shrink-0 bg-dw-blush/20 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* Info */}
              <div className="flex-1 flex flex-col justify-between space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-luxury text-dw-muted font-medium">
                      {item.categoryName}
                    </p>
                    <h3 className="font-serif text-lg sm:text-xl font-medium text-dw-dark">
                      <Link to={`/product/${item.productId}`} className="hover:text-dw-gold">
                        {item.name}
                      </Link>
                    </h3>
                    <p className="text-xs text-stone-600 mt-1">
                      Measurement / Size: <span className="font-bold text-dw-dark">{item.size}</span>
                    </p>
                  </div>

                  <p className="text-base sm:text-lg font-bold text-dw-dark whitespace-nowrap">
                    ₹{item.price.toLocaleString('en-IN')}
                  </p>
                </div>

                {/* Bottom Row: Quantity Stepper & Subtotal */}
                <div className="flex items-center justify-between pt-3 border-t border-dw-border-light">
                  <div className="flex items-center gap-4">
                    {/* Stepper */}
                    <div className="flex items-center border border-dw-border bg-dw-ivory">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                        className="px-2.5 py-1 text-stone-600 hover:text-dw-dark text-xs"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="px-3 text-xs font-semibold text-dw-dark min-w-[24px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                        className="px-2.5 py-1 text-stone-600 hover:text-dw-dark text-xs"
                        aria-label="Increase quantity"
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.cartItemId)}
                      className="text-stone-400 hover:text-red-600 transition-colors text-xs flex items-center gap-1"
                    >
                      <Trash2 size={13} />
                      <span className="hidden sm:inline">Remove</span>
                    </button>
                  </div>

                  <div className="text-right">
                    <span className="text-[11px] text-dw-muted block">Item Total</span>
                    <span className="text-sm sm:text-base font-bold text-dw-dark">
                      ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

              </div>
            </div>
          ))}

          <div className="pt-4 flex items-center justify-between">
            <Link
              to="/shop"
              className="text-xs uppercase tracking-luxury text-dw-dark hover:text-dw-gold font-medium flex items-center gap-1.5"
            >
              <span>← Continue Shopping</span>
            </Link>
          </div>
        </div>

        {/* Order Summary Sidebar (4 cols on lg) */}
        <div className="lg:col-span-4 bg-white p-6 sm:p-8 border border-dw-border shadow-soft space-y-6 lg:sticky lg:top-28">
          <h2 className="font-serif text-2xl font-medium text-dw-dark border-b border-dw-border pb-3">
            Order Summary
          </h2>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between text-stone-600">
              <span>Subtotal ({totalCount} items)</span>
              <span>₹{subtotal.toLocaleString('en-IN')}</span>
            </div>

            <div className="flex justify-between text-stone-600">
              <span>Estimated Shipping</span>
              <span>
                {shipping === 0 ? (
                  <span className="text-emerald-700 font-semibold">Complimentary</span>
                ) : (
                  `₹${shipping}`
                )}
              </span>
            </div>

            <div className="flex justify-between text-stone-600">
              <span>Bespoke Measurement Service</span>
              <span className="text-emerald-700 font-semibold">Free Included</span>
            </div>

            <div className="border-t border-dw-border pt-3 flex justify-between text-base font-bold text-dw-dark">
              <span>Total Amount</span>
              <span>₹{total.toLocaleString('en-IN')}</span>
            </div>
            <p className="text-[10px] text-dw-muted italic">
              Inclusive of GST and insured shipping across India.
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <button
              type="button"
              onClick={() => navigate('/checkout')}
              className="w-full py-4 bg-dw-dark text-white text-xs uppercase tracking-luxury font-bold hover:bg-stone-800 transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <div className="border-t border-dw-border-light pt-4 space-y-2 text-[11px] text-stone-500">
            <div className="flex items-center gap-2">
              <ShieldCheck size={14} className="text-dw-gold flex-shrink-0" />
              <span>D-wings Studio Fitting & Alteration Guarantee</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles size={14} className="text-dw-gold flex-shrink-0" />
              <span>Master Artisans in Sungam, Coimbatore</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Cart;
