import React from 'react';
import { Sparkles, ShoppingBag, Clock, AlertTriangle, RefreshCw, CheckCircle2, Info } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';

export const DesktopContextPanel: React.FC = () => {
  const { navigateTo, openDecisionAssist, resetToDemoState } = useAppState();

  return (
    <div className="hidden lg:flex flex-col w-[360px] xl:w-[400px] text-white p-6 space-y-4 select-none max-h-[860px] overflow-y-auto custom-scrollbar">
      {/* Header Info */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-md">
        <div className="flex items-center justify-between mb-1.5">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-myntra-pink text-white shadow-xs">
            PM Graduation MVP
          </span>
          <span className="text-[11px] text-white/50 font-medium">30-Day Conversion</span>
        </div>
        <h2 className="text-base font-extrabold text-white leading-snug">
          Myntra Decision Assist
        </h2>
        <p className="text-xs text-white/70 mt-1 leading-relaxed">
          Dynamic contextual decision intelligence tailored specifically for each wishlisted product.
        </p>
      </div>

      {/* 5 Product Scenarios for Evaluators */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-white/90 uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-myntra-pink" />
            Wishlist Decision Scenarios (5)
          </span>
          <button
            onClick={resetToDemoState}
            className="text-[11px] text-myntra-pink hover:text-white flex items-center gap-1 font-semibold transition-colors active:scale-95"
            title="Reset wishlist and bag state"
          >
            <RefreshCw className="w-3 h-3" />
            Reset State
          </button>
        </div>

        {/* 1. FABINDIA - BUY NOW */}
        <div
          onClick={() => {
            navigateTo('wishlist');
            setTimeout(() => openDecisionAssist('prod_8', 'XS'), 150);
          }}
          className="bg-white/5 hover:bg-white/10 border border-emerald-500/30 hover:border-emerald-500/60 rounded-xl p-3 cursor-pointer transition-all duration-200 group"
        >
          <div className="flex items-center justify-between mb-1">
            <span className="px-2 py-0.5 rounded text-[9px] font-black uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
              1. FABINDIA: BUY NOW
            </span>
            <span className="text-[10px] text-white/50 group-hover:text-white transition-colors">Maxi Skirt (₹1,499) →</span>
          </div>
          <p className="text-[11px] text-white/80 leading-snug">
            Near 60d lowest price (₹1,449 floor) + only <strong className="text-emerald-300">7 units left in Size XS</strong>. Waiting for 4d sale risks stockout.
          </p>
        </div>

        {/* 2. HIGHLANDER - DECIDE SOON */}
        <div
          onClick={() => {
            navigateTo('wishlist');
            setTimeout(() => openDecisionAssist('prod_3', 'L'), 150);
          }}
          className="bg-white/5 hover:bg-white/10 border border-amber-500/30 hover:border-amber-500/60 rounded-xl p-3 cursor-pointer transition-all duration-200 group"
        >
          <div className="flex items-center justify-between mb-1">
            <span className="px-2 py-0.5 rounded text-[9px] font-black uppercase bg-amber-500/20 text-amber-300 border border-amber-500/40">
              2. HIGHLANDER: DECIDE SOON
            </span>
            <span className="text-[10px] text-white/50 group-hover:text-white transition-colors">Linen Shirt (₹1,649) →</span>
          </div>
          <p className="text-[11px] text-white/80 leading-snug">
            Price is good but not lowest historical point + <strong className="text-amber-300">declining stock trend in Size L (3 left)</strong>.
          </p>
        </div>

        {/* 3. ROADSTER - WAIT */}
        <div
          onClick={() => {
            navigateTo('wishlist');
            setTimeout(() => openDecisionAssist('prod_2', 'L'), 150);
          }}
          className="bg-white/5 hover:bg-white/10 border border-blue-500/30 hover:border-blue-500/60 rounded-xl p-3 cursor-pointer transition-all duration-200 group"
        >
          <div className="flex items-center justify-between mb-1">
            <span className="px-2 py-0.5 rounded text-[9px] font-black uppercase bg-blue-500/20 text-blue-300 border border-blue-500/40">
              3. ROADSTER: WAIT
            </span>
            <span className="text-[10px] text-white/50 group-hover:text-white transition-colors">Graphic Tee (₹999) →</span>
          </div>
          <p className="text-[11px] text-white/80 leading-snug">
            Current price above lower range (₹749) + <strong className="text-blue-300">Payday Sale in 4 days</strong> + stable stock (16 units in L).
          </p>
        </div>

        {/* 4. ANOUK - BUY NOW */}
        <div
          onClick={() => {
            navigateTo('wishlist');
            setTimeout(() => openDecisionAssist('prod_1', 'M'), 150);
          }}
          className="bg-white/5 hover:bg-white/10 border border-emerald-500/30 hover:border-emerald-500/60 rounded-xl p-3 cursor-pointer transition-all duration-200 group"
        >
          <div className="flex items-center justify-between mb-1">
            <span className="px-2 py-0.5 rounded text-[9px] font-black uppercase bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
              4. ANOUK: BUY NOW
            </span>
            <span className="text-[10px] text-white/50 group-hover:text-white transition-colors">Midi Dress (₹1,799) →</span>
          </div>
          <p className="text-[11px] text-white/80 leading-snug">
            Strong price value (40% OFF) + <strong className="text-emerald-300">only 2 units left in Size M</strong>. High stockout risk if waiting.
          </p>
        </div>

        {/* 5. LEVIS - WAIT */}
        <div
          onClick={() => {
            navigateTo('wishlist');
            setTimeout(() => openDecisionAssist('prod_5', 'M'), 150);
          }}
          className="bg-white/5 hover:bg-white/10 border border-blue-500/30 hover:border-blue-500/60 rounded-xl p-3 cursor-pointer transition-all duration-200 group"
        >
          <div className="flex items-center justify-between mb-1">
            <span className="px-2 py-0.5 rounded text-[9px] font-black uppercase bg-blue-500/20 text-blue-300 border border-blue-500/40">
              5. LEVIS: WAIT
            </span>
            <span className="text-[10px] text-white/50 group-hover:text-white transition-colors">Tapered Jeans (₹2,799) →</span>
          </div>
          <p className="text-[11px] text-white/80 leading-snug">
            Price (₹2,799) is <strong className="text-blue-300">significantly above 60d baseline (₹2,199)</strong> + zero stock risk (8 units in M).
          </p>
        </div>
      </div>

      {/* Non-Monetary Constraint Notice */}
      <div className="bg-white/5 border border-white/10 rounded-xl p-3 text-[11px] text-white/60 space-y-1">
        <div className="flex items-center gap-1.5 font-bold text-white/90">
          <Info className="w-3.5 h-3.5 text-myntra-pink" />
          <span>Non-Monetary Decision Clarity</span>
        </div>
        <p className="leading-relaxed text-[10.5px]">
          Every recommendation transparently explains price positions, remaining units in user's preferred size, and promotional timing.
        </p>
      </div>
    </div>
  );
};
