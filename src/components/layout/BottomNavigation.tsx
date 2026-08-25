import React from 'react';
import { Home, Grid, Heart, ShoppingBag, User } from 'lucide-react';
import { useAppState, ScreenType } from '../../context/AppStateContext';

export const BottomNavigation: React.FC = () => {
  const { currentScreen, navigateTo, wishlist, totalBagCount } = useAppState();

  const navItems: { id: ScreenType; label: string; icon: typeof Home; badge?: number }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'listing', label: 'Categories', icon: Grid },
    { id: 'wishlist', label: 'Wishlist', icon: Heart, badge: wishlist.length },
    { id: 'bag', label: 'Bag', icon: ShoppingBag, badge: totalBagCount },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <nav className="sticky bottom-0 z-30 bg-white border-t border-myntra-border/90 px-2 py-1.5 flex items-center justify-around shadow-sm select-none">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = currentScreen === item.id;

        return (
          <button
            key={item.id}
            onClick={() => navigateTo(item.id)}
            className={`flex flex-col items-center justify-center py-1 px-3 relative transition-all active:scale-90 ${
              isActive ? 'text-myntra-pink' : 'text-myntra-muted hover:text-myntra-dark'
            }`}
          >
            <div className="relative">
              <Icon
                className={`w-4 h-4 transition-transform duration-200 ${
                  isActive ? 'stroke-[2.5] scale-105' : 'stroke-[1.75]'
                }`}
              />
              {item.badge !== undefined && item.badge > 0 && (
                <span
                  className={`absolute -top-1.5 -right-2.5 min-w-[14px] h-[14px] text-[8px] font-extrabold text-white rounded-full flex items-center justify-center px-0.5 shadow-xs ${
                    isActive ? 'bg-myntra-pink' : 'bg-myntra-pink'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </div>
            <span
              className={`text-[9px] mt-0.5 font-bold tracking-tight ${
                isActive ? 'text-myntra-pink' : 'text-myntra-muted'
              }`}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
