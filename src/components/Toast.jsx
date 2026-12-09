import React from 'react';
import { Check } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Toast = () => {
  const { toastMessage } = useCart();

  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50" role="status" aria-live="polite">
      <div className="bg-dw-dark text-white py-3 px-5 rounded-btn shadow-elevated flex items-center gap-3 text-xs tracking-wide">
        <div className="w-5 h-5 rounded-full bg-[#428445] text-white flex items-center justify-center flex-shrink-0">
          <Check size={12} strokeWidth={3} />
        </div>
        <span className="font-medium">{toastMessage}</span>
      </div>
    </div>
  );
};

export default Toast;
