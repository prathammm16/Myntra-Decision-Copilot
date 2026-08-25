export type RecommendationType = 'BUY_NOW' | 'WAIT' | 'DECIDE_SOON';
export type UrgencyLevel = 'HIGH' | 'MEDIUM' | 'LOW';
export type ConfidenceLevel = 'HIGH' | 'MODERATE' | 'LOW';

export interface PriceReferenceRange {
  minPrice: number;
  maxPrice: number;
  typicalAverage: number;
  currentPositionPercent: number; // 0 = at lowest 60-day price, 100 = at peak
  priceInsightText: string;
}

export interface StockRiskSignal {
  level: UrgencyLevel;
  sizeAvailable: boolean;
  itemsRemainingInSize: number;
  depletionVelocity: 'RAPID' | 'STEADY' | 'STABLE';
  stockInsightText: string;
}

export interface SaleEventSignal {
  hasUpcomingEvent: boolean;
  eventName?: string;
  expectedDate?: string;
  projectedDiscountLikelihood: 'HIGH' | 'MODERATE' | 'UNLIKELY';
  eventInsightText: string;
}

export interface DecisionResult {
  productId: string;
  recommendation: RecommendationType;
  confidence: ConfidenceLevel;
  urgency: UrgencyLevel;
  headline: string;
  explanation: string;
  supportingReasons: string[];
  priceContext: PriceReferenceRange;
  stockRisk: StockRiskSignal;
  saleEvent: SaleEventSignal;
  daysInWishlist: number;
}
