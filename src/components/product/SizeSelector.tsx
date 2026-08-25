import React from 'react';
import { ProductSize, SizeOption } from '../../types/product';

interface SizeSelectorProps {
  sizes: SizeOption[];
  selectedSize: ProductSize | null;
  onSelectSize: (size: ProductSize) => void;
  showStockAlerts?: boolean;
}

export const SizeSelector: React.FC<SizeSelectorProps> = ({
  sizes,
  selectedSize,
  onSelectSize,
  showStockAlerts = true,
}) => {
  const isOneSizeOnly = sizes.length === 1 && sizes[0].size === 'One Size';

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs">
        <span className="font-bold text-myntra-dark">
          {isOneSizeOnly ? 'Size' : 'Select Size'}
        </span>
        {!isOneSizeOnly && (
          <span className="text-[10px] text-myntra-pink font-semibold cursor-pointer">
            Size Chart
          </span>
        )}
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        {sizes.map((opt) => {
          const isSelected = selectedSize === opt.size;
          const isOutOfStock = opt.status === 'OUT_OF_STOCK' || opt.inventoryCount <= 0;
          const isLowStock =
            opt.status === 'LOW_STOCK' || (opt.inventoryCount > 0 && opt.inventoryCount <= 3);

          const isLongLabel = opt.size === 'One Size';

          return (
            <button
              key={opt.size}
              type="button"
              disabled={isOutOfStock}
              onClick={() => onSelectSize(opt.size)}
              className={`relative h-[42px] ${
                isLongLabel ? 'px-4 rounded-xl' : 'min-w-[42px] px-2.5 rounded-full'
              } flex flex-col items-center justify-center font-bold text-xs transition-all active:scale-95 border ${
                isSelected
                  ? 'border-myntra-pink text-myntra-pink bg-myntra-pinkLight ring-1 ring-myntra-pink shadow-xs'
                  : isOutOfStock
                  ? 'border-gray-200 text-gray-300 bg-gray-50 cursor-not-allowed line-through'
                  : 'border-myntra-border text-myntra-dark bg-white hover:border-myntra-dark'
              }`}
            >
              <span>{opt.size}</span>
              {isLowStock && !isOutOfStock && showStockAlerts && (
                <span className="text-[8px] font-extrabold text-[#D97706] -mt-1 leading-none">
                  {opt.inventoryCount} left
                </span>
              )}
            </button>
          );
        })}
      </div>

      {selectedSize && (
        <div className="text-[11px] text-myntra-muted pt-0.5">
          {(() => {
            const current = sizes.find((s) => s.size === selectedSize);
            if (current && current.inventoryCount <= 3 && current.inventoryCount > 0) {
              return (
                <span className="text-[#D97706] font-semibold flex items-center gap-1">
                  ⚡ Hurry, only {current.inventoryCount} items left in {selectedSize}!
                </span>
              );
            }
            if (current && current.inventoryCount > 3) {
              return (
                <span className="text-myntra-green font-medium">
                  ✓ In Stock in {selectedSize}
                </span>
              );
            }
            return null;
          })()}
        </div>
      )}
    </div>
  );
};
