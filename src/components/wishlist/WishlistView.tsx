import React from 'react';
import { Sparkles, Info, RefreshCw } from 'lucide-react';
import { Header } from '../layout/Header';
import { WishlistItemCard } from './WishlistItemCard';
import { EmptyState } from '../feedback/EmptyState';
import { useAppState } from '../../context/AppStateContext';

export const WishlistView: React.FC = () => {
  const { wishlist, getProductById, navigateTo, resetToDemoState } = useAppState();

  return (
    <div className="flex-1 flex flex-col bg-white pb-6">
      <Header title="My Wishlist" />

      {/* Wishlist Header Sub-bar */}
      <div className="px-3.5 py-2.5 bg-gray-50/90 border-b border-myntra-border flex items-center justify-between">
        <div>
          <span className="text-xs font-extrabold text-myntra-dark">
            {wishlist.length} {wishlist.length === 1 ? 'Item' : 'Items'} Saved
          </span>
          <span className="text-[10px] text-myntra-muted block">
            Tap 'Help Me Decide' to view price & stock analysis
          </span>
        </div>

        {wishlist.length === 0 && (
          <button
            onClick={resetToDemoState}
            className="text-[10px] text-myntra-pink font-bold hover:underline flex items-center gap-1"
          >
            <RefreshCw className="w-3 h-3" />
            Restore Demo Items
          </button>
        )}
      </div>

      {/* Decision Assist Value-Add Banner */}
      {wishlist.length > 0 && (
        <div className="mx-3.5 mt-3 p-2.5 rounded-xl bg-gradient-to-r from-pink-50/80 via-white to-purple-50/80 border border-myntra-pink/20 flex items-start gap-2 text-xs shadow-xs">
          <div className="w-5 h-5 rounded-md bg-myntra-pink text-white flex items-center justify-center flex-shrink-0 mt-0.5 shadow-xs">
            <Sparkles className="w-3 h-3" />
          </div>
          <div>
            <span className="font-extrabold text-myntra-dark text-[11px] block">
              Decision Assist Active
            </span>
            <p className="text-[10px] text-myntra-muted leading-tight mt-0.5">
              Uncertain about waiting? Compare 60-day price trends and size availability to buy or wait with confidence.
            </p>
          </div>
        </div>
      )}

      {/* Wishlist Cards Grid */}
      <div className="p-3.5 flex-1 space-y-3">
        {wishlist.length > 0 ? (
          wishlist.map((item) => {
            const product = getProductById(item.productId);
            if (!product) return null;
            return (
              <WishlistItemCard
                key={`${item.productId}_${item.preferredSize}`}
                item={item}
                product={product}
              />
            );
          })
        ) : (
          <EmptyState
            type="wishlist"
            title="Your Wishlist is Empty"
            description="Explore our latest fashion collections and save your favorite styles to get personalized decision support."
            actionText="Discover Styles"
            onAction={() => navigateTo('listing')}
          />
        )}
      </div>
    </div>
  );
};
