import React from 'react';
import { Heart, Star } from 'lucide-react';
import { Product } from '../../types/product';
import { ProductPrice } from './ProductPrice';
import { useAppState } from '../../context/AppStateContext';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { navigateTo, isInWishlist, toggleWishlist } = useAppState();
  const isWishlisted = isInWishlist(product.id);

  const handleCardClick = () => {
    navigateTo('detail', product.id);
  };

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <div
      onClick={handleCardClick}
      className="bg-white rounded-lg overflow-hidden border border-myntra-border/70 hover:shadow-subtle transition-all duration-200 cursor-pointer flex flex-col group relative"
    >
      {/* Product Image Container */}
      <div className="relative aspect-[3/4] w-full bg-gray-100 overflow-hidden">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />

        {/* Rating Badge */}
        <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-xs px-1.5 py-0.5 rounded text-[10px] font-bold text-myntra-dark flex items-center gap-1 shadow-xs border border-white/50">
          <span>{product.rating}</span>
          <Star className="w-2.5 h-2.5 fill-[#03A685] text-[#03A685]" />
          <span className="text-myntra-lightMuted text-[9px]">| {product.reviewCount}</span>
        </div>

        {/* Wishlist Floating Button */}
        <button
          onClick={handleWishlistClick}
          className={`absolute top-2 right-2 w-7 h-7 rounded-full flex items-center justify-center transition-all active:scale-90 shadow-sm ${
            isWishlisted
              ? 'bg-myntra-pink text-white'
              : 'bg-white/90 text-myntra-dark hover:bg-white'
          }`}
          aria-label="Toggle Wishlist"
        >
          <Heart
            className={`w-3.5 h-3.5 ${
              isWishlisted ? 'fill-white text-white' : 'text-myntra-dark'
            }`}
          />
        </button>

        {/* Tag Pill if best seller / trending */}
        {product.isBestSeller && (
          <span className="absolute top-2 left-2 bg-[#D97706] text-white text-[8px] font-extrabold uppercase px-1.5 py-0.5 rounded tracking-wide shadow-xs">
            Best Seller
          </span>
        )}
      </div>

      {/* Product Meta */}
      <div className="p-2.5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-extrabold text-xs text-myntra-dark truncate leading-tight uppercase tracking-tight">
            {product.brand}
          </h3>
          <p className="text-[11px] text-myntra-muted truncate leading-snug mt-0.5">
            {product.name}
          </p>
        </div>

        <div className="mt-2">
          <ProductPrice
            currentPrice={product.currentPrice}
            originalPrice={product.originalPrice}
            discountPercentage={product.discountPercentage}
            size="sm"
          />
        </div>
      </div>
    </div>
  );
};
