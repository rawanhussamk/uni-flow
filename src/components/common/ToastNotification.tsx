import React, { useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, AlertTriangle, AlertCircle, Info, X } from 'lucide-react';

export const ToastNotification: React.FC = () => {
  const { toast, clearToast } = useApp();

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        clearToast();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toast, clearToast]);

  if (!toast) return null;

  const getIcon = () => {
    switch (toast.type) {
      case 'success':
        return <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" aria-hidden="true" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" aria-hidden="true" />;
      default:
        return <Info className="w-5 h-5 text-[#22396F] dark:text-[#FCF1D0] shrink-0" aria-hidden="true" />;
    }
  };

  const getBorderColor = () => {
    switch (toast.type) {
      case 'success':
        return 'border-emerald-400 bg-emerald-50 dark:bg-emerald-950 text-emerald-950 dark:text-emerald-100 shadow-emerald-900/10';
      case 'warning':
        return 'border-amber-400 bg-amber-50 dark:bg-amber-950 text-amber-950 dark:text-amber-100 shadow-amber-900/10';
      case 'error':
        return 'border-rose-400 bg-rose-50 dark:bg-rose-950 text-rose-950 dark:text-rose-100 shadow-rose-900/10';
      default:
        return 'border-slate-300 dark:border-[#22396F] bg-white dark:bg-[#0D1C42] text-slate-900 dark:text-slate-100 shadow-[#010736]/10';
    }
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-3 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-sm animate-in slide-in-from-top-2 duration-200"
    >
      <div
        className={`flex items-center justify-between gap-3 px-4 py-3 rounded-2xl border-2 shadow-xl backdrop-blur-md transition-all ${getBorderColor()}`}
      >
        <div className="flex items-center gap-2.5 text-xs sm:text-sm font-bold leading-snug">
          {getIcon()}
          <span>{toast.message}</span>
        </div>
        <button
          type="button"
          onClick={clearToast}
          className="p-1 rounded-lg hover:bg-black/10 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300 transition-colors focus-visible:ring-2 focus-visible:ring-[#22396F]"
          aria-label="Dismiss feedback notification"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
