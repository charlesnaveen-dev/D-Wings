import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Minus, Ruler, ChevronRight } from 'lucide-react';
import { BUSINESS_INFO } from '../data/businessInfo';
import SizeGuideModal from '../components/SizeGuideModal';

const POLICY_CONTENT = {
  faq: {
    title: 'Frequently Asked Questions',
    subtitle: 'Everything you need to know about bespoke tailoring, studio trials, and custom orders at D-wings.',
    faqs: [
      {
        q: 'How does Custom Measure sizing work?',
        a: 'Select "Custom Measure" on any creation. Once your order or inquiry is submitted, our Sungam studio tailor reaches out via phone or WhatsApp (+91 95003 64549) to guide your exact bust, waist, shoulder, sleeve, and length measurements before fabric cutting.'
      },
      {
        q: 'Can I visit the studio in Coimbatore for bridal trials?',
        a: 'Yes. In-person consultations and trial fittings are available Monday through Saturday (10:00 AM – 8:00 PM) at Ratha Krishna Complex, 1668/5, Trichy Rd, Sungam, Coimbatore. Sunday appointments can be scheduled in advance.'
      },
      {
        q: 'How long does a custom bridal lehenga or Aari blouse take?',
        a: 'Standard made-to-measure garments are completed and dispatched within 7–14 days. Heavily hand-embroidered bridal Aari and zardozi commissions may require additional artisan crafting time confirmed during consultation.'
      },
      {
        q: 'Can I customize sleeve lengths, necklines, or colors?',
        a: 'Yes. Sleeve styles, neckline depth, back cutouts, latkans, and colorway adjustments can be discussed directly with our atelier coordinator via WhatsApp or during your studio visit.'
      },
      {
        q: 'Do you include alteration margins?',
        a: 'Yes. Every tailored piece includes generous 2-inch inner seam allowances so future size adjustments can be made easily.'
      }
    ]
  },
  shipping: {
    title: 'Shipping Policy',
    subtitle: 'Timelines, packaging, and insured courier dispatch from our Coimbatore studio.',
    sections: [
      {
        heading: 'Dispatch & Crafting Timelines',
        body: 'Because D-wings garments are tailored and finished carefully at our Sungam studio, custom-measured pieces typically ship within 7–14 days following measurement confirmation.'
      },
      {
        heading: 'Shipping Rates Across India',
        body: 'Orders of ₹4,000 and above qualify for complimentary insured domestic shipping across India. Orders below ₹4,000 carry a flat ₹350 insured courier charge.'
      },
      {
        heading: 'Studio Pickup in Coimbatore',
        body: 'Clients in and around Coimbatore may choose in-person pickup and final trial fitting directly at our Ratha Krishna Complex studio in Sungam.'
      }
    ]
  },
  returns: {
    title: 'Return & Exchange Policy',
    subtitle: 'Bespoke alterations, fitting support, and order adjustments.',
    sections: [
      {
        heading: 'Complimentary Studio Alterations',
        body: 'All tailored pieces include generous 2-inch inner seam margins. If you need fit refinements after receiving your outfit, our Sungam studio provides complimentary in-studio adjustments.'
      },
      {
        heading: 'Custom-Made Garments',
        body: 'Because bespoke bridal couture, Aari work, and Custom Measure orders are cut and embroidered specifically to individual measurements, made-to-measure pieces are not eligible for general return unless damaged in transit or differing from agreed specifications.'
      },
      {
        heading: 'Reporting Transit or Craft Issues',
        body: `Please contact our studio concierge within 48 hours of delivery at ${BUSINESS_INFO.phone} or via WhatsApp with order details and photos so we can arrange prompt resolution.`
      }
    ]
  },
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'How D-wings Fashion handles your contact and measurement details.',
    sections: [
      {
        heading: 'Information We Collect',
        body: 'When you request an appointment or place a demo order on this storefront, details such as your name, phone/WhatsApp number, delivery address, and garment measurements are used solely to coordinate your tailoring consultation and delivery.'
      },
      {
        heading: 'Local Browser Storage',
        body: 'Your shopping bag, wishlist selections, and measurement notes are stored locally in your browser so your shortlist persists across visits.'
      },
      {
        heading: 'Direct Studio Communication',
        body: `For questions regarding your order or stored measurement records, reach our Sungam studio directly at ${BUSINESS_INFO.phone}.`
      }
    ]
  },
  terms: {
    title: 'Terms & Conditions',
    subtitle: 'Guidelines for bespoke studio commissions and storefront demonstrations.',
    sections: [
      {
        heading: 'Bespoke Craftsmanship & Color Variations',
        body: 'Handloom silks, organza weaves, and hand Aari embroidery carry subtle artisanal variations. Product color may vary slightly due to photographic lighting or screen calibration.'
      },
      {
        heading: 'Demo Storefront Notice',
        body: 'Online checkout on this storefront operates in demonstration mode and does not charge live financial transactions. Direct studio orders and payments are confirmed with our Coimbatore concierge.'
      },
      {
        heading: 'Studio Contact',
        body: `${BUSINESS_INFO.brandName} · ${BUSINESS_INFO.address} · Phone: ${BUSINESS_INFO.phone}.`
      }
    ]
  }
};

const PolicyPage = ({ type = 'faq' }) => {
  const [openFaq, setOpenFaq] = useState(0);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

  const data = POLICY_CONTENT[type] || POLICY_CONTENT.faq;

  return (
    <div className="bg-white pb-16">
      <div className="site-container pt-8 sm:pt-12 max-w-4xl">
        <nav aria-label="Breadcrumb" className="text-[12.5px] text-dw-muted flex items-center gap-1.5 mb-8">
          <Link to="/" className="hover:text-dw-dark">Home</Link>
          <ChevronRight size={13} />
          <span className="text-dw-dark">{data.title}</span>
        </nav>

        <header className="text-center space-y-2.5 pb-10 border-b border-dw-border mb-10">
          <h1 className="font-serif text-[30px] sm:text-[42px] font-normal text-dw-dark">
            {data.title}
          </h1>
          <p className="text-[13.5px] text-dw-muted max-w-xl mx-auto">
            {data.subtitle}
          </p>
        </header>

        {data.faqs ? (
          <div className="space-y-6">
            <div className="divide-y divide-dw-border border-y border-dw-border">
              {data.faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left"
                    >
                      <span className="font-serif text-lg sm:text-xl font-normal text-dw-dark">
                        {item.q}
                      </span>
                      {isOpen ? (
                        <Minus size={16} className="flex-shrink-0 text-dw-dark" />
                      ) : (
                        <Plus size={16} className="flex-shrink-0 text-dw-dark" />
                      )}
                    </button>
                    {isOpen && (
                      <p className="pb-5 text-[13.5px] text-dw-muted leading-relaxed">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="p-6 bg-dw-surface border border-dw-border rounded-box flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-xl font-normal text-dw-dark">
                  Need garment size references?
                </h2>
                <p className="text-xs text-dw-muted mt-0.5">
                  Review our bust, waist, hip, and blouse length chart or select Custom Measure on any item.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsSizeGuideOpen(true)}
                className="btn-dw-outline h-[42px] min-h-0 px-5"
              >
                <Ruler size={15} />
                <span>Open Size Chart</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {data.sections.map((sec) => (
              <section key={sec.heading} className="space-y-2 pb-6 border-b border-dw-border last:border-b-0">
                <h2 className="font-serif text-xl sm:text-2xl font-normal text-dw-dark">
                  {sec.heading}
                </h2>
                <p className="text-[13.5px] text-dw-muted leading-relaxed">
                  {sec.body}
                </p>
              </section>
            ))}
          </div>
        )}

        <div className="mt-10 pt-8 border-t border-dw-border flex flex-wrap items-center justify-between gap-4 text-xs text-dw-muted">
          <span>Questions? Call {BUSINESS_INFO.phone} or message us on WhatsApp.</span>
          <Link to="/contact" className="text-dw-dark font-semibold underline underline-offset-4">
            Contact Studio Concierge
          </Link>
        </div>
      </div>

      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
      />
    </div>
  );
};

export default PolicyPage;
