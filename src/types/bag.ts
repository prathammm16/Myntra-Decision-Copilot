import { ProductSize } from './product';

export interface BagItem {
  id: string; // unique item entry ID e.g. productId_size
  productId: string;
  selectedSize: ProductSize;
  quantity: number;
  addedAt: string;
}

export interface BagSummary {
  totalMrp: number;
  totalDiscount: number;
  subtotal: number;
  deliveryFee: number;
  convenienceFee: number;
  totalAmount: number;
  savings: number;
}
