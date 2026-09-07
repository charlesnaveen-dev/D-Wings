import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageSquare, MapPin, Instagram, Clock } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';

const Footer = () => {
  return (
    <footer className="bg-dw-dark text-stone-300 pt-16 pb-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-14">
          
          {/* Col 1: Brand & Logo */}
          <div className="space-y-4">
            <Link to="/" className="inline-block">
              <img
                src="/assets/dwings-logo.jpg"
                alt="D-wings Logo"
                className="h-16 w-auto object-contain rounded-sm"
              />
            </Link>
            <p className="text-xs uppercase tracking-luxury text-dw-nude font-semibold">
              {BUSINESS_INFO.tagline}
            </p>
            <p className="text-xs text-stone-400 leading-relaxed font-light">
              Premium custom tailoring, bridal Aari couture, sculpted blouses, and bespoke runway fashion created at our boutique studio in Coimbatore.
            </p>
            <div className="pt-1">
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs text-dw-gold hover:text-white transition-colors"
              >
                <Instagram size={15} />
                <span className="font-medium tracking-wider">Follow {BUSINESS_INFO.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-luxury text-white font-medium border-b border-stone-800 pb-2">
              Collections & Studio
            </p>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li>
                <Link to="/" className="hover:text-dw-gold transition-colors">Home Experience</Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-dw-gold transition-colors">Shop All Couture</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-dw-gold transition-colors">The Designer & Studio</Link>
              </li>
              <li>
                <Link to="/lookbook" className="hover:text-dw-gold transition-colors">Editorial Lookbook</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-dw-gold transition-colors">Studio Appointments & Contact</Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Verified Location & Studio Hours */}
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-luxury text-white font-medium border-b border-stone-800 pb-2">
              Boutique Studio
            </p>
            <div className="space-y-3 text-xs text-stone-400">
              <div className="flex items-start gap-2.5">
                <MapPin size={16} className="text-dw-gold flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-white font-medium">{BUSINESS_INFO.brandName} Studio</p>
                  <p className="leading-relaxed">{BUSINESS_INFO.locationDisplay}</p>
                  <a
                    href={BUSINESS_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-1 text-dw-gold hover:underline text-[11px] font-medium"
                  >
                    Get Directions →
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-2.5 pt-1">
                <Clock size={16} className="text-dw-gold flex-shrink-0 mt-0.5" />
                <div className="space-y-1">
                  {BUSINESS_INFO.businessHours.map((h, i) => (
                    <div key={i} className="text-[11px]">
                      <span className="text-stone-300">{h.days}:</span> {h.time}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Col 4: Verified Direct Inquiries */}
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-luxury text-white font-medium border-b border-stone-800 pb-2">
              Studio Concierge
            </p>
            <p className="text-xs text-stone-400 leading-relaxed">
              Connect with our master artisans directly for bespoke measurements, bridal consultations, and custom fashion show outfits.
            </p>
            
            <div className="space-y-2 pt-1">
              <a
                href={BUSINESS_INFO.phoneDialUrl}
                className="flex items-center justify-center gap-2 py-2.5 px-4 bg-stone-800 hover:bg-stone-700 text-white text-xs tracking-wider uppercase font-medium transition-colors border border-stone-700"
              >
                <Phone size={14} className="text-dw-gold" />
                <span>Call Studio: {BUSINESS_INFO.phoneNumber}</span>
              </a>

              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-2.5 px-4 bg-[#25D366] hover:opacity-90 text-white text-xs tracking-wider uppercase font-medium transition-opacity"
              >
                <MessageSquare size={14} />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
            <p className="text-[10px] text-stone-500 italic text-center">
              Direct DM booking on Instagram also welcome
            </p>
          </div>

        </div>

        {/* Bottom copyright & verified disclaimer */}
        <div className="pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© {new Date().getFullYear()} {BUSINESS_INFO.brandName}. All rights reserved.</p>
          <div className="flex items-center gap-4 text-[11px]">
            <span>Verified Atelier: Sungam, CBE</span>
            <span>•</span>
            <a href={BUSINESS_INFO.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-stone-300">
              {BUSINESS_INFO.instagramHandle}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
