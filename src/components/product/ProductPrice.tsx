import React from 'react';
import { formatINR } from '../../lib/formatters';

interface ProductPriceProps {
  currentPrice: number;
  originalPrice?: number;
  discountPercentage?: number;
  size?: 'sm' | 'md' | 'lg';
}

export const ProductPrice: React.FC<ProductPriceProps> = ({
  currentPrice,
  originalPrice,
  discountPercentage,
  size = 'md',
}) => {
  const isLarge = size === 'lg';
  const isSmall = size === 'sm';

  return (
    <div className="flex items-baseline gap-1.5 flex-wrap">
      <span
        className={`font-bold text-myntra-dark ${
          isLarge ? 'text-base' : isSmall ? 'text-xs' : 'text-sm'
        }`}
      >
        {formatINR(currentPrice)}
      </span>

      {originalPrice && originalPrice > currentPrice && (
        <span
          className={`line-through text-myntra-lightMuted ${
            isLarge ? 'text-xs' : 'text-[10px]'
          }`}
        >
          {formatINR(originalPrice)}
        </span>
      )}

      {discountPercentage && discountPercentage > 0 && (
        <span
          className={`font-bold text-myntra-pink ${
            isLarge ? 'text-xs' : 'text-[10px]'
          }`}
        >
          ({discountPercentage}% OFF)
        </span>
      )}
    </div>
  );
};
