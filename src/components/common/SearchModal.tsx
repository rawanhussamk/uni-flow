import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Search,
  X,
  BookOpen,
  GraduationCap,
  Award,
  Megaphone,
  FileText,
  ArrowRight,
} from 'lucide-react';

export const SearchModal: React.FC = () => {
  const {
    isSearchOpen,
    setIsSearchOpen,
    registeredCourses,
    materials,
    quizzes,
    announcements,
    gradebooks,
    setActiveTab,
    t,
    language,
  } = useApp();

  const [query, setQuery] = useState('');

  const searchResults = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase().trim();

    const results: {
      type: 'course' | 'material' | 'quiz' | 'grade' | 'announcement';
      title: string;
      subtitle: string;
      tab: string;
      id: string;
    }[] = [];

    // Search courses
    registeredCourses.forEach((c) => {
      if (
        c.code.toLowerCase().includes(q) ||
        c.title.toLowerCase().includes(q) ||
        c.titleAr.includes(q) ||
        c.instructor.toLowerCase().includes(q)
      ) {
        results.push({
          type: 'course',
          title: `${c.code} - ${language === 'ar' ? c.titleAr : c.title}`,
          subtitle: `${c.instructor} · ${c.creditHours} Credits`,
          tab: 'registration',
          id: c.id,
        });
      }
    });

    // Search materials
    materials.forEach((m) => {
      if (
        m.title.toLowerCase().includes(q) ||
        m.courseCode.toLowerCase().includes(q) ||
        m.topic.toLowerCase().includes(q)
      ) {
        results.push({
          type: 'material',
          title: m.title,
          subtitle: `${m.courseCode} · Week ${m.week} · ${m.fileType.toUpperCase()}`,
          tab: 'elearning',
          id: m.id,
        });
      }
    });

    // Search quizzes
    quizzes.forEach((qz) => {
      if (
        qz.title.toLowerCase().includes(q) ||
        qz.titleAr.includes(q) ||
        qz.courseCode.toLowerCase().includes(q)
      ) {
        results.push({
          type: 'quiz',
          title: language === 'ar' ? qz.titleAr : qz.title,
          subtitle: `${qz.courseCode} · ${qz.totalMarks} Marks · ${qz.durationMinutes} Mins`,
          tab: 'elearning',
          id: qz.id,
        });
      }
    });

    // Search gradebooks
    gradebooks.forEach((gb) => {
      if (
        gb.courseCode.toLowerCase().includes(q) ||
        gb.courseTitle.toLowerCase().includes(q)
      ) {
        results.push({
          type: 'grade',
          title: `${gb.courseCode} Gradebook: ${gb.letterGrade} (${gb.totalMark}/100)`,
          subtitle: `${gb.courseTitle} · ${gb.gradePoints} Points`,
          tab: 'grades',
          id: gb.courseCode,
        });
      }
    });

    // Search announcements
    announcements.forEach((anc) => {
      if (
        anc.title.toLowerCase().includes(q) ||
        anc.titleAr.includes(q) ||
        anc.summary.toLowerCase().includes(q)
      ) {
        results.push({
          type: 'announcement',
          title: language === 'ar' ? anc.titleAr : anc.title,
          subtitle: `${language === 'ar' ? anc.categoryLabelAr : anc.categoryLabel} · ${anc.date}`,
          tab: 'announcements',
          id: anc.id,
        });
      }
    });

    return results;
  }, [query, registeredCourses, materials, quizzes, gradebooks, announcements, language]);

  if (!isSearchOpen) return null;

  const handleResultClick = (tab: string) => {
    setActiveTab(tab);
    setIsSearchOpen(false);
    setQuery('');
  };

  const getIcon = (type: string) => {
    switch (type) {
      case 'course':
        return <BookOpen className="w-4 h-4 text-blue-600" />;
      case 'material':
        return <FileText className="w-4 h-4 text-blue-600" />;
      case 'quiz':
        return <GraduationCap className="w-4 h-4 text-purple-600" />;
      case 'grade':
        return <Award className="w-4 h-4 text-amber-600" />;
      default:
        return <Megaphone className="w-4 h-4 text-rose-600" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#010736]/70 backdrop-blur-xs flex items-start justify-center p-3 pt-12 animate-in fade-in duration-150">
      <div
        className="bg-white dark:bg-[#0D1C42] w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden border border-slate-200 dark:border-[#22396F]/50 flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="p-3.5 border-b border-slate-100 dark:border-[#22396F]/30 flex items-center gap-3">
          <Search className="w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="flex-1 bg-transparent text-sm font-medium text-slate-800 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
            autoFocus
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded-full text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => setIsSearchOpen(false)}
            className="text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 px-2 py-1"
          >
            {t.cancel}
          </button>
        </div>

        {/* Results List */}
        <div className="p-3 overflow-y-auto space-y-2 flex-1">
          {!query.trim() ? (
            <div className="text-center py-8 text-slate-400 text-xs">
              <Search className="w-8 h-8 mx-auto mb-2 opacity-40" />
              <span>{t.searchPlaceholder}</span>
            </div>
          ) : searchResults.length === 0 ? (
            <div className="text-center py-8 text-slate-400 text-xs">
              <p>{t.noResults}</p>
            </div>
          ) : (
            searchResults.map((item, idx) => (
              <button
                key={`${item.id}-${idx}`}
                onClick={() => handleResultClick(item.tab)}
                className="w-full text-start p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/40 hover:bg-blue-50 dark:hover:bg-blue-950/30 border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 transition-all flex items-center justify-between gap-3 group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-2 rounded-xl bg-white dark:bg-slate-800 shadow-xs shrink-0">
                    {getIcon(item.type)}
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate group-hover:text-blue-700 dark:group-hover:text-blue-400">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-600 group-hover:translate-x-0.5 transition-transform shrink-0" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
