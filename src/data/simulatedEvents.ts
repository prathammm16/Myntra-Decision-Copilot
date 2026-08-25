import { ProductCategory } from '../types/product';

export interface PromotionalEvent {
  id: string;
  name: string;
  startDate: string;
  tagline: string;
  categoryRelevance: ProductCategory[];
  daysRemaining: number;
  expectedDiscountRange: string;
}

export const SIMULATED_EVENTS: PromotionalEvent[] = [
  {
    id: 'event_1',
    name: 'Myntra Payday Fashion Bonanza',
    startDate: 'Starts in 4 Days',
    tagline: 'Up to 60% Off on Casuals, T-Shirts & Denim',
    categoryRelevance: ['T-Shirts', 'Casual Shirts', 'Jeans', 'Dresses'],
    daysRemaining: 4,
    expectedDiscountRange: '40% - 60% OFF',
  },
  {
    id: 'event_2',
    name: 'Grand Footwear & Ethnic Fest',
    startDate: 'Starts this Friday',
    tagline: 'Special brand vouchers on premium sneakers & kurtas',
    categoryRelevance: ['Sneakers', 'Kurtas / Ethnic Wear', 'Handbags', 'Watches / Accessories'],
    daysRemaining: 2,
    expectedDiscountRange: '30% - 50% OFF',
  },
];
