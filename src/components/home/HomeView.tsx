import React from 'react';
import { Sparkles, ArrowRight, Zap, TrendingUp, Flame, Star, Shield, Award } from 'lucide-react';
import { Header } from '../layout/Header';
import { ProductCard } from '../product/ProductCard';
import { useAppState } from '../../context/AppStateContext';
import { ProductCategory } from '../../types/product';

const CATEGORY_ITEMS: { name: ProductCategory; label: string; icon: string; image: string }[] = [
  {
    name: 'Dresses',
    label: 'Dresses',
    icon: '👗',
    image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=300&q=80',
  },
  {
    name: 'Casual Shirts',
    label: 'Shirts',
    icon: '👔',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=300&q=80',
  },
  {
    name: 'T-Shirts',
    label: 'T-Shirts',
    icon: '👕',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=300&q=80',
  },
  {
    name: 'Sneakers',
    label: 'Sneakers',
    icon: '👟',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=300&q=80',
  },
  {
    name: 'Jeans',
    label: 'Jeans',
    icon: '👖',
    image: 'https://images.unsplash.com/photo-1542272604-780c96856592?auto=format&fit=crop&w=300&q=80',
  },
  {
    name: 'Jackets',
    label: 'Jackets',
    icon: '🧥',
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=300&q=80',
  },
  {
    name: 'Kurtas / Ethnic Wear',
    label: 'Ethnic',
    icon: '🥻',
    image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=300&q=80',
  },
  {
    name: 'Handbags',
    label: 'Handbags',
    icon: '👜',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=300&q=80',
  },
  {
    name: 'Watches / Accessories',
    label: 'Watches',
    icon: '⌚',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=300&q=80',
  },
];

export const HomeView: React.FC = () => {
  const { products, navigateTo, setActiveCategory } = useAppState();

  const handleCategoryClick = (cat: ProductCategory) => {
    setActiveCategory(cat);
    navigateTo('listing', null, cat);
  };

  // Curated collections from the 90-product catalog
  const trendingNow = products.filter((p) => p.isTrending || p.rating >= 4.5).slice(0, 6);
  const recommendedForYou = products.filter((p) => p.isBestSeller || p.discountPercentage >= 35).slice(0, 6);
  const newSeasonDrops = products.slice(10, 16);

  return (
    <div className="flex-1 flex flex-col bg-white pb-6">
      <Header />

      {/* Search Input Bar (Mock) */}
      <div className="px-3.5 pt-2.5 pb-1.5">
        <div
          onClick={() => navigateTo('listing')}
          className="bg-myntra-bg hover:bg-gray-100/80 border border-myntra-border/80 rounded-full px-3.5 py-2 flex items-center gap-2 cursor-pointer transition-colors"
        >
          <span className="text-myntra-lightMuted text-xs font-normal">
            Search 90+ styles across 9 fashion categories...
          </span>
        </div>
      </div>

      {/* 9 Category Circles Slider */}
      <div className="px-3 py-2.5 flex items-center gap-3 overflow-x-auto no-scrollbar border-b border-myntra-border/60">
        {CATEGORY_ITEMS.map((cat) => (
          <button
            key={cat.name}
            onClick={() => handleCategoryClick(cat.name)}
            className="flex flex-col items-center flex-shrink-0 group focus:outline-none"
          >
            <div className="w-13 h-13 rounded-full overflow-hidden p-0.5 border-2 border-myntra-pink/30 group-hover:border-myntra-pink transition-all shadow-xs bg-white">
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover rounded-full group-hover:scale-110 transition-transform"
              />
            </div>
            <span className="text-[10px] font-bold text-myntra-dark mt-1 group-hover:text-myntra-pink whitespace-nowrap">
              {cat.label}
            </span>
          </button>
        ))}
      </div>

      {/* FEATURE SPOTLIGHT BANNER: Decision Assist Introduction */}
      <div className="px-3.5 py-3">
        <div
          onClick={() => navigateTo('wishlist')}
          className="bg-gradient-to-r from-[#282C3F] via-[#373B4D] to-[#1E2028] text-white rounded-2xl p-3.5 relative overflow-hidden shadow-md cursor-pointer group"
        >
          <div className="relative z-10 space-y-1">
            <div className="flex items-center gap-1.5">
              <span className="bg-myntra-pink text-white text-[9px] font-black uppercase px-2 py-0.5 rounded-full tracking-wider shadow-xs flex items-center gap-1">
                <Sparkles className="w-2.5 h-2.5" />
                Decision Assist Engine
              </span>
              <span className="text-[10px] text-white/70 font-medium">90 Curated SKUs</span>
            </div>
            <h3 className="text-sm font-extrabold tracking-tight text-white pt-0.5">
              Buy Now or Wait? Let Decision Assist Help.
            </h3>
            <p className="text-[11px] text-white/80 leading-snug">
              Compare 60-day price baselines, stockout risk & upcoming sales directly in your Wishlist.
            </p>
            <div className="pt-1 flex items-center gap-1 text-[10px] font-bold text-myntra-pink group-hover:translate-x-1 transition-transform">
              <span>Explore Wishlist Decision Hub</span>
              <ArrowRight className="w-3 h-3" />
            </div>
          </div>

          {/* Decorative background glow */}
          <div className="absolute -right-6 -bottom-6 w-28 h-28 bg-myntra-pink/20 rounded-full blur-2xl pointer-events-none"></div>
        </div>
      </div>

      {/* Promotional Teaser Banner */}
      <div className="px-3.5 pb-2">
        <div className="bg-gradient-to-r from-pink-50 via-orange-50 to-pink-50 border border-pink-200/70 rounded-xl p-2.5 flex items-center justify-between text-xs shadow-xs">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-myntra-pink to-orange-400 text-white flex items-center justify-center font-bold text-xs shadow-xs">
              ⚡
            </div>
            <div>
              <span className="font-extrabold text-myntra-dark block text-[11px]">
                Myntra Payday Fashion Bonanza
              </span>
              <span className="text-[9px] text-myntra-muted">
                Starts in 4 Days • Up to 60% Off on Top Categories
              </span>
            </div>
          </div>
          <span className="text-[10px] font-bold text-myntra-pink uppercase tracking-tight">
            Event Signal
          </span>
        </div>
      </div>

      {/* SECTION 1: Trending Now */}
      <div className="px-3.5 pt-2">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5">
            <Flame className="w-4 h-4 text-myntra-pink fill-myntra-pink" />
            <h2 className="text-xs font-extrabold text-myntra-dark tracking-tight uppercase">
              Trending Now (Top Picks)
            </h2>
          </div>
          <button
            onClick={() => navigateTo('listing')}
            className="text-[11px] font-bold text-myntra-pink hover:underline"
          >
            View All (90)
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {trendingNow.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* SECTION 2: Recommended For You */}
      <div className="px-3.5 pt-5">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-purple-600" />
            <h2 className="text-xs font-extrabold text-myntra-dark tracking-tight uppercase">
              Recommended For You
            </h2>
          </div>
          <button
            onClick={() => navigateTo('listing')}
            className="text-[11px] font-bold text-myntra-pink hover:underline"
          >
            Explore
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {recommendedForYou.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* SECTION 3: New Season Drops */}
      <div className="px-3.5 pt-5">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1.5">
            <Zap className="w-4 h-4 text-[#D97706]" />
            <h2 className="text-xs font-extrabold text-myntra-dark tracking-tight uppercase">
              New Season Drops
            </h2>
          </div>
          <button
            onClick={() => navigateTo('listing')}
            className="text-[11px] font-bold text-myntra-pink hover:underline"
          >
            Browse
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {newSeasonDrops.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};
