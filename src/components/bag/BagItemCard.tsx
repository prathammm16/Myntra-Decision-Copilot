import React from 'react';
import { X, Plus, Minus, Trash2 } from 'lucide-react';
import { BagItem } from '../../types/bag';
import { Product } from '../../types/product';
import { ProductPrice } from '../product/ProductPrice';
import { useAppState } from '../../context/AppStateContext';
import { formatINR } from '../../lib/formatters';

interface BagItemCardProps {
  item: BagItem;
  product: Product;
}

export const BagItemCard: React.FC<BagItemCardProps> = ({ item, product }) => {
  const { removeFromBag, updateBagQuantity, navigateTo } = useAppState();

  return (
    <div className="bg-white rounded-xl border border-myntra-border p-3 shadow-xs flex gap-3 relative">
      {/* Thumbnail */}
      <div
        onClick={() => navigateTo('detail', product.id)}
        className="w-20 h-24 rounded-lg bg-gray-100 overflow-hidden flex-shrink-0 cursor-pointer border border-myntra-border/60"
      >
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Info */}
      <div className="flex-1 flex flex-col justify-between overflow-hidden">
        <div>
          <div className="flex items-start justify-between gap-1">
            <span className="text-[11px] font-extrabold text-myntra-dark uppercase tracking-tight truncate">
              {product.brand}
            </span>
            <button
              onClick={() => removeFromBag(item.id)}
              className="text-myntra-lightMuted hover:text-myntra-pink transition-colors p-0.5"
              aria-label="Remove item"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>

          <span className="text-xs text-myntra-muted leading-snug line-clamp-1 block">
            {product.name}
          </span>

          {/* Size Pill */}
          <div className="mt-1 flex items-center gap-2 text-xs">
            <span className="bg-gray-100 text-myntra-dark font-bold text-[10px] px-2 py-0.5 rounded border border-gray-200">
              Size: {item.selectedSize}
            </span>
            <span className="text-[10px] text-myntra-green font-semibold">14-Day Returns</span>
          </div>
        </div>

        {/* Price & Quantity Controls */}
        <div className="flex items-center justify-between pt-2 mt-1 border-t border-gray-100">
          <ProductPrice
            currentPrice={product.currentPrice * item.quantity}
            originalPrice={product.originalPrice * item.quantity}
            discountPercentage={product.discountPercentage}
            size="sm"
          />

          {/* Quantity Modifier */}
          <div className="flex items-center gap-1.5 bg-gray-50 border border-myntra-border rounded-lg p-0.5">
            <button
              onClick={() => updateBagQuantity(item.id, item.quantity - 1)}
              className="w-5 h-5 rounded flex items-center justify-center text-myntra-dark hover:bg-white active:scale-90"
              aria-label="Decrease quantity"
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="text-xs font-bold text-myntra-dark px-1.5">{item.quantity}</span>
            <button
              onClick={() => updateBagQuantity(item.id, item.quantity + 1)}
              className="w-5 h-5 rounded flex items-center justify-center text-myntra-dark hover:bg-white active:scale-90"
              aria-label="Increase quantity"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
