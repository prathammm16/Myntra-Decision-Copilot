import { ProductSize } from './product';

export interface WatchPreferences {
  trackPrice: boolean;
  trackSizeAvailability: boolean;
  trackSaleEvents: boolean;
  enabled: boolean;
  savedAt?: string;
  targetPriceAlert?: number;
}

export interface WishlistItem {
  productId: string;
  addedAt: string; // ISO date string
  preferredSize: ProductSize;
  watchPreferences?: WatchPreferences;
  userNotes?: string;
}
