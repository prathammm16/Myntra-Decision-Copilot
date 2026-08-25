import React from 'react';
import { HelpCircle, CheckCircle2 } from 'lucide-react';

interface RecommendationReasonProps {
  explanation: string;
  supportingReasons: string[];
}

export const RecommendationReason: React.FC<RecommendationReasonProps> = ({
  explanation,
  supportingReasons,
}) => {
  return (
    <div className="bg-white rounded-xl border border-myntra-border p-3.5 shadow-xs space-y-2.5">
      <div className="flex items-center gap-1.5">
        <div className="w-5 h-5 rounded-md bg-purple-100 text-purple-700 flex items-center justify-center">
          <HelpCircle className="w-3 h-3" />
        </div>
        <h4 className="text-xs font-bold text-myntra-dark">Why This Recommendation?</h4>
      </div>

      <p className="text-xs text-myntra-dark leading-relaxed font-medium bg-gray-50/80 p-2.5 rounded-lg border border-myntra-border/60">
        {explanation}
      </p>

      {supportingReasons.length > 0 && (
        <div className="space-y-1.5 pt-1">
          <span className="text-[10px] font-extrabold uppercase tracking-wider text-myntra-muted block">
            Supporting Signals
          </span>
          <ul className="space-y-1.5">
            {supportingReasons.map((reason, idx) => (
              <li
                key={idx}
                className="text-[11px] text-myntra-muted leading-tight flex items-start gap-1.5"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-myntra-pink flex-shrink-0 mt-0.5" />
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
