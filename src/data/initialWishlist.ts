import { WishlistItem } from '../types/wishlist';

export const INITIAL_WISHLIST: WishlistItem[] = [
  {
    productId: 'prod_8', // Fabindia Printed Tiered Maxi Skirt
    addedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    preferredSize: 'XS', // 7 units left, price ₹1,499 near 60d low (₹1,449) -> BUY NOW
  },
  {
    productId: 'prod_3', // HIGHLANDER Pure Linen Shirt
    addedAt: new Date(Date.now() - 19 * 24 * 60 * 60 * 1000).toISOString(),
    preferredSize: 'L', // 3 units left, price mid-range, declining stock -> DECIDE SOON
  },
  {
    productId: 'prod_2', // Roadster Graphic Tee
    addedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    preferredSize: 'L', // 16 units, price above lower range, Payday Sale in 4 days -> WAIT
  },
  {
    productId: 'prod_1', // Anouk Floral Midi Dress
    addedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    preferredSize: 'M', // 2 units left in Size M, strong price value (40% OFF) -> BUY NOW
  },
  {
    productId: 'prod_5', // Levis Tapered Jeans
    addedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    preferredSize: 'M', // 8 units, price ₹2,799 significantly above 60d baseline (₹2,199), no stock risk -> WAIT
  },
];
