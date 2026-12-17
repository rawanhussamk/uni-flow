import React from 'react';
import { useApp } from '../../context/AppContext';
import { Home, GraduationCap, QrCode, Award } from 'lucide-react';

export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab, t } = useApp();

  // Exactly 4 primary core tabs as specified
  const primaryTabs = [
    { id: 'home', label: t.home, icon: Home },
    { id: 'elearning', label: t.elearning, icon: GraduationCap },
    { id: 'attendance', label: t.attendance, icon: QrCode },
    { id: 'grades', label: t.grades, icon: Award },
  ];

  return (
    <nav
      role="tablist"
      aria-label="Main Navigation Tabs"
      className="bg-white/95 dark:bg-[#010736]/95 backdrop-blur-md border-t border-slate-300 dark:border-[#22396F]/50 px-2 sm:px-4 py-2 flex items-center justify-around relative z-30 shadow-xs"
    >
      {primaryTabs.map((item) => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;

        return (
          <button
            key={item.id}
            id={`tab-${item.id}`}
            role="tab"
            aria-selected={isActive}
            aria-controls={`panel-${item.id}`}
            type="button"
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-2xl transition-all relative min-w-[68px] active:scale-95 focus-visible:ring-2 focus-visible:ring-[#22396F] ${
              isActive
                ? 'text-[#22396F] dark:text-[#FCF1D0] font-black'
                : 'text-slate-700 hover:text-slate-900 dark:text-slate-200 dark:hover:text-[#FCF1D0] font-bold'
            }`}
          >
            <div
              className={`p-1.5 rounded-xl transition-all ${
                isActive
                  ? 'bg-[#22396F] text-[#FCF1D0] shadow-sm scale-105 ring-1 ring-[#FCF1D0]/40'
                  : 'hover:bg-slate-100 dark:hover:bg-[#0D1C42]'
              }`}
            >
              <Icon className="w-5 h-5 stroke-[2.2]" aria-hidden="true" />
            </div>
            <span className="text-xs mt-1 tracking-tight truncate max-w-[76px]">
              {item.label}
            </span>
            {isActive && (
              <span className="w-1.5 h-1.5 rounded-full bg-[#22396F] dark:bg-[#FCF1D0] mt-0.5" aria-hidden="true" />
            )}
          </button>
        );
      })}
    </nav>
  );
};
