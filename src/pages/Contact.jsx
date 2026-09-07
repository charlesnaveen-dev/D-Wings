import React, { useState } from 'react';
import { Phone, MessageSquare, MapPin, Instagram, Clock, Send, Sparkles, CheckCircle2 } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    serviceInterest: 'Bridal & Aari Couture',
    trialDate: '',
    notes: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phoneNumber) return;

    // Simulate submission
    setIsSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14 space-y-16">
      
      {/* Editorial Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <p className="text-xs uppercase tracking-luxury text-dw-gold font-semibold">
          Studio Concierge
        </p>
        <h1 className="font-serif text-3xl sm:text-5xl font-normal text-dw-dark">
          Contact D-wings Studio
        </h1>
        <div className="w-16 h-[1.5px] bg-dw-gold mx-auto" />
        <p className="text-xs sm:text-sm text-dw-muted font-light leading-relaxed">
          Reach our bespoke atelier in Sungam, Coimbatore for bridal appointments, custom pattern drafting, and runway event couture.
        </p>
      </div>

      {/* 4 PRIMARY VERIFIED ACTION TILES */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        
        {/* Tile 1: Phone */}
        <div className="bg-white p-6 border border-dw-border shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-full bg-dw-blush flex items-center justify-center text-dw-gold">
              <Phone size={18} />
            </div>
            <h3 className="font-serif text-lg font-medium text-dw-dark">
              Call the Studio
            </h3>
            <p className="text-xs text-stone-500 font-light">
              Speak directly with our team for consultations and order status.
            </p>
            <p className="text-sm font-bold text-dw-dark pt-1">
              {BUSINESS_INFO.phoneNumber}
            </p>
          </div>
          <a
            href={BUSINESS_INFO.phoneDialUrl}
            className="w-full py-2.5 px-4 bg-dw-dark text-white text-xs uppercase tracking-luxury font-medium hover:bg-stone-800 transition-colors flex items-center justify-center gap-2 text-center"
          >
            <Phone size={12} className="text-dw-gold" />
            <span>Call Now</span>
          </a>
        </div>

        {/* Tile 2: WhatsApp */}
        <div className="bg-white p-6 border border-dw-border shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-[#25D366]">
              <MessageSquare size={18} />
            </div>
            <h3 className="font-serif text-lg font-medium text-dw-dark">
              WhatsApp Concierge
            </h3>
            <p className="text-xs text-stone-500 font-light">
              Send reference photos, ask measurement questions, or book appointments.
            </p>
            <p className="text-sm font-bold text-dw-dark pt-1">
              {BUSINESS_INFO.whatsappNumber}
            </p>
          </div>
          <a
            href={BUSINESS_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 px-4 bg-[#25D366] text-white text-xs uppercase tracking-luxury font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2 text-center"
          >
            <MessageSquare size={12} />
            <span>Chat on WhatsApp</span>
          </a>
        </div>

        {/* Tile 3: Location */}
        <div className="bg-white p-6 border border-dw-border shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-full bg-dw-blush flex items-center justify-center text-dw-gold">
              <MapPin size={18} />
            </div>
            <h3 className="font-serif text-lg font-medium text-dw-dark">
              Studio Location
            </h3>
            <p className="text-xs text-stone-500 font-light">
              Visit our atelier for fabric draping, fittings, and trials.
            </p>
            <div className="text-xs font-semibold text-dw-dark pt-1 leading-snug">
              <p>Ratha Krishna Complex, 1668/5,</p>
              <p>Trichy Rd, Sungam, Ramasamy Nagar,</p>
              <p>Coimbatore, Tamil Nadu 641045</p>
            </div>
          </div>
          <a
            href={BUSINESS_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 px-4 border border-dw-border text-stone-800 text-xs uppercase tracking-luxury font-medium hover:border-dw-dark transition-colors flex items-center justify-center gap-2 text-center"
          >
            <MapPin size={12} className="text-dw-gold" />
            <span>Get Directions</span>
          </a>
        </div>

        {/* Tile 4: Instagram */}
        <div className="bg-white p-6 border border-dw-border shadow-xs flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-full bg-pink-50 flex items-center justify-center text-pink-600">
              <Instagram size={18} />
            </div>
            <h3 className="font-serif text-lg font-medium text-dw-dark">
              Official Instagram
            </h3>
            <p className="text-xs text-stone-500 font-light">
              Follow our official handle for latest reels, shows, and DM booking.
            </p>
            <p className="text-xs font-bold text-dw-dark pt-1">
              {BUSINESS_INFO.instagramHandle}
            </p>
          </div>
          <a
            href={BUSINESS_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 px-4 bg-gradient-to-r from-purple-900 to-stone-900 text-white text-xs uppercase tracking-luxury font-medium hover:opacity-95 transition-opacity flex items-center justify-center gap-2 text-center"
          >
            <Instagram size={12} />
            <span>Follow on Instagram</span>
          </a>
        </div>

      </div>

      {/* Main Grid: Consultation Appointment Form & Studio Schedule */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        
        {/* LEFT (7 cols): Consultation Booking Form (NO EMAIL) */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-10 border border-dw-border shadow-soft space-y-6">
          <div className="space-y-1 border-b border-dw-border pb-4">
            <p className="text-[10px] uppercase tracking-luxury text-dw-gold font-semibold">
              Bespoke Appointment Request
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-dw-dark">
              Schedule a Custom Fitting Consultation
            </h2>
            <p className="text-xs text-stone-500 font-light">
              Provide your contact details and our designer will reach out via phone/WhatsApp to confirm your fitting slot.
            </p>
          </div>

          {isSubmitted ? (
            <div className="py-12 px-6 bg-dw-blush/40 border border-dw-border text-center space-y-4 animate-fadeIn">
              <CheckCircle2 size={44} className="text-emerald-700 mx-auto" />
              <h3 className="font-serif text-2xl font-medium text-dw-dark">
                Thank You, {formData.fullName}!
              </h3>
              <p className="text-xs text-stone-600 max-w-md mx-auto leading-relaxed">
                Your consultation request has been received. Our designer from D-wings Sungam Studio will call or message your phone at <strong>{formData.phoneNumber}</strong> shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsSubmitted(false);
                  setFormData({ fullName: '', phoneNumber: '', serviceInterest: 'Bridal & Aari Couture', trialDate: '', notes: '' });
                }}
                className="py-2 px-6 bg-dw-dark text-white text-xs uppercase tracking-luxury font-medium"
              >
                Send Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              
              {/* Full Name */}
              <div className="space-y-1.5">
                <label className="font-semibold uppercase tracking-wider text-dw-dark text-[11px]">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Priya Sundaram"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full bg-dw-ivory border border-dw-border p-3 text-dw-dark placeholder-stone-400 focus:outline-none focus:border-dw-gold"
                />
              </div>

              {/* Phone Number (Primary contact - NO EMAIL per strict requirement) */}
              <div className="space-y-1.5">
                <label className="font-semibold uppercase tracking-wider text-dw-dark text-[11px]">
                  Phone Number (Calls & WhatsApp) *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. +91 95003 64549"
                  value={formData.phoneNumber}
                  onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                  className="w-full bg-dw-ivory border border-dw-border p-3 text-dw-dark placeholder-stone-400 focus:outline-none focus:border-dw-gold"
                />
              </div>

              {/* Service Interest */}
              <div className="space-y-1.5">
                <label className="font-semibold uppercase tracking-wider text-dw-dark text-[11px]">
                  Couture Specialty / Service Needed
                </label>
                <select
                  value={formData.serviceInterest}
                  onChange={(e) => setFormData({ ...formData, serviceInterest: e.target.value })}
                  className="w-full bg-dw-ivory border border-dw-border p-3 text-dw-dark focus:outline-none focus:border-dw-gold cursor-pointer"
                >
                  <option value="Bridal & Aari Couture">Bridal & Aari Couture (Lehengas, Reception Gowns)</option>
                  <option value="Designer Blouses">Designer Blouses (Aari Needlework, Custom Backs)</option>
                  <option value="Saree Frocks & Gowns">Saree Frocks & Pre-Pleated Gowns</option>
                  <option value="Kurthi Sets">Kurthi Sets & Silk Coordinates</option>
                  <option value="Fashion Shows & Events">Fashion Show / Runway Event Garments</option>
                </select>
              </div>

              {/* Preferred Trial Date */}
              <div className="space-y-1.5">
                <label className="font-semibold uppercase tracking-wider text-dw-dark text-[11px]">
                  Preferred Appointment Date (Optional)
                </label>
                <input
                  type="date"
                  value={formData.trialDate}
                  onChange={(e) => setFormData({ ...formData, trialDate: e.target.value })}
                  className="w-full bg-dw-ivory border border-dw-border p-3 text-dw-dark focus:outline-none focus:border-dw-gold"
                />
              </div>

              {/* Notes / Event Details */}
              <div className="space-y-1.5">
                <label className="font-semibold uppercase tracking-wider text-dw-dark text-[11px]">
                  Event Details / Specific Requirements
                </label>
                <textarea
                  rows="4"
                  placeholder="Share details about your saree fabric, wedding theme, neckline preference, or event date..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full bg-dw-ivory border border-dw-border p-3 text-dw-dark placeholder-stone-400 focus:outline-none focus:border-dw-gold"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 bg-dw-dark text-white text-xs uppercase tracking-luxury font-bold hover:bg-stone-800 transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                <Send size={13} />
                <span>Submit Appointment Request</span>
              </button>

            </form>
          )}

        </div>

        {/* RIGHT (5 cols): Studio Schedule, Location Card & Map Link */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Studio Schedule Card */}
          <div className="bg-dw-blush/30 p-6 sm:p-8 border border-dw-border space-y-4">
            <div className="flex items-center gap-2 text-xs uppercase tracking-luxury text-dw-gold font-semibold">
              <Clock size={16} />
              <span>Studio Hours</span>
            </div>

            <h3 className="font-serif text-2xl font-normal text-dw-dark">
              Atelier Working Hours
            </h3>

            <div className="space-y-2 text-xs text-stone-700 divide-y divide-dw-border/60">
              {BUSINESS_INFO.businessHours.map((item, idx) => (
                <div key={idx} className="pt-2 flex items-center justify-between">
                  <span className="font-semibold">{item.days}</span>
                  <span>{item.time}</span>
                </div>
              ))}
            </div>

            <p className="text-[11px] text-stone-500 pt-2 leading-relaxed">
              * For bridal party bulk measurements or bridal weekend trials, booking 2-3 days in advance via WhatsApp is recommended.
            </p>
          </div>

          {/* Location Details & Directions Button */}
          <div className="bg-white p-6 sm:p-8 border border-dw-border space-y-4 shadow-xs">
            <div className="flex items-center gap-2 text-xs uppercase tracking-luxury text-dw-gold font-semibold">
              <MapPin size={16} />
              <span>Studio Location</span>
            </div>

            <h3 className="font-serif text-2xl font-normal text-dw-dark">
              D-wings Designer Studio
            </h3>

            <p className="text-xs text-stone-600 leading-relaxed">
              {BUSINESS_INFO.locationDisplay}
            </p>

            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 border border-dw-dark text-dw-dark text-xs uppercase tracking-luxury font-semibold hover:bg-dw-dark hover:text-white transition-colors flex items-center justify-center gap-2 text-center"
            >
              <MapPin size={14} className="text-dw-gold" />
              <span>Open in Google Maps</span>
            </a>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Contact;
