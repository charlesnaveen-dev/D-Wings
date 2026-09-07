import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartDrawer = () => {
  const {
    cartItems,
    isCartOpen,
    closeCart,
    removeFromCart,
    updateQuantity,
    subtotal,
    shipping,
    total,
    totalCount
  } = useCart();

  const navigate = useNavigate();

  if (!isCartOpen) return null;

  const handleProceedToCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity duration-300"
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Slide-over panel */}
      <div className="fixed inset-y-0 right-0 max-w-md w-full bg-dw-ivory shadow-drawer z-10 flex flex-col justify-between">
        
        {/* Header */}
        <div className="p-5 border-b border-dw-border flex items-center justify-between bg-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag size={20} className="text-dw-gold" />
            <h2 className="font-serif text-xl font-medium text-dw-dark">
              Your Shopping Bag
            </h2>
            <span className="text-xs text-dw-muted font-medium">
              ({totalCount} {totalCount === 1 ? 'piece' : 'pieces'})
            </span>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="p-1.5 text-dw-dark hover:text-dw-gold transition-colors"
            aria-label="Close cart drawer"
          >
            <X size={22} />
          </button>
        </div>

        {/* Free Shipping / Bespoke Atelier Notice */}
        <div className="bg-dw-blush/60 px-5 py-2.5 border-b border-dw-border/60 text-[11px] text-stone-700 flex items-center justify-between">
          <span>✨ Complimentary insured studio shipping on orders over ₹4,000</span>
        </div>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cartItems.length === 0 ? (
            <div className="text-center py-16 px-4">
              <ShoppingBag size={44} className="mx-auto text-dw-nude mb-4 stroke-1" />
              <p className="font-serif text-xl text-dw-dark mb-2">Your shopping bag is empty</p>
              <p className="text-xs text-dw-muted mb-6">
                Discover our hand-embroidered bridal couture and designer blouses.
              </p>
              <button
                type="button"
                onClick={closeCart}
                className="inline-block py-2.5 px-6 bg-dw-dark text-white text-xs uppercase tracking-luxury font-medium hover:bg-stone-800 transition-colors"
              >
                Explore Collection
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.cartItemId}
                className="flex gap-4 p-3 bg-white border border-dw-border-light rounded-xs"
              >
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-24 object-cover object-center flex-shrink-0 bg-dw-blush/20"
                />

                {/* Details */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-serif text-sm font-medium text-dw-dark leading-snug line-clamp-1">
                        {item.name}
                      </h4>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.cartItemId)}
                        className="text-stone-400 hover:text-red-600 transition-colors p-1"
                        aria-label={`Remove ${item.name} from bag`}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    <p className="text-[11px] text-dw-muted mt-0.5">
                      Fit: <span className="font-semibold text-dw-dark">{item.size}</span>
                    </p>
                    <p className="text-xs font-semibold text-dw-dark mt-1">
                      ₹{item.price.toLocaleString('en-IN')}
                    </p>
                  </div>

                  {/* Quantity Controller */}
                  <div className="flex items-center justify-between pt-2 border-t border-dw-border-light mt-2">
                    <div className="flex items-center border border-dw-border bg-dw-ivory">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                        className="p-1 px-2 text-stone-600 hover:text-dw-dark"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="px-2 text-xs font-medium text-dw-dark min-w-[20px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                        className="p-1 px-2 text-stone-600 hover:text-dw-dark"
                        aria-label="Increase quantity"
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    <span className="text-xs font-bold text-dw-dark">
                      ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer Checkout Summary */}
        {cartItems.length > 0 && (
          <div className="p-5 border-t border-dw-border bg-white space-y-4">
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-stone-600">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Estimated Shipping</span>
                <span>{shipping === 0 ? <span className="text-emerald-700 font-medium">Free</span> : `₹${shipping}`}</span>
              </div>
              <div className="flex justify-between text-sm font-semibold text-dw-dark pt-2 border-t border-dw-border-light">
                <span>Estimated Total</span>
                <span>₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={handleProceedToCheckout}
                className="w-full py-3.5 px-4 bg-dw-dark text-white text-xs uppercase tracking-luxury font-semibold hover:bg-stone-800 transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight size={14} />
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={closeCart}
                  className="py-2.5 px-3 border border-dw-border text-center text-xs uppercase tracking-luxury text-stone-700 hover:text-dw-dark transition-colors"
                >
                  Keep Shopping
                </button>
                <Link
                  to="/cart"
                  onClick={closeCart}
                  className="py-2.5 px-3 border border-dw-border text-center text-xs uppercase tracking-luxury text-stone-700 hover:text-dw-dark transition-colors"
                >
                  View Full Bag
                </Link>
              </div>
            </div>

            <div className="flex items-center justify-center gap-1.5 text-[10px] text-stone-500 pt-1">
              <ShieldCheck size={12} className="text-dw-gold" />
              <span>D-wings Bespoke Fitting Guarantee & Secure Demo Order</span>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default CartDrawer;
