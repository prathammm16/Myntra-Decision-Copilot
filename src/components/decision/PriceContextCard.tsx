import React from 'react';
import { Tag, TrendingDown } from 'lucide-react';
import { PriceReferenceRange } from '../../types/decision';
import { formatINR } from '../../lib/formatters';

interface PriceContextCardProps {
  currentPrice: number;
  priceContext: PriceReferenceRange;
}

export const PriceContextCard: React.FC<PriceContextCardProps> = ({
  currentPrice,
  priceContext,
}) => {
  const { minPrice, maxPrice, typicalAverage, currentPositionPercent, priceInsightText } =
    priceContext;

  return (
    <div className="bg-white rounded-xl border border-myntra-border p-3.5 shadow-xs space-y-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <div className="w-5 h-5 rounded-md bg-pink-100 text-myntra-pink flex items-center justify-center">
            <Tag className="w-3 h-3" />
          </div>
          <span className="text-xs font-bold text-myntra-dark">60-Day Price Context</span>
        </div>
        <span className="text-[10px] text-myntra-muted font-medium">Simulated History</span>
      </div>

      {/* Visual Price Range Bar */}
      <div className="space-y-1.5 pt-1">
        <div className="flex justify-between text-[11px] font-semibold text-myntra-muted">
          <span>Lowest: {formatINR(minPrice)}</span>
          <span className="text-myntra-dark font-bold">Today: {formatINR(currentPrice)}</span>
          <span>Peak: {formatINR(maxPrice)}</span>
        </div>

        {/* Gradient Progress Indicator */}
        <div className="relative h-2.5 bg-gradient-to-r from-emerald-400 via-amber-300 to-rose-400 rounded-full overflow-hidden shadow-inner">
          {/* Indicator Marker */}
          <div
            className="absolute top-0 bottom-0 w-2.5 bg-myntra-dark border-2 border-white rounded-full -ml-1 shadow-md transition-all duration-500"
            style={{ left: `${currentPositionPercent}%` }}
          />
        </div>

        <div className="flex justify-between text-[9px] text-myntra-lightMuted font-medium pt-0.5">
          <span>Best Value Zone</span>
          <span>Median: {formatINR(typicalAverage)}</span>
          <span>Full Price</span>
        </div>
      </div>

      {/* Plain Language Insight Text */}
      <div className="bg-gray-50 rounded-lg p-2 text-[11px] text-myntra-dark leading-snug flex items-start gap-1.5">
        <TrendingDown className="w-3.5 h-3.5 text-myntra-green flex-shrink-0 mt-0.5" />
        <span>{priceInsightText}</span>
      </div>
    </div>
  );
};
