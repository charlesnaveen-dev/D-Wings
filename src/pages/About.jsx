import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Scissors, MapPin, Instagram, Phone, MessageSquare, ArrowRight, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';

const About = () => {
  return (
    <div className="space-y-20 sm:space-y-28 pb-16">
      
      {/* 1. Header Banner */}
      <section className="relative py-20 sm:py-28 bg-dw-blush/40 border-b border-dw-border overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <p className="text-xs uppercase tracking-luxury text-dw-gold font-semibold">
            Atelier & Couture Heritage
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal text-dw-dark">
            The D-wings Story
          </h1>
          <div className="w-16 h-[1.5px] bg-dw-gold mx-auto" />
          <p className="font-serif text-xl italic text-stone-600 max-w-2xl mx-auto">
            "DESIGNER / MAKEOVER STUDIO"
          </p>
          <p className="text-xs sm:text-sm text-stone-600 font-light max-w-xl mx-auto leading-relaxed">
            Founded with a passion for custom couture, bespoke bridal artistry, and fashion runway showpieces based in Sungam, Coimbatore.
          </p>
        </div>
      </section>

      {/* 2. Brand Positioning: Preserving the Original Identity */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Brand Logo Presentation - Preserved Original */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center p-8 sm:p-12 bg-white border border-dw-border shadow-soft text-center">
            <img
              src="/assets/dwings-logo.jpg"
              alt="Official D-wings Brand Logo"
              className="max-w-[280px] sm:max-w-[320px] w-full h-auto object-contain mb-6"
            />
            <h3 className="font-serif text-2xl font-medium text-dw-dark">
              {BUSINESS_INFO.brandName}
            </h3>
            <p className="text-xs uppercase tracking-luxury text-dw-gold font-semibold mt-1">
              {BUSINESS_INFO.tagline}
            </p>
            <p className="text-xs text-stone-500 mt-3 leading-relaxed">
              The signature insignia unites architectural elegance, fluid feminine contours, and master tailoring.
            </p>
          </div>

          {/* Narrative Copy */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-luxury text-dw-gold font-semibold">
              <Sparkles size={14} />
              <span>Couture Philosophy</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-dw-dark leading-tight">
              An Atelier Committed to the Art of Bespoke Fit
            </h2>

            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-light">
              At <strong>D-wings Fashion</strong>, every silhouette begins as a personal dialogue between fabric, form, and needlework. Rather than mass-manufacturing standard sizes, our studio crafts pieces designed specifically around each client's unique posture, celebration theme, and individual vision.
            </p>

            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-light">
              From our boutique studio located in <strong>Sungam, Coimbatore</strong>, we deliver artisanal Bridal & Aari work, intricately patterned designer blouses, pre-pleated saree frocks, elegant silk kurthi sets, and dramatic showstopper garments for fashion shows and pageants across Tamil Nadu and beyond.
            </p>

            {/* Verified Focus Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-dw-ivory border border-dw-border">
                <p className="font-serif text-base font-medium text-dw-dark mb-1">Bridal & Aari Couture</p>
                <p className="text-xs text-stone-500 leading-relaxed">
                  Painstaking single-needle needlework using authentic gold zardozi, tilla thread, cutwork, and seed pearls.
                </p>
              </div>

              <div className="p-4 bg-dw-ivory border border-dw-border">
                <p className="font-serif text-base font-medium text-dw-dark mb-1">Fashion Shows & Events</p>
                <p className="text-xs text-stone-500 leading-relaxed">
                  Sculptural capes, evening gowns, and stage-ready outfits tailored for runway lights and gala entrances.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 3. The 4-Step Bespoke Makeover Journey */}
      <section className="bg-dw-blush/30 py-16 sm:py-24 border-y border-dw-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-xs uppercase tracking-luxury text-dw-gold font-semibold mb-2">
              The Studio Process
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-dw-dark">
              From Concept to Creation
            </h2>
            <div className="w-16 h-[1.5px] bg-dw-gold mx-auto mt-4 mb-3" />
            <p className="text-xs sm:text-sm text-dw-muted font-light">
              How our Sungam studio transforms exquisite textiles into your dream ensemble.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Personal Consultation",
                desc: "We discuss your event date, theme, preferred colorway, and silhouette via studio walk-in or WhatsApp."
              },
              {
                step: "02",
                title: "Fabric & Aari Selection",
                desc: "Selecting authentic Kanchipuram silks, raw silks, organza, and customizing hand Aari embroidery motifs."
              },
              {
                step: "03",
                title: "Pattern Drafting & Trial",
                desc: "Sculpting the bodice and skirt structure with precision seam allowances and personalized trial fittings."
              },
              {
                step: "04",
                title: "Hand-Finish & Delivery",
                desc: "Meticulous quality inspection, handcrafted latkans attachment, final steaming, and studio collection or insured dispatch."
              }
            ].map((s) => (
              <div key={s.step} className="bg-white p-6 sm:p-8 border border-dw-border shadow-xs space-y-3">
                <span className="font-serif text-3xl font-light text-dw-gold">
                  {s.step}
                </span>
                <h3 className="font-serif text-xl font-medium text-dw-dark">
                  {s.title}
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed font-light">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Verified Studio Location & Direct Inquiries */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="bg-dw-dark text-white p-8 sm:p-12 border border-stone-800 shadow-elevated">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs uppercase tracking-luxury text-dw-gold font-semibold">
                <MapPin size={14} />
                <span>Visit Our Sungam Studio</span>
              </div>
              <h3 className="font-serif text-3xl font-normal leading-tight">
                Experience the Atelier in Person
              </h3>
              <p className="text-xs text-stone-300 leading-relaxed font-light">
                {BUSINESS_INFO.locationDisplay}. Consult with our head designer, touch raw silk and organza swatches, and inspect ongoing Aari embroidery frames.
              </p>
              <div className="text-xs text-stone-400 space-y-1">
                <p><span className="text-white">Studio Hours:</span> Mon–Sat: 10:00 AM – 8:00 PM</p>
                <p><span className="text-white">Sunday:</span> By Appointment Only</p>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <a
                href={BUSINESS_INFO.phoneDialUrl}
                className="py-3.5 px-5 bg-white text-dw-dark text-xs uppercase tracking-luxury font-semibold hover:bg-dw-blush transition-colors flex items-center justify-center gap-2 text-center"
              >
                <Phone size={14} className="text-dw-gold" />
                <span>Call Studio: {BUSINESS_INFO.phoneNumber}</span>
              </a>

              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3.5 px-5 bg-[#25D366] text-white text-xs uppercase tracking-luxury font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2 text-center"
              >
                <MessageSquare size={14} />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-5 border border-stone-700 text-stone-300 hover:text-white hover:border-stone-500 text-xs uppercase tracking-luxury font-medium transition-colors flex items-center justify-center gap-2 text-center"
              >
                <MapPin size={14} />
                <span>Get Directions (Google Maps)</span>
              </a>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
