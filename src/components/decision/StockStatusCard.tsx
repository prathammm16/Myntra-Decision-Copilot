import React from 'react';
import { AlertCircle, Calendar, PackageCheck, Zap } from 'lucide-react';
import { StockRiskSignal, SaleEventSignal } from '../../types/decision';
import { ProductSize } from '../../types/product';

interface StockStatusCardProps {
  size: ProductSize;
  stockRisk: StockRiskSignal;
  saleEvent: SaleEventSignal;
}

export const StockStatusCard: React.FC<StockStatusCardProps> = ({
  size,
  stockRisk,
  saleEvent,
}) => {
  const isHighRisk = stockRisk.level === 'HIGH' && stockRisk.sizeAvailable;
  const isOutOfStock = !stockRisk.sizeAvailable;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
      {/* Size Stock & Urgency Card */}
      <div className="bg-white rounded-xl border border-myntra-border p-3 shadow-xs space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold text-myntra-dark flex items-center gap-1.5">
            <PackageCheck className="w-3.5 h-3.5 text-myntra-pink" />
            Size {size} Stock Risk
          </span>
          <span
            className={`text-[9px] font-black uppercase px-1.5 py-0.5 rounded ${
              isOutOfStock
                ? 'bg-rose-100 text-rose-700'
                : isHighRisk
                ? 'bg-amber-100 text-amber-800'
                : 'bg-emerald-100 text-emerald-800'
            }`}
          >
            {isOutOfStock ? 'Sold Out' : `${stockRisk.level} Urgency`}
          </span>
        </div>

        <p className="text-[11px] text-myntra-muted leading-tight">
          {stockRisk.stockInsightText}
        </p>
      </div>

      {/* Sale Event Signal Card */}
      <div className="bg-white rounded-xl border border-myntra-border p-3 shadow-xs space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-bold text-myntra-dark flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-blue-600" />
            Promotional Timing
          </span>
          {saleEvent.hasUpcomingEvent && (
            <span className="text-[9px] font-extrabold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded">
              {saleEvent.expectedDate}
            </span>
          )}
        </div>

        <p className="text-[11px] text-myntra-muted leading-tight">
          {saleEvent.eventInsightText}
        </p>
      </div>
    </div>
  );
};
