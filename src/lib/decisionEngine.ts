import { Product, ProductSize } from '../types/product';
import { WishlistItem } from '../types/wishlist';
import {
  DecisionResult,
  PriceReferenceRange,
  StockRiskSignal,
  SaleEventSignal,
  RecommendationType,
  UrgencyLevel,
  ConfidenceLevel,
} from '../types/decision';
import { SIMULATED_EVENTS } from '../data/simulatedEvents';
import { formatINR, formatRelativeDays } from './formatters';

export function evaluateDecision(
  product: Product,
  wishlistItem?: WishlistItem,
  targetSize?: ProductSize
): DecisionResult {
  // 1. Determine active size
  const preferredSize: ProductSize =
    targetSize ||
    wishlistItem?.preferredSize ||
    (product.sizes.find((s) => s.status !== 'OUT_OF_STOCK')?.size || product.sizes[0]?.size || 'M');

  const sizeOption = product.sizes.find((s) => s.size === preferredSize) || {
    size: preferredSize,
    inventoryCount: 0,
    status: 'OUT_OF_STOCK' as const,
  };

  const sizeLabel = preferredSize === 'One Size' ? 'Standard Size' : `Size ${preferredSize}`;
  const daysInWishlist = wishlistItem ? formatRelativeDays(wishlistItem.addedAt) : 1;

  // 2. Derive Reference Price Range (Simulated 60-day baseline)
  let minPrice: number;
  let maxPrice: number;

  // Specific calibration for key demo scenarios
  if (product.id === 'prod_8') {
    // 1. FABINDIA - Printed Tiered Maxi Skirt
    minPrice = 1449;
    maxPrice = 2199;
  } else if (product.id === 'prod_3') {
    // 2. HIGHLANDER - Pure Linen Shirt
    minPrice = 1449;
    maxPrice = 2099;
  } else if (product.id === 'prod_2') {
    // 3. ROADSTER - Oversized Graphic Tee
    minPrice = 749;
    maxPrice = 1299;
  } else if (product.id === 'prod_1') {
    // 4. ANOUK - Floral Midi Dress
    minPrice = 1699;
    maxPrice = 2399;
  } else if (product.id === 'prod_5') {
    // 5. LEVIS - Tapered Jeans
    minPrice = 2199;
    maxPrice = 3499;
  } else {
    // Dynamic calculation for all other 85 catalog products
    if (product.discountPercentage >= 40) {
      minPrice = Math.round((product.currentPrice * 0.94) / 10) * 10 - 1; // within 6% of low
      maxPrice = Math.round((product.originalPrice * 0.9) / 10) * 10 - 1;
    } else if (product.discountPercentage <= 25) {
      minPrice = Math.round((product.currentPrice * 0.8) / 10) * 10 - 1; // price is high above low
      maxPrice = Math.round((product.originalPrice * 0.98) / 10) * 10 - 1;
    } else {
      minPrice = Math.round((product.currentPrice * 0.88) / 10) * 10 - 1;
      maxPrice = Math.round((product.originalPrice * 0.95) / 10) * 10 - 1;
    }
  }

  const typicalAverage = Math.round((minPrice + maxPrice) / 2);
  const rawPosition = ((product.currentPrice - minPrice) / (maxPrice - minPrice || 1)) * 100;
  const currentPositionPercent = Math.max(0, Math.min(100, Math.round(rawPosition)));

  let priceInsightText = `Current price (${formatINR(product.currentPrice)}) is within the typical range (${formatINR(minPrice)} – ${formatINR(maxPrice)}).`;
  if (currentPositionPercent <= 20) {
    priceInsightText = `Current price (${formatINR(product.currentPrice)}) is at/near the 60-day lowest price (${formatINR(minPrice)}).`;
  } else if (currentPositionPercent >= 60) {
    priceInsightText = `Current price (${formatINR(product.currentPrice)}) is significantly above the 60-day baseline (${formatINR(minPrice)}).`;
  }

  const priceContext: PriceReferenceRange = {
    minPrice,
    maxPrice,
    typicalAverage,
    currentPositionPercent,
    priceInsightText,
  };

  // 3. Derive Stock Risk Signal
  const isSizeAvailable = sizeOption.inventoryCount > 0;
  let stockUrgency: UrgencyLevel = 'LOW';
  let depletionVelocity: 'RAPID' | 'STEADY' | 'STABLE' = 'STABLE';
  let stockInsightText = `${sizeLabel} has stable stock available (${sizeOption.inventoryCount} units).`;

  if (!isSizeAvailable) {
    stockUrgency = 'HIGH';
    stockInsightText = `${sizeLabel} is currently out of stock.`;
  } else if (sizeOption.inventoryCount <= 3) {
    stockUrgency = 'HIGH';
    depletionVelocity = 'RAPID';
    stockInsightText = `Only ${sizeOption.inventoryCount} items left in ${sizeLabel}. High risk of stockout.`;
  } else if (sizeOption.inventoryCount <= 7) {
    stockUrgency = 'MEDIUM';
    depletionVelocity = 'STEADY';
    stockInsightText = `${sizeLabel} inventory is limited (${sizeOption.inventoryCount} units remaining).`;
  }

  const stockRisk: StockRiskSignal = {
    level: stockUrgency,
    sizeAvailable: isSizeAvailable,
    itemsRemainingInSize: sizeOption.inventoryCount,
    depletionVelocity,
    stockInsightText,
  };

  // 4. Derive Promotional & Event Signal
  const relevantEvent = SIMULATED_EVENTS.find((e) =>
    e.categoryRelevance.includes(product.category)
  );

  const saleEvent: SaleEventSignal = {
    hasUpcomingEvent: !!relevantEvent,
    eventName: relevantEvent?.name,
    expectedDate: relevantEvent?.startDate,
    projectedDiscountLikelihood: relevantEvent ? 'HIGH' : 'UNLIKELY',
    eventInsightText: relevantEvent
      ? `${relevantEvent.name} (${relevantEvent.startDate}) may include category promotions.`
      : 'No major category sale event expected in the next 10 days.',
  };

  // 5. Product-Specific Decision Evaluation Logic
  let recommendation: RecommendationType = 'BUY_NOW';
  let confidence: ConfidenceLevel = 'HIGH';
  let urgency: UrgencyLevel = 'HIGH';
  let headline = '';
  let explanation = '';
  let supportingReasons: string[] = [];

  // =========================================================================
  // SCENARIO 1: FABINDIA – Printed Tiered Maxi Skirt (prod_8)
  // Recommendation: BUY NOW | Confidence: High
  // =========================================================================
  if (product.id === 'prod_8') {
    recommendation = 'BUY_NOW';
    urgency = 'HIGH';
    confidence = 'HIGH';
    headline = 'Buy Now — Near 60-Day Lowest Price';
    explanation = `Current price (${formatINR(product.currentPrice)}) is at/near the 60-day lowest price baseline (${formatINR(minPrice)} – ${formatINR(maxPrice)}). Preferred size ${preferredSize} has only ${sizeOption.inventoryCount} units left. A sale or promotion may start in 4 days, but waiting risks losing your preferred size before any further price drop.`;
    supportingReasons = [
      `Current price (${formatINR(product.currentPrice)}) is within 3% of the lowest 60-day price baseline (${formatINR(minPrice)}).`,
      `Preferred size ${preferredSize} has only ${sizeOption.inventoryCount} units remaining in stock.`,
      `Upcoming promotion in 4 days is unlikely to beat the current 40% discount.`,
      `High buying velocity indicates Size ${preferredSize} may go out of stock before the sale starts.`,
    ];
  }
  // =========================================================================
  // SCENARIO 2: HIGHLANDER – Pure Linen Mandarin Collar Casual Shirt (prod_3)
  // Recommendation: DECIDE SOON | Confidence: Medium-High (MODERATE)
  // =========================================================================
  else if (product.id === 'prod_3') {
    recommendation = 'DECIDE_SOON';
    urgency = 'MEDIUM';
    confidence = 'MODERATE';
    headline = 'Decide Soon — Declining Stock in Size L';
    explanation = `The current price (${formatINR(product.currentPrice)}) is good, but stock in your preferred size ${preferredSize} is steadily declining (${sizeOption.inventoryCount} units left). The price is not necessarily at its lowest historical point (${formatINR(minPrice)}), but waiting increases stockout risk.`;
    supportingReasons = [
      `Stock trend indicates declining availability: Size ${preferredSize} has dropped to ${sizeOption.inventoryCount} units.`,
      `Current price (${formatINR(product.currentPrice)}) is a solid deal, though not at the 60-day floor (${formatINR(minPrice)}).`,
      `Saved in wishlist for ${daysInWishlist} days with steady customer purchase traffic.`,
      `Evaluate whether to buy now for guaranteed fit or save a restock watch.`,
    ];
  }
  // =========================================================================
  // SCENARIO 3: ROADSTER – Oversized Heavyweight Cotton Graphic Tee (prod_2)
  // Recommendation: WAIT | Confidence: High
  // =========================================================================
  else if (product.id === 'prod_2') {
    recommendation = 'WAIT';
    urgency = 'LOW';
    confidence = 'HIGH';
    headline = 'Wait — Payday Sale Expected in 4 Days';
    explanation = `An upcoming sale (Myntra Payday Fashion Bonanza) is expected in approximately 4 days, and the current price (${formatINR(product.currentPrice)}) is still above its recent lower range (${formatINR(minPrice)}). Stock availability in Size ${preferredSize} is stable (${sizeOption.inventoryCount} units in stock), making waiting the optimal choice.`;
    supportingReasons = [
      `Myntra Payday Sale expected in approximately 4 days with up to 60% off in Casuals.`,
      `Current price (${formatINR(product.currentPrice)}) is above its recent lower range (${formatINR(minPrice)}).`,
      `Stable stock: ${sizeOption.inventoryCount} units available in Size ${preferredSize} with zero immediate stockout risk.`,
      `Recommended action: Save a watch preference to get alerted the moment sale pricing goes live.`,
    ];
  }
  // =========================================================================
  // SCENARIO 4: ANOUK – Floral Print A-Line Midi Dress (prod_1)
  // Recommendation: BUY NOW | Confidence: High
  // =========================================================================
  else if (product.id === 'prod_1') {
    recommendation = 'BUY_NOW';
    urgency = 'HIGH';
    confidence = 'HIGH';
    headline = 'Buy Now — Strong Value with Limited Stock';
    explanation = `Strong price value with 40% discount (${formatINR(product.currentPrice)} vs ${formatINR(product.originalPrice)} MRP) combined with stable but critically limited availability (only ${sizeOption.inventoryCount} units left in Size ${preferredSize}). Waiting introduces severe stockout risk.`;
    supportingReasons = [
      `Strong price value at 40% discount on MRP with ${formatINR(product.originalPrice - product.currentPrice)} savings.`,
      `Critically limited stock: Only ${sizeOption.inventoryCount} units remaining in Size ${preferredSize}.`,
      `Top-rated best seller (${product.rating}★) with 2,420+ verified buyer ratings.`,
      `No deeper brand promotions projected before inventory sells out.`,
    ];
  }
  // =========================================================================
  // SCENARIO 5: LEVIS – Mid-Rise Tapered Relaxed Fit Jeans (prod_5)
  // Recommendation: WAIT | Confidence: High
  // =========================================================================
  else if (product.id === 'prod_5') {
    recommendation = 'WAIT';
    urgency = 'LOW';
    confidence = 'HIGH';
    headline = 'Wait — Price Above 60-Day Baseline';
    explanation = `The current price (${formatINR(product.currentPrice)}) is significantly above the recent 60-day price baseline (${formatINR(minPrice)}), and there is no immediate stock risk with ${sizeOption.inventoryCount} units available in Size ${preferredSize}. Waiting for promotional timing offers clear savings potential.`;
    supportingReasons = [
      `Current price (${formatINR(product.currentPrice)}) is ${formatINR(product.currentPrice - minPrice)} above its 60-day price baseline (${formatINR(minPrice)}).`,
      `No immediate stock risk: ${sizeOption.inventoryCount} units available in Size ${preferredSize}.`,
      `Promotional event scheduled in 2–4 days with anticipated category promotions.`,
      `Recommended action: Save a price watch to be notified when price returns toward ${formatINR(minPrice)}.`,
    ];
  }
  // =========================================================================
  // GENERAL DYNAMIC EVALUATION FOR ANY OF THE 90 CATALOG PRODUCTS
  // =========================================================================
  else {
    if ((currentPositionPercent <= 35 || product.discountPercentage >= 38) && sizeOption.inventoryCount <= 4 && isSizeAvailable) {
      recommendation = 'BUY_NOW';
      urgency = 'HIGH';
      confidence = 'HIGH';
      headline = `Buy Now — Strong Value in ${sizeLabel}`;
      explanation = `The current price (${formatINR(product.currentPrice)}) offers great value at ${product.discountPercentage}% off MRP, and ${sizeLabel} has limited inventory (${sizeOption.inventoryCount} units left). Waiting carries notable stockout risk.`;
      supportingReasons = [
        `Favorable discount of ${product.discountPercentage}% off original MRP (${formatINR(product.originalPrice)}).`,
        `Limited inventory in ${sizeLabel} (${sizeOption.inventoryCount} units remaining).`,
        `High rating of ${product.rating}★ across ${product.reviewCount} verified reviews.`,
        `Immediate purchase ensures preferred fit and guaranteed fulfillment.`,
      ];
    } else if (sizeOption.inventoryCount >= 6 && (currentPositionPercent > 45 || product.discountPercentage <= 28)) {
      recommendation = 'WAIT';
      urgency = 'LOW';
      confidence = 'HIGH';
      headline = 'Wait — Ample Stock & Favorable Timing';
      explanation = `${sizeLabel} has healthy stock available (${sizeOption.inventoryCount} units), and the current price (${formatINR(product.currentPrice)}) is in the higher bracket of recent trends (${formatINR(minPrice)} – ${formatINR(maxPrice)}). Waiting carries zero immediate stockout risk.`;
      supportingReasons = [
        `Current price is above the 60-day historical baseline (${formatINR(minPrice)}).`,
        `Stable inventory: ${sizeOption.inventoryCount} units available in ${sizeLabel}.`,
        relevantEvent
          ? `${relevantEvent.name} starting in ${relevantEvent.daysRemaining} days may offer lower pricing.`
          : 'Save a price watch to track upcoming price drops automatically.',
        `Low postponement penalty: Zero risk of losing preferred fit right now.`,
      ];
    } else {
      recommendation = 'DECIDE_SOON';
      urgency = 'MEDIUM';
      confidence = 'MODERATE';
      headline = `Decide Soon — Steady Demand in ${sizeLabel}`;
      explanation = `Current price (${formatINR(product.currentPrice)}) offers fair value, with moderate stock in ${sizeLabel} (${sizeOption.inventoryCount} units). Consider your purchase timeline against potential inventory movement.`;
      supportingReasons = [
        `Price is in the mid-range of recent baseline estimates (${formatINR(minPrice)} – ${formatINR(maxPrice)}).`,
        `${sizeLabel} has ${sizeOption.inventoryCount} units available with steady consumer interest.`,
        `Saved in wishlist with active view velocity.`,
        `Save a watch preference or proceed to buy if you need it within the week.`,
      ];
    }
  }

  return {
    productId: product.id,
    recommendation,
    confidence,
    urgency,
    headline,
    explanation,
    supportingReasons,
    priceContext,
    stockRisk,
    saleEvent,
    daysInWishlist,
  };
}
