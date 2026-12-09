import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, MessageSquare, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';

const About = () => {
  const steps = [
    {
      step: '01',
      title: 'Personal Consultation',
      desc: 'We discuss your celebration date, theme, preferred colorway, and silhouette via Sungam studio visit or WhatsApp.'
    },
    {
      step: '02',
      title: 'Fabric & Aari Selection',
      desc: 'Choosing pure Kanchipuram silks, raw silks, or Italian organza and customizing hand Aari and zardozi embroidery motifs.'
    },
    {
      step: '03',
      title: 'Pattern Drafting & Trial',
      desc: 'Sculpting bodice and skirt proportions to your exact posture with generous seam allowances and trial fittings.'
    },
    {
      step: '04',
      title: 'Hand-Finish & Delivery',
      desc: 'Final artisanal finishing, handcrafted latkans attachment, steaming, and studio collection or insured dispatch.'
    }
  ];

  return (
    <div className="bg-white pb-16">
      <div className="site-container pt-10 sm:pt-14 space-y-14 sm:space-y-20">
        {/* Header matching Maybell clean centered editorial style */}
        <div className="text-center max-w-3xl mx-auto space-y-3 border-b border-dw-border pb-10">
          <p className="text-[11px] uppercase tracking-[0.14em] text-dw-gold-deep font-semibold">
            {BUSINESS_INFO.tagline}
          </p>
          <h1 className="font-serif text-[32px] sm:text-[42px] font-normal text-dw-dark">
            About D-wings Studio
          </h1>
          <p className="text-[14px] text-dw-muted leading-relaxed max-w-xl mx-auto">
            Based in Sungam, Coimbatore, D-wings Fashion is a bespoke designer and makeover atelier dedicated to Bridal &amp; Aari Couture, sculpted Designer Blouses, Pre-pleated Saree Frocks, Kurthi Sets, and Fashion Show silhouettes.
          </p>
        </div>

        {/* 2-Column Brand Story & Logo */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 bg-dw-surface border border-dw-border rounded-media p-8 sm:p-12 text-center space-y-4">
            <img
              src="/assets/dwings-logo.jpg"
              alt="D-wings Brand Logo"
              className="w-48 sm:w-56 h-auto mx-auto object-contain rounded-[6px] border border-dw-border-warm"
            />
            <div>
              <h2 className="font-serif text-2xl font-normal text-dw-dark">
                {BUSINESS_INFO.brandName}
              </h2>
              <p className="text-[11px] uppercase tracking-[0.14em] text-dw-gold-deep font-semibold mt-1">
                {BUSINESS_INFO.tagline}
              </p>
            </div>
            <p className="text-[13px] text-dw-muted leading-relaxed">
              Every silhouette begins as an intimate dialogue between heritage South Indian needlework and modern tailoring architecture.
            </p>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-serif text-[26px] sm:text-[34px] font-normal text-dw-dark leading-snug">
              An Atelier Committed to the Art of Bespoke Fit
            </h2>
            <p className="text-[14px] text-dw-muted leading-relaxed">
              Rather than mass-manufacturing standard sizes, our Sungam studio crafts made-to-measure garments sculpted individually around each client’s posture, wedding or gala theme, and embroidery preferences.
            </p>
            <p className="text-[14px] text-dw-muted leading-relaxed">
              From single-needle Aari bridal blouses and heirloom lehengas to architectural runway capes and zero-drape saree gowns, every piece receives dedicated artisan hours at our Coimbatore workshop.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {BUSINESS_INFO.specialties.slice(0, 4).map((spec) => (
                <div key={spec.title} className="p-4 border border-dw-border rounded-box bg-white space-y-1">
                  <h3 className="font-serif text-lg font-normal text-dw-dark">{spec.title}</h3>
                  <p className="text-[12.5px] text-dw-muted leading-relaxed">{spec.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4-Step Studio Process */}
        <section className="space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h2 className="font-serif text-[26px] sm:text-[32px] font-normal text-dw-dark">
              From Concept to Creation
            </h2>
            <p className="text-[13.5px] text-dw-muted">
              How our Sungam atelier transforms authentic textiles into your bespoke ensemble.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((item) => (
              <div key={item.step} className="border border-dw-border rounded-box p-6 space-y-2.5 bg-white">
                <span className="font-serif text-3xl text-dw-gold-deep block">{item.step}</span>
                <h3 className="font-serif text-xl font-normal text-dw-dark">{item.title}</h3>
                <p className="text-[13px] text-dw-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Visit Studio Strip */}
        <section className="bg-dw-surface border border-dw-border rounded-media p-8 sm:p-10 text-center space-y-5">
          <MapPin size={24} className="mx-auto text-dw-gold-deep" />
          <div className="max-w-xl mx-auto space-y-2">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-dw-dark">
              Visit Our Sungam Studio
            </h2>
            <p className="text-[13.5px] text-dw-muted leading-relaxed">{BUSINESS_INFO.address}</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <a href={BUSINESS_INFO.phoneDialUrl} className="btn-dw-primary px-6">
              <Phone size={14} />
              <span>Call: {BUSINESS_INFO.phone}</span>
            </a>
            <a
              href={BUSINESS_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-dw-primary bg-[#25D366] border-[#25D366] hover:bg-[#1fb857] hover:border-[#1fb857] px-6"
            >
              <MessageSquare size={14} />
              <span>WhatsApp Studio</span>
            </a>
            <Link to="/shop" className="btn-dw-outline px-6">
              <span>Explore Collections</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
