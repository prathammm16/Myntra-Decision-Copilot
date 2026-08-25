import React, { useState, useEffect } from 'react';
import { X, Bell, Check, Tag, Package, Calendar } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import { WatchPreferences } from '../../types/wishlist';

export const WatchPreferencesModal: React.FC = () => {
  const {
    activeWatchProductId,
    isWatchModalOpen,
    closeWatchModal,
    getProductById,
    getWishlistItem,
    saveWatchPreferences,
    showToast,
  } = useAppState();

  const product = activeWatchProductId ? getProductById(activeWatchProductId) : undefined;
  const wishlistItem = activeWatchProductId ? getWishlistItem(activeWatchProductId) : undefined;

  const [trackPrice, setTrackPrice] = useState(true);
  const [trackSizeAvailability, setTrackSizeAvailability] = useState(true);
  const [trackSaleEvents, setTrackSaleEvents] = useState(true);

  // Pre-populate if already saved
  useEffect(() => {
    if (wishlistItem?.watchPreferences) {
      setTrackPrice(wishlistItem.watchPreferences.trackPrice);
      setTrackSizeAvailability(wishlistItem.watchPreferences.trackSizeAvailability);
      setTrackSaleEvents(wishlistItem.watchPreferences.trackSaleEvents);
    } else {
      setTrackPrice(true);
      setTrackSizeAvailability(true);
      setTrackSaleEvents(true);
    }
  }, [activeWatchProductId, wishlistItem]);

  if (!isWatchModalOpen || !product) return null;

  const hasAtLeastOne = trackPrice || trackSizeAvailability || trackSaleEvents;

  const handleSave = () => {
    if (!hasAtLeastOne) {
      showToast('⚠️ Please select at least one alert to enable watch notifications.');
      return;
    }

    const preferences: WatchPreferences = {
      trackPrice,
      trackSizeAvailability,
      trackSaleEvents,
      enabled: true,
    };

    saveWatchPreferences(product.id, preferences);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
      <div className="absolute inset-0" onClick={closeWatchModal} />

      <div className="relative w-full max-w-[360px] bg-white rounded-2xl shadow-2xl p-5 z-10 space-y-4 animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between pb-2 border-b border-myntra-border">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center shadow-xs">
              <Bell className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-xs font-black text-myntra-dark uppercase tracking-tight">
                Save Watch Preferences
              </h3>
              <span className="text-[10px] text-myntra-muted block truncate max-w-[200px]">
                {product.name}
              </span>
            </div>
          </div>

          <button
            onClick={closeWatchModal}
            className="w-6 h-6 rounded-full bg-gray-100 hover:bg-gray-200 text-myntra-dark flex items-center justify-center"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        <p className="text-xs text-myntra-muted leading-relaxed">
          Waiting is a smart strategy when signals align. Tell us what updates matter to you and we’ll alert you at the right time.
        </p>

        {/* Watch Checkboxes */}
        <div className="space-y-2.5">
          {/* Price Drops */}
          <div
            onClick={() => setTrackPrice(!trackPrice)}
            className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
              trackPrice
                ? 'border-blue-500 bg-blue-50/50 shadow-xs'
                : 'border-myntra-border bg-gray-50/50 text-myntra-muted'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Tag className={`w-4 h-4 ${trackPrice ? 'text-blue-600' : 'text-myntra-lightMuted'}`} />
              <div>
                <span className="text-xs font-bold text-myntra-dark block">Price Drop Alerts</span>
                <span className="text-[10px] text-myntra-muted block">
                  Notify if price falls below ₹{product.currentPrice}
                </span>
              </div>
            </div>
            <div
              className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                trackPrice ? 'bg-blue-600 border-blue-600 text-white' : 'border-gray-300 bg-white'
              }`}
            >
              {trackPrice && <Check className="w-3.5 h-3.5 stroke-[3]" />}
            </div>
          </div>

          {/* Size Availability */}
          <div
            onClick={() => setTrackSizeAvailability(!trackSizeAvailability)}
            className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
              trackSizeAvailability
                ? 'border-blue-500 bg-blue-50/50 shadow-xs'
                : 'border-myntra-border bg-gray-50/50 text-myntra-muted'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Package
                className={`w-4 h-4 ${
                  trackSizeAvailability ? 'text-blue-600' : 'text-myntra-lightMuted'
                }`}
              />
              <div>
                <span className="text-xs font-bold text-myntra-dark block">
                  Preferred Size Restocks
                </span>
                <span className="text-[10px] text-myntra-muted block">
                  Notify if inventory changes in Size {wishlistItem?.preferredSize || 'M'}
                </span>
              </div>
            </div>
            <div
              className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                trackSizeAvailability
                  ? 'bg-blue-600 border-blue-600 text-white'
                  : 'border-gray-300 bg-white'
              }`}
            >
              {trackSizeAvailability && <Check className="w-3.5 h-3.5 stroke-[3]" />}
            </div>
          </div>

          {/* Upcoming Sale Events */}
          <div
            onClick={() => setTrackSaleEvents(!trackSaleEvents)}
            className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
              trackSaleEvents
                ? 'border-blue-500 bg-blue-50/50 shadow-xs'
                : 'border-myntra-border bg-gray-50/50 text-myntra-muted'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Calendar
                className={`w-4 h-4 ${
                  trackSaleEvents ? 'text-blue-600' : 'text-myntra-lightMuted'
                }`}
              />
              <div>
                <span className="text-xs font-bold text-myntra-dark block">Upcoming Sale Events</span>
                <span className="text-[10px] text-myntra-muted block">
                  Early alert 24h prior to Payday / Brand Sales
                </span>
              </div>
            </div>
            <div
              className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                trackSaleEvents
                  ? 'bg-blue-600 border-blue-600 text-white'
                  : 'border-gray-300 bg-white'
              }`}
            >
              {trackSaleEvents && <Check className="w-3.5 h-3.5 stroke-[3]" />}
            </div>
          </div>
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          disabled={!hasAtLeastOne}
          className={`w-full py-3 rounded-xl font-bold text-xs transition-all active:scale-95 shadow-sm uppercase tracking-wider ${
            hasAtLeastOne
              ? 'bg-blue-600 hover:bg-blue-700 text-white'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          SAVE MY WATCH PREFERENCES
        </button>
      </div>
    </div>
  );
};
