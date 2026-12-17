import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Award,
  TrendingUp,
  AlertCircle,
  HelpCircle,
  CheckCircle2,
  Lock,
  ChevronDown,
  Sparkles,
  FileText,
  Printer,
  Download,
  Share2,
  ShieldCheck,
  X,
  BookOpen,
} from 'lucide-react';

export const GradesView: React.FC = () => {
  const {
    gradebooks,
    requestGradeReview,
    student,
    showToast,
    t,
    language,
  } = useApp();

  const [activeCourseCode, setActiveCourseCode] = useState(gradebooks[0]?.courseCode || 'CS301');
  const [reviewNotice, setReviewNotice] = useState<string | null>(null);
  const [isAppealOpen, setIsAppealOpen] = useState(false);
  const [appealReason, setAppealReason] = useState('');
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  const currentGb = gradebooks.find((g) => g.courseCode === activeCourseCode) || gradebooks[0];

  const handleSendAppeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!appealReason.trim()) {
      showToast(
        language === 'ar' ? 'يرجى كتابة سبب طلب المراجعة بالتفصيل' : 'Please specify a reason for review',
        'warning'
      );
      return;
    }
    requestGradeReview(currentGb.courseCode, appealReason);
    showToast(
      language === 'ar'
        ? 'تم إرسال طلب مراجعة الدرجات إلى رئيس القسم والمرشد الأكاديمي'
        : 'Grade review inquiry submitted to Department Chair & Advisor',
      'success'
    );
    setIsAppealOpen(false);
    setAppealReason('');
  };

  // Helper to calculate total for a category
  const calculateCategoryTotal = (gb: typeof currentGb, cat: string) => {
    const item = gb.items.find((i) => i.category === cat);
    return item ? item.earnedMark : 0;
  };

  const midtermScore = calculateCategoryTotal(currentGb, 'midterm');
  const asgScore = calculateCategoryTotal(currentGb, 'assignment');
  const quizScore = calculateCategoryTotal(currentGb, 'quiz');
  const cwScore = calculateCategoryTotal(currentGb, 'classwork');
  const pracScore = calculateCategoryTotal(currentGb, 'practical');
  const classWorkTotal = asgScore + quizScore + cwScore + pracScore;
  const finalScore = calculateCategoryTotal(currentGb, 'final');

  return (
    <div className="space-y-4 pb-8 animate-in fade-in duration-200">
      {/* 1. Official Academic Standing Header in Palette */}
      <div className="p-4 sm:p-5 rounded-3xl bg-gradient-to-br from-[#010736] via-[#0D1C42] to-[#22396F] text-[#FCF1D0] shadow-md space-y-3 border border-[#22396F]/50">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-[#FCF1D0] text-xs font-bold">
              <ShieldCheck className="w-4 h-4 text-[#FCF1D0]" aria-hidden="true" />
              <span>{language === 'ar' ? 'السجل الأكاديمي الرسمي المعتمد' : 'Verified Academic Transcript'}</span>
            </div>
            <h2 className="text-base sm:text-lg font-black tracking-tight text-white flex items-center gap-2 mt-0.5">
              <Award className="w-5 h-5 text-[#FCF1D0]" aria-hidden="true" />
              <span>{t.finalGrades} & {t.grades}</span>
            </h2>
            <p className="text-xs text-[#FCF1D0] font-mono font-semibold">
              {language === 'ar' ? student.currentSemesterAr : student.currentSemester} · Fall 2026/2027
            </p>
          </div>
          <div className="text-end">
            <span className="text-xs text-[#FCF1D0] uppercase font-extrabold tracking-wider block">
              {t.cgpa}
            </span>
            <span className="text-2xl sm:text-3xl font-black text-[#FCF1D0]">
              {student.cgpa.toFixed(2)}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/20 text-xs">
          <div>
            <span className="text-xs text-[#FCF1D0]/90 font-medium block">{t.sgpa}</span>
            <span className="font-extrabold text-white text-sm">{student.sgpa.toFixed(2)}</span>
          </div>
          <div>
            <span className="text-xs text-[#FCF1D0]/90 font-medium block">{t.academicStanding}</span>
            <span className="font-extrabold text-[#FCF1D0] text-xs sm:text-sm truncate block">
              {language === 'ar' ? student.academicStandingAr : student.academicStanding}
            </span>
          </div>
          <div className="text-end">
            <span className="text-xs text-[#FCF1D0]/90 font-medium block">{t.registeredHours}</span>
            <span className="font-extrabold text-white text-sm">17 {t.hoursShort}</span>
          </div>
        </div>

        {/* View Full Explanatory Grade Report Button */}
        <div className="pt-1">
          <button
            type="button"
            onClick={() => setIsReportModalOpen(true)}
            className="w-full py-2.5 px-3 rounded-xl bg-[#22396F] hover:bg-[#010736] text-[#FCF1D0] font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-sm transition-colors border border-[#FCF1D0]/40"
          >
            <FileText className="w-4 h-4 text-[#FCF1D0]" aria-hidden="true" />
            <span>{language === 'ar' ? 'عرض وطباعة التقرير الشامل لتوزيع الـ 100 درجة' : 'View Explanatory 100-Mark Grade Report'}</span>
          </button>
        </div>
      </div>

      {/* 2. Explanatory 100-Mark Distribution Guide (Requirement 10) in Palette */}
      <div className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-[#0D1C42] border border-slate-300 dark:border-[#22396F]/60 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#FCF1D0]/40 dark:bg-[#010736] text-[#22396F] dark:text-[#FCF1D0] flex items-center justify-center border border-[#22396F]/30" aria-hidden="true">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-extrabold text-xs sm:text-sm text-[#010736] dark:text-white">
                {language === 'ar' ? 'لائحة توزيع الـ 100 درجة للمقرر' : 'Official 100-Mark Distribution Standard'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 font-medium">
                {language === 'ar' ? 'توزيع التقييم المعتمد وفقاً لنظام الساعات المعتمدة' : 'Bylaw assessment weighting for credit-hour courses'}
              </p>
            </div>
          </div>
          <span className="text-xs sm:text-sm font-mono font-black text-[#22396F] dark:text-[#FCF1D0]">
            100% (100 Marks)
          </span>
        </div>

        {/* Visual 3-Segment Distribution Bar */}
        <div className="space-y-1.5">
          <div className="h-3 w-full bg-slate-100 dark:bg-[#010736] rounded-full overflow-hidden flex border border-[#22396F]/30">
            {/* Midterm 20% */}
            <div
              className="bg-[#22396F] h-full transition-all"
              style={{ width: '20%' }}
              title="Midterm Examination: 20 Marks"
            />
            {/* Class Work 40% */}
            <div
              className="bg-[#0D1C42] dark:bg-[#22396F]/80 h-full transition-all"
              style={{ width: '40%' }}
              title="Class Work & Continuous Assessment: 40 Marks"
            />
            {/* Final Exam 40% */}
            <div
              className="bg-[#FCF1D0] h-full transition-all"
              style={{ width: '40%' }}
              title="Final Written Examination: 40 Marks"
            />
          </div>

          {/* Distribution Legend in Palette with High Contrast */}
          <div className="grid grid-cols-3 gap-2 text-xs pt-1">
            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#010736] border border-slate-300 dark:border-[#22396F]/50">
              <span className="text-[#22396F] dark:text-[#FCF1D0] font-extrabold block">
                {language === 'ar' ? 'منتصف الفصل (ميدتيرم)' : 'Midterm Exam'}
              </span>
              <span className="text-slate-900 dark:text-white font-black text-xs sm:text-sm block">
                20 {language === 'ar' ? 'درجة' : 'Marks'} (20%)
              </span>
              <span className="text-slate-600 dark:text-slate-300 text-xs font-medium block">
                {language === 'ar' ? 'امتحان تحريري أسبوع 7' : 'Week 7 Formal Exam'}
              </span>
            </div>

            <div className="p-2.5 rounded-xl bg-[#FCF1D0]/40 dark:bg-[#010736] border border-[#22396F]/50">
              <span className="text-[#010736] dark:text-[#FCF1D0] font-extrabold block">
                {language === 'ar' ? 'أعمال السنة المستمرة' : 'Class Work'}
              </span>
              <span className="text-slate-900 dark:text-white font-black text-xs sm:text-sm block">
                40 {language === 'ar' ? 'درجة' : 'Marks'} (40%)
              </span>
              <span className="text-[#010736]/80 dark:text-slate-300 text-xs font-medium block">
                {language === 'ar' ? 'كويزات، واجبات، معمل' : 'Quizzes, labs & asgs'}
              </span>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-[#010736] border border-slate-300 dark:border-[#22396F]/50">
              <span className="text-[#22396F] dark:text-[#FCF1D0] font-extrabold block">
                {language === 'ar' ? 'الامتحان النهائي' : 'Final Exam'}
              </span>
              <span className="text-slate-900 dark:text-white font-black text-xs sm:text-sm block">
                40 {language === 'ar' ? 'درجة' : 'Marks'} (40%)
              </span>
              <span className="text-slate-600 dark:text-slate-300 text-xs font-medium block">
                {language === 'ar' ? 'التحريري الشامل' : 'Comprehensive Paper'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Course Selector Chips */}
      <div className="space-y-1.5">
        <label className="text-xs font-bold text-slate-700 dark:text-slate-300 px-1">
          {language === 'ar' ? 'اختر المقرر لمشاهدة تفصيل الدرجات:' : 'Select Enrolled Course:'}
        </label>
        <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {gradebooks.map((gb) => (
            <button
              key={gb.courseCode}
              onClick={() => setActiveCourseCode(gb.courseCode)}
              className={`py-2 px-3 rounded-2xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
                activeCourseCode === gb.courseCode
                  ? 'bg-[#22396F] text-[#FCF1D0] shadow-xs border border-[#FCF1D0]/40'
                  : 'bg-white dark:bg-[#0D1C42] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-[#22396F]/40 hover:border-[#22396F]'
              }`}
            >
              <span className="font-mono">{gb.courseCode}</span>
              <span className="opacity-90">{gb.letterGrade} ({gb.totalMark})</span>
            </button>
          ))}
        </div>
      </div>

      {/* 4. Active Course Grade Breakdown Slip */}
      <div className="p-4 rounded-3xl bg-white dark:bg-[#0D1C42] border border-slate-200/80 dark:border-[#22396F]/50 shadow-xs space-y-4">
        {/* Course Title Header */}
        <div className="flex items-start justify-between gap-2 border-b border-slate-100 dark:border-[#22396F]/30 pb-3">
          <div>
            <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[#FCF1D0]/40 dark:bg-[#010736] text-[#010736] dark:text-[#FCF1D0] border border-[#22396F]/30">
              {currentGb.courseCode} · {currentGb.creditHours} {t.hoursShort}
            </span>
            <h3 className="font-extrabold text-sm text-slate-900 dark:text-white mt-1">
              {currentGb.courseTitle}
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              {language === 'ar' ? 'أستاذ المادة:' : 'Instructor:'} {currentGb.instructor}
            </p>
          </div>

          <div className="text-end">
            <div className="text-2xl font-black text-[#22396F] dark:text-[#FCF1D0] leading-none">
              {currentGb.totalMark}
              <span className="text-xs text-slate-400 font-normal"> / 100</span>
            </div>
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 mt-1 block">
              Grade: {currentGb.letterGrade} ({currentGb.gradePoints} pts)
            </span>
          </div>
        </div>

        {/* 100-Mark Itemized Breakdown Table */}
        <div className="space-y-2.5">
          <h4 className="text-xs font-bold text-slate-900 dark:text-white">
            {language === 'ar' ? 'التفصيل المعتمد لدرجات المقرر (100 درجة)' : 'Itemized Mark Distribution'}
          </h4>

          {/* Section A: Midterm (20 Marks) */}
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-[#010736]/70 border border-slate-200 dark:border-[#22396F]/40">
            <div className="flex items-center justify-between text-xs font-bold text-slate-900 dark:text-white mb-1">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#22396F] dark:bg-[#FCF1D0]" />
                <span>{language === 'ar' ? '1. امتحان منتصف الفصل (الميدتيرم)' : '1. Midterm Examination'}</span>
              </span>
              <span className="font-mono text-sm text-[#22396F] dark:text-[#FCF1D0]">{midtermScore} / 20</span>
            </div>
            <p className="text-[10px] text-slate-500 dark:text-slate-400">
              {language === 'ar' ? 'الامتحان التحريري المنعقد بقاعات الامتحانات المركزية' : 'Formal centralized written examination'}
            </p>
          </div>

          {/* Section B: Continuous Class Work (40 Marks) */}
          <div className="p-3 rounded-2xl bg-[#FCF1D0]/20 dark:bg-[#010736]/80 border border-[#22396F]/30 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-[#010736] dark:text-[#FCF1D0]">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#22396F] dark:bg-[#FCF1D0]" />
                <span>{language === 'ar' ? '2. أعمال السنة والتقييم المستمر' : '2. Class Work & Continuous Assessment'}</span>
              </span>
              <span className="font-mono text-sm">{classWorkTotal} / 40</span>
            </div>

            {/* Sub-items of Class Work */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-xs">
              <div className="p-2 rounded-xl bg-white dark:bg-[#0D1C42] border border-slate-100 dark:border-[#22396F]/40">
                <span className="text-[10px] text-slate-400 block">{language === 'ar' ? 'الكويزات' : 'Quizzes'}</span>
                <span className="font-bold text-slate-900 dark:text-white">{quizScore} / 10</span>
              </div>
              <div className="p-2 rounded-xl bg-white dark:bg-[#0D1C42] border border-slate-100 dark:border-[#22396F]/40">
                <span className="text-[10px] text-slate-400 block">{language === 'ar' ? 'التكليفات' : 'Assignments'}</span>
                <span className="font-bold text-slate-900 dark:text-white">{asgScore} / 10</span>
              </div>
              <div className="p-2 rounded-xl bg-white dark:bg-[#0D1C42] border border-slate-100 dark:border-[#22396F]/40">
                <span className="text-[10px] text-slate-400 block">{language === 'ar' ? 'مشروع المعمل' : 'Lab / Practical'}</span>
                <span className="font-bold text-slate-900 dark:text-white">{pracScore} / 10</span>
              </div>
              <div className="p-2 rounded-xl bg-white dark:bg-[#0D1C42] border border-slate-100 dark:border-[#22396F]/40">
                <span className="text-[10px] text-slate-400 block">{language === 'ar' ? 'المناقشة والحضور' : 'Class Discussion'}</span>
                <span className="font-bold text-slate-900 dark:text-white">{cwScore} / 10</span>
              </div>
            </div>
          </div>

          {/* Section C: Final Written Exam (40 Marks) */}
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-[#010736]/70 border border-slate-200 dark:border-[#22396F]/40">
            <div className="flex items-center justify-between text-xs font-bold text-slate-900 dark:text-white mb-1">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#22396F] dark:bg-[#FCF1D0]" />
                <span>{language === 'ar' ? '3. الامتحان التحريري النهائي' : '3. Final Written Examination'}</span>
              </span>
              <span className="font-mono text-sm text-[#22396F] dark:text-[#FCF1D0]">{finalScore} / 40</span>
            </div>
            <p className="text-[10px] text-slate-500 dark:text-slate-400">
              {language === 'ar' ? 'الامتحان النهائي للفصل الدراسي (تم رصد الدرجة المبدئية)' : 'Final semester assessment paper'}
            </p>
          </div>
        </div>

        {/* Action: Grade Review Request */}
        <div className="pt-2 border-t border-slate-100 dark:border-[#22396F]/30 flex items-center justify-between">
          <div className="text-[11px] text-slate-400 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#22396F] dark:text-[#FCF1D0]" />
            <span>{language === 'ar' ? 'معتمد رسمياً من كنترول الكلية' : 'Audited by Examination Control'}</span>
          </div>
          <button
            onClick={() => setIsAppealOpen(true)}
            className="text-xs font-bold text-[#22396F] dark:text-[#FCF1D0] hover:underline flex items-center gap-1"
          >
            <span>{language === 'ar' ? 'طلب مراجعة درجات' : 'Inquire / Request Review'}</span>
          </button>
        </div>
      </div>

      {/* Grade Appeal Inquiry Dialog */}
      {isAppealOpen && (
        <div className="fixed inset-0 z-50 bg-[#010736]/70 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-white dark:bg-[#0D1C42] rounded-3xl p-5 max-w-sm w-full shadow-2xl border border-slate-200 dark:border-[#22396F] space-y-3 animate-in zoom-in-95">
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                {language === 'ar' ? 'طلب مراجعة رصد الدرجات' : 'Request Grade Audit'}
              </h3>
              <button
                onClick={() => setIsAppealOpen(false)}
                className="text-xs text-slate-400 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-300">
              {currentGb.courseCode} - {currentGb.courseTitle}
            </p>
            <form onSubmit={handleSendAppeal} className="space-y-3">
              <textarea
                rows={3}
                value={appealReason}
                onChange={(e) => setAppealReason(e.target.value)}
                placeholder={
                  language === 'ar'
                    ? 'اكتب استفسارك بخصوص رصد درجات أعمال السنة أو الميدتيرم...'
                    : 'Detail the coursework or midterm mark discrepancy...'
                }
                className="w-full p-3 rounded-2xl bg-slate-50 dark:bg-[#010736] border border-slate-200 dark:border-[#22396F] text-xs font-medium focus:ring-2 focus:ring-[#22396F] outline-none text-slate-900 dark:text-white"
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 py-2 rounded-xl bg-[#22396F] hover:bg-[#010736] text-[#FCF1D0] font-bold text-xs shadow-xs"
                >
                  {language === 'ar' ? 'إرسال الطلب' : 'Send Inquiry'}
                </button>
                <button
                  type="button"
                  onClick={() => setIsAppealOpen(false)}
                  className="py-2 px-3 text-xs text-slate-400 hover:text-slate-600 dark:text-slate-300 font-semibold"
                >
                  {t.cancel}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 5. Explanatory Official 100-Mark Grade Report Modal (Requirement 10) */}
      {isReportModalOpen && (
        <div className="fixed inset-0 z-50 bg-[#010736]/80 backdrop-blur-xs flex items-center justify-center p-3 animate-in fade-in">
          <div className="bg-white dark:bg-[#0D1C42] rounded-3xl p-5 max-w-lg w-full shadow-2xl border border-slate-200 dark:border-[#22396F] max-h-[90vh] flex flex-col justify-between overflow-hidden animate-in zoom-in-95">
            {/* Modal Header */}
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-[#22396F]/30">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-[#22396F] text-[#FCF1D0] flex items-center justify-center">
                    <Award className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-sm text-slate-900 dark:text-white leading-tight">
                      {language === 'ar' ? 'تقرير توزيع درجات المقررات (100 درجة)' : '100-Mark Official Grade Report'}
                    </h3>
                    <p className="text-[10px] text-slate-400 font-mono">
                      {student.name} · ID: {student.studentId}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsReportModalOpen(false)}
                  className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-[#010736] text-slate-400 hover:text-slate-600 dark:hover:text-[#FCF1D0]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Explanatory Header Notice */}
              <div className="mt-3 p-3 rounded-2xl bg-[#FCF1D0]/30 dark:bg-[#010736]/70 border border-[#22396F]/30 text-[11px] text-[#010736] dark:text-[#FCF1D0] space-y-1">
                <div className="font-bold flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#22396F] dark:text-[#FCF1D0]" />
                  <span>{language === 'ar' ? 'معيار التوزيع المعتمد رسمياً:' : 'Official Regulatory Mark Weighting:'}</span>
                </div>
                <p className="text-slate-600 dark:text-slate-300 text-[10px]">
                  {language === 'ar'
                    ? '20 درجة امتحان منتصف الفصل (الميدتيرم) + 40 درجة أعمال السنة (كويزات، واجبات، مشاريع، حضور) + 40 درجة الامتحان التحريري النهائي = 100 درجة.'
                    : '20 Marks Midterm Exam + 40 Marks Continuous Class Work (Quizzes, Assignments, Labs, Participation) + 40 Marks Final Exam = 100 Total Marks.'}
                </p>
              </div>

              {/* Tabular Course Breakdown */}
              <div className="mt-3 overflow-y-auto max-h-[50vh] space-y-2 pr-0.5 scrollbar-none">
                {gradebooks.map((gb) => {
                  const mScore = calculateCategoryTotal(gb, 'midterm');
                  const cwTotal =
                    calculateCategoryTotal(gb, 'assignment') +
                    calculateCategoryTotal(gb, 'quiz') +
                    calculateCategoryTotal(gb, 'classwork') +
                    calculateCategoryTotal(gb, 'practical');
                  const fScore = calculateCategoryTotal(gb, 'final');

                  return (
                    <div
                      key={gb.courseCode}
                      className="p-3 rounded-2xl bg-slate-50 dark:bg-[#010736]/60 border border-slate-200/80 dark:border-[#22396F]/40 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-[#FCF1D0]/40 dark:bg-[#0D1C42] text-[#010736] dark:text-[#FCF1D0] border border-[#22396F]/20">
                            {gb.courseCode}
                          </span>
                          <span className="text-xs font-bold text-slate-900 dark:text-white ml-1.5">
                            {gb.courseTitle}
                          </span>
                        </div>
                        <span className="text-xs font-mono font-black text-[#22396F] dark:text-[#FCF1D0]">
                          {gb.totalMark} / 100 ({gb.letterGrade})
                        </span>
                      </div>

                      {/* 3 Pillars for each course in palette */}
                      <div className="grid grid-cols-3 gap-1.5 text-center text-[10px]">
                        <div className="p-1.5 rounded-lg bg-slate-100 dark:bg-[#0D1C42] text-slate-800 dark:text-[#FCF1D0]">
                          <span className="block opacity-75">{language === 'ar' ? 'ميدتيرم' : 'Midterm'}</span>
                          <span className="font-bold">{mScore} / 20</span>
                        </div>
                        <div className="p-1.5 rounded-lg bg-[#FCF1D0]/30 dark:bg-[#0D1C42] text-[#010736] dark:text-[#FCF1D0]">
                          <span className="block opacity-75">{language === 'ar' ? 'أعمال سنة' : 'Class Work'}</span>
                          <span className="font-bold">{cwTotal} / 40</span>
                        </div>
                        <div className="p-1.5 rounded-lg bg-slate-100 dark:bg-[#0D1C42] text-slate-800 dark:text-[#FCF1D0]">
                          <span className="block opacity-75">{language === 'ar' ? 'نهائي' : 'Final Exam'}</span>
                          <span className="font-bold">{fScore} / 40</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="pt-3 border-t border-slate-100 dark:border-[#22396F]/30 flex items-center justify-between gap-2">
              <button
                onClick={() => {
                  showToast(
                    language === 'ar'
                      ? 'تم تحضير التقرير الأكاديمي للطباعة والتصدير بصيغة PDF'
                      : 'Grade report prepped for download/print',
                    'success'
                  );
                }}
                className="py-2 px-3 rounded-xl bg-[#22396F] hover:bg-[#010736] text-[#FCF1D0] font-bold text-xs flex items-center gap-1.5 shadow-xs transition-colors border border-[#FCF1D0]/30"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>{language === 'ar' ? 'طباعة تقرير الدرجات' : 'Print / Export Grade Slip'}</span>
              </button>
              <button
                onClick={() => setIsReportModalOpen(false)}
                className="py-2 px-4 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold text-xs"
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
