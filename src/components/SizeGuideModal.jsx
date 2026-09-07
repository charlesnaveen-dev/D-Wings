import React from 'react';
import { X, Ruler, Sparkles } from 'lucide-react';

const SizeGuideModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />
      <div className="flex min-h-full items-center justify-center p-4 text-center">
        <div className="w-full max-w-2xl transform overflow-hidden bg-white p-6 sm:p-8 text-left align-middle shadow-xl transition-all border border-dw-border relative">
          
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-stone-400 hover:text-dw-dark"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>

          <div className="flex items-center gap-2 mb-2">
            <Ruler size={18} className="text-dw-gold" />
            <span className="text-xs uppercase tracking-luxury text-dw-gold font-semibold">
              Fit & Tailoring Guide
            </span>
          </div>

          <h3 className="font-serif text-2xl font-medium text-dw-dark mb-4">
            D-wings Size & Custom Measurements
          </h3>

          <p className="text-xs text-stone-600 leading-relaxed mb-6">
            All D-wings garments are handcrafted at our studio. If you select <strong>"Custom Measure"</strong>, our master tailor will reach out to you directly via WhatsApp or phone to record your exact blouse, lehenga, or gown measurements before cutting the fabric.
          </p>

          {/* Sizing Table */}
          <div className="overflow-x-auto mb-6">
            <table className="w-full text-left text-xs border-collapse border border-dw-border">
              <thead>
                <tr className="bg-dw-blush/60 text-dw-dark uppercase tracking-wider font-semibold">
                  <th className="p-2.5 border border-dw-border">Size</th>
                  <th className="p-2.5 border border-dw-border">Bust (inches)</th>
                  <th className="p-2.5 border border-dw-border">Waist (inches)</th>
                  <th className="p-2.5 border border-dw-border">Hip (inches)</th>
                  <th className="p-2.5 border border-dw-border">Blouse Length</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-dw-border text-stone-700">
                <tr>
                  <td className="p-2.5 font-bold border border-dw-border">XS</td>
                  <td className="p-2.5 border border-dw-border">32" - 33"</td>
                  <td className="p-2.5 border border-dw-border">26" - 27"</td>
                  <td className="p-2.5 border border-dw-border">35" - 36"</td>
                  <td className="p-2.5 border border-dw-border">13.5" - 14"</td>
                </tr>
                <tr className="bg-dw-ivory/50">
                  <td className="p-2.5 font-bold border border-dw-border">S</td>
                  <td className="p-2.5 border border-dw-border">34" - 35"</td>
                  <td className="p-2.5 border border-dw-border">28" - 29"</td>
                  <td className="p-2.5 border border-dw-border">37" - 38"</td>
                  <td className="p-2.5 border border-dw-border">14" - 14.5"</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-bold border border-dw-border">M</td>
                  <td className="p-2.5 border border-dw-border">36" - 37"</td>
                  <td className="p-2.5 border border-dw-border">30" - 31"</td>
                  <td className="p-2.5 border border-dw-border">39" - 40"</td>
                  <td className="p-2.5 border border-dw-border">14.5" - 15"</td>
                </tr>
                <tr className="bg-dw-ivory/50">
                  <td className="p-2.5 font-bold border border-dw-border">L</td>
                  <td className="p-2.5 border border-dw-border">38" - 40"</td>
                  <td className="p-2.5 border border-dw-border">32" - 34"</td>
                  <td className="p-2.5 border border-dw-border">41" - 43"</td>
                  <td className="p-2.5 border border-dw-border">15" - 15.5"</td>
                </tr>
                <tr>
                  <td className="p-2.5 font-bold border border-dw-border">XL</td>
                  <td className="p-2.5 border border-dw-border">41" - 43"</td>
                  <td className="p-2.5 border border-dw-border">35" - 37"</td>
                  <td className="p-2.5 border border-dw-border">44" - 46"</td>
                  <td className="p-2.5 border border-dw-border">15.5" - 16"</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-dw-ivory p-4 border border-dw-border flex items-start gap-3">
            <Sparkles size={18} className="text-dw-gold flex-shrink-0 mt-0.5" />
            <div className="text-xs text-stone-600">
              <p className="font-semibold text-dw-dark">Studio Tailoring Assurance</p>
              <p className="mt-0.5">
                Every piece includes generous 2-inch side seam margins for effortless future alterations. Studio walk-ins at Sungam, Coimbatore are also welcome for in-person trials.
              </p>
            </div>
          </div>

          <div className="mt-6 text-right">
            <button
              type="button"
              onClick={onClose}
              className="py-2 px-6 bg-dw-dark text-white text-xs uppercase tracking-luxury font-medium hover:bg-stone-800"
            >
              Got It
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SizeGuideModal;
