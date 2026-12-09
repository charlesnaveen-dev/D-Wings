import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowRight, MessageSquare } from 'lucide-react';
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

  const displayOrder = order || {
    orderId: 'DW-849201',
    date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }),
    customer: {
      fullName: 'Ananya Ramakrishnan',
      phone: '+91 95003 64549',
      address: 'Ratha Krishna Complex, 1668/5, Trichy Rd, Sungam',
      city: 'Coimbatore',
      state: 'Tamil Nadu',
      pincode: '641045',
      fittingPreference: 'Studio Walk-in Fitting (Sungam, Coimbatore)'
    },
    orderNote: '',
    items: [
      {
        cartItemId: 'dw-01-Custom Measure',
        name: 'The Sungam Heritage Aari Bridal Lehenga',
        size: 'Custom Measure',
        quantity: 1,
        price: 48500,
        image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85'
      }
    ],
    subtotal: 48500,
    shipping: 0,
    total: 48500,
    paymentMethod: 'UPI (Demo)'
  };

  const whatsappSummaryUrl = `https://wa.me/919500364549?text=${encodeURIComponent(
    `Hello D-wings Studio! I placed a demo order (${displayOrder.orderId}) for ${displayOrder.customer.fullName}.${
      displayOrder.orderNote ? ` Note: ${displayOrder.orderNote}.` : ''
    } Could we confirm measurement details and trial dates?`
  )}`;

  return (
    <div className="bg-white pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 space-y-8">
        <div className="text-center space-y-3">
          <div className="w-14 h-14 rounded-full bg-[#E8F0E9] text-[#428445] flex items-center justify-center mx-auto">
            <CheckCircle2 size={30} />
          </div>
          <p className="text-[11px] uppercase tracking-[0.14em] text-dw-gold-deep font-semibold">
            Demo Confirmation
          </p>
          <h1 className="font-serif text-[28px] sm:text-[38px] font-normal text-dw-dark">
            Order Recorded Successfully
          </h1>
          <p className="text-[13px] text-dw-muted max-w-md mx-auto leading-relaxed">
            Thank you for choosing {BUSINESS_INFO.brandName}. Our Sungam studio team will follow up via phone or WhatsApp for measurement consultations.
          </p>
        </div>

        <div className="bg-[#FAF6EE] border border-[#EFE5D2] rounded-box p-3.5 text-xs text-dw-dark text-center">
          <strong>Demo Mode Notice:</strong> This was a simulated checkout demonstration. No real payment was charged.
        </div>

        <div className="bg-white border border-dw-border rounded-box p-6 sm:p-8 space-y-7">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-b border-dw-border pb-5 text-xs">
            <div>
              <span className="text-dw-muted block text-[11px]">Demo Order ID</span>
              <span className="font-semibold text-dw-dark text-sm">{displayOrder.orderId}</span>
            </div>
            <div>
              <span className="text-dw-muted block text-[11px]">Order Date</span>
              <span className="font-medium text-dw-dark">{displayOrder.date}</span>
            </div>
            <div>
              <span className="text-dw-muted block text-[11px]">Payment</span>
              <span className="font-medium text-dw-dark">{displayOrder.paymentMethod}</span>
            </div>
            <div>
              <span className="text-dw-muted block text-[11px]">Total</span>
              <span className="font-bold text-[#428445] text-sm">
                ₹{displayOrder.total.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 bg-dw-surface p-4 sm:p-5 rounded-btn border border-dw-border text-xs">
            <div className="space-y-1">
              <p className="font-semibold uppercase tracking-wider text-dw-dark text-[11px] mb-1.5">
                Customer Details
              </p>
              <p><strong>Name:</strong> {displayOrder.customer.fullName}</p>
              <p><strong>Phone:</strong> {displayOrder.customer.phone}</p>
              <p><strong>Fitting:</strong> {displayOrder.customer.fittingPreference}</p>
            </div>
            <div className="space-y-1">
              <p className="font-semibold uppercase tracking-wider text-dw-dark text-[11px] mb-1.5">
                Delivery Address
              </p>
              <p>{displayOrder.customer.address}</p>
              <p>{displayOrder.customer.city}, {displayOrder.customer.state} - {displayOrder.customer.pincode}</p>
              {displayOrder.orderNote && (
                <p className="pt-1"><strong>Note:</strong> {displayOrder.orderNote}</p>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-lg font-normal text-dw-dark border-b border-dw-border pb-2">
              Garments in This Commission
            </h2>
            <div className="divide-y divide-dw-border">
              {displayOrder.items.map((item, idx) => (
                <div key={idx} className="py-3 flex items-center justify-between gap-4 text-xs">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-14 aspect-[2/3] rounded-[4px] object-cover bg-dw-surface flex-shrink-0"
                    />
                    <div>
                      <p className="font-medium text-dw-dark text-[13.5px]">{item.name}</p>
                      <p className="text-dw-muted mt-0.5">Fit: {item.size} · Qty: {item.quantity}</p>
                    </div>
                  </div>
                  <p className="font-semibold text-dw-dark text-sm">
                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-dw-border flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-center sm:text-left">
              <p className="text-xs font-semibold text-dw-dark">
                Share measurement references or book your fitting slot
              </p>
              <p className="text-[11.5px] text-dw-muted mt-0.5">
                Message our Coimbatore studio with Order ID {displayOrder.orderId}.
              </p>
            </div>
            <a
              href={whatsappSummaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-dw-primary bg-[#25D366] border-[#25D366] hover:bg-[#1fb857] hover:border-[#1fb857] h-[42px] min-h-0 px-5"
            >
              <MessageSquare size={14} />
              <span>Connect on WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="text-center">
          <Link to="/shop" className="btn-dw-outline px-8">
            <span>Return to Collections</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
