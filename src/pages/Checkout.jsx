import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, Lock, CreditCard, QrCode, Banknote, AlertCircle, ArrowLeft, Loader2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { BUSINESS_INFO } from '../data/businessInfo';

const Checkout = () => {
  const { cartItems, subtotal, shipping, total, clearCart } = useCart();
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

  const [isProcessing, setIsProcessing] = useState(false);

  // If cart is empty, redirect to shop
  if (cartItems.length === 0 && !isProcessing) {
    return (
      <div className="max-w-xl mx-auto py-20 px-4 text-center space-y-4">
        <h2 className="font-serif text-2xl text-dw-dark">Your bag is empty</h2>
        <p className="text-xs text-stone-500">Please add garments before proceeding to checkout.</p>
        <Link
          to="/shop"
          className="inline-block py-2.5 px-6 bg-dw-dark text-white text-xs uppercase tracking-luxury font-medium"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!customerInfo.fullName || !customerInfo.phone || !customerInfo.address) {
      alert("Please fill in your name, phone number, and delivery address.");
      return;
    }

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
      items: cartItems,
      subtotal,
      shipping,
      total,
      paymentMethod: paymentMethod === 'upi' ? 'UPI (Demo)' : paymentMethod === 'card' ? 'Credit/Debit Card (Demo)' : 'Cash on Delivery (Demo)'
    };

    // Save order data for Order Success page
    sessionStorage.setItem('dwings_last_order', JSON.stringify(orderData));

    // Simulate 2 seconds of payment gateway processing
    setTimeout(() => {
      clearCart();
      setIsProcessing(false);
      navigate('/order-success');
    }, 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-8">
      
      {/* Back button & Page Title */}
      <div className="border-b border-dw-border pb-4 flex items-center justify-between">
        <Link
          to="/cart"
          className="text-xs uppercase tracking-luxury text-dw-muted hover:text-dw-dark flex items-center gap-1.5"
        >
          <ArrowLeft size={14} />
          <span>Back to Shopping Bag</span>
        </Link>
        <div className="flex items-center gap-1 text-xs text-stone-600">
          <Lock size={13} className="text-dw-gold" />
          <span>Demo Checkout Mode</span>
        </div>
      </div>

      {/* DEMO NOTICE BANNER */}
      <div className="bg-amber-50 border border-amber-200 p-4 rounded-xs text-xs text-amber-900 flex items-start gap-3">
        <AlertCircle size={18} className="text-amber-700 flex-shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <p className="font-semibold uppercase tracking-wider text-[11px]">
            DEMO E-COMMERCE MODE
          </p>
          <p className="mt-0.5">
            This is a client demonstration website for <strong>D-wings Fashion</strong>. No real payment will be charged, and no real financial information is collected.
          </p>
        </div>
      </div>

      <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        
        {/* LEFT COLUMN: Checkout Form (7 cols on lg) */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* Section 1: Customer Information (NO EMAIL per instruction) */}
          <div className="bg-white p-6 sm:p-8 border border-dw-border shadow-xs space-y-4">
            <h3 className="font-serif text-xl font-medium text-dw-dark border-b border-dw-border pb-3">
              1. Customer Information
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-semibold uppercase tracking-wider text-dw-dark text-[11px]">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ananya Ramakrishnan"
                  value={customerInfo.fullName}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, fullName: e.target.value })}
                  className="w-full bg-dw-ivory border border-dw-border p-3 text-dw-dark placeholder-stone-400 focus:outline-none focus:border-dw-gold"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold uppercase tracking-wider text-dw-dark text-[11px]">
                  Phone Number (Calls & WhatsApp) *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. +91 95003 64549"
                  value={customerInfo.phone}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                  className="w-full bg-dw-ivory border border-dw-border p-3 text-dw-dark placeholder-stone-400 focus:outline-none focus:border-dw-gold"
                />
              </div>
            </div>
            <p className="text-[11px] text-stone-500 italic">
              Our studio coordinator will call or WhatsApp this number to confirm your measurement requirements.
            </p>
          </div>

          {/* Section 2: Shipping Address & Studio Fitting Preference */}
          <div className="bg-white p-6 sm:p-8 border border-dw-border shadow-xs space-y-4">
            <h3 className="font-serif text-xl font-medium text-dw-dark border-b border-dw-border pb-3">
              2. Shipping & Delivery Address
            </h3>

            <div className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <label className="font-semibold uppercase tracking-wider text-dw-dark text-[11px]">
                  Street Address / Apartment *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Door No. 24, Trichy Road, Sungam"
                  value={customerInfo.address}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, address: e.target.value })}
                  className="w-full bg-dw-ivory border border-dw-border p-3 text-dw-dark placeholder-stone-400 focus:outline-none focus:border-dw-gold"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="font-semibold uppercase tracking-wider text-dw-dark text-[11px]">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerInfo.city}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, city: e.target.value })}
                    className="w-full bg-dw-ivory border border-dw-border p-3 text-dw-dark focus:outline-none focus:border-dw-gold"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-semibold uppercase tracking-wider text-dw-dark text-[11px]">
                    State *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerInfo.state}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, state: e.target.value })}
                    className="w-full bg-dw-ivory border border-dw-border p-3 text-dw-dark focus:outline-none focus:border-dw-gold"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-semibold uppercase tracking-wider text-dw-dark text-[11px]">
                    PIN Code *
                  </label>
                  <input
                    type="text"
                    required
                    value={customerInfo.pincode}
                    onChange={(e) => setCustomerInfo({ ...customerInfo, pincode: e.target.value })}
                    className="w-full bg-dw-ivory border border-dw-border p-3 text-dw-dark focus:outline-none focus:border-dw-gold"
                  />
                </div>
              </div>

              <div className="space-y-1.5 pt-2">
                <label className="font-semibold uppercase tracking-wider text-dw-dark text-[11px]">
                  Fitting / Collection Preference
                </label>
                <select
                  value={customerInfo.fittingPreference}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, fittingPreference: e.target.value })}
                  className="w-full bg-dw-ivory border border-dw-border p-3 text-dw-dark focus:outline-none focus:border-dw-gold cursor-pointer"
                >
                  <option value="Studio Walk-in Fitting (Sungam, Coimbatore)">In-Person Fitting at Sungam, Coimbatore Studio</option>
                  <option value="Direct Home Courier with Custom Measurement Call">Insured Doorstep Courier (Phone Measurement Call)</option>
                  <option value="Express Bridal Trial">Express Bridal Trial Priority</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 3: Demo Payment Method */}
          <div className="bg-white p-6 sm:p-8 border border-dw-border shadow-xs space-y-5">
            <div className="border-b border-dw-border pb-3 flex items-center justify-between">
              <h3 className="font-serif text-xl font-medium text-dw-dark">
                3. Demo Payment Method
              </h3>
              <span className="text-[10px] uppercase tracking-luxury text-emerald-800 bg-emerald-50 px-2 py-0.5 font-bold">
                MOCK SANDBOX
              </span>
            </div>

            {/* Payment Method Tabs */}
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setPaymentMethod('upi')}
                className={`py-3 px-2 border text-xs uppercase tracking-wider font-medium flex flex-col items-center gap-1.5 transition-all ${
                  paymentMethod === 'upi'
                    ? 'border-dw-dark bg-dw-dark text-white'
                    : 'border-dw-border bg-white text-stone-700 hover:border-dw-gold'
                }`}
              >
                <QrCode size={18} />
                <span>UPI (GPay / PhonePe)</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('card')}
                className={`py-3 px-2 border text-xs uppercase tracking-wider font-medium flex flex-col items-center gap-1.5 transition-all ${
                  paymentMethod === 'card'
                    ? 'border-dw-dark bg-dw-dark text-white'
                    : 'border-dw-border bg-white text-stone-700 hover:border-dw-gold'
                }`}
              >
                <CreditCard size={18} />
                <span>Card (Demo)</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod('cod')}
                className={`py-3 px-2 border text-xs uppercase tracking-wider font-medium flex flex-col items-center gap-1.5 transition-all ${
                  paymentMethod === 'cod'
                    ? 'border-dw-dark bg-dw-dark text-white'
                    : 'border-dw-border bg-white text-stone-700 hover:border-dw-gold'
                }`}
              >
                <Banknote size={18} />
                <span>Cash on Delivery</span>
              </button>
            </div>

            {/* Tab 1: UPI */}
            {paymentMethod === 'upi' && (
              <div className="p-4 bg-dw-blush/30 border border-dw-border space-y-3 text-xs animate-fadeIn">
                <p className="font-semibold text-dw-dark">Demo UPI Payment</p>
                <div className="space-y-1">
                  <label className="text-[11px] text-stone-600">Mock Virtual Payment Address (VPA):</label>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className="w-full bg-white border border-dw-border p-2.5 text-dw-dark focus:outline-none focus:border-dw-gold font-mono"
                  />
                </div>
                <p className="text-[11px] text-stone-500">
                  Clicking "Place Demo Order" will simulate an instant UPI authorization.
                </p>
              </div>
            )}

            {/* Tab 2: Card */}
            {paymentMethod === 'card' && (
              <div className="p-4 bg-dw-blush/30 border border-dw-border space-y-3 text-xs animate-fadeIn">
                <p className="font-semibold text-dw-dark">Demo Card Sandbox</p>
                <div className="space-y-2">
                  <div>
                    <label className="text-[11px] text-stone-600">Mock Card Number:</label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      className="w-full bg-white border border-dw-border p-2.5 text-dw-dark font-mono"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[11px] text-stone-600">Expiry:</label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        className="w-full bg-white border border-dw-border p-2.5 text-dw-dark font-mono"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] text-stone-600">CVV:</label>
                      <input
                        type="text"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        className="w-full bg-white border border-dw-border p-2.5 text-dw-dark font-mono"
                      />
                    </div>
                  </div>
                </div>
                <p className="text-[11px] text-stone-500 italic">
                  Note: No real card processing is active. Test data only.
                </p>
              </div>
            )}

            {/* Tab 3: COD */}
            {paymentMethod === 'cod' && (
              <div className="p-4 bg-dw-blush/30 border border-dw-border space-y-2 text-xs animate-fadeIn">
                <p className="font-semibold text-dw-dark">Cash on Studio Delivery</p>
                <p className="text-stone-600 leading-relaxed">
                  Pay cash or card upon receiving your garment or during your fitting trial at D-wings Sungam Studio.
                </p>
              </div>
            )}

          </div>

        </div>

        {/* RIGHT COLUMN: Order Review & Submit (5 cols on lg) */}
        <div className="lg:col-span-5 bg-white p-6 sm:p-8 border border-dw-border shadow-soft space-y-6 lg:sticky lg:top-28">
          <h3 className="font-serif text-2xl font-medium text-dw-dark border-b border-dw-border pb-3">
            Review Your Order
          </h3>

          {/* Items Summary list */}
          <div className="max-h-64 overflow-y-auto space-y-3 pr-1 divide-y divide-dw-border-light text-xs">
            {cartItems.map((item) => (
              <div key={item.cartItemId} className="pt-3 first:pt-0 flex gap-3">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-14 h-16 object-cover object-center flex-shrink-0 bg-dw-blush/20"
                />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-serif font-medium text-dw-dark line-clamp-1">{item.name}</h4>
                    <p className="text-[11px] text-dw-muted">Fit: {item.size} • Qty: {item.quantity}</p>
                  </div>
                  <p className="font-semibold text-dw-dark">
                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Price Totals */}
          <div className="border-t border-dw-border pt-4 space-y-2 text-xs">
            <div className="flex justify-between text-stone-600">
              <span>Subtotal</span>
              <span>₹{subtotal.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-stone-600">
              <span>Shipping</span>
              <span>{shipping === 0 ? <span className="text-emerald-700 font-semibold">Free</span> : `₹${shipping}`}</span>
            </div>
            <div className="flex justify-between text-stone-600">
              <span>Studio Tailoring Consultation</span>
              <span className="text-emerald-700 font-semibold">Complimentary</span>
            </div>
            <div className="border-t border-dw-border pt-2 flex justify-between text-base font-bold text-dw-dark">
              <span>Total Payable</span>
              <span>₹{total.toLocaleString('en-IN')}</span>
            </div>
          </div>

          {/* Place Order Button */}
          <button
            type="submit"
            disabled={isProcessing}
            className="w-full py-4 bg-dw-dark text-white text-xs uppercase tracking-luxury font-bold hover:bg-stone-800 disabled:opacity-75 transition-all flex items-center justify-center gap-2 shadow-sm"
          >
            {isProcessing ? (
              <>
                <Loader2 size={16} className="animate-spin text-dw-gold" />
                <span>Simulating Payment & Order...</span>
              </>
            ) : (
              <span>Place Demo Order (₹{total.toLocaleString('en-IN')})</span>
            )}
          </button>

          <div className="space-y-1 text-center text-[10px] text-stone-500 pt-2 border-t border-dw-border-light">
            <p>🔒 Demo Mode: No real financial transaction will occur.</p>
            <p>All items handcrafted at D-wings Studio, Sungam, Coimbatore.</p>
          </div>

        </div>

      </form>

    </div>
  );
};

export default Checkout;
