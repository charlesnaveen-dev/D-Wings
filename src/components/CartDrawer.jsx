import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, Plus, Minus, ShoppingBag, FileText } from 'lucide-react';
import { useCart } from '../context/CartContext';

const CartDrawer = () => {
  const {
    cartItems,
    isCartOpen,
    closeCart,
    removeFromCart,
    updateQuantity,
    subtotal,
    totalCount,
    orderNote,
    setOrderNote,
  } = useCart();

  const [isNoteOpen, setIsNoteOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isCartOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/45 transition-opacity"
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Slide-over panel: 440px width matching Maybell */}
      <div className="fixed inset-y-0 right-0 w-full max-w-[440px] bg-white shadow-drawer z-10 flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-dw-border flex items-center justify-between">
          <h2 className="font-serif text-[20px] font-normal text-dw-dark">
            Shopping bag {totalCount > 0 && <span className="text-sm text-dw-muted">({totalCount})</span>}
          </h2>
          <button
            type="button"
            onClick={closeCart}
            className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center text-dw-dark hover:text-dw-gold-deep transition-colors"
            aria-label="Close shopping bag"
          >
            <X size={20} />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-5 space-y-5">
          {cartItems.length === 0 ? (
            <div className="text-center py-16 px-4 space-y-4">
              <ShoppingBag size={42} className="mx-auto text-dw-muted stroke-1" />
              <div className="space-y-1">
                <p className="font-serif text-xl text-dw-dark">Your bag is empty</p>
                <p className="text-[13px] text-dw-muted">
                  Explore handcrafted bridal couture, Aari blouses, and bespoke saree frocks.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  closeCart();
                  navigate('/shop');
                }}
                className="btn-dw-primary px-8"
              >
                Explore Collections
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.cartItemId} className="flex gap-4 pb-5 border-b border-dw-border last:border-b-0">
                <Link
                  to={`/product/${item.productId}`}
                  onClick={closeCart}
                  className="w-[76px] aspect-[2/3] rounded-[6px] overflow-hidden bg-dw-surface flex-shrink-0"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover object-center"
                  />
                </Link>

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <Link
                      to={`/product/${item.productId}`}
                      onClick={closeCart}
                      className="text-[13.5px] font-normal text-dw-dark hover:underline leading-snug line-clamp-2"
                    >
                      {item.name}
                    </Link>
                    <p className="text-[12px] text-dw-muted mt-1">{item.size}</p>
                    <p className="text-[13.5px] font-semibold text-dw-dark mt-1">
                      ₹{item.price.toLocaleString('en-IN')}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 mt-3">
                    <div className="inline-flex items-center bg-dw-surface-alt rounded-btn h-[32px]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                        className="w-8 h-full flex items-center justify-center text-dw-dark hover:text-dw-gold-deep"
                        aria-label={`Decrease quantity for ${item.name}`}
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-7 text-center text-xs font-semibold text-dw-dark">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                        className="w-8 h-full flex items-center justify-center text-dw-dark hover:text-dw-gold-deep"
                        aria-label={`Increase quantity for ${item.name}`}
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item.cartItemId)}
                      className="text-[12px] text-dw-muted hover:text-dw-dark underline underline-offset-2 transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer matching Maybell Cart Drawer */}
        {cartItems.length > 0 && (
          <div className="border-t border-dw-border bg-white">
            {/* Order Note strip */}
            <div className="bg-dw-surface-alt px-6 py-3 flex items-center justify-center border-b border-dw-border">
              <button
                type="button"
                onClick={() => setIsNoteOpen((prev) => !prev)}
                className="inline-flex items-center gap-2 px-4 py-1.5 bg-white border border-dw-border rounded-btn text-xs font-medium text-dw-dark hover:border-dw-dark transition-colors"
              >
                <FileText size={14} />
                <span>{orderNote ? 'Edit Measurement / Order Note' : 'Add Measurement / Order Note'}</span>
              </button>
            </div>

            {isNoteOpen && (
              <div className="px-6 py-3 bg-dw-surface border-b border-dw-border">
                <label htmlFor="drawer-order-note" className="block text-[11px] font-medium text-dw-dark mb-1.5">
                  Measurement preferences, sleeve length, or event date:
                </label>
                <textarea
                  id="drawer-order-note"
                  rows={2}
                  value={orderNote}
                  onChange={(e) => setOrderNote(e.target.value)}
                  placeholder="Optional custom tailoring notes..."
                  className="w-full bg-white border border-dw-border rounded-input p-2 text-xs text-dw-dark focus:outline-none focus:border-dw-dark"
                />
              </div>
            )}

            <div className="px-6 py-5 space-y-4">
              <div className="flex items-baseline justify-between">
                <span className="font-serif text-[20px] font-normal text-dw-dark">Subtotal</span>
                <span className="text-[16px] font-bold text-dw-dark">
                  ₹{subtotal.toLocaleString('en-IN')}
                </span>
              </div>
              <p className="text-[12px] text-dw-muted">
                Inclusive of all taxes.{' '}
                <Link to="/shipping-policy" onClick={closeCart} className="underline">
                  Insured shipping
                </Link>{' '}
                {subtotal >= 4000 ? 'is complimentary.' : 'calculated at checkout.'}
              </p>

              {/* Side-by-side View Bag + Checkout buttons */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    closeCart();
                    navigate('/cart');
                  }}
                  className="btn-dw-outline w-full h-[46px]"
                >
                  View bag
                </button>
                <button
                  type="button"
                  onClick={() => {
                    closeCart();
                    navigate('/checkout');
                  }}
                  className="btn-dw-primary w-full h-[46px]"
                >
                  Checkout
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
