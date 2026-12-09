import React, { useEffect, useRef } from 'react';
import { X, Sparkles } from 'lucide-react';

const SizeGuideModal = ({ isOpen, onClose }) => {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const handleBackdropPointerDown = (e) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  if (!isOpen) {
    return <dialog ref={dialogRef} className="hidden" aria-hidden="true" />;
  }

  const sizeRows = [
    { size: 'XS', bust: '32" – 33"', waist: '26" – 27"', hip: '35" – 36"', length: '13.5" – 14"' },
    { size: 'S', bust: '34" – 35"', waist: '28" – 29"', hip: '37" – 38"', length: '14" – 14.5"' },
    { size: 'M', bust: '36" – 37"', waist: '30" – 31"', hip: '39" – 40"', length: '14.5" – 15"' },
    { size: 'L', bust: '38" – 40"', waist: '32" – 34"', hip: '41" – 43"', length: '15" – 15.5"' },
    { size: 'XL', bust: '41" – 43"', waist: '35" – 37"', hip: '44" – 46"', length: '15.5" – 16"' },
  ];

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onPointerDown={handleBackdropPointerDown}
      aria-labelledby="size-chart-heading"
      className="m-auto w-[calc(100%-24px)] max-w-2xl bg-white p-6 sm:p-10 rounded-media border border-dw-border shadow-elevated"
    >
      <button
        type="button"
        onClick={onClose}
        autoFocus
        className="absolute top-4 right-4 w-8 h-8 rounded-full bg-dw-surface text-dw-dark hover:bg-dw-border flex items-center justify-center transition-colors"
        aria-label="Close size chart"
      >
        <X size={16} />
      </button>

      {/* Maybell-matched centered serif heading & unit indicator */}
      <div className="text-center space-y-2 mb-6">
        <h1 id="size-chart-heading" className="font-serif text-3xl sm:text-[38px] font-normal text-dw-dark">
          Studio Size Chart
        </h1>
        <p className="text-xs text-dw-muted">
          Measure units: <span className="font-semibold text-dw-dark underline underline-offset-4">in</span>
        </p>
      </div>

      {/* Clean Maybell dark header table */}
      <div className="overflow-x-auto mb-6">
        <table className="w-full text-center text-[13px] border-collapse">
          <thead>
            <tr className="bg-[#3A3A3A] text-white uppercase text-[11px] tracking-[0.06em] font-semibold">
              <th scope="col" className="py-3 px-3">Size</th>
              <th scope="col" className="py-3 px-3">Bust (in)</th>
              <th scope="col" className="py-3 px-3">Waist (in)</th>
              <th scope="col" className="py-3 px-3">Hip (in)</th>
              <th scope="col" className="py-3 px-3">Blouse Length</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-dw-border text-dw-dark">
            {sizeRows.map((row) => (
              <tr key={row.size} className="hover:bg-dw-surface/60">
                <td className="py-3 px-3 font-semibold">{row.size}</td>
                <td className="py-3 px-3">{row.bust}</td>
                <td className="py-3 px-3">{row.waist}</td>
                <td className="py-3 px-3">{row.hip}</td>
                <td className="py-3 px-3">{row.length}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="p-4 bg-dw-surface border border-dw-border rounded-box flex items-start gap-3 text-left">
        <Sparkles size={18} className="text-dw-gold-deep flex-shrink-0 mt-0.5" />
        <div className="text-xs text-dw-muted leading-relaxed">
          <p className="font-semibold text-dw-dark mb-0.5">Custom Measure Tailoring Included</p>
          <p>
            Select <strong>Custom Measure</strong> on any garment and our Coimbatore studio tailor will reach out via phone or WhatsApp to confirm your exact posture measurements prior to fabric cutting. Every piece includes generous 2-inch seam allowances.
          </p>
        </div>
      </div>
    </dialog>
  );
};

export default SizeGuideModal;
