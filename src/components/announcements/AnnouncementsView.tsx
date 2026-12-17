import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Announcement } from '../../types';
import {
  Megaphone,
  Pin,
  AlertTriangle,
  Calendar,
  Search,
  Filter,
  CheckCircle2,
  FileText,
  ExternalLink,
  ChevronRight,
  Sparkles,
} from 'lucide-react';

export const AnnouncementsView: React.FC = () => {
  const { announcements, t, language } = useApp();

  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<Announcement | null>(null);

  const categories = [
    { id: 'all', label: t.filterAll },
    { id: 'exams', label: language === 'ar' ? 'الامتحانات والجداول' : 'Exams & Schedules' },
    { id: 'financial', label: language === 'ar' ? 'الشؤون المالية' : 'Financial' },
    { id: 'faculty', label: language === 'ar' ? 'أخبار الكلية' : 'Faculty News' },
  ];

  const filtered = announcements.filter((a) => {
    const matchesCategory = activeCategory === 'all' || a.category === activeCategory;
    const matchesSearch =
      a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.titleAr.includes(searchQuery) ||
      a.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-4 pb-8 animate-in fade-in duration-200">
      {/* Top Banner */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <Megaphone className="w-5 h-5 text-rose-600" />
            {t.announcements}
          </h2>
          <p className="text-xs text-slate-500">
            {language === 'ar' ? 'الأخبار والقرارات الجامعية وجداول الامتحانات الرسمية' : 'Official university circulars, exam schedules & alerts'}
          </p>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`py-1.5 px-3 rounded-2xl text-xs font-bold whitespace-nowrap transition-all ${
              activeCategory === cat.id
                ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-xs'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search announcements, dates, or keywords..."
          className="w-full pl-9 pr-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>

      {/* Announcements Stream */}
      <div className="space-y-3">
        {filtered.map((item) => (
          <div
            key={item.id}
            onClick={() => setSelectedAnnouncement(item)}
            className={`p-4 rounded-3xl border shadow-xs cursor-pointer transition-all hover:scale-[1.01] ${
              item.isUrgent
                ? 'bg-rose-50/70 dark:bg-rose-950/20 border-rose-300 dark:border-rose-900/60'
                : 'bg-white dark:bg-slate-800/90 border-slate-200 dark:border-slate-800'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <div className="flex items-center gap-1.5">
                {item.isPinned && (
                  <span className="flex items-center gap-1 text-xs font-bold text-amber-700 dark:text-amber-400">
                    <Pin className="w-3.5 h-3.5 fill-amber-500" />
                    {t.pinned}
                  </span>
                )}
                {item.isUrgent && (
                  <span className="text-xs font-extrabold px-2 py-0.5 rounded-full bg-rose-600 text-white animate-pulse">
                    URGENT
                  </span>
                )}
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                  {language === 'ar' ? item.categoryLabelAr : item.categoryLabel}
                </span>
              </div>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1 font-mono">
                <Calendar className="w-3.5 h-3.5" />
                {item.date}
              </span>
            </div>

            <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
              {language === 'ar' ? item.titleAr : item.title}
            </h3>

            <p className="text-xs font-medium text-slate-600 dark:text-slate-300 line-clamp-2 mt-1 leading-relaxed">
              {language === 'ar' ? item.summaryAr : item.summary}
            </p>

            <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-400 pt-2 mt-2 border-t border-slate-100 dark:border-slate-800">
              <span>Author: {item.author}</span>
              <span className="text-blue-700 dark:text-blue-400 font-bold flex items-center gap-0.5">
                <span>{language === 'ar' ? 'التفاصيل' : 'Read Full'}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Full Announcement Modal */}
      {selectedAnnouncement && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="announcement-modal-title"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 max-w-md w-full shadow-2xl border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-500 font-semibold">
              <span>{selectedAnnouncement.date} · {selectedAnnouncement.author}</span>
              <button
                onClick={() => setSelectedAnnouncement(null)}
                aria-label={t.close}
                className="font-bold text-slate-600 dark:text-slate-300 hover:text-slate-900 p-1"
              >
                {t.close}
              </button>
            </div>

            <h3 id="announcement-modal-title" className="font-bold text-base text-slate-900 dark:text-white leading-tight">
              {language === 'ar' ? selectedAnnouncement.titleAr : selectedAnnouncement.title}
            </h3>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300 leading-relaxed space-y-2 font-medium">
              <p className="font-bold text-slate-900 dark:text-white">
                {language === 'ar' ? selectedAnnouncement.summaryAr : selectedAnnouncement.summary}
              </p>
              <p>
                {language === 'ar' ? selectedAnnouncement.contentAr : selectedAnnouncement.content}
              </p>
            </div>

            <button
              onClick={() => setSelectedAnnouncement(null)}
              className="w-full py-2.5 rounded-xl bg-[#010736] text-[#FCF1D0] font-bold text-xs"
            >
              {t.close}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
