import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  X,
  AlertTriangle,
  Info,
  CheckCircle2,
  Calendar,
  ExternalLink,
  BellRing,
  BookOpen,
} from 'lucide-react';

export const AlertModal: React.FC = () => {
  const {
    isAlertModalOpen,
    setIsAlertModalOpen,
    alerts,
    markAlertRead,
    markAllAlertsRead,
    setActiveTab,
    t,
    language,
  } = useApp();

  if (!isAlertModalOpen) return null;

  const handleAction = (alert: any) => {
    markAlertRead(alert.id);
    if (alert.actionRoute) {
      setActiveTab(alert.actionRoute);
    }
    setIsAlertModalOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="alerts-dialog-title"
      className="fixed inset-0 z-50 bg-[#010736]/70 backdrop-blur-xs flex items-center justify-center p-3 animate-in fade-in duration-150"
    >
      <div
        className="bg-white dark:bg-[#0D1C42] w-full max-w-md rounded-3xl shadow-2xl overflow-hidden border border-slate-300 dark:border-[#22396F]/60 flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-200 dark:border-[#22396F]/30 flex items-center justify-between bg-slate-50 dark:bg-[#010736]/80">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#FCF1D0]/50 dark:bg-[#010736] text-[#22396F] dark:text-[#FCF1D0] flex items-center justify-center border border-[#22396F]/30" aria-hidden="true">
              <BellRing className="w-4 h-4" />
            </div>
            <div>
              <h3 id="alerts-dialog-title" className="font-extrabold text-base text-slate-900 dark:text-white leading-tight">
                {t.urgentWarnings}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-200 font-medium">
                {alerts.length} {alerts.length === 1 ? 'Alert' : 'Alerts recorded'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={markAllAlertsRead}
              className="text-xs font-bold text-[#22396F] hover:underline dark:text-[#FCF1D0]"
            >
              {t.markAllRead}
            </button>
            <button
              onClick={() => setIsAlertModalOpen(false)}
              className="p-1.5 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Alerts List */}
        <div className="p-4 overflow-y-auto space-y-3 flex-1">
          {alerts.length === 0 ? (
            <div className="text-center py-8 text-slate-400">
              <CheckCircle2 className="w-10 h-10 mx-auto text-blue-500 mb-2 opacity-80" />
              <p className="text-sm font-medium">{t.noResults}</p>
            </div>
          ) : (
            alerts.map((alert) => {
              const isCrit = alert.level === 'critical';
              const isWarn = alert.level === 'warning';

              return (
                <div
                  key={alert.id}
                  className={`p-3.5 rounded-2xl border transition-all relative ${
                    isCrit
                      ? 'bg-rose-50/70 dark:bg-rose-950/30 border-rose-200 dark:border-rose-900/50'
                      : isWarn
                      ? 'bg-amber-50/70 dark:bg-amber-950/30 border-amber-200 dark:border-amber-900/50'
                      : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800'
                  } ${!alert.read ? 'ring-1 ring-blue-500/40' : 'opacity-85'}`}
                >
                  <div className="flex items-start gap-2.5">
                    <div className="mt-0.5">
                      {isCrit ? (
                        <AlertTriangle className="w-5 h-5 text-rose-600" />
                      ) : isWarn ? (
                        <AlertTriangle className="w-5 h-5 text-amber-600" />
                      ) : (
                        <Info className="w-5 h-5 text-blue-600" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-1 mb-1">
                        <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100">
                          {language === 'ar' ? alert.titleAr : alert.title}
                        </h4>
                        {!alert.read && (
                          <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0" />
                        )}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-2">
                        {language === 'ar' ? alert.messageAr : alert.message}
                      </p>
                      <div className="flex items-center justify-between text-[11px] pt-1 border-t border-black/5 dark:border-white/5">
                        <span className="text-slate-400 flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {alert.date}
                        </span>
                        {alert.actionRoute && (
                          <button
                            onClick={() => handleAction(alert)}
                            className="font-bold text-blue-700 dark:text-blue-400 hover:underline flex items-center gap-1"
                          >
                            <span>{alert.actionLabel || t.viewAll}</span>
                            <ExternalLink className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="p-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 flex justify-end">
          <button
            onClick={() => setIsAlertModalOpen(false)}
            className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-xs transition-colors"
          >
            {t.close}
          </button>
        </div>
      </div>
    </div>
  );
};
