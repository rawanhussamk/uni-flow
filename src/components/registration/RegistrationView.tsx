import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Course } from '../../types';
import {
  BookOpen,
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Plus,
  Trash2,
  Download,
  WifiOff,
  Search,
  Filter,
  Users,
  Check,
  Printer,
  ChevronDown,
  Info,
} from 'lucide-react';

export const RegistrationView: React.FC = () => {
  const {
    catalogCourses,
    registeredCourses,
    registerCourse,
    dropCourse,
    student,
    showToast,
    t,
    language,
  } = useApp();

  const [activeSubTab, setActiveSubTab] = useState<'registered' | 'catalog' | 'timetable'>('registered');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDept, setSelectedDept] = useState('all');
  const [feedbackNotice, setFeedbackNotice] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [timetableDay, setTimetableDay] = useState<string>('Sunday');
  const [showExportModal, setShowExportModal] = useState(false);

  const totalRegisteredCredits = registeredCourses.reduce((sum, c) => sum + c.creditHours, 0);

  const handleRegister = (course: Course) => {
    const res = registerCourse(course);
    setFeedbackNotice({
      type: res.success ? 'success' : 'error',
      message: res.message,
    });
    showToast(res.message, res.success ? 'success' : 'error');
    setTimeout(() => setFeedbackNotice(null), 4000);
  };

  const handleDrop = (courseId: string) => {
    const res = dropCourse(courseId);
    setFeedbackNotice({
      type: res.success ? 'success' : 'error',
      message: res.message,
    });
    showToast(res.message, res.success ? 'success' : 'warning');
    setTimeout(() => setFeedbackNotice(null), 4000);
  };

  const filteredCatalog = catalogCourses.filter((course) => {
    const matchesSearch =
      course.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.titleAr.includes(searchTerm);
    const matchesDept = selectedDept === 'all' || course.department === selectedDept;
    return matchesSearch && matchesDept;
  });

  const weekDays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'];

  // Flattened schedule items for timetable view
  const scheduleItems = registeredCourses.flatMap((course) =>
    course.schedule.map((s) => ({
      ...s,
      courseCode: course.code,
      courseTitle: language === 'ar' ? course.titleAr : course.title,
      color: course.color,
      instructor: language === 'ar' ? course.instructorAr : course.instructor,
    }))
  );

  const daySchedule = scheduleItems
    .filter((item) => item.day === timetableDay)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  return (
    <div className="space-y-4 pb-8 animate-in fade-in duration-200">
      {/* Top Credit Hours Counter & Registration Banner in Palette */}
      <div className="p-4 rounded-3xl bg-gradient-to-br from-[#010736] via-[#0D1C42] to-[#22396F] text-[#FCF1D0] shadow-md relative overflow-hidden border border-[#22396F]/50">
        <div className="flex items-center justify-between mb-3 relative z-10">
          <div>
            <h2 className="text-base font-bold tracking-tight text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#FCF1D0]" />
              {t.registration}
            </h2>
            <p className="text-xs text-[#FCF1D0]/70 mt-0.5">
              {language === 'ar' ? student.currentSemesterAr : student.currentSemester} · Credit Hour System
            </p>
          </div>
          <div className="text-end">
            <span className="text-xl font-extrabold text-[#FCF1D0]">
              {totalRegisteredCredits}
            </span>
            <span className="text-xs text-[#FCF1D0]/70 font-mono"> / {student.permittedHours} {t.hoursShort}</span>
          </div>
        </div>

        {/* Credit Limit Progress Bar */}
        <div
          role="progressbar"
          aria-label={t.permittedHours}
          aria-valuenow={totalRegisteredCredits}
          aria-valuemin={0}
          aria-valuemax={student.permittedHours}
          className="w-full bg-[#010736]/70 rounded-full h-3 overflow-hidden border border-[#22396F]/30"
        >
          <div
            className={`h-full transition-all duration-500 rounded-full ${
              totalRegisteredCredits > student.permittedHours
                ? 'bg-rose-500'
                : totalRegisteredCredits === student.permittedHours
                ? 'bg-amber-400'
                : 'bg-[#FCF1D0]'
            }`}
            style={{ width: `${Math.min(100, (totalRegisteredCredits / student.permittedHours) * 100)}%` }}
          />
        </div>

        <div className="flex items-center justify-between text-xs font-semibold text-[#FCF1D0]/90 mt-2">
          <span>Min: 12 {t.hoursShort}</span>
          <span className="font-bold text-white">
            {student.permittedHours - totalRegisteredCredits} {t.remainingHours} {language === 'ar' ? 'متاحة للتسجيل' : 'available'}
          </span>
          <span>Max: {student.permittedHours} {t.hoursShort}</span>
        </div>
      </div>

      {/* Sub Tabs: Registered Courses, Course Catalog, Timetable */}
      <div role="tablist" aria-label="Registration sections" className="flex p-1 bg-slate-100 dark:bg-slate-800/80 rounded-2xl border border-slate-200/80 dark:border-slate-700/80">
        <button
          role="tab"
          aria-selected={activeSubTab === 'registered'}
          onClick={() => setActiveSubTab('registered')}
          className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
            activeSubTab === 'registered'
              ? 'bg-[#010736] text-[#FCF1D0] shadow-xs'
              : 'text-slate-700 dark:text-slate-300 hover:text-slate-900'
          }`}
        >
          {t.myRegisteredCourses} ({registeredCourses.length})
        </button>
        <button
          role="tab"
          aria-selected={activeSubTab === 'catalog'}
          onClick={() => setActiveSubTab('catalog')}
          className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
            activeSubTab === 'catalog'
              ? 'bg-[#010736] text-[#FCF1D0] shadow-xs'
              : 'text-slate-700 dark:text-slate-300 hover:text-slate-900'
          }`}
        >
          {t.catalog}
        </button>
        <button
          role="tab"
          aria-selected={activeSubTab === 'timetable'}
          onClick={() => setActiveSubTab('timetable')}
          className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all ${
            activeSubTab === 'timetable'
              ? 'bg-[#010736] text-[#FCF1D0] shadow-xs'
              : 'text-slate-700 dark:text-slate-300 hover:text-slate-900'
          }`}
        >
          {t.timetable}
        </button>
      </div>

      {/* Feedback Banner (e.g. Added course / Dropped / Conflict warning) */}
      {feedbackNotice && (
        <div
          role="alert"
          aria-live="polite"
          className={`p-3.5 rounded-2xl text-xs font-semibold flex items-center gap-2.5 animate-in slide-in-from-top-2 duration-150 ${
            feedbackNotice.type === 'success'
              ? 'bg-blue-50 dark:bg-blue-950/50 border border-blue-200 text-blue-800 dark:text-blue-300'
              : 'bg-rose-50 dark:bg-rose-950/50 border border-rose-300 text-rose-800 dark:text-rose-300'
          }`}
        >
          {feedbackNotice.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 shrink-0 text-blue-600" />
          ) : (
            <AlertCircle className="w-5 h-5 shrink-0 text-rose-600" />
          )}
          <span>{feedbackNotice.message}</span>
        </div>
      )}

      {/* TAB 1: REGISTERED COURSES */}
      {activeSubTab === 'registered' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs font-medium px-1 text-slate-600 dark:text-slate-400">
            <span>{registeredCourses.length} {language === 'ar' ? 'مقررات معتمدة هذا الفصل' : 'Enrolled courses'}</span>
            <span className="font-bold text-blue-700 dark:text-blue-300">{totalRegisteredCredits} {t.hoursShort}</span>
          </div>

          {registeredCourses.map((course) => (
            <div
              key={course.id}
              className="p-4 rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2.5">
                  <div
                    className="w-2.5 h-10 rounded-full mt-0.5 shrink-0"
                    style={{ backgroundColor: course.color }}
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200">
                        {course.code}
                      </span>
                      <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                        {course.creditHours} {t.hoursShort}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                      {language === 'ar' ? course.titleAr : course.title}
                    </h3>
                    <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                      {language === 'ar' ? course.instructorAr : course.instructor}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => handleDrop(course.id)}
                  className="p-2 rounded-xl text-slate-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors"
                  title={t.dropCourse}
                  aria-label={`${t.dropCourse} ${course.code}`}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Schedules */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-2 border-t border-slate-100 dark:border-slate-800">
                {course.schedule.map((sch, i) => (
                  <div
                    key={i}
                    className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 flex items-center justify-between"
                  >
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      {sch.type === 'Lecture' ? t.lecture : sch.type === 'Section' ? t.section : t.lab} ({sch.day})
                    </span>
                    <span className="text-slate-600 dark:text-slate-300 font-mono text-xs font-semibold">
                      {sch.startTime} - {sch.endTime} · {sch.room}
                    </span>
                  </div>
                ))}
              </div>

              {/* Attendance Mini Indicator */}
              <div className="flex items-center justify-between text-xs pt-1 text-slate-600 dark:text-slate-400 font-medium">
                <span>
                  {t.attendance}: <strong>{course.attendance.lecturesAttended}/{course.attendance.lecturesTotal} {t.lecture}s</strong>
                </span>
                <span
                  className={`font-bold ${
                    course.attendance.lecturesAbsent >= 3
                      ? 'text-rose-600'
                      : course.attendance.lecturesAbsent > 0
                      ? 'text-amber-600'
                      : 'text-blue-600 dark:text-blue-400'
                  }`}
                >
                  {course.attendance.lecturesAbsent} of {course.attendance.absenceLimit} {t.recordedAbsences}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: COURSE CATALOG */}
      {activeSubTab === 'catalog' && (
        <div className="space-y-3">
          {/* Search & Filter */}
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search course code, title, or topic..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
          </div>

          <div className="space-y-3">
            {filteredCatalog.map((course) => {
              const isRegistered = registeredCourses.some((c) => c.id === course.id);

              return (
                <div
                  key={course.id}
                  className="p-4 rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300">
                          {course.code}
                        </span>
                        <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                          {course.creditHours} {t.hoursShort}
                        </span>
                        <span className="text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                          {course.type === 'compulsory' ? t.academicStanding : course.type}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-1">
                        {language === 'ar' ? course.titleAr : course.title}
                      </h3>
                      <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                        {language === 'ar' ? course.instructorAr : course.instructor} · {course.department}
                      </p>
                    </div>

                    {isRegistered ? (
                      <span className="text-xs font-bold text-blue-600 flex items-center gap-1 bg-blue-50 dark:bg-blue-950/60 px-2.5 py-1.5 rounded-xl">
                        <Check className="w-3.5 h-3.5" />
                        {language === 'ar' ? 'مسجل' : 'Enrolled'}
                      </span>
                    ) : (
                      <button
                        onClick={() => handleRegister(course)}
                        aria-label={`${t.addCourse} ${course.code}`}
                        className="py-1.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-1 shadow-xs transition-all active:scale-95"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>{t.addCourse}</span>
                      </button>
                    )}
                  </div>

                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                    {course.description}
                  </p>

                  <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 font-medium pt-2 border-t border-slate-100 dark:border-slate-800">
                    <span className="flex items-center gap-1">
                      <Users className="w-4 h-4 text-slate-500" />
                      {course.availableSeats} / {course.totalSeats} {t.seatsAvailable}
                    </span>
                    <span className="truncate max-w-[200px]">
                      {t.prerequisites}: {course.prerequisites.length > 0 ? course.prerequisites.join(', ') : t.none}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: TIMETABLE & SCHEDULE (OFFLINE ACCESS) */}
      {activeSubTab === 'timetable' && (
        <div className="space-y-4">
          {/* Offline Cache Notice Header */}
          <div className="p-3.5 rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 text-blue-800 dark:text-blue-300 font-medium">
              <CheckCircle2 className="w-4 h-4 text-blue-600" />
              <span>{t.offlineCached}</span>
              <span className="text-blue-700 dark:text-blue-300 text-xs font-semibold">· {t.lastSynced}</span>
            </div>
            <button
              onClick={() => setShowExportModal(true)}
              className="py-1 px-2.5 rounded-lg bg-blue-600 text-white font-bold text-xs flex items-center gap-1 hover:bg-blue-700 transition-colors shadow-xs"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'تصدير' : 'Export'}</span>
            </button>
          </div>

          {/* Weekday Switcher */}
          <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none" role="tablist" aria-label="Days of week">
            {weekDays.map((day) => (
              <button
                key={day}
                role="tab"
                aria-selected={timetableDay === day}
                onClick={() => setTimetableDay(day)}
                className={`py-1.5 px-3 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  timetableDay === day
                    ? 'bg-[#010736] text-[#FCF1D0] shadow-xs'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                }`}
              >
                {day}
              </button>
            ))}
          </div>

          {/* Day Schedule List */}
          <div className="space-y-2.5">
            {daySchedule.length === 0 ? (
              <div className="p-8 text-center bg-white dark:bg-slate-800/60 rounded-3xl border border-slate-200 dark:border-slate-800 text-slate-500 text-xs font-medium">
                <Calendar className="w-8 h-8 mx-auto mb-2 opacity-50 text-slate-400" />
                <p>{t.noLecturesToday} ({timetableDay})</p>
              </div>
            ) : (
              daySchedule.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-800 shadow-xs flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-1.5 self-stretch rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-slate-800 dark:text-slate-200">
                          {item.courseCode}
                        </span>
                        <span className="text-xs font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                          {item.type}
                        </span>
                      </div>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white mt-0.5">
                        {item.courseTitle}
                      </h4>
                      <div className="flex items-center gap-3 text-xs text-slate-600 dark:text-slate-400 font-medium mt-1">
                        <span className="flex items-center gap-1 font-mono">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          {item.startTime} – {item.endTime}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-slate-400" />
                          {item.room} ({item.building})
                        </span>
                      </div>
                    </div>
                  </div>

                  <span className="text-xs text-slate-600 dark:text-slate-300 font-semibold text-end">
                    {item.instructor}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Export / Print Timetable Modal */}
      {showExportModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="export-timetable-title"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 max-w-sm w-full shadow-2xl border border-slate-200 dark:border-slate-800">
            <h3 id="export-timetable-title" className="font-bold text-sm text-slate-900 dark:text-white mb-2">
              {language === 'ar' ? 'تصدير الجدول الدراسي للأوفلاين' : 'Export & Save Timetable Offline'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">
              {language === 'ar'
                ? 'تم حفظ النسخة المشفرة للجدول محلياً على ذاكرة الجهاز. يمكنك فتحها حتى في وضع الطيران بدون اتصال بالإنترنت.'
                : 'A cached offline bundle has been generated and synchronized with your device storage. Ready for offline view.'}
            </p>
            <div className="space-y-2">
              <button
                onClick={() => {
                  setShowExportModal(false);
                }}
                className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>{language === 'ar' ? 'تنزيل كملف PDF' : 'Download Timetable PDF'}</span>
              </button>
              <button
                onClick={() => setShowExportModal(false)}
                className="w-full py-2 text-xs font-semibold text-slate-400 hover:text-slate-600"
              >
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
