import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Calendar,
  Clock,
  MapPin,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  CreditCard,
  QrCode,
  BookOpen,
  Award,
  ChevronRight,
  GraduationCap,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';

export const HomeDashboard: React.FC = () => {
  const {
    student,
    financial,
    registeredCourses,
    alerts,
    setActiveTab,
    setIsAlertModalOpen,
    t,
    language,
  } = useApp();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return t.greetingMorning;
    if (hour < 17) return t.greetingAfternoon;
    return t.greetingEvening;
  };

  const todaysLectures = registeredCourses.slice(0, 2);
  const criticalAlert = alerts.find((a) => a.level === 'critical' || !a.read);

  // Show payment on home page ONLY when there is an active unread notification or debt
  const unreadPaymentNotification = alerts.find(
    (a) =>
      !a.read &&
      (a.title.toLowerCase().includes('payment') ||
        a.title.toLowerCase().includes('tuition') ||
        a.title.toLowerCase().includes('fee') ||
        a.titleAr?.includes('مصروفات') ||
        a.titleAr?.includes('سداد'))
  );
  const hasPaymentAlert = Boolean(unreadPaymentNotification) || financial.studentBalance < 0;

  // Degree hours calculations
  const totalDegreeHours = student.totalDegreeHours || 136;
  const completedHours = student.completedHours || 89;
  const registeredHours = student.registeredHours || 17;
  const remainingHours = Math.max(0, totalDegreeHours - completedHours);
  const degreeProgressPercent = Math.round((completedHours / totalDegreeHours) * 100);

  return (
    <div role="region" aria-label="Student Home Dashboard" className="space-y-4 pb-6 animate-in fade-in duration-200">
      {/* 1. High-End Executive Student Profile Banner in Palette Colors */}
      <div className="relative rounded-3xl overflow-hidden shadow-md border border-[#22396F]/50 bg-gradient-to-br from-[#010736] via-[#0D1C42] to-[#22396F] text-[#FCF1D0] p-5">
        <div className="flex items-start justify-between gap-3 relative z-10">
          <div className="flex items-center gap-3.5">
            <div className="relative">
              <img
                src={student.avatarUrl}
                alt={student.name}
                className="w-14 h-14 rounded-2xl object-cover ring-2 ring-[#FCF1D0]/40 shadow-sm"
              />
              <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-[#FCF1D0] border-2 border-[#010736] rounded-full" aria-hidden="true" />
            </div>

            <div>
              <div className="flex items-center gap-1.5 text-[#FCF1D0] text-xs sm:text-sm font-bold">
                <span>{getGreeting()}</span>
                <span>👋</span>
              </div>
              <h2 className="text-base sm:text-lg font-black tracking-tight text-[#FCF1D0] leading-tight">
                {language === 'ar' ? student.nameAr : student.name}
              </h2>
              <p className="text-xs text-[#FCF1D0] font-mono mt-0.5 font-bold">
                ID: {student.studentId} · {language === 'ar' ? student.currentSemesterAr : student.currentSemester}
              </p>
            </div>
          </div>

          <div className="text-end">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#FCF1D0]/30 text-[#FCF1D0] border border-[#FCF1D0]/60 shadow-xs">
              {language === 'ar' ? student.academicStandingAr : student.academicStanding}
            </span>
          </div>
        </div>

        {/* Advisor & Faculty Details with High Contrast */}
        <div className="mt-4 pt-3 border-t border-white/20 grid grid-cols-2 gap-2 text-xs text-[#FCF1D0] relative z-10">
          <div>
            <span className="text-[#FCF1D0]/90 text-xs font-semibold block">{t.faculty} & {t.department}</span>
            <span className="font-bold truncate block text-sm">
              {language === 'ar' ? student.departmentAr : student.department}
            </span>
          </div>
          <div>
            <span className="text-[#FCF1D0]/90 text-xs font-semibold block">{t.academicAdvisor}</span>
            <span className="font-bold truncate block text-sm">
              {language === 'ar' ? student.academicAdvisor.nameAr : student.academicAdvisor.name}
            </span>
          </div>
        </div>
      </div>

      {/* 2. Urgent Payment Notification (ONLY IF active notification exists) */}
      {hasPaymentAlert && (
        <div
          onClick={() => setActiveTab('financial')}
          className="p-3.5 rounded-2xl bg-[#FCF1D0]/40 dark:bg-[#0D1C42] border-2 border-[#22396F] shadow-sm cursor-pointer hover:border-[#FCF1D0] transition-all flex items-start gap-3 group animate-in slide-in-from-top-1"
        >
          <div className="p-2 rounded-xl bg-[#22396F] text-[#FCF1D0] shrink-0 shadow-xs">
            <CreditCard className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-1">
              <span className="text-xs font-bold uppercase text-[#010736] dark:text-[#FCF1D0] tracking-wider">
                {language === 'ar' ? 'إشعار سداد المصروفات' : 'Tuition Payment Notice'}
              </span>
              <span className="text-xs text-[#22396F] dark:text-[#FCF1D0] font-mono font-bold">
                {language === 'ar' ? 'مطلوب اتخاذ إجراء' : 'Action Required'}
              </span>
            </div>
            <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white truncate mt-0.5">
              {unreadPaymentNotification
                ? (language === 'ar' ? unreadPaymentNotification.titleAr : unreadPaymentNotification.title)
                : (language === 'ar' ? 'سداد القسط الدراسي المستحق' : 'Outstanding Semester Tuition Due')}
            </h4>
            <p className="text-xs text-slate-700 dark:text-slate-200 line-clamp-1 mt-0.5 font-medium">
              {unreadPaymentNotification
                ? (language === 'ar' ? unreadPaymentNotification.messageAr : unreadPaymentNotification.message)
                : (language === 'ar' ? 'اضغط هنا للتوجه إلى بوابة السداد الإلكتروني المباشر' : 'Tap to open the secure tuition payment gateway.')}
            </p>
          </div>
          <ChevronRight className="w-5 h-5 text-[#22396F] dark:text-[#FCF1D0] group-hover:translate-x-0.5 transition-transform shrink-0 self-center" aria-hidden="true" />
        </div>
      )}

      {/* 3. General Critical Alert (Absence Warning / Academic Bulletins) */}
      {criticalAlert && !hasPaymentAlert && (
        <div
          onClick={() => setIsAlertModalOpen(true)}
          className="p-3.5 rounded-2xl bg-white dark:bg-[#0D1C42] border border-rose-200 dark:border-rose-900/50 shadow-xs cursor-pointer hover:border-rose-300 transition-all flex items-start gap-3 group"
        >
          <div className="p-2 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-1">
              <span className="text-[11px] font-bold uppercase text-rose-600 dark:text-rose-400 tracking-wider">
                {t.urgentWarnings}
              </span>
              <span className="text-[10px] text-slate-400 font-mono">
                {criticalAlert.date}
              </span>
            </div>
            <h4 className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate mt-0.5">
              {language === 'ar' ? criticalAlert.titleAr : criticalAlert.title}
            </h4>
            <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
              {language === 'ar' ? criticalAlert.messageAr : criticalAlert.message}
            </p>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-rose-600 group-hover:translate-x-0.5 transition-transform shrink-0 self-center" />
        </div>
      )}

      {/* 4. Highly Organized GPA & Credit Hours Section in Palette */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Award className="w-4 h-4 text-[#22396F] dark:text-[#FCF1D0]" />
            <h3 className="font-extrabold text-sm text-[#010736] dark:text-white">
              {language === 'ar' ? 'المعدل التراكمي والساعات المعتمدة' : 'Academic Performance & Credits'}
            </h3>
          </div>
          <button
            onClick={() => setActiveTab('grades')}
            className="text-xs font-semibold text-[#22396F] hover:underline dark:text-[#FCF1D0] flex items-center gap-0.5"
          >
            <span>{language === 'ar' ? 'تقرير الدرجات' : 'Grades Report'}</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* Dual GPA Metric Cards */}
        <div className="grid grid-cols-2 gap-3">
          {/* Cumulative GPA (CGPA) */}
          <div className="p-4 rounded-3xl bg-white dark:bg-[#0D1C42] border border-slate-300 dark:border-[#22396F]/60 shadow-xs relative overflow-hidden">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                {language === 'ar' ? 'المعدل التراكمي العام' : 'Cumulative GPA'}
              </span>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-[#FCF1D0]/60 dark:bg-[#010736] text-[#010736] dark:text-[#FCF1D0] border border-[#22396F]/40">
                CGPA
              </span>
            </div>
            <div className="flex items-baseline gap-1.5 my-1">
              <span className="text-2xl sm:text-3xl font-black text-[#22396F] dark:text-[#FCF1D0] tracking-tight">
                {student.cgpa.toFixed(2)}
              </span>
              <span className="text-xs text-slate-600 dark:text-slate-300 font-bold">/ 4.00</span>
            </div>
            <div className="flex items-center justify-between text-xs pt-1.5 border-t border-slate-200 dark:border-[#22396F]/40 mt-2">
              <span className="text-emerald-700 dark:text-emerald-300 font-extrabold flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" /> +0.04
              </span>
              <span className="text-slate-700 dark:text-slate-200 font-bold truncate">
                {language === 'ar' ? 'مرتبة الشرف' : 'Honors Standing'}
              </span>
            </div>
          </div>

          {/* Current Semester GPA (SGPA) */}
          <div className="p-4 rounded-3xl bg-white dark:bg-[#0D1C42] border border-slate-300 dark:border-[#22396F]/60 shadow-xs relative overflow-hidden">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
                {language === 'ar' ? 'معدل الفصل الأخير' : 'Latest Term GPA'}
              </span>
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-[#010736] text-slate-800 dark:text-[#FCF1D0] border border-[#22396F]/40">
                SGPA
              </span>
            </div>
            <div className="flex items-baseline gap-1.5 my-1">
              <span className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                {student.sgpa.toFixed(2)}
              </span>
              <span className="text-xs text-slate-600 dark:text-slate-300 font-bold">/ 4.00</span>
            </div>
            <div className="flex items-center justify-between text-xs pt-1.5 border-t border-slate-200 dark:border-[#22396F]/40 mt-2">
              <span className="text-slate-700 dark:text-slate-300 font-bold">
                {language === 'ar' ? 'التقدير المكافئ' : 'Equivalent'}
              </span>
              <span className="font-extrabold text-[#22396F] dark:text-[#FCF1D0]">
                A (Excellent)
              </span>
            </div>
          </div>
        </div>

        {/* Degree Completion & Credit Hours Structure Panel */}
        <div className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-[#0D1C42] border border-slate-300 dark:border-[#22396F]/60 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#22396F] text-[#FCF1D0] flex items-center justify-center border border-[#FCF1D0]/30 shadow-xs" aria-hidden="true">
                <GraduationCap className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                  {language === 'ar' ? 'ساعات الخطة الدراسية والتخرج' : 'Degree Completion Progress'}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 font-semibold">
                  {student.department} · 4-Year B.Sc.
                </p>
              </div>
            </div>
            <span className="text-sm font-mono font-black text-[#22396F] dark:text-[#FCF1D0]">
              {degreeProgressPercent}%
            </span>
          </div>

          {/* Progress Bar with High Contrast */}
          <div
            role="progressbar"
            aria-valuenow={degreeProgressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Degree completion progress"
            className="w-full bg-slate-200 dark:bg-[#010736] h-3 rounded-full overflow-hidden border border-slate-300 dark:border-[#22396F]/40"
          >
            <div
              className="bg-gradient-to-r from-[#22396F] via-[#22396F] to-[#FCF1D0] h-full rounded-full transition-all duration-500"
              style={{ width: `${degreeProgressPercent}%` }}
            />
          </div>

          {/* 3-Column Structured Breakdown with High Contrast */}
          <div className="grid grid-cols-3 gap-2 pt-1 text-center">
            <div className="p-2.5 rounded-2xl bg-slate-50 dark:bg-[#010736] border border-slate-200 dark:border-[#22396F]/40">
              <span className="text-xs text-slate-700 dark:text-slate-300 font-bold block">
                {language === 'ar' ? 'الساعات المنجزة' : 'Completed'}
              </span>
              <span className="text-sm sm:text-base font-black text-slate-900 dark:text-white">
                {completedHours}
              </span>
              <span className="text-xs text-slate-600 dark:text-slate-300 block font-mono font-semibold">
                / {totalDegreeHours} {t.hoursShort}
              </span>
            </div>

            <div className="p-2.5 rounded-2xl bg-[#FCF1D0]/40 dark:bg-[#010736] border border-[#22396F]/40">
              <span className="text-xs text-[#010736] dark:text-[#FCF1D0] block font-extrabold">
                {language === 'ar' ? 'مسجل حالياً' : 'Registered Now'}
              </span>
              <span className="text-sm sm:text-base font-black text-[#22396F] dark:text-[#FCF1D0]">
                {registeredHours}
              </span>
              <span className="text-xs text-[#010736] dark:text-[#FCF1D0] block font-mono font-bold">
                {registeredCourses.length} {language === 'ar' ? 'مقررات' : 'Courses'}
              </span>
            </div>

            <div className="p-2.5 rounded-2xl bg-slate-50 dark:bg-[#010736] border border-slate-200 dark:border-[#22396F]/40">
              <span className="text-xs text-slate-700 dark:text-slate-300 font-bold block">
                {language === 'ar' ? 'المتبقي للتخرج' : 'Remaining'}
              </span>
              <span className="text-sm sm:text-base font-black text-slate-900 dark:text-white">
                {remainingHours}
              </span>
              <span className="text-xs text-slate-600 dark:text-slate-300 block font-mono font-semibold">
                Max {student.permittedHours} hrs
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 5. Today's Plan & Lectures */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-[#22396F] dark:text-[#FCF1D0]" />
            <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
              {t.todaysSchedule}
            </h3>
          </div>
          <button
            onClick={() => setActiveTab('registration')}
            className="text-xs font-semibold text-[#22396F] hover:underline dark:text-[#FCF1D0] flex items-center gap-0.5"
          >
            <span>{t.timetable}</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="space-y-2">
          {todaysLectures.map((course) => (
            <div
              key={course.id}
              className="p-3.5 rounded-2xl bg-white dark:bg-[#0D1C42] border border-slate-200/80 dark:border-[#22396F]/40 shadow-xs flex items-center justify-between gap-3 hover:border-[#22396F] transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-1.5 self-stretch rounded-full bg-[#22396F] dark:bg-[#FCF1D0]" />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#FCF1D0]/40 dark:bg-[#010736] font-mono text-[#010736] dark:text-[#FCF1D0] border border-[#22396F]/30">
                      {course.code}
                    </span>
                    <span className="text-xs font-bold text-slate-900 dark:text-white">
                      {language === 'ar' ? course.titleAr : course.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-[11px] text-slate-500 dark:text-slate-300 mt-1">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-400" />
                      {course.schedule[0].startTime} – {course.schedule[0].endTime}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      {course.schedule[0].room} ({course.schedule[0].building})
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setActiveTab('attendance')}
                className="p-2 rounded-xl bg-slate-50 hover:bg-[#FCF1D0]/40 dark:bg-[#010736] dark:hover:bg-[#22396F] text-slate-600 hover:text-[#010736] dark:text-[#FCF1D0] text-xs font-bold transition-colors shrink-0 flex items-center gap-1 border border-transparent hover:border-[#22396F]/30"
                title="Scan QR Attendance"
              >
                <QrCode className="w-4 h-4 text-[#22396F] dark:text-[#FCF1D0]" />
                <span className="hidden sm:inline">{t.attendance}</span>
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 6. Quick Action Services Grid (The 4 Core Pillars) */}
      <div className="space-y-2.5">
        <h3 className="font-bold text-sm text-slate-900 dark:text-slate-100">
          {t.quickActions}
        </h3>
        <div className="grid grid-cols-4 gap-2">
          <button
            onClick={() => setActiveTab('registration')}
            className="p-3 rounded-2xl bg-white dark:bg-[#0D1C42] border border-slate-200/80 dark:border-[#22396F]/40 hover:border-[#22396F] flex flex-col items-center text-center transition-all group shadow-xs active:scale-95"
          >
            <div className="p-2 rounded-xl bg-[#FCF1D0]/40 dark:bg-[#010736] text-[#22396F] dark:text-[#FCF1D0] mb-1 group-hover:scale-110 transition-transform border border-[#22396F]/20">
              <BookOpen className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 truncate max-w-full">
              {t.registration}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('elearning')}
            className="p-3 rounded-2xl bg-white dark:bg-[#0D1C42] border border-slate-200/80 dark:border-[#22396F]/40 hover:border-[#22396F] flex flex-col items-center text-center transition-all group shadow-xs active:scale-95"
          >
            <div className="p-2 rounded-xl bg-[#FCF1D0]/40 dark:bg-[#010736] text-[#22396F] dark:text-[#FCF1D0] mb-1 group-hover:scale-110 transition-transform border border-[#22396F]/20">
              <GraduationCap className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 truncate max-w-full">
              {t.quizzes}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('attendance')}
            className="p-3 rounded-2xl bg-white dark:bg-[#0D1C42] border border-slate-200/80 dark:border-[#22396F]/40 hover:border-[#22396F] flex flex-col items-center text-center transition-all group shadow-xs active:scale-95"
          >
            <div className="p-2 rounded-xl bg-[#FCF1D0]/40 dark:bg-[#010736] text-[#22396F] dark:text-[#FCF1D0] mb-1 group-hover:scale-110 transition-transform border border-[#22396F]/20">
              <QrCode className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 truncate max-w-full">
              {t.scanQrCode}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('grades')}
            className="p-3 rounded-2xl bg-white dark:bg-[#0D1C42] border border-slate-200/80 dark:border-[#22396F]/40 hover:border-[#22396F] flex flex-col items-center text-center transition-all group shadow-xs active:scale-95"
          >
            <div className="p-2 rounded-xl bg-[#FCF1D0]/40 dark:bg-[#010736] text-[#22396F] dark:text-[#FCF1D0] mb-1 group-hover:scale-110 transition-transform border border-[#22396F]/20">
              <Award className="w-5 h-5" />
            </div>
            <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 truncate max-w-full">
              {t.grades}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
