import React from 'react';
import { useAppState } from '../../context/AppStateContext';

export const Toast: React.FC = () => {
  const { toastMessage } = useAppState();

  if (!toastMessage) return null;

  return (
    <div className="fixed top-5 left-1/2 -translate-x-1/2 z-50 pointer-events-none transition-all duration-300 animate-fade-in">
      <div className="bg-[#282C3F]/95 text-white text-xs font-semibold px-4 py-2.5 rounded-full shadow-lg backdrop-blur-sm border border-white/10 flex items-center gap-2 max-w-[340px] text-center">
        <span>{toastMessage}</span>
      </div>
    </div>
  );
};
