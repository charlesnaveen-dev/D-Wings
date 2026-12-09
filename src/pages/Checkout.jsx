import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, CreditCard, QrCode, Banknote, AlertCircle, ArrowLeft, Loader2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Checkout = () => {
  const { cartItems, subtotal, shipping, total, orderNote, clearCart } = useCart();
  const navigate = useNavigate();

  const [customerInfo, setCustomerInfo] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: 'Coimbatore',
    state: 'Tamil Nadu',
    pincode: '641018',
    fittingPreference: 'Studio Walk-in Fitting (Sungam, Coimbatore)'
  });

  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [upiId, setUpiId] = useState('demo-customer@upi');
  const [cardNumber, setCardNumber] = useState('•••• •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('•••');
  const [formError, setFormError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  if (cartItems.length === 0 && !isProcessing) {
    return (
      <div className="max-w-xl mx-auto py-20 px-4 text-center space-y-4">
        <h1 className="font-serif text-3xl text-dw-dark">Your bag is empty</h1>
        <p className="text-sm text-dw-muted">Please add garments before proceeding to checkout.</p>
        <Link to="/shop" className="btn-dw-primary px-8">
          Return to Collections
        </Link>
      </div>
    );
  }

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!customerInfo.fullName.trim() || !customerInfo.phone.trim() || !customerInfo.address.trim()) {
      setFormError('Please fill in your full name, phone number, and street address.');
      return;
    }
    setFormError('');
    setIsProcessing(true);

    const demoOrderId = `DW-${Math.floor(100000 + Math.random() * 900000)}`;

    const orderData = {
      orderId: demoOrderId,
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }),
      customer: customerInfo,
      orderNote,
      items: cartItems,
      subtotal,
      shipping,
      total,
      paymentMethod:
        paymentMethod === 'upi'
          ? 'UPI (Demo)'
          : paymentMethod === 'card'
          ? 'Credit/Debit Card (Demo)'
          : 'Cash on Delivery (Demo)'
    };

    sessionStorage.setItem('dwings_last_order', JSON.stringify(orderData));

    setTimeout(() => {
      clearCart();
      setIsProcessing(false);
      navigate('/order-success');
    }, 1500);
  };

  return (
    <div className="bg-white pb-16">
      <div className="site-container pt-6 sm:pt-10 space-y-8">
        <div className="border-b border-dw-border pb-4 flex items-center justify-between">
          <Link
            to="/cart"
            className="text-[13px] font-medium text-dw-dark hover:text-dw-gold-deep inline-flex items-center gap-1.5"
          >
            <ArrowLeft size={15} />
            <span>Back to Shopping Bag</span>
          </Link>
          <div className="flex items-center gap-1.5 text-xs text-dw-muted">
            <Lock size={14} className="text-dw-gold-deep" />
            <span>Demo Checkout Mode</span>
          </div>
        </div>

        {/* Demo Mode Notice */}
        <div className="bg-[#FAF6EE] border border-[#EFE5D2] rounded-box p-4 text-xs text-dw-dark flex items-start gap-3">
          <AlertCircle size={17} className="text-dw-gold-deep flex-shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <p className="font-semibold uppercase tracking-wider text-[11px]">
              Demo E-Commerce Mode
            </p>
            <p className="mt-0.5 text-dw-muted">
              This is a client demonstration storefront for <strong>D-wings Fashion</strong>. No real payment will be charged, and no real financial information is collected.
            </p>
          </div>
        </div>

        {formError && (
          <div role="alert" className="p-3.5 bg-red-50 border border-red-200 rounded-box text-xs text-red-800">
            {formError}
          </div>
        )}

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* LEFT: Customer & Delivery Form (NO EMAIL per client instruction) */}
          <div className="lg:col-span-7 space-y-6">
            <section className="bg-white p-6 sm:p-8 border border-dw-border rounded-box space-y-4">
              <h2 className="font-serif text-xl font-normal text-dw-dark border-b border-dw-border pb-3">
                1. Customer Information
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="chk-name" className="block text-xs font-semibold text-dw-dark">
                    Full Name *
                  </label>
                  <input
                    id="chk-name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="e.g. Ananya Ramakrishnan"
                    value={customerInfo.fullName}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, fullName: e.target.value })}
                    className="w-full h-[44px] bg-white border border-[#D4D4D4] rounded-input px-3.5 text-sm text-dw-dark focus:outline-none focus:border-dw-dark"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="chk-phone" className="block text-xs font-semibold text-dw-dark">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    id="chk-phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="+91 95003 64549"
                    value={customerInfo.phone}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                    className="w-full h-[44px] bg-white border border-[#D4D4D4] rounded-input px-3.5 text-sm text-dw-dark focus:outline-none focus:border-dw-dark"
                  />
                </div>
              </div>
              <p className="text-xs text-dw-muted">
                Our Sungam studio coordinator will call or WhatsApp this number to confirm custom measurement details.
              </p>
            </section>

            <section className="bg-white p-6 sm:p-8 border border-dw-border rounded-box space-y-4">
              <h2 className="font-serif text-xl font-normal text-dw-dark border-b border-dw-border pb-3">
                2. Delivery &amp; Fitting Preference
              </h2>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="chk-address" className="block text-xs font-semibold text-dw-dark">
                    Street Address / Apartment *
                  </label>
                  <input
                    id="chk-address"
                    type="text"
                    required
                    autoComplete="street-address"
                    placeholder="e.g. Door No. 24, Trichy Road, Sungam"
                    value={customerInfo.address}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, address: e.target.value })}
                    className="w-full h-[44px] bg-white border border-[#D4D4D4] rounded-input px-3.5 text-sm text-dw-dark focus:outline-none focus:border-dw-dark"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="chk-city" className="block text-xs font-semibold text-dw-dark">
                      City *
                    </label>
                    <input
                      id="chk-city"
                      type="text"
                      required
                      value={customerInfo.city}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, city: e.target.value })}
                      className="w-full h-[44px] bg-white border border-[#D4D4D4] rounded-input px-3.5 text-sm text-dw-dark focus:outline-none focus:border-dw-dark"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="chk-state" className="block text-xs font-semibold text-dw-dark">
                      State *
                    </label>
                    <input
                      id="chk-state"
                      type="text"
                      required
                      value={customerInfo.state}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, state: e.target.value })}
                      className="w-full h-[44px] bg-white border border-[#D4D4D4] rounded-input px-3.5 text-sm text-dw-dark focus:outline-none focus:border-dw-dark"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="chk-pin" className="block text-xs font-semibold text-dw-dark">
                      PIN Code *
                    </label>
                    <input
                      id="chk-pin"
                      type="text"
                      inputMode="numeric"
                      required
                      value={customerInfo.pincode}
                      onChange={(e) => setCustomerInfo({ ...customerInfo, pincode: e.target.value })}
                      className="w-full h-[44px] bg-white border border-[#D4D4D4] rounded-input px-3.5 text-sm text-dw-dark focus:outline-none focus:border-dw-dark"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="chk-fitting" className="block text-xs font-semibold text-dw-dark">
                    Fitting / Collection Preference
                  </label>
                  <select
                    id="chk-fitting"
                    value={customerInfo.fittingPreference}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, fittingPreference: e.target.value })}
                    className="w-full h-[44px] bg-white border border-[#D4D4D4] rounded-input px-3.5 text-sm text-dw-dark focus:outline-none focus:border-dw-dark"
                  >
                    <option value="Studio Walk-in Fitting (Sungam, Coimbatore)">
                      In-Person Fitting at Sungam, Coimbatore Studio
                    </option>
                    <option value="Direct Home Courier with Custom Measurement Call">
                      Insured Doorstep Courier (Phone Measurement Call)
                    </option>
                    <option value="Express Bridal Trial">Express Bridal Trial Priority</option>
                  </select>
                </div>
              </div>
            </section>

            <section className="bg-white p-6 sm:p-8 border border-dw-border rounded-box space-y-4">
              <div className="border-b border-dw-border pb-3 flex items-center justify-between">
                <h2 className="font-serif text-xl font-normal text-dw-dark">
                  3. Demo Payment Simulation
                </h2>
                <span className="text-[11px] uppercase tracking-wider text-dw-gold-deep font-semibold">
                  Mock Sandbox
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { id: 'upi', icon: QrCode, label: 'UPI' },
                  { id: 'card', icon: CreditCard, label: 'Card' },
                  { id: 'cod', icon: Banknote, label: 'Cash on Delivery' },
                ].map((opt) => {
                  const Icon = opt.icon;
                  const active = paymentMethod === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPaymentMethod(opt.id)}
                      className={`py-3 px-2 border rounded-btn text-xs font-semibold flex flex-col items-center gap-1.5 transition-colors ${
                        active
                          ? 'border-dw-dark bg-dw-dark text-white'
                          : 'border-dw-border bg-white text-dw-dark hover:border-dw-dark'
                      }`}
                    >
                      <Icon size={18} />
                      <span>{opt.label}</span>
                    </button>
                  );
                })}
              </div>

              {paymentMethod === 'upi' && (
                <div className="p-4 bg-dw-surface border border-dw-border rounded-btn space-y-2 text-xs">
                  <label htmlFor="chk-upi" className="block font-semibold text-dw-dark">
                    Mock Virtual Payment Address (VPA)
                  </label>
                  <input
                    id="chk-upi"
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className="w-full h-[42px] bg-white border border-[#D4D4D4] rounded-input px-3 text-dw-dark"
                  />
                </div>
              )}

              {paymentMethod === 'card' && (
                <div className="p-4 bg-dw-surface border border-dw-border rounded-btn space-y-3 text-xs">
                  <div>
                    <label htmlFor="chk-card-num" className="block font-semibold text-dw-dark mb-1">
                      Mock Card Number
                    </label>
                    <input
                      id="chk-card-num"
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full h-[42px] bg-white border border-[#D4D4D4] rounded-input px-3 text-dw-dark"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="chk-card-exp" className="block font-semibold text-dw-dark mb-1">
                        Expiry
                      </label>
                      <input
                        id="chk-card-exp"
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full h-[42px] bg-white border border-[#D4D4D4] rounded-input px-3 text-dw-dark"
                      />
                    </div>
                    <div>
                      <label htmlFor="chk-card-cvv" className="block font-semibold text-dw-dark mb-1">
                        CVV
                      </label>
                      <input
                        id="chk-card-cvv"
                        type="text"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        className="w-full h-[42px] bg-white border border-[#D4D4D4] rounded-input px-3 text-dw-dark"
                      />
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'cod' && (
                <div className="p-4 bg-dw-surface border border-dw-border rounded-btn text-xs text-dw-muted">
                  Pay upon receiving your garment or during your studio fitting trial at D-wings Sungam, Coimbatore.
                </div>
              )}
            </section>
          </div>

          {/* RIGHT: Order Summary (5 cols, #F5F5F5 surface matching Maybell) */}
          <div className="lg:col-span-5 bg-dw-surface-alt p-6 sm:p-8 rounded-box space-y-6 lg:sticky lg:top-[160px]">
            <h2 className="font-serif text-2xl font-normal text-dw-dark border-b border-dw-border pb-3">
              Order Summary
            </h2>

            <div className="max-h-64 overflow-y-auto space-y-3 divide-y divide-dw-border pr-1">
              {cartItems.map((item) => (
                <div key={item.cartItemId} className="pt-3 first:pt-0 flex gap-3.5 text-xs">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 aspect-[2/3] rounded-[4px] object-cover flex-shrink-0 bg-white"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <p className="font-medium text-dw-dark line-clamp-1">{item.name}</p>
                      <p className="text-dw-muted mt-0.5">Fit: {item.size} · Qty: {item.quantity}</p>
                    </div>
                    <p className="font-semibold text-dw-dark">
                      ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {orderNote && (
              <div className="p-3 bg-white border border-dw-border rounded-btn text-xs text-dw-dark">
                <strong className="block mb-0.5">Measurement Note:</strong>
                <span className="text-dw-muted">{orderNote}</span>
              </div>
            )}

            <div className="border-t border-dw-border pt-4 space-y-2 text-[13px]">
              <div className="flex justify-between text-dw-muted">
                <span>Subtotal</span>
                <span className="text-dw-dark font-medium">₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-dw-muted">
                <span>Insured Shipping</span>
                <span className="text-dw-dark font-medium">
                  {shipping === 0 ? 'Complimentary' : `₹${shipping.toLocaleString('en-IN')}`}
                </span>
              </div>
              <div className="border-t border-dw-border pt-3 flex justify-between text-base font-bold text-dw-dark">
                <span>Total Payable</span>
                <span>₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isProcessing}
              className="btn-dw-primary w-full h-[48px] disabled:opacity-75"
            >
              {isProcessing ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  <span>Recording Demo Order...</span>
                </>
              ) : (
                <span>Place Demo Order — ₹{total.toLocaleString('en-IN')}</span>
              )}
            </button>

            <p className="text-center text-[11px] text-dw-muted">
              Demo Mode: No real financial transaction will occur.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
