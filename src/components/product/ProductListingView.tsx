import React, { useState, useMemo } from 'react';
import { Filter, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { Header } from '../layout/Header';
import { ProductCard } from './ProductCard';
import { EmptyState } from '../feedback/EmptyState';
import { useAppState } from '../../context/AppStateContext';
import { ProductCategory } from '../../types/product';

const CATEGORIES: (ProductCategory | 'All')[] = [
  'All',
  'Dresses',
  'Casual Shirts',
  'T-Shirts',
  'Sneakers',
  'Jeans',
  'Jackets',
  'Kurtas / Ethnic Wear',
  'Handbags',
  'Watches / Accessories',
];

export const ProductListingView: React.FC = () => {
  const { products, activeCategory, setActiveCategory, navigateTo, searchQuery, setSearchQuery } =
    useAppState();
  const [sortBy, setSortBy] = useState<'popular' | 'priceLow' | 'priceHigh' | 'discount'>('popular');

  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
        const matchesSearch =
          !searchQuery.trim() ||
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.category.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'priceLow') return a.currentPrice - b.currentPrice;
        if (sortBy === 'priceHigh') return b.currentPrice - a.currentPrice;
        if (sortBy === 'discount') return b.discountPercentage - a.discountPercentage;
        return b.reviewCount - a.reviewCount; // popular
      });
  }, [products, activeCategory, searchQuery, sortBy]);

  return (
    <div className="flex-1 flex flex-col bg-white">
      <Header
        showBack={true}
        title={activeCategory === 'All' ? 'Full Fashion Catalog' : `${activeCategory}`}
        onBack={() => navigateTo('home')}
      />

      {/* 9 Category Pills Slider */}
      <div className="sticky top-[45px] z-20 bg-white border-b border-myntra-border px-3 py-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        {CATEGORIES.map((cat) => {
          const isSelected = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all active:scale-95 ${
                isSelected
                  ? 'bg-myntra-pink text-white shadow-xs'
                  : 'bg-myntra-bg text-myntra-muted hover:text-myntra-dark border border-myntra-border/60'
              }`}
            >
              {cat === 'All' ? 'All (90)' : `${cat} (10)`}
            </button>
          );
        })}
      </div>

      {/* Filter and Count Summary Bar */}
      <div className="px-3 py-2 bg-gray-50/80 border-b border-myntra-border/60 flex items-center justify-between text-xs text-myntra-muted">
        <span className="font-semibold text-myntra-dark">
          {filteredProducts.length} {filteredProducts.length === 1 ? 'Product' : 'Products'} in {activeCategory === 'All' ? 'Catalog' : activeCategory}
        </span>

        <div className="flex items-center gap-2">
          {/* Quick Sort Dropdown */}
          <div className="relative flex items-center">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="text-[11px] font-bold text-myntra-dark bg-transparent pr-4 pl-1 py-0.5 border-0 focus:outline-none cursor-pointer"
            >
              <option value="popular">Recommended</option>
              <option value="priceLow">Price: Low to High</option>
              <option value="priceHigh">Price: High to Low</option>
              <option value="discount">Better Discount</option>
            </select>
            <ArrowUpDown className="w-3 h-3 text-myntra-muted pointer-events-none -ml-3" />
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="p-2.5 flex-1">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-2.5">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <EmptyState
            type="search"
            title="No Matching Items"
            description="We couldn't find any products matching your search query. Try exploring another category."
            actionText="View All 90 Products"
            onAction={() => {
              setActiveCategory('All');
              setSearchQuery('');
            }}
          />
        )}
      </div>
    </div>
  );
};
