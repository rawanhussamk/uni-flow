import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Menu,
  Bell,
  Search,
  Globe,
  Sun,
  Moon,
  Smartphone,
  Maximize2,
  GraduationCap,
  Type,
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    language,
    setLanguage,
    theme,
    toggleTheme,
    textSize,
    toggleTextSize,
    deviceFrame,
    setDeviceFrame,
    unreadAlertCount,
    setIsAlertModalOpen,
    setIsSearchOpen,
    setIsSideMenuOpen,
    showToast,
    t,
  } = useApp();

  const getTextSizeLabel = () => {
    if (textSize === 'xlarge') return language === 'ar' ? 'خط كبير جداً' : 'Text: Extra Large';
    if (textSize === 'large') return language === 'ar' ? 'خط كبير' : 'Text: Large';
    return language === 'ar' ? 'خط قياسي' : 'Text: Standard';
  };

  return (
    <header
      role="banner"
      className="bg-white dark:bg-[#010736] border-b border-slate-300 dark:border-[#22396F]/50 text-slate-900 dark:text-white shadow-xs relative z-20 transition-colors"
    >
      {/* Skip to Main Content Link for Screen Readers and Keyboard Navigation */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-3 focus:py-1.5 focus:bg-[#22396F] focus:text-[#FCF1D0] focus:rounded-xl focus:shadow-lg focus:font-bold focus:text-xs"
      >
        {t.skipToContent}
      </a>

      <div className="px-3 sm:px-4 py-2.5 flex items-center justify-between">
        {/* Left Side: Side Menu Hamburger & University Brand */}
        <div className="flex items-center gap-2.5">
          {/* Hamburger button to open Side Menu */}
          <button
            type="button"
            onClick={() => setIsSideMenuOpen(true)}
            className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-[#0D1C42] text-slate-800 dark:text-[#FCF1D0] transition-colors active:scale-95 focus-visible:ring-2 focus-visible:ring-[#22396F]"
            aria-label={language === 'ar' ? 'فتح القائمة الجانبية للتنقل' : 'Open navigation side menu'}
          >
            <Menu className="w-5 h-5 text-[#22396F] dark:text-[#FCF1D0]" aria-hidden="true" />
          </button>

          {/* Brand Logo & Name */}
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-xl bg-[#22396F] dark:bg-[#0D1C42] text-[#FCF1D0] flex items-center justify-center shadow-xs ring-1 ring-[#FCF1D0]/30"
              aria-hidden="true"
            >
              <GraduationCap className="w-4 h-4 text-[#FCF1D0]" />
            </div>
            <div>
              <div className="flex items-center gap-1">
                <span className="font-black text-base tracking-tight leading-none text-[#010736] dark:text-white">
                  uni<span className="text-[#22396F] dark:text-[#FCF1D0] ml-0.5">flow</span>
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-[#FCF1D0]/90 font-semibold leading-none mt-1">
                {language === 'ar' ? 'بوابة الطالب الجامعية' : 'Student Portal'}
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Quick Action Controls */}
        <div className="flex items-center gap-1 sm:gap-1.5" role="toolbar" aria-label="Quick utility actions">
          {/* Adjustable Text Size Switcher */}
          <button
            type="button"
            onClick={() => {
              toggleTextSize();
              const nextLabel =
                textSize === 'normal'
                  ? (language === 'ar' ? 'تم تكبير الخط (115%)' : 'Font size: Large (115%)')
                  : textSize === 'large'
                  ? (language === 'ar' ? 'تم تكبير الخط إلى الأقصى (130%)' : 'Font size: Extra Large (130%)')
                  : (language === 'ar' ? 'تم إعادة الخط إلى الحجم القياسي (100%)' : 'Font size: Default (100%)');
              showToast(nextLabel, 'info');
            }}
            className="p-2 rounded-xl text-slate-800 dark:text-[#FCF1D0] hover:bg-slate-100 dark:hover:bg-[#0D1C42] transition-colors active:scale-95 flex items-center gap-1 font-bold text-xs border border-transparent hover:border-slate-300 dark:hover:border-[#22396F]"
            title={getTextSizeLabel()}
            aria-label={`${t.textSize}: ${getTextSizeLabel()}`}
          >
            <Type className="w-4 h-4 text-[#22396F] dark:text-[#FCF1D0]" aria-hidden="true" />
            <span className="text-[11px] font-mono uppercase font-black text-[#22396F] dark:text-[#FCF1D0]">
              {textSize === 'normal' ? 'A' : textSize === 'large' ? 'A+' : 'A++'}
            </span>
          </button>

          {/* Light / Dark Mode Toggle */}
          <button
            type="button"
            onClick={() => {
              toggleTheme();
              showToast(
                theme === 'light'
                  ? (language === 'ar' ? 'تم تفعيل الوضع الليلي' : 'Dark theme enabled')
                  : (language === 'ar' ? 'تم تفعيل الوضع النهاري' : 'Light theme enabled'),
                'info'
              );
            }}
            className="p-2 rounded-xl text-slate-800 dark:text-[#FCF1D0] hover:bg-slate-100 dark:hover:bg-[#0D1C42] transition-colors active:scale-95"
            title={theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
            aria-label={theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#FCF1D0]" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4 text-[#22396F]" aria-hidden="true" />
            )}
          </button>

          {/* Search Trigger */}
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            className="p-2 rounded-xl text-slate-800 dark:text-[#FCF1D0] hover:bg-slate-100 dark:hover:bg-[#0D1C42] transition-colors active:scale-95"
            title={t.search}
            aria-label={t.search}
          >
            <Search className="w-4 h-4 text-[#22396F] dark:text-[#FCF1D0]" aria-hidden="true" />
          </button>

          {/* Notification Alert Bell */}
          <button
            type="button"
            onClick={() => setIsAlertModalOpen(true)}
            className="p-2 rounded-xl text-slate-800 dark:text-[#FCF1D0] hover:bg-slate-100 dark:hover:bg-[#0D1C42] transition-colors relative active:scale-95"
            title={t.alerts}
            aria-label={`${t.alerts} ${unreadAlertCount > 0 ? `(${unreadAlertCount} unread)` : ''}`}
          >
            <Bell className="w-4 h-4 text-[#22396F] dark:text-[#FCF1D0]" aria-hidden="true" />
            {unreadAlertCount > 0 && (
              <span className="absolute top-0.5 right-0.5 w-4 h-4 bg-[#22396F] dark:bg-[#FCF1D0] text-[#FCF1D0] dark:text-[#010736] font-bold text-xs rounded-full flex items-center justify-center shadow-xs">
                {unreadAlertCount}
              </span>
            )}
          </button>

          {/* Language Switcher */}
          <button
            type="button"
            onClick={() => {
              const next = language === 'en' ? 'ar' : 'en';
              setLanguage(next);
              showToast(
                next === 'ar' ? 'تم التغيير إلى اللغة العربية' : 'Switched to English',
                'info'
              );
            }}
            className="flex items-center gap-1 text-xs font-bold px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-[#0D1C42] hover:bg-slate-200 dark:hover:bg-[#22396F] text-[#010736] dark:text-[#FCF1D0] border border-slate-300 dark:border-[#22396F]/60 transition-colors active:scale-95"
            title={language === 'en' ? 'تبديل اللغة إلى العربية' : 'Switch Language to English'}
            aria-label={language === 'en' ? 'تبديل اللغة إلى العربية' : 'Switch Language to English'}
          >
            <Globe className="w-3.5 h-3.5 text-[#22396F] dark:text-[#FCF1D0]" aria-hidden="true" />
            <span>{language === 'en' ? 'عربي' : 'EN'}</span>
          </button>

          {/* Frame Toggle (Desktop helper) */}
          <button
            type="button"
            onClick={() => setDeviceFrame(deviceFrame === 'mobile' ? 'expanded' : 'mobile')}
            className="hidden sm:flex items-center p-2 rounded-xl text-slate-800 dark:text-[#FCF1D0] hover:bg-slate-100 dark:hover:bg-[#0D1C42] transition-colors active:scale-95"
            title={deviceFrame === 'mobile' ? 'Switch to Expanded View' : 'Switch to Mobile Frame'}
            aria-label={deviceFrame === 'mobile' ? 'Switch to Expanded View' : 'Switch to Mobile Frame'}
          >
            {deviceFrame === 'mobile' ? (
              <Maximize2 className="w-3.5 h-3.5 text-[#22396F] dark:text-[#FCF1D0]" aria-hidden="true" />
            ) : (
              <Smartphone className="w-3.5 h-3.5 text-[#22396F] dark:text-[#FCF1D0]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
