import React, { ReactNode } from 'react';
import { Wifi, Battery, Signal } from 'lucide-react';
import { Header } from './Header';
import { BottomNavigation } from './BottomNavigation';
import { Toast } from '../feedback/Toast';
import { DesktopContextPanel } from './DesktopContextPanel';

interface MobileAppShellProps {
  children: ReactNode;
}

export const MobileAppShell: React.FC<MobileAppShellProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-[#111217] flex items-center justify-center p-0 md:p-6 lg:p-8 font-sans antialiased">
      {/* Container holding Phone Shell and Desktop Info Panel side-by-side on desktop */}
      <div className="flex flex-col lg:flex-row items-center justify-center gap-8 w-full max-w-6xl">
        
        {/* Mobile Phone Mockup Frame */}
        <div className="relative w-full md:w-[390px] h-screen md:h-[844px] bg-white md:rounded-[44px] shadow-phone overflow-hidden flex flex-col border-0 md:border-[10px] md:border-[#1E2028]">
          
          {/* Hardware Status Bar & Notch on Desktop */}
          <div className="hidden md:flex items-center justify-between px-6 pt-3 pb-1 bg-white select-none z-40 border-b border-gray-100/50">
            <span className="text-[11px] font-bold text-myntra-dark tracking-tight font-sans">9:41</span>
            
            {/* Speaker & Camera cutout pill */}
            <div className="w-20 h-4.5 bg-[#1E2028] rounded-full flex items-center justify-end px-2 gap-1.5 shadow-inner">
              <div className="w-2 h-2 rounded-full bg-[#0D0E12] border border-[#2D303E]"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-[#183153]/60"></div>
            </div>

            <div className="flex items-center gap-1.5 text-myntra-dark">
              <Signal className="w-3 h-3 stroke-[2.5]" />
              <Wifi className="w-3 h-3 stroke-[2.5]" />
              <Battery className="w-3.5 h-3.5 stroke-[2.5]" />
            </div>
          </div>

          {/* Toast Notification Layer */}
          <Toast />

          {/* Core Scrollable Content Area */}
          <div className="flex-1 overflow-y-auto overflow-x-hidden flex flex-col bg-myntra-bg custom-scrollbar relative">
            {children}
          </div>

          {/* Bottom Navigation */}
          <BottomNavigation />

          {/* Home indicator bar (iOS style) on Desktop */}
          <div className="hidden md:flex justify-center pb-1.5 pt-1 bg-white select-none">
            <div className="w-32 h-1 bg-gray-300 rounded-full"></div>
          </div>
        </div>

        {/* Desktop Context & Evaluator Guide Panel */}
        <DesktopContextPanel />

      </div>
    </div>
  );
};
