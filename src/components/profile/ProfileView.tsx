import React from 'react';
import { User, Package, Heart, Bell, Settings, RefreshCw, Shield, ExternalLink, Sparkles } from 'lucide-react';
import { Header } from '../layout/Header';
import { useAppState } from '../../context/AppStateContext';

export const ProfileView: React.FC = () => {
  const { wishlist, bag, navigateTo, resetToDemoState } = useAppState();
  const watchedItemsCount = wishlist.filter((item) => item.watchPreferences?.enabled).length;

  return (
    <div className="flex-1 flex flex-col bg-white pb-6">
      <Header title="My Account" />

      {/* Profile Header Card */}
      <div className="p-4 bg-gradient-to-r from-[#282C3F] to-[#373B4D] text-white flex items-center gap-3.5">
        <div className="w-13 h-13 rounded-full bg-white/10 border-2 border-white/20 flex items-center justify-center text-white font-black text-base shadow-inner">
          <User className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-sm font-extrabold text-white leading-tight">Deal-Seeking Shopper</h2>
          <span className="text-[11px] text-white/70 block font-medium">shopper.demo@myntra-copilot.app</span>
          <span className="inline-block bg-myntra-pink text-white text-[9px] font-bold px-2 py-0.5 rounded-full mt-1">
            Myntra Insider • High-Intent Tier
          </span>
        </div>
      </div>

      {/* Account Menu Items */}
      <div className="p-3.5 space-y-3">
        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 gap-2.5">
          <div
            onClick={() => navigateTo('wishlist')}
            className="bg-gray-50 hover:bg-pink-50/50 border border-myntra-border p-3 rounded-xl cursor-pointer transition-all active:scale-95 flex items-center gap-2.5"
          >
            <div className="w-8 h-8 rounded-lg bg-pink-100 text-myntra-pink flex items-center justify-center">
              <Heart className="w-4 h-4" />
            </div>
            <div>
              <span className="text-base font-extrabold text-myntra-dark block leading-none">
                {wishlist.length}
              </span>
              <span className="text-[10px] text-myntra-muted font-semibold">Wishlisted Items</span>
            </div>
          </div>

          <div
            onClick={() => navigateTo('wishlist')}
            className="bg-gray-50 hover:bg-blue-50/50 border border-myntra-border p-3 rounded-xl cursor-pointer transition-all active:scale-95 flex items-center gap-2.5"
          >
            <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
              <Bell className="w-4 h-4" />
            </div>
            <div>
              <span className="text-base font-extrabold text-myntra-dark block leading-none">
                {watchedItemsCount}
              </span>
              <span className="text-[10px] text-myntra-muted font-semibold">Active Watches</span>
            </div>
          </div>
        </div>

        {/* Menu Actions */}
        <div className="bg-white rounded-xl border border-myntra-border divide-y divide-myntra-border/60 shadow-xs">
          <div
            onClick={() => navigateTo('bag')}
            className="p-3 flex items-center justify-between cursor-pointer hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-2.5 text-xs font-bold text-myntra-dark">
              <Package className="w-4 h-4 text-myntra-muted" />
              <span>Shopping Bag ({bag.length})</span>
            </div>
            <span className="text-myntra-lightMuted text-xs">→</span>
          </div>

          <div
            onClick={() => navigateTo('wishlist')}
            className="p-3 flex items-center justify-between cursor-pointer hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-2.5 text-xs font-bold text-myntra-dark">
              <Sparkles className="w-4 h-4 text-myntra-pink" />
              <span>Decision Assist Hub</span>
            </div>
            <span className="text-myntra-pink text-[10px] font-bold">Try Now →</span>
          </div>

          <div
            onClick={resetToDemoState}
            className="p-3 flex items-center justify-between cursor-pointer hover:bg-pink-50/40 transition-colors"
          >
            <div className="flex items-center gap-2.5 text-xs font-bold text-myntra-pink">
              <RefreshCw className="w-4 h-4" />
              <span>Reset Prototype Demo State</span>
            </div>
            <span className="text-myntra-pink text-[10px] font-bold">Reset →</span>
          </div>
        </div>

        {/* Project Context Box */}
        <div className="bg-gray-50 rounded-xl p-3.5 border border-myntra-border text-xs space-y-1.5">
          <div className="flex items-center gap-1.5 font-bold text-myntra-dark text-[11px]">
            <Shield className="w-3.5 h-3.5 text-myntra-dark" />
            <span>Product Management Project Notes</span>
          </div>
          <p className="text-[11px] text-myntra-muted leading-relaxed">
            This prototype is an educational MVP demonstrating how contextual decision intelligence can increase 30-day wishlist-to-purchase conversion without offering monetary incentives.
          </p>
        </div>
      </div>
    </div>
  );
};
