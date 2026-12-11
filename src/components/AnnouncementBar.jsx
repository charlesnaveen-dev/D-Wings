import React from 'react';
import { BUSINESS_INFO } from '../data/businessInfo';

const ANNOUNCEMENT_ITEMS = [
  "BESPOKE BRIDAL & AARI COUTURE",
  "CUSTOM MADE-TO-MEASURE AT SUNGAM, COIMBATORE",
  "COMPLIMENTARY INSURED STUDIO SHIPPING ABOVE ₹4,000",
  "DESIGNER BLOUSES · SAREE FROCKS · KURTHI SETS",
  `STUDIO CONCIERGE: ${BUSINESS_INFO.phone}`
];

const AnnouncementBar = () => {
  return (
    <div
      className="bg-dw-dark text-white h-[34px] sm:h-[40px] flex items-center overflow-hidden border-b border-black/15 dw-marquee-wrap"
      role="region"
      aria-label="Studio announcements"
    >
      <div className="dw-marquee-track items-center text-[10.5px] sm:text-[12px] font-semibold uppercase tracking-[0.06em] whitespace-nowrap">
        {[0, 1].map((loopIdx) => (
          <div key={loopIdx} className="flex items-center" aria-hidden={loopIdx === 1}>
            {ANNOUNCEMENT_ITEMS.map((item, idx) => (
              <span key={`${loopIdx}-${idx}`} className="inline-flex items-center">
                <span className="px-4 sm:px-6">{item}</span>
                <span className="inline-block w-6 h-[1px] bg-white/45" aria-hidden="true" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnnouncementBar;
