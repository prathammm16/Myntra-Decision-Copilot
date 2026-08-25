import React from 'react';
import { Sparkles, Clock, AlertTriangle, CheckCircle, ShieldCheck } from 'lucide-react';
import { RecommendationType, ConfidenceLevel, UrgencyLevel } from '../../types/decision';

interface RecommendationBadgeProps {
  recommendation: RecommendationType;
  confidence: ConfidenceLevel;
  urgency: UrgencyLevel;
  headline: string;
}

export const RecommendationBadge: React.FC<RecommendationBadgeProps> = ({
  recommendation,
  confidence,
  urgency,
  headline,
}) => {
  const getTheme = () => {
    switch (recommendation) {
      case 'BUY_NOW':
        return {
          bg: 'bg-emerald-50 border-emerald-300 text-emerald-900',
          badgeBg: 'bg-emerald-600 text-white',
          icon: <CheckCircle className="w-4 h-4" />,
          label: 'RECOMMENDATION: BUY NOW',
          tagline: 'Best Time to Buy',
          accentColor: 'text-emerald-700',
        };
      case 'WAIT':
        return {
          bg: 'bg-blue-50 border-blue-300 text-blue-900',
          badgeBg: 'bg-blue-600 text-white',
          icon: <Clock className="w-4 h-4" />,
          label: 'RECOMMENDATION: WAIT',
          tagline: 'Wait for Better Window',
          accentColor: 'text-blue-700',
        };
      case 'DECIDE_SOON':
        return {
          bg: 'bg-amber-50 border-amber-300 text-amber-900',
          badgeBg: 'bg-amber-600 text-white',
          icon: <AlertTriangle className="w-4 h-4" />,
          label: 'RECOMMENDATION: DECIDE SOON',
          tagline: 'Stock Depleting',
          accentColor: 'text-amber-800',
        };
    }
  };

  const theme = getTheme();

  return (
    <div className={`rounded-2xl border p-4 shadow-sm ${theme.bg}`}>
      <div className="flex items-center justify-between mb-2">
        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-black tracking-wider uppercase shadow-xs ${theme.badgeBg}`}
        >
          {theme.icon}
          <span>{theme.label}</span>
        </span>

        {/* Confidence Badge */}
        <span className="text-[10px] font-bold text-myntra-muted bg-white/80 px-2 py-0.5 rounded-md border border-black/5 flex items-center gap-1">
          <ShieldCheck className="w-3 h-3 text-myntra-pink" />
          <span>{confidence} Confidence</span>
        </span>
      </div>

      <h3 className={`text-sm font-extrabold tracking-tight ${theme.accentColor} mt-1`}>
        {headline}
      </h3>
    </div>
  );
};
