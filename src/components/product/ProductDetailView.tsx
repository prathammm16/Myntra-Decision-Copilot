import React, { useState } from 'react';
import {
  Heart,
  ShoppingBag,
  Star,
  Truck,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Share2,
  ChevronRight,
} from 'lucide-react';
import { Header } from '../layout/Header';
import { ProductPrice } from './ProductPrice';
import { SizeSelector } from './SizeSelector';
import { useAppState } from '../../context/AppStateContext';
import { ProductSize } from '../../types/product';
import { EmptyState } from '../feedback/EmptyState';

export const ProductDetailView: React.FC = () => {
  const {
    selectedProductId,
    getProductById,
    navigateTo,
    prevScreen,
    isInWishlist,
    toggleWishlist,
    addToBag,
    openDecisionAssist,
    showToast,
  } = useAppState();

  const product = selectedProductId ? getProductById(selectedProductId) : undefined;
  const isWishlisted = product ? isInWishlist(product.id) : false;

  // Selected size state on PDP
  const [selectedSize, setSelectedSize] = useState<ProductSize | null>(() => {
    return product?.sizes.find((s) => s.status !== 'OUT_OF_STOCK')?.size || null;
  });

  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);

  // Sync selected size when switching products
  React.useEffect(() => {
    if (product) {
      const defaultSize = product.sizes.find((s) => s.status !== 'OUT_OF_STOCK')?.size || product.sizes[0]?.size || null;
      setSelectedSize(defaultSize);
      setActiveImageIndex(0);
    }
  }, [product?.id]);

  if (!product) {
    return (
      <div className="flex-1 flex flex-col bg-white">
        <Header showBack={true} title="Product" onBack={() => navigateTo(prevScreen)} />
        <EmptyState
          type="search"
          title="Product Not Found"
          description="The selected product could not be located."
          actionText="Go Back"
          onAction={() => navigateTo(prevScreen)}
        />
      </div>
    );
  }

  const handleAddToBag = () => {
    if (!selectedSize) {
      showToast('⚠️ Please select a size first');
      return;
    }
    addToBag(product.id, selectedSize, 1);
  };

  return (
    <div className="flex-1 flex flex-col bg-white">
      <Header showBack={true} title={product.brand} onBack={() => navigateTo(prevScreen)} />

      {/* Product Image Carousel / Hero */}
      <div className="relative aspect-[3/4] w-full bg-gray-100 overflow-hidden">
        <img
          src={product.images[activeImageIndex] || product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover"
        />

        {/* Thumbnail switcher dots / mini-strip */}
        {product.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-black/40 backdrop-blur-xs px-2.5 py-1 rounded-full">
            {product.images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImageIndex(idx)}
                className={`h-1.5 rounded-full transition-all ${
                  activeImageIndex === idx ? 'w-4 bg-white' : 'w-1.5 bg-white/50'
                }`}
                aria-label={`View image ${idx + 1}`}
              />
            ))}
          </div>
        )}

        {/* Floating Share button */}
        <button
          onClick={() => showToast('Link copied to clipboard!')}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-xs flex items-center justify-center text-myntra-dark shadow-xs"
          aria-label="Share"
        >
          <Share2 className="w-4 h-4" />
        </button>
      </div>

      {/* Main PDP Body Info */}
      <div className="p-4 space-y-4">
        {/* Brand & Title */}
        <div>
          <div className="flex items-center justify-between">
            <h2 className="font-extrabold text-sm text-myntra-dark tracking-tight uppercase">
              {product.brand}
            </h2>
            <div className="bg-gray-50 border border-myntra-border px-2 py-0.5 rounded text-[10px] font-bold text-myntra-dark flex items-center gap-1">
              <span>{product.rating}</span>
              <Star className="w-2.5 h-2.5 fill-[#03A685] text-[#03A685]" />
              <span className="text-myntra-lightMuted text-[9px]">({product.reviewCount})</span>
            </div>
          </div>
          <h1 className="text-xs text-myntra-muted mt-0.5 leading-snug font-normal">
            {product.name}
          </h1>
        </div>

        {/* Price Section */}
        <div className="pt-1 border-t border-myntra-border/60">
          <ProductPrice
            currentPrice={product.currentPrice}
            originalPrice={product.originalPrice}
            discountPercentage={product.discountPercentage}
            size="lg"
          />
          <span className="text-[10px] text-myntra-green font-bold block mt-0.5">
            inclusive of all taxes
          </span>
        </div>

        {/* DECISION ASSIST SPOTLIGHT CALLOUT (If Wishlisted) */}
        <div
          onClick={() => openDecisionAssist(product.id, selectedSize || undefined)}
          className="bg-gradient-to-r from-myntra-pink/10 via-purple-50 to-pink-50 border border-myntra-pink/30 rounded-xl p-3 cursor-pointer hover:border-myntra-pink transition-all active:scale-[0.99] shadow-xs group"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-myntra-pink text-white flex items-center justify-center shadow-xs">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-black text-myntra-dark block tracking-tight">
                  Decision Assist Available
                </span>
                <span className="text-[10px] text-myntra-pink font-semibold">
                  Get contextual price & stock intelligence
                </span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 text-myntra-pink group-hover:translate-x-0.5 transition-transform" />
          </div>
        </div>

        {/* Size Selector */}
        <div className="pt-2 border-t border-myntra-border/60">
          <SizeSelector
            sizes={product.sizes}
            selectedSize={selectedSize}
            onSelectSize={(size) => setSelectedSize(size)}
            showStockAlerts={true}
          />
        </div>

        {/* Delivery & Services Info */}
        <div className="pt-3 border-t border-myntra-border/60 space-y-2 text-xs">
          <span className="font-bold text-myntra-dark block">Delivery & Services</span>
          <div className="space-y-2 text-myntra-muted text-[11px]">
            <div className="flex items-center gap-2.5">
              <Truck className="w-4 h-4 text-myntra-dark flex-shrink-0" />
              <span>
                Standard Delivery in <strong>{product.deliveryEstimateDays} Days</strong>
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <RotateCcw className="w-4 h-4 text-myntra-dark flex-shrink-0" />
              <span>Easy 14 days return & exchange available</span>
            </div>
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="w-4 h-4 text-myntra-dark flex-shrink-0" />
              <span>100% Original Genuine Products</span>
            </div>
          </div>
        </div>

        {/* Product Details & Fabric */}
        <div className="pt-3 border-t border-myntra-border/60 space-y-1 text-xs">
          <span className="font-bold text-myntra-dark block">Product Description</span>
          <p className="text-[11px] text-myntra-muted leading-relaxed">{product.description}</p>
          {product.fabric && (
            <div className="mt-2 text-[11px]">
              <span className="font-semibold text-myntra-dark">Fabric & Care: </span>
              <span className="text-myntra-muted">{product.fabric}</span>
            </div>
          )}
        </div>
      </div>

      {/* Sticky Bottom Action Bar on PDP */}
      <div className="sticky bottom-0 left-0 right-0 bg-white border-t border-myntra-border px-3 py-2.5 flex items-center gap-2.5 z-30 shadow-sheet">
        <button
          onClick={() => toggleWishlist(product.id, selectedSize || undefined)}
          className={`flex items-center justify-center gap-1.5 px-4 py-3 rounded-lg border font-bold text-xs transition-all active:scale-95 flex-1 ${
            isWishlisted
              ? 'border-myntra-pink bg-myntra-pinkLight text-myntra-pink'
              : 'border-myntra-border text-myntra-dark hover:border-myntra-dark bg-white'
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-myntra-pink text-myntra-pink' : ''}`} />
          <span>{isWishlisted ? 'WISHLISTED' : 'WISHLIST'}</span>
        </button>

        <button
          onClick={handleAddToBag}
          className="flex items-center justify-center gap-1.5 px-4 py-3 rounded-lg bg-myntra-pink hover:bg-myntra-pinkHover text-white font-bold text-xs transition-all active:scale-95 flex-1 shadow-sm uppercase tracking-wider"
        >
          <ShoppingBag className="w-4 h-4" />
          <span>ADD TO BAG</span>
        </button>
      </div>
    </div>
  );
};
