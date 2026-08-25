import React from 'react';
import { ArrowLeft, Heart, ShoppingBag, Search } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';

interface HeaderProps {
  showBack?: boolean;
  title?: string;
  onBack?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ showBack = false, title, onBack }) => {
  const { currentScreen, navigateTo, wishlist, totalBagCount, setSearchQuery } = useAppState();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigateTo('home');
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-myntra-border/80 px-3.5 py-2.5 flex items-center justify-between shadow-xs">
      <div className="flex items-center gap-2.5">
        {showBack ? (
          <button
            onClick={handleBack}
            className="p-1 -ml-1 text-myntra-dark hover:text-myntra-pink transition-colors active:scale-90"
            aria-label="Go Back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
        ) : (
          <button
            onClick={() => navigateTo('home')}
            className="flex items-center gap-1.5 focus:outline-none"
          >
            {/* Myntra-inspired Logo representation */}
            <div className="w-6 h-6 rounded-md bg-gradient-to-tr from-[#FF3F6C] via-[#FF527B] to-[#FFA03A] flex items-center justify-center text-white font-extrabold text-xs shadow-xs">
              M
            </div>
            <div className="flex flex-col text-left">
              <span className="text-xs font-black tracking-widest text-myntra-dark uppercase font-sans leading-none">
                MYNTRA
              </span>
              <span className="text-[9px] font-bold text-myntra-pink tracking-tight leading-none mt-0.5">
                PULSE • COPILOT
              </span>
            </div>
          </button>
        )}

        {title && (
          <h1 className="text-xs font-bold text-myntra-dark truncate max-w-[160px] tracking-tight">
            {title}
          </h1>
        )}
      </div>

      <div className="flex items-center gap-2">
        {currentScreen !== 'listing' && (
          <button
            onClick={() => navigateTo('listing')}
            className="p-1.5 text-myntra-dark hover:text-myntra-pink transition-colors"
            aria-label="Search"
          >
            <Search className="w-4 h-4" />
          </button>
        )}

        {/* Wishlist Header Icon */}
        <button
          onClick={() => navigateTo('wishlist')}
          className="relative p-1.5 text-myntra-dark hover:text-myntra-pink transition-colors active:scale-95"
          aria-label="Wishlist"
        >
          <Heart
            className={`w-4 h-4 ${
              currentScreen === 'wishlist'
                ? 'fill-myntra-pink text-myntra-pink'
                : 'text-myntra-dark'
            }`}
          />
          {wishlist.length > 0 && (
            <span className="absolute -top-0.5 -right-0.5 min-w-[15px] h-[15px] bg-myntra-pink text-white text-[9px] font-bold rounded-full flex items-center justify-center px-0.5 shadow-xs">
              {wishlist.length}
            </span>
          )}
        </button>

        {/* Bag Header Icon */}
        <button
          onClick={() => navigateTo('bag')}
          className="relative p-1.5 text-myntra-dark hover:text-myntra-pink transition-colors active:scale-95"
          aria-label="Shopping Bag"
        >
          <ShoppingBag
            className={`w-4 h-4 ${
              currentScreen === 'bag'
                ? 'fill-myntra-pink text-myntra-pink'
                : 'text-myntra-dark'
            }`}
          />
          {totalBagCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 min-w-[15px] h-[15px] bg-myntra-pink text-white text-[9px] font-bold rounded-full flex items-center justify-center px-0.5 shadow-xs animate-scale-in">
              {totalBagCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};
