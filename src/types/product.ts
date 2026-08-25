export type ProductSize =
  | 'XS'
  | 'S'
  | 'M'
  | 'L'
  | 'XL'
  | 'XXL'
  | '6'
  | '7'
  | '8'
  | '9'
  | '10'
  | '11'
  | 'One Size';

export interface SizeOption {
  size: ProductSize;
  inventoryCount: number;
  status: 'IN_STOCK' | 'LOW_STOCK' | 'OUT_OF_STOCK';
}

export type ProductCategory =
  | 'Dresses'
  | 'Casual Shirts'
  | 'T-Shirts'
  | 'Sneakers'
  | 'Jeans'
  | 'Jackets'
  | 'Kurtas / Ethnic Wear'
  | 'Handbags'
  | 'Watches / Accessories';

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  images: string[];
  currentPrice: number;
  originalPrice: number;
  discountPercentage: number;
  rating: number;
  reviewCount: number;
  sizes: SizeOption[];
  description: string;
  fabric?: string;
  color?: string;
  fit?: string;
  deliveryEstimateDays: number;
  isBestSeller?: boolean;
  isTrending?: boolean;
}
