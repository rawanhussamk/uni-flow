import React from 'react';
import { useApp } from '../../context/AppContext';
import { Navbar } from './Navbar';
import { BottomNav } from './BottomNav';
import { SideMenu } from './SideMenu';
import { ToastNotification } from './ToastNotification';
import { AlertModal } from './AlertModal';
import { SearchModal } from './SearchModal';
import { Wifi, BatteryMedium, Signal, Smartphone, Maximize2 } from 'lucide-react';

export const MobileShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { deviceFrame, setDeviceFrame } = useApp();

  // Current time for simulated mobile status bar
  const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });

  if (deviceFrame === 'expanded') {
    return (
      <div className="min-h-screen bg-slate-100 dark:bg-[#010736] text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors relative">
        {/* Toast Feedback notifications */}
        <ToastNotification />

        {/* Expanded Top Navigation */}
        <Navbar />

        {/* Floating Toggle in Expanded View */}
        <div className="fixed bottom-4 right-4 z-50">
          <button
            onClick={() => setDeviceFrame('mobile')}
            className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-[#0D1C42] text-[#FCF1D0] shadow-xl hover:scale-105 active:scale-95 text-xs font-bold transition-all border border-[#22396F]"
          >
            <Smartphone className="w-4 h-4 text-[#FCF1D0]" />
            <span>Mobile Device Frame</span>
          </button>
        </div>

        {/* Content Container */}
        <main id="main-content" tabIndex={-1} className="flex-1 max-w-4xl w-full mx-auto px-4 py-4 overflow-y-auto focus:outline-none">
          {children}
        </main>

        {/* Expanded Bottom Nav */}
        <div className="sticky bottom-0 z-30 max-w-4xl w-full mx-auto">
          <BottomNav />
        </div>

        {/* Side Menu Drawer */}
        <SideMenu />

        {/* Modals */}
        <AlertModal />
        <SearchModal />
      </div>
    );
  }

  // Mobile Device Simulator Shell with #010736, #0D1C42, #22396F, #FCF1D0
  return (
    <div className="min-h-screen bg-slate-100 dark:bg-[#010736] text-slate-800 dark:text-slate-100 flex flex-col items-center justify-center p-2 sm:p-6 overflow-x-hidden font-sans relative transition-colors duration-200">
      {/* Toast Feedback notifications */}
      <ToastNotification />

      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 left-1/4 w-96 h-96 bg-[#22396F]/10 dark:bg-[#22396F]/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 right-1/4 w-96 h-96 bg-[#0D1C42]/10 dark:bg-[#0D1C42]/40 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-10 w-72 h-72 bg-[#FCF1D0]/20 dark:bg-[#FCF1D0]/5 rounded-full blur-3xl" />
      </div>

      {/* Frame Switcher Indicator Bar */}
      <header className="mb-3 flex items-center justify-between w-full max-w-[420px] px-2 text-slate-600 dark:text-slate-300 text-xs">
        <div className="flex items-center gap-1.5 font-bold">
          <span className="w-2 h-2 rounded-full bg-[#22396F] dark:bg-[#FCF1D0]" />
          <span className="text-[#010736] dark:text-[#FCF1D0] font-medium tracking-wide">uni flow Mobile</span>
        </div>
        <button
          onClick={() => setDeviceFrame('expanded')}
          className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white dark:bg-[#0D1C42]/80 hover:bg-slate-50 dark:hover:bg-[#22396F] text-[#010736] dark:text-[#FCF1D0] text-[11px] font-semibold transition-all active:scale-95 border border-slate-200 dark:border-[#22396F]/50 shadow-xs"
          title="Switch to full screen layout"
        >
          <Maximize2 className="w-3.5 h-3.5 text-[#22396F] dark:text-[#FCF1D0]" />
          <span>Expand View</span>
        </button>
      </header>

      {/* Realistic Mobile Device Frame in #0D1C42 & #22396F */}
      <div className="relative w-full max-w-[420px] h-[860px] max-h-[95vh] bg-slate-900 dark:bg-black rounded-[46px] p-3 shadow-2xl ring-1 ring-slate-300 dark:ring-[#22396F]/50 shadow-slate-300/40 dark:shadow-[#010736] flex flex-col overflow-hidden border-4 border-slate-700 dark:border-[#0D1C42]">
        {/* Dynamic Island / Camera Notch */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-5 bg-black rounded-full z-40 flex items-center justify-end px-3 ring-1 ring-[#22396F]/40">
          <div className="w-2.5 h-2.5 rounded-full bg-[#0D1C42] ring-1 ring-[#FCF1D0]/40" />
        </div>

        {/* Mobile Status Bar */}
        <div className="h-6 px-6 flex items-center justify-between text-[#FCF1D0] text-[11px] font-semibold select-none z-30 pt-0.5">
          <span className="font-mono tracking-tight">{currentTime}</span>
          <div className="flex items-center gap-1.5 opacity-90">
            <Signal className="w-3 h-3" />
            <Wifi className="w-3.5 h-3.5" />
            <BatteryMedium className="w-4 h-4 text-[#FCF1D0]" />
          </div>
        </div>

        {/* Screen Content Wrapper */}
        <div className="flex-1 bg-slate-50 dark:bg-[#010736] rounded-[34px] overflow-hidden flex flex-col relative z-20">
          {/* Top Navbar */}
          <Navbar />

          {/* Scrollable Viewport */}
          <main id="main-content" tabIndex={-1} className="flex-1 overflow-y-auto px-3.5 py-3.5 scrollbar-none focus:outline-none">
            {children}
          </main>

          {/* Persistent Bottom Bar (4 Core Tabs) */}
          <BottomNav />

          {/* Android / iOS Home Indicator Bar */}
          <div className="h-4 bg-white/95 dark:bg-[#010736]/95 flex items-center justify-center">
            <div className="w-28 h-1 bg-[#22396F] dark:bg-[#FCF1D0]/40 rounded-full" />
          </div>
        </div>
      </div>

      {/* Side Menu Drawer */}
      <SideMenu />

      {/* Global Modals */}
      <AlertModal />
      <SearchModal />
    </div>
  );
};
