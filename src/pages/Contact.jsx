import React, { useState } from 'react';
import { Phone, MessageSquare, MapPin, Instagram, Clock, Send, CheckCircle2 } from 'lucide-react';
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
    if (!formData.fullName.trim() || !formData.phoneNumber.trim()) return;
    setIsSubmitted(true);
  };

  return (
    <div className="bg-white pb-16">
      <div className="site-container pt-10 sm:pt-14 space-y-14">
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <p className="text-[11px] uppercase tracking-[0.14em] text-dw-gold-deep font-semibold">
            Studio Concierge
          </p>
          <h1 className="font-serif text-[30px] sm:text-[42px] font-normal text-dw-dark">
            Contact &amp; Studio Appointments
          </h1>
          <p className="text-[13.5px] text-dw-muted leading-relaxed">
            Reach our Sungam, Coimbatore atelier for bridal fittings, custom blouse consultations, and runway couture commissions.
          </p>
        </div>

        {/* 4 Concierge Action Tiles (Strictly NO EMAIL per client instruction) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="border border-dw-border rounded-box p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <Phone size={20} className="text-dw-gold-deep" />
              <h2 className="font-serif text-lg font-normal text-dw-dark">Call Studio</h2>
              <p className="text-xs text-dw-muted">Speak directly with our Coimbatore studio team.</p>
              <p className="text-sm font-semibold text-dw-dark pt-1">{BUSINESS_INFO.phoneNumber}</p>
            </div>
            <a href={BUSINESS_INFO.phoneDialUrl} className="btn-dw-primary w-full h-[42px] min-h-0">
              Call Now
            </a>
          </div>

          <div className="border border-dw-border rounded-box p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <MessageSquare size={20} className="text-[#25D366]" />
              <h2 className="font-serif text-lg font-normal text-dw-dark">WhatsApp Concierge</h2>
              <p className="text-xs text-dw-muted">Share reference looks or book fitting slots.</p>
              <p className="text-sm font-semibold text-dw-dark pt-1">{BUSINESS_INFO.whatsappNumber}</p>
            </div>
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-dw-primary w-full h-[42px] min-h-0 bg-[#25D366] border-[#25D366] hover:bg-[#1fb857] hover:border-[#1fb857]"
            >
              Chat on WhatsApp
            </a>
          </div>

          <div className="border border-dw-border rounded-box p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <MapPin size={20} className="text-dw-gold-deep" />
              <h2 className="font-serif text-lg font-normal text-dw-dark">Studio Location</h2>
              <p className="text-xs text-dw-muted leading-relaxed">
                Ratha Krishna Complex, 1668/5, Trichy Rd, Sungam, Coimbatore
              </p>
            </div>
            <a
              href={BUSINESS_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-dw-outline w-full h-[42px] min-h-0"
            >
              Get Directions
            </a>
          </div>

          <div className="border border-dw-border rounded-box p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <Instagram size={20} className="text-dw-dark" />
              <h2 className="font-serif text-lg font-normal text-dw-dark">Instagram</h2>
              <p className="text-xs text-dw-muted">Latest studio reels, bridal work &amp; DMs.</p>
              <p className="text-sm font-semibold text-dw-dark pt-1">{BUSINESS_INFO.instagramHandle}</p>
            </div>
            <a
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-dw-outline w-full h-[42px] min-h-0"
            >
              View Instagram
            </a>
          </div>
        </div>

        {/* Appointment Form + Hours */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-7 border border-dw-border rounded-box p-6 sm:p-8">
            <div className="space-y-1.5 mb-6">
              <p className="text-[11px] uppercase tracking-[0.12em] text-dw-gold-deep font-semibold">
                Bespoke Fitting Service
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-normal text-dw-dark">
                Request a Studio Appointment
              </h2>
              <p className="text-[13px] text-dw-muted">
                Book an in-person bridal trial, designer blouse measurement, or runway outfit consultation.
              </p>
            </div>

            {isSubmitted ? (
              <div className="p-8 bg-[#E8F0E9] border border-[#C6DEC9] rounded-box text-center space-y-3">
                <CheckCircle2 size={34} className="text-[#428445] mx-auto" />
                <h3 className="font-serif text-2xl font-normal text-dw-dark">
                  Appointment Request Received
                </h3>
                <p className="text-xs text-dw-dark max-w-md mx-auto leading-relaxed">
                  Thank you, <strong>{formData.fullName}</strong>. Our Coimbatore studio team will call or WhatsApp you at <strong>{formData.phoneNumber}</strong> to confirm your appointment.
                </p>
                <div className="pt-2">
                  <a
                    href={BUSINESS_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-dw-primary bg-[#25D366] border-[#25D366] hover:bg-[#1fb857] hover:border-[#1fb857] h-[42px] min-h-0 px-6"
                  >
                    <MessageSquare size={14} />
                    <span>Message on WhatsApp</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="appt-name" className="block text-xs font-semibold text-dw-dark">
                      Your Name *
                    </label>
                    <input
                      id="appt-name"
                      type="text"
                      required
                      autoComplete="name"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Ananya Ramakrishnan"
                      className="w-full h-[44px] bg-white border border-[#D4D4D4] rounded-input px-3.5 text-sm text-dw-dark focus:outline-none focus:border-dw-dark"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="appt-phone" className="block text-xs font-semibold text-dw-dark">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="appt-phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      value={formData.phoneNumber}
                      onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                      placeholder="+91 95000 00000"
                      className="w-full h-[44px] bg-white border border-[#D4D4D4] rounded-input px-3.5 text-sm text-dw-dark focus:outline-none focus:border-dw-dark"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="appt-service" className="block text-xs font-semibold text-dw-dark">
                      Service of Interest
                    </label>
                    <select
                      id="appt-service"
                      value={formData.serviceInterest}
                      onChange={(e) => setFormData({ ...formData, serviceInterest: e.target.value })}
                      className="w-full h-[44px] bg-white border border-[#D4D4D4] rounded-input px-3.5 text-sm text-dw-dark focus:outline-none focus:border-dw-dark"
                    >
                      <option value="Bridal & Aari Couture">Bridal &amp; Aari Couture</option>
                      <option value="Designer Blouses">Designer Blouses</option>
                      <option value="Saree Frocks & Gowns">Saree Frocks &amp; Gowns</option>
                      <option value="Kurthi Sets">Kurthi Sets</option>
                      <option value="Fashion Shows & Events">Fashion Shows &amp; Events</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="appt-date" className="block text-xs font-semibold text-dw-dark">
                      Preferred Visit Date
                    </label>
                    <input
                      id="appt-date"
                      type="date"
                      value={formData.trialDate}
                      onChange={(e) => setFormData({ ...formData, trialDate: e.target.value })}
                      className="w-full h-[44px] bg-white border border-[#D4D4D4] rounded-input px-3.5 text-sm text-dw-dark focus:outline-none focus:border-dw-dark"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="appt-notes" className="block text-xs font-semibold text-dw-dark">
                    Design Notes / Event Details
                  </label>
                  <textarea
                    id="appt-notes"
                    rows={3}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="Mention your wedding/event date, blouse neckline preferences, saree colors, or specific Aari embroidery ideas..."
                    className="w-full bg-white border border-[#D4D4D4] rounded-input p-3.5 text-sm text-dw-dark focus:outline-none focus:border-dw-dark"
                  />
                </div>

                <button type="submit" className="btn-dw-primary w-full h-[46px]">
                  <Send size={14} />
                  <span>Submit Appointment Request</span>
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="bg-dw-surface border border-dw-border rounded-box p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2">
                <Clock size={18} className="text-dw-gold-deep" />
                <h2 className="font-serif text-xl font-normal text-dw-dark">Studio Hours</h2>
              </div>
              <div className="space-y-2.5 text-[13px]">
                {BUSINESS_INFO.businessHours.map((h) => (
                  <div key={h.days} className="flex justify-between border-b border-dw-border pb-2">
                    <span className="font-medium text-dw-dark">{h.days}</span>
                    <span className="text-dw-muted">{h.time}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-dw-muted leading-relaxed">
                Walk-in visits are welcome during studio hours. Prior appointment booking is recommended for full bridal consultations.
              </p>
            </div>

            <div className="border border-dw-border rounded-box p-6 sm:p-8 space-y-3">
              <div className="flex items-center gap-2">
                <MapPin size={18} className="text-dw-gold-deep" />
                <h2 className="font-serif text-xl font-normal text-dw-dark">Atelier Address</h2>
              </div>
              <p className="text-[13px] font-semibold text-dw-dark">{BUSINESS_INFO.brandName} Studio</p>
              <p className="text-[13px] text-dw-muted leading-relaxed">{BUSINESS_INFO.address}</p>
              <div className="pt-2">
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-dw-outline w-full h-[42px] min-h-0"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
