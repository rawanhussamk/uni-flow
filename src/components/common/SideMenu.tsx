import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { TextSize } from '../../types';
import {
  X,
  User,
  BookOpen,
  Wallet,
  History,
  Megaphone,
  Moon,
  Sun,
  Globe,
  LogOut,
  ShieldCheck,
  ChevronRight,
  Sparkles,
  AlertTriangle,
  Type,
} from 'lucide-react';

export const SideMenu: React.FC = () => {
  const {
    isSideMenuOpen,
    setIsSideMenuOpen,
    activeTab,
    setActiveTab,
    student,
    theme,
    toggleTheme,
    textSize,
    setTextSize,
    language,
    setLanguage,
    logout,
    setShowSplash,
    unreadAlertCount,
    showToast,
    t,
  } = useApp();

  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  if (!isSideMenuOpen) return null;

  const handleSelectNav = (tabId: string) => {
    setActiveTab(tabId);
    setIsSideMenuOpen(false);
  };

  const menuSections = [
    {
      id: 'account',
      title: language === 'ar' ? 'الملف الأكاديمي والمرشد' : 'Academic Profile & Advisor',
      subtitle: language === 'ar' ? 'بيانات الطالب والمرشد الأكاديمي' : 'Personal info & advisory contact',
      icon: User,
    },
    {
      id: 'registration',
      title: language === 'ar' ? 'تسجيل المقررات والجدول' : 'Course Registration & Timetable',
      subtitle: language === 'ar' ? 'إضافة وحذف المواد وجداول المحاضرات' : 'Add/drop courses and schedules',
      icon: BookOpen,
    },
    {
      id: 'financial',
      title: language === 'ar' ? 'الشؤون المالية والمصروفات' : 'Financial & Tuition Services',
      subtitle: language === 'ar' ? 'كشف الحساب والسداد الإلكتروني' : 'Tuition statement & e-payment',
      icon: Wallet,
    },
    {
      id: 'history',
      title: language === 'ar' ? 'السجل الأكاديمي والشهادة' : 'Study History & Transcript',
      subtitle: language === 'ar' ? 'كافة الفصول السابقة ومخطط التخرج' : 'Past semesters & graduation plan',
      icon: History,
    },
    {
      id: 'announcements',
      title: language === 'ar' ? 'لوحة الإعلانات والتنبيهات' : 'Announcements & Circulars',
      subtitle: language === 'ar' ? 'التعميمات الرسمية لعمادة الكلية' : 'Official university bulletins',
      icon: Megaphone,
      badge: unreadAlertCount > 0 ? `${unreadAlertCount}` : undefined,
    },
  ];

  const handleConfirmLogout = () => {
    setShowLogoutConfirm(false);
    setIsSideMenuOpen(false);
    showToast(
      language === 'ar'
        ? 'تم تسجيل الخروج بنجاح. نراك قريباً!'
        : 'Logged out successfully. Have a productive day!',
      'info'
    );
    logout();
  };

  const textSizeOptions: { id: TextSize; label: string; scale: string }[] = [
    { id: 'normal', label: language === 'ar' ? 'قياسي' : 'Normal', scale: '100%' },
    { id: 'large', label: language === 'ar' ? 'كبير' : 'Large', scale: '115%' },
    { id: 'xlarge', label: language === 'ar' ? 'أكبر' : 'X-Large', scale: '130%' },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={language === 'ar' ? 'قائمة التنقل الجانبية' : 'Navigation Menu'}
      className="fixed inset-0 z-50 bg-[#010736]/70 backdrop-blur-xs flex transition-opacity duration-200"
      onClick={() => setIsSideMenuOpen(false)}
    >
      <div
        className={`w-[85%] max-w-[340px] bg-white dark:bg-[#010736] h-full flex flex-col justify-between shadow-2xl border-r border-slate-300 dark:border-[#22396F]/50 transition-transform duration-300 ${
          language === 'ar'
            ? 'mr-auto rounded-l-3xl animate-in slide-in-from-right'
            : 'ml-auto rounded-r-3xl animate-in slide-in-from-left'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header & Student Card */}
        <div>
          {/* Close & Header bar */}
          <div className="px-5 pt-4 pb-3 flex items-center justify-between border-b border-slate-200 dark:border-[#22396F]/30">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-base tracking-tight text-[#010736] dark:text-white">
                uni<span className="text-[#22396F] dark:text-[#FCF1D0] ml-0.5">flow</span>
              </span>
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#FCF1D0]/60 dark:bg-[#0D1C42] text-[#010736] dark:text-[#FCF1D0] border border-[#22396F]/30">
                Menu
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsSideMenuOpen(false)}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-[#0D1C42] text-slate-700 hover:text-slate-900 dark:hover:text-[#FCF1D0] transition-colors"
              aria-label={language === 'ar' ? 'إغلاق القائمة' : 'Close navigation menu'}
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Student Profile Quick Card in Palette Colors */}
          <div
            onClick={() => handleSelectNav('account')}
            className="m-3 p-3.5 rounded-2xl bg-gradient-to-br from-[#010736] via-[#0D1C42] to-[#22396F] text-[#FCF1D0] cursor-pointer hover:shadow-lg transition-all group border border-[#22396F]/40 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <img
                src={student.avatarUrl}
                alt={student.name}
                className="w-12 h-12 rounded-xl object-cover ring-2 ring-[#FCF1D0]/40 shrink-0"
              />
              <div className="min-w-0 flex-1">
                <h4 className="font-bold text-sm text-[#FCF1D0] truncate leading-tight">
                  {language === 'ar' ? student.nameAr : student.name}
                </h4>
                <p className="text-xs text-[#FCF1D0]/90 font-mono mt-0.5">
                  ID: {student.studentId}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-[#FCF1D0]/20 text-[#FCF1D0] font-mono border border-[#FCF1D0]/30">
                    GPA {student.cgpa.toFixed(2)}
                  </span>
                  <span className="text-xs text-[#FCF1D0] font-semibold truncate">
                    {student.registeredHours} {t.hoursShort}
                  </span>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-[#FCF1D0] group-hover:translate-x-0.5 transition-transform shrink-0" aria-hidden="true" />
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="px-3 py-1 space-y-1 overflow-y-auto max-h-[42vh] scrollbar-none" aria-label="Main menu links">
            {menuSections.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectNav(item.id)}
                  className={`w-full flex items-center justify-between p-2.5 rounded-xl text-start transition-all group ${
                    isActive
                      ? 'bg-[#22396F] text-[#FCF1D0] font-bold shadow-xs border border-[#22396F]'
                      : 'text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-[#0D1C42]/80'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={`p-2 rounded-xl transition-colors shrink-0 ${
                        isActive
                          ? 'bg-[#010736] text-[#FCF1D0]'
                          : 'bg-slate-100 dark:bg-[#0D1C42] text-[#22396F] dark:text-[#FCF1D0] group-hover:bg-[#22396F] group-hover:text-[#FCF1D0]'
                      }`}
                    >
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs sm:text-sm font-bold block truncate leading-tight">
                        {item.title}
                      </span>
                      <span className="text-xs text-slate-600 dark:text-slate-300 block truncate font-medium">
                        {item.subtitle}
                      </span>
                    </div>
                  </div>

                  {item.badge && (
                    <span className="ml-2 px-2 py-0.5 text-xs font-bold rounded-full bg-[#22396F] text-[#FCF1D0]">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer Preferences, Accessibility & Actions */}
        <div className="p-3 border-t border-slate-200 dark:border-[#22396F]/30 space-y-2.5 bg-slate-50 dark:bg-[#010736]/90">
          {/* Dedicated Text Size Selector (Accessibility) */}
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-200">
              <span className="flex items-center gap-1.5">
                <Type className="w-3.5 h-3.5 text-[#22396F] dark:text-[#FCF1D0]" aria-hidden="true" />
                <span>{t.textSize}</span>
              </span>
              <span className="font-mono text-slate-600 dark:text-[#FCF1D0]">
                {textSize === 'normal' ? '100%' : textSize === 'large' ? '115%' : '130%'}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1.5" role="radiogroup" aria-label={t.textSize}>
              {textSizeOptions.map((opt) => {
                const isSelected = textSize === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => {
                      setTextSize(opt.id);
                      showToast(
                        language === 'ar'
                          ? `تم تغيير حجم الخط: ${opt.label}`
                          : `Adjusted text size to ${opt.label}`,
                        'info'
                      );
                    }}
                    className={`py-1.5 px-2 rounded-xl text-xs font-bold transition-all border ${
                      isSelected
                        ? 'bg-[#22396F] text-[#FCF1D0] border-[#22396F] shadow-xs'
                        : 'bg-white dark:bg-[#0D1C42] text-slate-700 dark:text-slate-200 border-slate-300 dark:border-[#22396F]/60 hover:bg-slate-50'
                    }`}
                  >
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Theme & Language Toggles Row */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            {/* Dark / Light Toggle */}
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
              className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl bg-white dark:bg-[#0D1C42] border border-slate-300 dark:border-[#22396F]/60 text-slate-800 dark:text-[#FCF1D0] font-bold hover:border-[#22396F] transition-all active:scale-95 shadow-2xs"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4 text-[#FCF1D0]" aria-hidden="true" />
                  <span>{language === 'ar' ? 'نهاري' : 'Light'}</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-[#22396F]" aria-hidden="true" />
                  <span>{language === 'ar' ? 'ليلي' : 'Dark'}</span>
                </>
              )}
            </button>

            {/* Language Switch */}
            <button
              type="button"
              onClick={() => {
                const nextLang = language === 'en' ? 'ar' : 'en';
                setLanguage(nextLang);
                showToast(
                  nextLang === 'ar' ? 'تم تغيير لغة التطبيق إلى العربية' : 'Switched to English',
                  'info'
                );
              }}
              className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl bg-white dark:bg-[#0D1C42] border border-slate-300 dark:border-[#22396F]/60 text-slate-800 dark:text-[#FCF1D0] font-bold hover:border-[#22396F] transition-all active:scale-95 shadow-2xs"
            >
              <Globe className="w-4 h-4 text-[#22396F] dark:text-[#FCF1D0]" aria-hidden="true" />
              <span>{language === 'en' ? 'العربية' : 'English'}</span>
            </button>
          </div>

          {/* Replay Splash Screen */}
          <button
            type="button"
            onClick={() => {
              setIsSideMenuOpen(false);
              setShowSplash(true);
            }}
            className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#FCF1D0]/60 dark:bg-[#0D1C42] text-[#010736] dark:text-[#FCF1D0] font-bold text-xs transition-colors hover:bg-[#FCF1D0] border border-[#22396F]/40"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#22396F] dark:text-[#FCF1D0]" aria-hidden="true" />
            <span>{language === 'ar' ? 'عرض شاشة البداية (Splash)' : 'View Splash Screen'}</span>
          </button>

          {/* Sign Out Button */}
          <button
            type="button"
            onClick={() => setShowLogoutConfirm(true)}
            className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/40 dark:hover:bg-rose-950/60 text-rose-800 dark:text-rose-200 font-bold text-xs transition-colors active:scale-95 border border-rose-200 dark:border-rose-900"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.logout}</span>
          </button>
        </div>
      </div>

      {/* Logout Confirmation Dialog */}
      {showLogoutConfirm && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="logout-confirm-title"
          className="fixed inset-0 z-60 bg-[#010736]/80 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in"
          onClick={(e) => {
            e.stopPropagation();
            setShowLogoutConfirm(false);
          }}
        >
          <div
            className="bg-white dark:bg-[#0D1C42] rounded-3xl p-5 max-w-xs w-full shadow-2xl border border-slate-300 dark:border-[#22396F] text-center animate-in zoom-in-95"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-12 h-12 mx-auto rounded-2xl bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-300 flex items-center justify-center mb-3">
              <AlertTriangle className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 id="logout-confirm-title" className="font-extrabold text-sm text-slate-900 dark:text-white mb-1">
              {language === 'ar' ? 'تأكيد تسجيل الخروج' : 'Confirm Sign Out'}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 mb-4 font-medium">
              {language === 'ar'
                ? 'هل أنت متأكد من رغبتك في تسجيل الخروج من بوابتك الأكاديمية؟'
                : 'Are you sure you want to end your student session?'}
            </p>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setShowLogoutConfirm(false)}
                className="flex-1 py-2 px-3 rounded-xl bg-slate-100 dark:bg-[#010736] text-slate-700 dark:text-slate-200 font-bold text-xs hover:bg-slate-200"
              >
                {t.cancel}
              </button>
              <button
                type="button"
                onClick={handleConfirmLogout}
                className="flex-1 py-2 px-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs transition-colors"
              >
                {t.logout}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
