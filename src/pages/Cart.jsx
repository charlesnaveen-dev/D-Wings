import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Minus, ShoppingBag, ShieldCheck, ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Cart = () => {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    subtotal,
    shipping,
    total,
    totalCount,
    orderNote,
    setOrderNote,
  } = useCart();

  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="bg-white py-20 px-4">
        <div className="max-w-lg mx-auto text-center space-y-5">
          <ShoppingBag size={46} strokeWidth={1.2} className="mx-auto text-dw-muted" />
          <h1 className="font-serif text-[28px] sm:text-[34px] font-normal text-dw-dark">
            Your shopping bag is empty
          </h1>
          <p className="text-[13.5px] text-dw-muted leading-relaxed">
            Discover our handcrafted bridal lehengas, signature Aari blouses, pre-pleated saree frocks, and festive kurthi sets.
          </p>
          <div className="pt-2">
            <Link to="/shop" className="btn-dw-primary px-9">
              Continue shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white pb-16">
      <div className="site-container pt-6 sm:pt-10 space-y-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-[12.5px] text-dw-muted flex items-center gap-1.5">
          <Link to="/" className="hover:text-dw-dark">Home</Link>
          <ChevronRight size={13} />
          <span className="text-dw-dark">Shopping bag</span>
        </nav>

        {/* Top Studio Assurance Strip matching Maybell Cart top notice layout */}
        <div className="text-center py-2 space-y-1">
          <h1 className="font-serif text-[28px] sm:text-[34px] font-normal text-dw-dark">
            Shopping bag ({totalCount})
          </h1>
          <p className="text-[13px] text-dw-muted">
            Every creation includes personal measurement verification by our Sungam master tailors before cutting.
          </p>
        </div>

        {/* 2-Column Split matching Maybell step_28_shot_1 (Left 884px table | Right 365px grey summary) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* LEFT TABLE + ORDER NOTE (8 cols) */}
          <div className="lg:col-span-8 space-y-7">
            {/* Desktop Table Header */}
            <div className="hidden sm:grid grid-cols-12 gap-4 pb-3 border-b border-dw-border text-[13px] font-semibold text-dw-dark">
              <div className="col-span-6">Product</div>
              <div className="col-span-2 text-center">Price</div>
              <div className="col-span-2 text-center">Quantity</div>
              <div className="col-span-2 text-right">Total</div>
            </div>

            {/* Cart Rows */}
            <div className="divide-y divide-dw-border border-b border-dw-border">
              {cartItems.map((item) => (
                <div
                  key={item.cartItemId}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center"
                >
                  {/* Product cell */}
                  <div className="sm:col-span-6 flex gap-4 items-start">
                    <Link
                      to={`/product/${item.productId}`}
                      className="w-[82px] aspect-[2/3] rounded-[6px] overflow-hidden bg-dw-surface flex-shrink-0"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover object-center"
                      />
                    </Link>

                    <div className="space-y-1">
                      <Link
                        to={`/product/${item.productId}`}
                        className="text-[14px] font-normal text-dw-dark hover:underline leading-snug block"
                      >
                        {item.name}
                      </Link>
                      <p className="text-[12.5px] text-dw-muted">{item.size}</p>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.cartItemId)}
                        className="text-[12.5px] text-dw-muted hover:text-dw-dark underline underline-offset-2 pt-1 block"
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  {/* Unit Price */}
                  <div className="sm:col-span-2 flex sm:justify-center justify-between text-[13.5px] text-dw-dark">
                    <span className="sm:hidden text-dw-muted">Price:</span>
                    <span>₹{item.price.toLocaleString('en-IN')}</span>
                  </div>

                  {/* Quantity */}
                  <div className="sm:col-span-2 flex sm:justify-center justify-between items-center">
                    <span className="sm:hidden text-[13.5px] text-dw-muted">Quantity:</span>
                    <div className="inline-flex items-center bg-dw-surface-alt rounded-btn h-[36px]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                        className="w-9 h-full flex items-center justify-center text-dw-dark hover:text-dw-gold-deep"
                        aria-label={`Decrease quantity for ${item.name}`}
                      >
                        <Minus size={12} />
                      </button>
                      <span className="w-8 text-center text-xs font-semibold text-dw-dark">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                        className="w-9 h-full flex items-center justify-center text-dw-dark hover:text-dw-gold-deep"
                        aria-label={`Increase quantity for ${item.name}`}
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>

                  {/* Line Total */}
                  <div className="sm:col-span-2 flex sm:justify-end justify-between text-[14px] font-semibold text-dw-dark">
                    <span className="sm:hidden text-dw-muted font-normal">Total:</span>
                    <span>₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Order / Measurement Note */}
            <div className="max-w-[460px] space-y-2">
              <label htmlFor="cart-order-note" className="block text-[13px] font-semibold text-dw-dark">
                Add Order / Measurement Note
              </label>
              <textarea
                id="cart-order-note"
                rows={4}
                value={orderNote}
                onChange={(e) => setOrderNote(e.target.value)}
                placeholder="Share sleeve preferences, neck depth notes, event date, or fitting remarks..."
                className="w-full bg-white border border-[#D4D4D4] rounded-input p-3 text-[13px] text-dw-dark placeholder:text-dw-muted focus:outline-none focus:border-dw-dark"
              />
            </div>
          </div>

          {/* RIGHT SUMMARY CARD (4 cols, #F5F5F5 bg matching Maybell step_28_shot_1) */}
          <div className="lg:col-span-4 bg-dw-surface-alt rounded-[6px] p-6 sm:p-8 space-y-5 lg:sticky lg:top-[160px]">
            <div className="flex items-baseline justify-between">
              <span className="font-serif text-[22px] font-normal text-dw-dark">Subtotal</span>
              <span className="text-[18px] font-bold text-dw-dark">
                ₹{subtotal.toLocaleString('en-IN')}
              </span>
            </div>

            <div className="space-y-1.5 text-[12.5px] text-dw-muted border-b border-dw-border pb-4">
              <div className="flex justify-between">
                <span>Insured Domestic Shipping</span>
                <span className="font-semibold text-dw-dark">
                  {shipping === 0 ? 'Complimentary' : `₹${shipping.toLocaleString('en-IN')}`}
                </span>
              </div>
              <div className="flex justify-between text-dw-dark font-semibold pt-1">
                <span>Total Estimated</span>
                <span>₹{total.toLocaleString('en-IN')}</span>
              </div>
              <p className="pt-1">
                Taxes included.{' '}
                <Link to="/shipping-policy" className="underline">
                  Shipping policy
                </Link>{' '}
                applied at checkout.
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate('/checkout')}
              className="btn-dw-primary w-full h-[46px]"
            >
              Check out
            </button>

            <div className="pt-2 space-y-2.5 text-center">
              <p className="inline-flex items-center justify-center gap-1.5 text-[12px] font-semibold text-dw-dark">
                <ShieldCheck size={15} />
                <span>Guarantee Safe Checkout</span>
              </p>
              <div className="flex items-center justify-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-dw-dark">
                <span className="px-2 py-1 border border-dw-border rounded-[2px] bg-white">UPI</span>
                <span className="px-2 py-1 border border-dw-border rounded-[2px] bg-white">VISA</span>
                <span className="px-2 py-1 border border-dw-border rounded-[2px] bg-white">RUPAY</span>
                <span className="px-2 py-1 border border-dw-border rounded-[2px] bg-white">COD</span>
              </div>
            </div>

            <Link
              to="/shop"
              className="block text-center text-xs font-medium text-dw-dark underline underline-offset-4 hover:text-dw-gold-deep"
            >
              Continue browsing collections
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
