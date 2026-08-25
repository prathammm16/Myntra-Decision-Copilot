import React from 'react';
import { X, Sparkles, Bell, ShoppingBag, AlertCircle, ArrowRight } from 'lucide-react';
import { WishlistItem } from '../../types/wishlist';
import { Product } from '../../types/product';
import { ProductPrice } from '../product/ProductPrice';
import { useAppState } from '../../context/AppStateContext';
import { evaluateDecision } from '../../lib/decisionEngine';

interface WishlistItemCardProps {
  item: WishlistItem;
  product: Product;
}

export const WishlistItemCard: React.FC<WishlistItemCardProps> = ({ item, product }) => {
  const { removeFromWishlist, openDecisionAssist, addToBag, navigateTo } = useAppState();

  // Evaluate decision context for the wishlisted item
  const decision = evaluateDecision(product, item, item.preferredSize);
  const sizeOption = product.sizes.find((s) => s.size === item.preferredSize);
  const isWatched = item.watchPreferences?.enabled;

  const handleMoveToBag = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToBag(product.id, item.preferredSize, 1);
  };

  const handleOpenDecision = (e: React.MouseEvent) => {
    e.stopPropagation();
    openDecisionAssist(product.id, item.preferredSize);
  };

  return (
    <div className="bg-white rounded-xl border border-myntra-border overflow-hidden shadow-xs hover:shadow-subtle transition-all flex flex-col relative group">
      {/* Remove Button */}
      <button
        onClick={() => removeFromWishlist(product.id)}
        className="absolute top-2 right-2 z-10 w-6 h-6 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center text-myntra-muted hover:text-myntra-pink hover:bg-white shadow-xs transition-colors"
        aria-label="Remove item from Wishlist"
      >
        <X className="w-3.5 h-3.5" />
      </button>

      {/* Main Card Top Section */}
      <div
        onClick={() => navigateTo('detail', product.id)}
        className="p-3 flex gap-3 cursor-pointer"
      >
        {/* Thumbnail */}
        <div className="w-20 h-24 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0 relative border border-myntra-border/60">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <span className="absolute bottom-1 left-1 bg-white/90 backdrop-blur-xs text-[9px] font-extrabold px-1 rounded text-myntra-dark border border-white/60">
            Size {item.preferredSize}
          </span>
        </div>

        {/* Info */}
        <div className="flex-1 flex flex-col justify-between overflow-hidden">
          <div>
            <span className="text-[11px] font-extrabold text-myntra-dark uppercase tracking-tight block truncate">
              {product.brand}
            </span>
            <span className="text-xs text-myntra-muted leading-snug line-clamp-1 block">
              {product.name}
            </span>

            <div className="mt-1">
              <ProductPrice
                currentPrice={product.currentPrice}
                originalPrice={product.originalPrice}
                discountPercentage={product.discountPercentage}
                size="sm"
              />
            </div>
          </div>

          {/* Contextual Status Pill */}
          <div className="mt-1.5 flex items-center gap-1 flex-wrap">
            {isWatched ? (
              <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 border border-blue-200/80 text-[9px] font-bold px-2 py-0.5 rounded-full">
                <Bell className="w-2.5 h-2.5 fill-blue-600 text-blue-600" />
                Watch Active
              </span>
            ) : decision.recommendation === 'BUY_NOW' ? (
              <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-200/80 text-[9px] font-extrabold px-2 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                Buy Now • {decision.priceContext.currentPositionPercent <= 20 ? 'Near 60d Low' : `Low Stock in ${item.preferredSize}`}
              </span>
            ) : decision.recommendation === 'WAIT' ? (
              <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 border border-blue-200/80 text-[9px] font-extrabold px-2 py-0.5 rounded-full">
                <span>⏳</span>
                Wait • {decision.saleEvent.hasUpcomingEvent ? 'Sale Coming Soon' : 'Price Above Baseline'}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-800 border border-amber-200/80 text-[9px] font-extrabold px-2 py-0.5 rounded-full">
                <span>🕒</span>
                Decide Soon • Stock Declining in {item.preferredSize}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Decision Assist Trigger Action Row */}
      <div className="px-3 pb-3 pt-1 flex items-center gap-2 border-t border-myntra-border/60 bg-gray-50/50">
        {/* Prominent Help Me Decide Button */}
        <button
          onClick={handleOpenDecision}
          className="flex-1 flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg bg-gradient-to-r from-myntra-pink/10 to-pink-50 hover:from-myntra-pink/20 hover:to-pink-100 border border-myntra-pink/30 text-myntra-pink text-xs font-bold transition-all active:scale-95 shadow-xs"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Help Me Decide</span>
        </button>

        {/* Quick Add to Bag / Move */}
        <button
          onClick={handleMoveToBag}
          className="flex items-center justify-center gap-1 py-2 px-3 rounded-lg bg-myntra-dark hover:bg-black text-white text-xs font-bold transition-all active:scale-95 shadow-xs"
          title="Add selected size to Bag"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>Add</span>
        </button>
      </div>
    </div>
  );
};
