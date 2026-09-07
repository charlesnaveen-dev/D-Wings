import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ShoppingBag, ArrowRight, Instagram, MessageSquare, Phone, MapPin, Sparkles } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';

const OrderSuccess = () => {
  const [order, setOrder] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    try {
      const saved = sessionStorage.getItem('dwings_last_order');
      if (saved) {
        setOrder(JSON.parse(saved));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  // Fallback if accessed directly
  const displayOrder = order || {
    orderId: "DW-849201",
    date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }),
    customer: {
      fullName: "Ananya Ramakrishnan",
      phone: "+91 95003 64549",
      address: "Ratha Krishna Complex, 1668/5, Trichy Rd, Sungam",
      city: "Coimbatore",
      state: "Tamil Nadu",
      pincode: "641045",
      fittingPreference: "Studio Walk-in Fitting (Sungam, Coimbatore)"
    },
    items: [
      {
        cartItemId: "dw-01-M",
        name: "The Sungam Heritage Aari Bridal Lehenga",
        size: "Custom Measure",
        quantity: 1,
        price: 48500,
        image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85"
      }
    ],
    subtotal: 48500,
    shipping: 0,
    total: 48500,
    paymentMethod: "UPI (Demo)"
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      
      {/* Confirmation Header */}
      <div className="text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto shadow-sm">
          <CheckCircle2 size={36} />
        </div>
        
        <p className="text-xs uppercase tracking-luxury text-dw-gold font-bold">
          Demo Confirmation
        </p>

        <h1 className="font-serif text-3xl sm:text-5xl font-normal text-dw-dark">
          Order Confirmed
        </h1>

        <p className="font-serif text-xl italic text-stone-600">
          "Thank you for shopping with D-wings."
        </p>

        <p className="text-xs text-stone-500 max-w-md mx-auto leading-relaxed">
          Your order has been recorded in demonstration mode. Our atelier team has generated your custom order reference.
        </p>
      </div>

      {/* Demo Notice Alert */}
      <div className="bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900 rounded-xs text-center">
        <strong>⚠️ DEMO FUNCTIONALITY NOTICE:</strong> This was a simulated checkout demonstration. No real payment was deducted, and no real bank transfer occurred.
      </div>

      {/* Order Details Card */}
      <div className="bg-white p-6 sm:p-10 border border-dw-border shadow-soft space-y-8">
        
        {/* Order Meta Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-dw-border pb-6 text-xs">
          <div>
            <span className="text-dw-muted uppercase tracking-wider block">Demo Order ID</span>
            <span className="font-mono text-base font-bold text-dw-dark">{displayOrder.orderId}</span>
          </div>
          <div>
            <span className="text-dw-muted uppercase tracking-wider block">Order Date</span>
            <span className="font-medium text-dw-dark">{displayOrder.date}</span>
          </div>
          <div>
            <span className="text-dw-muted uppercase tracking-wider block">Payment Method</span>
            <span className="font-medium text-dw-dark">{displayOrder.paymentMethod}</span>
          </div>
          <div>
            <span className="text-dw-muted uppercase tracking-wider block">Total Amount</span>
            <span className="text-base font-bold text-emerald-800">
              ₹{displayOrder.total.toLocaleString('en-IN')}
            </span>
          </div>
        </div>

        {/* Customer & Delivery Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-stone-700 bg-dw-ivory p-5 border border-dw-border">
          <div className="space-y-1">
            <p className="font-semibold uppercase tracking-wider text-dw-dark text-[11px] mb-2">
              Customer Details
            </p>
            <p><span className="text-dw-muted">Name:</span> {displayOrder.customer.fullName}</p>
            <p><span className="text-dw-muted">Phone:</span> {displayOrder.customer.phone}</p>
            <p><span className="text-dw-muted">Fitting:</span> {displayOrder.customer.fittingPreference}</p>
          </div>

          <div className="space-y-1">
            <p className="font-semibold uppercase tracking-wider text-dw-dark text-[11px] mb-2">
              Delivery Address
            </p>
            <p>{displayOrder.customer.address}</p>
            <p>{displayOrder.customer.city}, {displayOrder.customer.state} - {displayOrder.customer.pincode}</p>
            <p className="text-[11px] text-dw-gold font-medium pt-1">
              Atelier Studio: Sungam, Coimbatore
            </p>
          </div>
        </div>

        {/* Ordered Items List */}
        <div className="space-y-4">
          <h3 className="font-serif text-xl font-medium text-dw-dark border-b border-dw-border pb-2">
            Ordered Garments
          </h3>
          <div className="divide-y divide-dw-border text-xs">
            {displayOrder.items.map((item, i) => (
              <div key={i} className="py-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-16 object-cover object-center flex-shrink-0 bg-dw-blush/20"
                  />
                  <div>
                    <h4 className="font-serif font-medium text-dw-dark text-sm">{item.name}</h4>
                    <p className="text-dw-muted text-[11px]">Size: {item.size} • Qty: {item.quantity}</p>
                  </div>
                </div>
                <p className="font-bold text-dw-dark">
                  ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Studio Assistance Next Steps */}
        <div className="p-4 bg-dw-blush/30 border border-dw-border space-y-2 text-xs text-stone-700">
          <p className="font-semibold text-dw-dark flex items-center gap-1.5">
            <Sparkles size={14} className="text-dw-gold" />
            What happens next?
          </p>
          <p className="leading-relaxed">
            Our master tailor from D-wings Studio (Sungam, Coimbatore) will connect with you via WhatsApp to double-check custom measurements, discuss blouse back-neck styling, and coordinate your first trial date.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            to="/shop"
            className="w-full sm:w-auto py-3.5 px-8 bg-dw-dark text-white text-xs uppercase tracking-luxury font-bold hover:bg-stone-800 transition-colors text-center shadow-sm"
          >
            Continue Shopping
          </Link>

          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <a
              href={BUSINESS_INFO.phoneDialUrl}
              className="flex-1 sm:flex-none py-3 px-4 bg-dw-dark text-white text-xs uppercase tracking-wider font-semibold hover:bg-stone-800 transition-colors flex items-center justify-center gap-1.5"
            >
              <Phone size={14} className="text-dw-gold" />
              <span>Call: {BUSINESS_INFO.phone}</span>
            </a>

            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none py-3 px-4 bg-[#25D366] text-white text-xs uppercase tracking-wider font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5"
            >
              <MessageSquare size={14} />
              <span>WhatsApp Studio</span>
            </a>

            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none py-3 px-4 border border-dw-border text-dw-dark text-xs uppercase tracking-wider font-medium hover:border-dw-gold transition-colors flex items-center justify-center gap-1.5"
            >
              <Instagram size={14} />
              <span>Instagram</span>
            </a>
          </div>
        </div>

      </div>

    </div>
  );
};

export default OrderSuccess;
