import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  History,
  TrendingUp,
  Award,
  Layers,
  Calculator,
  CheckCircle2,
  Lock,
  Clock,
  Sparkles,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

export const StudyHistoryView: React.FC = () => {
  const {
    semesterHistories,
    programCurriculum,
    student,
    registeredCourses,
    t,
    language,
  } = useApp();

  const [activeSubView, setActiveSubView] = useState<'chart' | 'timeline' | 'gpa_progress' | 'simulator'>('chart');
  const [selectedSemesterId, setSelectedSemesterId] = useState<string | null>(null);

  // --- GPA SIMULATOR STATE ---
  const [simulatedGrades, setSimulatedGrades] = useState<Record<string, number>>({
    CS301: 4.0, // A
    SE302: 4.0, // A
    CS305: 3.3, // B+
    SE308: 3.7, // A-
    NW304: 3.7, // A-
    HU201: 4.0, // A
  });

  // Calculate projected CGPA:
  // previous completed: 78 hours with 3.82 CGPA = 78 * 3.82 = 297.96 quality points
  const prevPoints = 78 * student.cgpa;
  const currentSimCredits = registeredCourses.reduce((sum, c) => sum + c.creditHours, 0);
  const currentSimPoints = registeredCourses.reduce((sum, c) => {
    const pts = simulatedGrades[c.code] || 4.0;
    return sum + c.creditHours * pts;
  }, 0);
  const projectedCGPA = (prevPoints + currentSimPoints) / (78 + currentSimCredits);
  const projectedSGPA = currentSimPoints / currentSimCredits;

  return (
    <div className="space-y-4 pb-8 animate-in fade-in duration-200">
      {/* Top Banner */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <History className="w-5 h-5 text-indigo-600" />
            {t.history}
          </h2>
          <p className="text-xs text-slate-500">
            {language === 'ar' ? 'السجل الأكاديمي الشامل ومخطط درجات التخرج' : 'Academic journey, degree roadmap & GPA trajectory'}
          </p>
        </div>
      </div>

      {/* Sub Tabs */}
      <div role="tablist" aria-label="Study history views" className="flex p-1 bg-slate-100 dark:bg-slate-800/80 rounded-2xl overflow-x-auto scrollbar-none border border-slate-200/80 dark:border-slate-700/80">
        <button
          role="tab"
          aria-selected={activeSubView === 'chart'}
          onClick={() => setActiveSubView('chart')}
          className={`px-3 py-2 text-xs font-bold rounded-xl whitespace-nowrap transition-all ${
            activeSubView === 'chart'
              ? 'bg-[#010736] text-[#FCF1D0] shadow-xs'
              : 'text-slate-700 dark:text-slate-300'
          }`}
        >
          {t.programChart}
        </button>
        <button
          role="tab"
          aria-selected={activeSubView === 'timeline'}
          onClick={() => setActiveSubView('timeline')}
          className={`px-3 py-2 text-xs font-bold rounded-xl whitespace-nowrap transition-all ${
            activeSubView === 'timeline'
              ? 'bg-[#010736] text-[#FCF1D0] shadow-xs'
              : 'text-slate-700 dark:text-slate-300'
          }`}
        >
          {t.coursesTimeline}
        </button>
        <button
          role="tab"
          aria-selected={activeSubView === 'gpa_progress'}
          onClick={() => setActiveSubView('gpa_progress')}
          className={`px-3 py-2 text-xs font-bold rounded-xl whitespace-nowrap transition-all ${
            activeSubView === 'gpa_progress'
              ? 'bg-[#010736] text-[#FCF1D0] shadow-xs'
              : 'text-slate-700 dark:text-slate-300'
          }`}
        >
          {t.gpaProgress}
        </button>
        <button
          role="tab"
          aria-selected={activeSubView === 'simulator'}
          onClick={() => setActiveSubView('simulator')}
          className={`px-3 py-2 text-xs font-bold rounded-xl whitespace-nowrap transition-all ${
            activeSubView === 'simulator'
              ? 'bg-[#010736] text-[#FCF1D0] shadow-xs'
              : 'text-slate-700 dark:text-slate-300'
          }`}
        >
          {t.gpaSimulator}
        </button>
      </div>

      {/* Graduation Degree Progress Summary in Palette */}
      <div className="p-4 rounded-3xl bg-gradient-to-br from-[#010736] via-[#0D1C42] to-[#22396F] text-[#FCF1D0] shadow-md space-y-3 border border-[#22396F]/50">
        <div className="flex items-center justify-between text-xs font-bold">
          <span className="text-[#FCF1D0] uppercase tracking-widest text-xs">
            {language === 'ar' ? 'نسبة إنجاز خطة البكالوريوس' : 'B.Sc. Degree Completion'}
          </span>
          <span className="font-mono font-bold text-white text-sm">
            {Math.round(((student.completedHours + student.registeredHours) / student.totalDegreeHours) * 100)}%
          </span>
        </div>

        {/* Triple-state progress bar with palette */}
        <div
          role="progressbar"
          aria-label="Degree Completion"
          aria-valuenow={Math.round(((student.completedHours + student.registeredHours) / student.totalDegreeHours) * 100)}
          aria-valuemin={0}
          aria-valuemax={100}
          className="w-full bg-[#010736]/70 rounded-full h-3.5 overflow-hidden flex border border-[#22396F]/30"
        >
          {/* Completed */}
          <div
            className="bg-[#22396F] h-full"
            style={{ width: `${(student.completedHours / student.totalDegreeHours) * 100}%` }}
            title="Completed Hours"
          />
          {/* In progress */}
          <div
            className="bg-[#FCF1D0] h-full"
            style={{ width: `${(student.registeredHours / student.totalDegreeHours) * 100}%` }}
            title="In Progress Hours"
          />
        </div>

        <div className="grid grid-cols-3 gap-2 text-center text-xs pt-1 border-t border-white/10 font-semibold">
          <div>
            <span className="text-xs text-[#FCF1D0]/80 block">{t.completedHours}</span>
            <span className="font-extrabold text-white">{student.completedHours} {t.hoursShort}</span>
          </div>
          <div>
            <span className="text-xs text-[#FCF1D0]/80 block">{t.inProgress}</span>
            <span className="font-extrabold text-[#FCF1D0]">{student.registeredHours} {t.hoursShort}</span>
          </div>
          <div>
            <span className="text-xs text-[#FCF1D0]/70 block">{t.remainingHours}</span>
            <span className="font-extrabold text-white">
              {student.totalDegreeHours - student.completedHours - student.registeredHours} {t.hoursShort}
            </span>
          </div>
        </div>
      </div>

      {/* ======================================================= */}
      {/* SUBVIEW 1: PROGRAM CHART */}
      {/* ======================================================= */}
      {activeSubView === 'chart' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs px-1 text-slate-500">
            <span>{language === 'ar' ? 'توزيع متطلبات البرنامج الدراسي' : 'Degree Curriculum Roadmap by Semester'}</span>
            <span className="font-mono text-indigo-600 font-bold">136 Total Credits</span>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {[1, 2, 3, 4, 5, 6, 7].map((sem) => {
              const semCourses = programCurriculum.filter((c) => c.semester === sem);
              if (semCourses.length === 0) return null;

              return (
                <div
                  key={sem}
                  className="p-4 rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-800 shadow-xs space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-slate-900 dark:text-white">
                      Semester {sem} {sem === 5 ? `(${t.inProgress})` : ''}
                    </span>
                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                      {semCourses.reduce((sum, c) => sum + c.creditHours, 0)} {t.hoursShort}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {semCourses.map((c) => {
                      const isCompleted = c.status === 'completed';
                      const isInProgress = c.status === 'in_progress';
                      const isLocked = c.status === 'locked';

                      return (
                        <div
                          key={c.code}
                          className={`p-2.5 rounded-2xl border text-xs flex items-center justify-between gap-2 ${
                            isCompleted
                              ? 'bg-blue-50/60 dark:bg-blue-950/20 border-blue-200 dark:border-blue-900/50 text-blue-950 dark:text-blue-200'
                              : isInProgress
                              ? 'bg-indigo-50/60 dark:bg-indigo-950/20 border-indigo-200 dark:border-indigo-900/50 text-indigo-950 dark:text-indigo-200'
                              : isLocked
                              ? 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-slate-400'
                              : 'bg-white dark:bg-slate-800 border-slate-200 text-slate-700'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="font-mono font-bold text-xs">
                                {c.code}
                              </span>
                              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                                {c.creditHours}h
                              </span>
                            </div>
                            <span className="font-semibold text-xs block truncate mt-0.5">
                              {c.title}
                            </span>
                          </div>

                          <div className="shrink-0 text-end">
                            {isCompleted && (
                              <span className="font-black text-xs text-blue-600 dark:text-blue-400">
                                {c.grade}
                              </span>
                            )}
                            {isInProgress && (
                              <span className="text-xs font-bold text-indigo-700 dark:text-indigo-300 bg-indigo-100 dark:bg-indigo-950/60 px-2 py-0.5 rounded-full border border-indigo-200 dark:border-indigo-800">
                                ACTIVE
                              </span>
                            )}
                            {isLocked && (
                              <Lock className="w-3.5 h-3.5 text-slate-400" />
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ======================================================= */}
      {/* SUBVIEW 2: COURSES TIMELINE */}
      {/* ======================================================= */}
      {activeSubView === 'timeline' && (
        <div className="space-y-3">
          {semesterHistories.map((sem) => {
            const isExpanded = selectedSemesterId === sem.semesterId;

            return (
              <div
                key={sem.semesterId}
                className="rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden"
              >
                <div
                  onClick={() => setSelectedSemesterId(isExpanded ? null : sem.semesterId)}
                  className="p-4 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center justify-between gap-3"
                >
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {language === 'ar' ? sem.semesterNameAr : sem.semesterName}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                      {sem.courses.length} courses · {sem.earnedHours} {t.hoursShort} earned · {sem.standing}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-end">
                      <span className="text-xs font-bold text-blue-700 dark:text-blue-400 block">
                        SGPA: {sem.sgpa.toFixed(2)}
                      </span>
                      <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                        CGPA: {sem.cgpa.toFixed(2)}
                      </span>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-slate-500" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-500" />
                    )}
                  </div>
                </div>

                {isExpanded && (
                  <div className="px-4 pb-4 pt-1 space-y-2 border-t border-slate-100 dark:border-slate-800 animate-in fade-in">
                    {sem.courses.map((c) => (
                      <div
                        key={c.code}
                        className="p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs"
                      >
                        <div>
                          <div className="flex items-center gap-1.5 font-bold text-slate-800 dark:text-slate-200">
                            <span className="font-mono text-indigo-700 dark:text-indigo-400">{c.code}</span>
                            <span>{c.title}</span>
                          </div>
                          <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                            {c.creditHours} Credits · {c.points} Points
                          </span>
                        </div>
                        <span className="text-xs font-black px-2 py-0.5 rounded bg-white dark:bg-slate-700 shadow-xs text-blue-700 dark:text-blue-300">
                          {c.grade}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ======================================================= */}
      {/* SUBVIEW 3: GPA PROGRESSION LINE CHART */}
      {/* ======================================================= */}
      {activeSubView === 'gpa_progress' && (
        <div className="p-5 rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-indigo-600" />
              {t.gpaProgress} (SGPA vs CGPA)
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">
              Visual progression across all completed university semesters
            </p>
          </div>

          {/* SVG Line Chart */}
          <div className="relative h-48 w-full border-b border-l border-slate-200 dark:border-slate-700 pt-4 pb-2 px-2 flex items-end justify-between">
            {/* Guide lines */}
            <div className="absolute inset-0 pointer-events-none flex flex-col justify-between opacity-15">
              <div className="border-b border-dashed border-slate-500" />
              <div className="border-b border-dashed border-slate-500" />
              <div className="border-b border-dashed border-slate-500" />
              <div className="border-b border-dashed border-slate-500" />
            </div>

            {/* Semester Bar Columns */}
            {semesterHistories.map((sem, idx) => {
              // Scale GPA (3.0 to 4.0) into percentage height (30% to 100%)
              const heightPercent = Math.max(30, ((sem.sgpa - 3.0) / 1.0) * 100);

              return (
                <div key={sem.semesterId} className="flex flex-col items-center flex-1 z-10">
                  <span className="text-xs font-bold text-blue-700 dark:text-blue-300 mb-1">
                    {sem.sgpa.toFixed(2)}
                  </span>
                  <div
                    className="w-7 rounded-t-xl bg-gradient-to-t from-[#010736] via-[#22396F] to-[#FCF1D0] shadow-sm transition-all hover:brightness-110"
                    style={{ height: `${heightPercent}%` }}
                  />
                  <span className="text-xs text-slate-600 dark:text-slate-400 mt-2 font-mono font-semibold whitespace-nowrap">
                    Sem {idx + 1}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-around text-xs pt-2 text-slate-700 dark:text-slate-300 font-semibold">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-blue-600" />
              <span>SGPA (Semester GPA)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-full bg-indigo-500" />
              <span>Current CGPA: <strong>3.82</strong></span>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================= */}
      {/* SUBVIEW 4: GPA PROJECTION SIMULATOR */}
      {/* ======================================================= */}
      {activeSubView === 'simulator' && (
        <div className="p-5 rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
          <div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <Calculator className="w-4 h-4 text-purple-600" />
              {t.gpaSimulator}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">
              Hypothetically test your target grades for this semester to forecast resulting CGPA
            </p>
          </div>

          {/* Forecast Output Banner */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-950/40 dark:to-indigo-950/40 border border-purple-200 dark:border-purple-800 grid grid-cols-2 gap-3 text-center">
            <div>
              <span className="text-xs font-bold text-purple-800 dark:text-purple-300 uppercase block">
                Projected SGPA
              </span>
              <span className="text-xl font-black text-purple-800 dark:text-purple-200 font-mono">
                {projectedSGPA.toFixed(2)}
              </span>
            </div>
            <div>
              <span className="text-xs font-bold text-indigo-800 dark:text-indigo-300 uppercase block">
                Projected New CGPA
              </span>
              <span className="text-xl font-black text-indigo-800 dark:text-indigo-200 font-mono">
                {projectedCGPA.toFixed(2)}
              </span>
            </div>
          </div>

          {/* Select expected grade for each registered course */}
          <div className="space-y-2">
            {registeredCourses.map((c) => (
              <div
                key={c.code}
                className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs"
              >
                <div>
                  <span className="font-bold text-slate-800 dark:text-slate-200 block text-xs">
                    {c.code} - {c.title}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                    {c.creditHours} Credit Hours
                  </span>
                </div>

                <select
                  aria-label={`Projected grade for ${c.code}`}
                  value={simulatedGrades[c.code] ?? 4.0}
                  onChange={(e) =>
                    setSimulatedGrades({
                      ...simulatedGrades,
                      [c.code]: parseFloat(e.target.value),
                    })
                  }
                  className="bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-xl px-2.5 py-1 text-xs font-bold font-mono outline-none text-slate-900 dark:text-white"
                >
                  <option value={4.0}>A+ (4.0)</option>
                  <option value={3.7}>A (3.7)</option>
                  <option value={3.3}>B+ (3.3)</option>
                  <option value={3.0}>B (3.0)</option>
                  <option value={2.7}>C+ (2.7)</option>
                  <option value={2.3}>C (2.3)</option>
                </select>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
