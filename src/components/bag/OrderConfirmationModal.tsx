import React from 'react';
import { CheckCircle2, Sparkles, ArrowRight, ShoppingBag, ShieldCheck } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';

export const OrderConfirmationModal: React.FC = () => {
  const { isOrderSuccessOpen, closeOrderSuccess } = useAppState();

  if (!isOrderSuccessOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-fade-in">
      <div className="relative w-full max-w-[360px] bg-white rounded-3xl shadow-2xl p-6 z-10 text-center space-y-4 animate-scale-in border border-emerald-100">
        
        {/* Celebratory Icon */}
        <div className="w-16 h-16 mx-auto rounded-full bg-emerald-50 text-myntra-green flex items-center justify-center border-4 border-emerald-100 shadow-inner">
          <CheckCircle2 className="w-9 h-9 stroke-[2.5]" />
        </div>

        <div>
          <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full mb-1">
            Conversion Journey Complete
          </span>
          <h3 className="text-lg font-extrabold text-myntra-dark tracking-tight">
            Order Placed Successfully!
          </h3>
          <p className="text-xs text-myntra-muted leading-relaxed mt-1">
            Your high-intent wishlisted item converted into a confident purchase decision without requiring monetary discounts.
          </p>
        </div>

        {/* PM Journey Proof Box */}
        <div className="bg-gray-50 rounded-2xl p-3 text-left border border-gray-200 text-xs space-y-2">
          <div className="flex items-center gap-1.5 font-bold text-myntra-dark text-[11px]">
            <Sparkles className="w-3.5 h-3.5 text-myntra-pink" />
            <span>Demonstrated Value Flow</span>
          </div>

          <div className="space-y-1 text-[11px] text-myntra-muted">
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-full bg-emerald-500 text-white text-[9px] font-bold flex items-center justify-center">
                ✓
              </span>
              <span>Contextual Price & Stock Intelligence</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-full bg-emerald-500 text-white text-[9px] font-bold flex items-center justify-center">
                ✓
              </span>
              <span>Overcame Purchase Postponement</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-4 h-4 rounded-full bg-emerald-500 text-white text-[9px] font-bold flex items-center justify-center">
                ✓
              </span>
              <span>Converted within 30-Day Window</span>
            </div>
          </div>
        </div>

        {/* CTA */}
        <button
          onClick={closeOrderSuccess}
          className="w-full py-3.5 rounded-xl bg-myntra-pink hover:bg-myntra-pinkHover text-white font-extrabold text-xs transition-all active:scale-95 shadow-md uppercase tracking-wider flex items-center justify-center gap-1.5"
        >
          <span>CONTINUE SHOPPING</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <p className="text-[10px] text-myntra-lightMuted">
          * Demo prototype checkout. No financial transaction occurred.
        </p>
      </div>
    </div>
  );
};
