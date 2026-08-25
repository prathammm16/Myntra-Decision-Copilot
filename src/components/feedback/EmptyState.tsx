import React from 'react';
import { ShoppingBag, Heart, Search, ArrowRight } from 'lucide-react';

interface EmptyStateProps {
  type: 'wishlist' | 'bag' | 'search';
  title: string;
  description: string;
  actionText?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  type,
  title,
  description,
  actionText,
  onAction,
}) => {
  const getIcon = () => {
    switch (type) {
      case 'wishlist':
        return <Heart className="w-12 h-12 text-myntra-pink stroke-[1.5]" />;
      case 'bag':
        return <ShoppingBag className="w-12 h-12 text-myntra-muted stroke-[1.5]" />;
      case 'search':
        return <Search className="w-12 h-12 text-myntra-lightMuted stroke-[1.5]" />;
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 text-center min-h-[360px]">
      <div className="w-20 h-20 rounded-full bg-myntra-bg flex items-center justify-center mb-4 shadow-inner border border-myntra-border">
        {getIcon()}
      </div>
      <h3 className="text-base font-bold text-myntra-dark mb-1.5">{title}</h3>
      <p className="text-xs text-myntra-muted leading-relaxed max-w-[260px] mb-6">{description}</p>
      {actionText && onAction && (
        <button
          onClick={onAction}
          className="inline-flex items-center justify-center gap-1.5 bg-myntra-pink hover:bg-myntra-pinkHover text-white text-xs font-bold px-6 py-3 rounded-lg shadow-sm transition-all active:scale-95 uppercase tracking-wider"
        >
          <span>{actionText}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
};
