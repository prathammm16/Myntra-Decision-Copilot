import React, { useState, useEffect } from 'react';
import { X, Sparkles, ShoppingBag, Clock, ArrowRight } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';
import { evaluateDecision } from '../../lib/decisionEngine';
import { RecommendationBadge } from './RecommendationBadge';
import { PriceContextCard } from './PriceContextCard';
import { StockStatusCard } from './StockStatusCard';
import { RecommendationReason } from './RecommendationReason';
import { SizeSelector } from '../product/SizeSelector';
import { ProductSize } from '../../types/product';
import { ProductPrice } from '../product/ProductPrice';

export const DecisionAssistSheet: React.FC = () => {
  const {
    activeDecisionProductId,
    activeDecisionSize,
    isDecisionSheetOpen,
    closeDecisionAssist,
    getProductById,
    getWishlistItem,
    addToBag,
    openWatchModal,
    showToast,
  } = useAppState();

  const product = activeDecisionProductId ? getProductById(activeDecisionProductId) : undefined;
  const wishlistItem = activeDecisionProductId ? getWishlistItem(activeDecisionProductId) : undefined;

  // Local size selection inside Decision Assist to allow evaluating other sizes
  const [currentSize, setCurrentSize] = useState<ProductSize>('M');

  useEffect(() => {
    if (activeDecisionSize) {
      setCurrentSize(activeDecisionSize);
    } else if (wishlistItem?.preferredSize) {
      setCurrentSize(wishlistItem.preferredSize);
    } else if (product) {
      const defaultSize = product.sizes.find((s) => s.status !== 'OUT_OF_STOCK')?.size || 'M';
      setCurrentSize(defaultSize);
    }
  }, [activeDecisionProductId, activeDecisionSize, wishlistItem, product]);

  if (!isDecisionSheetOpen || !product) return null;

  // Compute decision result with the active selected size
  const decision = evaluateDecision(product, wishlistItem, currentSize);
  const selectedSizeOpt = product.sizes.find((s) => s.size === currentSize);
  const isSizeAvailable = selectedSizeOpt ? selectedSizeOpt.inventoryCount > 0 : false;

  const handleBuyNow = () => {
    if (!isSizeAvailable) {
      showToast(`⚠️ Size ${currentSize} is sold out. Please select another size.`);
      return;
    }
    addToBag(product.id, currentSize, 1);
  };

  const handleWait = () => {
    openWatchModal(product.id);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-xs animate-fade-in">
      {/* Backdrop Click */}
      <div className="absolute inset-0" onClick={closeDecisionAssist} />

      {/* Sheet Container (Mobile Viewport Constrained) */}
      <div className="relative w-full max-w-[390px] max-h-[90vh] bg-white rounded-t-3xl shadow-2xl flex flex-col z-10 overflow-hidden animate-slide-up">
        
        {/* Sheet Drag / Close Header */}
        <div className="sticky top-0 bg-white border-b border-myntra-border px-4 py-3 flex items-center justify-between z-20">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-myntra-pink text-white flex items-center justify-center shadow-xs">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <div>
              <h2 className="text-xs font-black uppercase tracking-tight text-myntra-dark leading-none">
                Myntra Decision Assist
              </h2>
              <span className="text-[9px] font-bold text-myntra-pink leading-none">
                AI Contextual Shopping Intelligence
              </span>
            </div>
          </div>

          <button
            onClick={closeDecisionAssist}
            className="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 text-myntra-dark flex items-center justify-center transition-colors"
            aria-label="Close Decision Assist"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Intelligence Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3.5 custom-scrollbar bg-myntra-bg/40">
          
          {/* Product Summary Header */}
          <div className="bg-white rounded-xl border border-myntra-border p-3 flex gap-3 shadow-xs">
            <div className="w-14 h-18 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0 border border-myntra-border/60">
              <img
                src={product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 flex flex-col justify-between overflow-hidden">
              <div>
                <span className="text-[11px] font-extrabold text-myntra-dark uppercase tracking-tight block truncate">
                  {product.brand}
                </span>
                <span className="text-xs text-myntra-muted leading-snug line-clamp-1 block">
                  {product.name}
                </span>
              </div>
              <ProductPrice
                currentPrice={product.currentPrice}
                originalPrice={product.originalPrice}
                discountPercentage={product.discountPercentage}
                size="sm"
              />
            </div>
          </div>

          {/* 1. Main Recommendation Banner */}
          <RecommendationBadge
            recommendation={decision.recommendation}
            confidence={decision.confidence}
            urgency={decision.urgency}
            headline={decision.headline}
          />

          {/* 2. Size Selector (Evaluates real-time size stock) */}
          <div className="bg-white rounded-xl border border-myntra-border p-3 shadow-xs">
            <SizeSelector
              sizes={product.sizes}
              selectedSize={currentSize}
              onSelectSize={(s) => setCurrentSize(s)}
              showStockAlerts={true}
            />
          </div>

          {/* 3. 60-Day Price Context Card */}
          <PriceContextCard
            currentPrice={product.currentPrice}
            priceContext={decision.priceContext}
          />

          {/* 4. Stock Urgency & Promotional Signals Card */}
          <StockStatusCard
            size={currentSize}
            stockRisk={decision.stockRisk}
            saleEvent={decision.saleEvent}
          />

          {/* 5. Explainable Reasoning & Supporting Signals */}
          <RecommendationReason
            explanation={decision.explanation}
            supportingReasons={decision.supportingReasons}
          />

          {/* Non-Monetary Transparency Disclaimer */}
          <p className="text-[9px] text-center text-myntra-lightMuted leading-tight px-2 pb-1">
            * Simulated intelligence based on 60-day price trends, inventory velocity & upcoming promotional schedules.
          </p>
        </div>

        {/* Sticky Action Footer with Dynamic Priority Styling */}
        <div className="sticky bottom-0 bg-white border-t border-myntra-border p-3 flex items-center gap-2.5 z-20 shadow-sheet">
          {decision.recommendation === 'WAIT' ? (
            <>
              {/* Secondary: Buy Now */}
              <button
                onClick={handleBuyNow}
                disabled={!isSizeAvailable}
                className={`flex-1 flex items-center justify-center gap-1.5 py-3 px-2.5 rounded-xl border border-myntra-border hover:border-myntra-dark bg-white font-bold text-xs text-myntra-dark transition-all active:scale-95 shadow-xs uppercase tracking-wider ${
                  !isSizeAvailable ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                <ShoppingBag className="w-4 h-4 text-myntra-muted" />
                <span>BUY NOW</span>
              </button>

              {/* Primary: I'll Wait */}
              <button
                onClick={handleWait}
                className="flex-1.5 flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs transition-all active:scale-95 shadow-md uppercase tracking-wider"
              >
                <Clock className="w-4 h-4" />
                <span>I'LL WAIT (RECOMMENDED)</span>
              </button>
            </>
          ) : decision.recommendation === 'BUY_NOW' ? (
            <>
              {/* Secondary: I'll Wait */}
              <button
                onClick={handleWait}
                className="flex-1 flex items-center justify-center gap-1.5 py-3 px-2.5 rounded-xl border border-myntra-border hover:border-myntra-dark bg-white font-bold text-xs text-myntra-dark transition-all active:scale-95 shadow-xs"
              >
                <Clock className="w-4 h-4 text-blue-600" />
                <span>I'LL WAIT</span>
              </button>

              {/* Primary: Buy Now */}
              <button
                onClick={handleBuyNow}
                disabled={!isSizeAvailable}
                className={`flex-1.5 flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl font-extrabold text-xs transition-all active:scale-95 shadow-md uppercase tracking-wider ${
                  isSizeAvailable
                    ? 'bg-myntra-pink hover:bg-myntra-pinkHover text-white'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>BUY NOW (RECOMMENDED)</span>
              </button>
            </>
          ) : (
            <>
              {/* Equal Prominence for Decide Soon */}
              <button
                onClick={handleWait}
                className="flex-1 flex items-center justify-center gap-1.5 py-3 px-2.5 rounded-xl border border-blue-200 bg-blue-50/60 hover:bg-blue-100 text-blue-800 font-bold text-xs transition-all active:scale-95 shadow-xs"
              >
                <Clock className="w-4 h-4 text-blue-600" />
                <span>I'LL WAIT</span>
              </button>

              <button
                onClick={handleBuyNow}
                disabled={!isSizeAvailable}
                className={`flex-1 flex items-center justify-center gap-1.5 py-3 px-2.5 rounded-xl font-bold text-xs transition-all active:scale-95 shadow-xs uppercase tracking-wider ${
                  isSizeAvailable
                    ? 'bg-myntra-dark hover:bg-black text-white'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                <ShoppingBag className="w-4 h-4" />
                <span>BUY NOW</span>
              </button>
            </>
          )}
        </div>

      </div>
    </div>
  );
};
