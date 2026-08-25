import React from 'react';
import { ShoppingBag, ShieldCheck, ArrowRight, Truck } from 'lucide-react';
import { Header } from '../layout/Header';
import { BagItemCard } from './BagItemCard';
import { EmptyState } from '../feedback/EmptyState';
import { useAppState } from '../../context/AppStateContext';
import { formatINR } from '../../lib/formatters';

export const BagView: React.FC = () => {
  const { bag, bagSummary, totalBagCount, getProductById, navigateTo, completeMockCheckout } =
    useAppState();

  return (
    <div className="flex-1 flex flex-col bg-white pb-20">
      <Header title="Shopping Bag" />

      {bag.length > 0 ? (
        <div className="p-3.5 space-y-3.5">
          {/* Header Item Count & Delivery Banner */}
          <div className="flex items-center justify-between text-xs font-bold text-myntra-dark border-b border-myntra-border/80 pb-2">
            <span>
              {totalBagCount} {totalBagCount === 1 ? 'ITEM' : 'ITEMS'} SELECTED
            </span>
            <span className="text-myntra-green font-semibold flex items-center gap-1 text-[11px]">
              <Truck className="w-3.5 h-3.5" />
              Free Delivery on orders &gt; ₹999
            </span>
          </div>

          {/* Cart Items List */}
          <div className="space-y-2.5">
            {bag.map((item) => {
              const product = getProductById(item.productId);
              if (!product) return null;
              return <BagItemCard key={item.id} item={item} product={product} />;
            })}
          </div>

          {/* Price Details Breakdown */}
          <div className="bg-gray-50/80 rounded-xl border border-myntra-border p-3.5 space-y-2.5 shadow-xs">
            <span className="text-xs font-extrabold uppercase tracking-wider text-myntra-dark block">
              PRICE DETAILS ({totalBagCount} Items)
            </span>

            <div className="space-y-1.5 text-xs text-myntra-muted pt-1">
              <div className="flex justify-between">
                <span>Total MRP</span>
                <span>{formatINR(bagSummary.totalMrp)}</span>
              </div>
              <div className="flex justify-between text-myntra-green">
                <span>Discount on MRP</span>
                <span>- {formatINR(bagSummary.totalDiscount)}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Fee</span>
                <span>
                  {bagSummary.deliveryFee === 0 ? (
                    <span className="text-myntra-green font-semibold uppercase text-[11px]">
                      FREE
                    </span>
                  ) : (
                    formatINR(bagSummary.deliveryFee)
                  )}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Convenience Fee</span>
                <span>{formatINR(bagSummary.convenienceFee)}</span>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-2 flex justify-between items-baseline font-bold text-sm text-myntra-dark">
              <span>Total Amount</span>
              <span className="text-base text-myntra-dark">{formatINR(bagSummary.totalAmount)}</span>
            </div>

            {bagSummary.savings > 0 && (
              <div className="bg-emerald-50 text-emerald-800 text-[11px] font-semibold p-2 rounded-lg text-center border border-emerald-200/60">
                🎉 You are saving {formatINR(bagSummary.savings)} on this order
              </div>
            )}
          </div>

          {/* Trust Badges */}
          <div className="flex items-center justify-center gap-4 text-[10px] text-myntra-lightMuted py-1">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-myntra-green" />
              100% Secure Checkout
            </span>
            <span>•</span>
            <span>Genuine Quality Guarantee</span>
          </div>
        </div>
      ) : (
        <EmptyState
          type="bag"
          title="Hey, it feels so light!"
          description="There is nothing in your bag. Explore your saved items or discover new trending fashion."
          actionText="View Saved Wishlist"
          onAction={() => navigateTo('wishlist')}
        />
      )}

      {/* Sticky Bottom Checkout Footer */}
      {bag.length > 0 && (
        <div className="fixed md:absolute bottom-0 left-0 right-0 bg-white border-t border-myntra-border px-4 py-2.5 flex items-center justify-between z-20 shadow-sheet">
          <div className="flex flex-col">
            <span className="text-[10px] text-myntra-muted uppercase font-bold">Total Amount</span>
            <span className="text-base font-extrabold text-myntra-dark">
              {formatINR(bagSummary.totalAmount)}
            </span>
          </div>

          <button
            onClick={completeMockCheckout}
            className="flex items-center justify-center gap-1.5 px-6 py-3 rounded-xl bg-myntra-pink hover:bg-myntra-pinkHover text-white font-extrabold text-xs transition-all active:scale-95 shadow-md uppercase tracking-wider"
          >
            <span>PROCEED TO BUY</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
