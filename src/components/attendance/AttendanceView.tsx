import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AttendanceMethod } from '../../types';
import {
  QrCode,
  CheckCircle2,
  AlertTriangle,
  AlertCircle,
  Clock,
  Calendar,
  Camera,
  ShieldCheck,
  Send,
  X,
  Sparkles,
  MapPin,
  FileText,
  Paperclip,
  Check,
  CreditCard,
  RotateCcw,
} from 'lucide-react';

export const AttendanceView: React.FC = () => {
  const {
    registeredCourses,
    attendanceRecords,
    recordAttendanceMethod,
    submitAbsenceExcuse,
    createStudentRequest,
    t,
    language,
    showToast,
  } = useApp();

  // Active check-in method tab
  const [activeMethod, setActiveMethod] = useState<AttendanceMethod>('qr_scan');
  const [selectedCourse, setSelectedCourse] = useState(registeredCourses[0]?.code || 'CS301');
  const [sessionType, setSessionType] = useState<'Lecture' | 'Section'>('Lecture');

  // Method 1: QR State
  const [isScanningQr, setIsScanningQr] = useState(false);

  // Method 2: Lecture PIN State
  const [enteredPin, setEnteredPin] = useState('');
  const [isSubmittingPin, setIsSubmittingPin] = useState(false);

  // Method 3: Beacon / GPS State
  const [isVerifyingBeacon, setIsVerifyingBeacon] = useState(false);
  const [beaconStatus, setBeaconStatus] = useState<'idle' | 'detecting' | 'locked'>('idle');

  // Method 4: NFC Tap State
  const [isTappingNfc, setIsTappingNfc] = useState(false);
  const [nfcTapped, setNfcTapped] = useState(false);

  // Method 5: Absence Excuse & Medical Appeal Form State
  const [isExcuseModalOpen, setIsExcuseModalOpen] = useState(false);
  const [excuseCourse, setExcuseCourse] = useState(registeredCourses[0]?.code || 'CS301');
  const [excuseSessionType, setExcuseSessionType] = useState<'Lecture' | 'Section'>('Lecture');
  const [excuseReason, setExcuseReason] = useState('');
  const [excuseFileName, setExcuseFileName] = useState('');
  const [excuseSubmittedSuccess, setExcuseSubmittedSuccess] = useState(false);

  // Result Feedback State
  const [feedback, setFeedback] = useState<{ success: boolean; message: string } | null>(null);

  // Helper: target session code
  const currentSessionCode = `${selectedCourse}-${sessionType.toUpperCase()}-W06`;

  // 1. QR Code Check-in handler
  const handleQrCheckIn = () => {
    setIsScanningQr(true);
    setFeedback(null);

    setTimeout(() => {
      setIsScanningQr(false);
      const res = recordAttendanceMethod('qr_scan', currentSessionCode, selectedCourse, sessionType);
      setFeedback(res);
      showToast(res.message, res.success ? 'success' : 'error');
      setTimeout(() => setFeedback(null), 5000);
    }, 1400);
  };

  // 2. Lecture PIN Check-in handler
  const handlePinCheckIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (enteredPin.trim().length < 4) {
      showToast(t.enterValidPin, 'warning');
      return;
    }

    setIsSubmittingPin(true);
    setFeedback(null);

    setTimeout(() => {
      setIsSubmittingPin(false);
      const res = recordAttendanceMethod('lecture_pin', currentSessionCode, selectedCourse, sessionType, {
        pinCode: enteredPin.trim(),
      });
      setFeedback(res);
      if (res.success) {
        setEnteredPin('');
      }
      showToast(res.message, res.success ? 'success' : 'error');
      setTimeout(() => setFeedback(null), 5000);
    }, 900);
  };

  // 3. Beacon / GPS Presence Check-in handler
  const handleBeaconCheckIn = () => {
    setIsVerifyingBeacon(true);
    setBeaconStatus('detecting');
    setFeedback(null);

    setTimeout(() => {
      setBeaconStatus('locked');
      setTimeout(() => {
        setIsVerifyingBeacon(false);
        const res = recordAttendanceMethod('beacon_geo', currentSessionCode, selectedCourse, sessionType, {
          location: 'Hall 302, Building B (Campus Geo-Fence)',
        });
        setFeedback(res);
        showToast(res.message, res.success ? 'success' : 'error');
        setTimeout(() => {
          setBeaconStatus('idle');
          setFeedback(null);
        }, 5000);
      }, 700);
    }, 1200);
  };

  // 4. NFC Tap Simulation handler
  const handleNfcCheckIn = () => {
    setIsTappingNfc(true);
    setNfcTapped(false);
    setFeedback(null);

    setTimeout(() => {
      setNfcTapped(true);
      setTimeout(() => {
        setIsTappingNfc(false);
        const res = recordAttendanceMethod('nfc_tap', currentSessionCode, selectedCourse, sessionType);
        setFeedback(res);
        showToast(res.message, res.success ? 'success' : 'error');
        setTimeout(() => {
          setNfcTapped(false);
          setFeedback(null);
        }, 5000);
      }, 600);
    }, 1100);
  };

  // 5. Submit Excuse Appeal handler
  const handleSubmitExcuse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!excuseReason.trim()) {
      showToast(
        language === 'ar' ? 'يرجى كتابة سبب وتفاصيل العذر الطبي' : 'Please provide excuse details',
        'warning'
      );
      return;
    }

    const res = submitAbsenceExcuse(
      excuseCourse,
      excuseSessionType,
      excuseReason.trim(),
      excuseFileName || 'medical_report_signed.pdf'
    );

    setExcuseSubmittedSuccess(true);
    showToast(res.message, 'success');

    setTimeout(() => {
      setExcuseSubmittedSuccess(false);
      setIsExcuseModalOpen(false);
      setExcuseReason('');
      setExcuseFileName('');
    }, 1800);
  };

  // Attendance method tabs configuration
  const attendanceMethods = [
    {
      id: 'qr_scan' as AttendanceMethod,
      title: t.methodQr,
      icon: QrCode,
      ariaLabel: 'Check-in using QR Code camera scan',
    },
    {
      id: 'lecture_pin' as AttendanceMethod,
      title: t.methodPin,
      icon: ShieldCheck,
      ariaLabel: 'Check-in using 4-digit lecture PIN code',
    },
    {
      id: 'beacon_geo' as AttendanceMethod,
      title: t.methodBeacon,
      icon: MapPin,
      ariaLabel: 'Check-in using lecture hall beacon and campus GPS',
    },
    {
      id: 'nfc_tap' as AttendanceMethod,
      title: t.methodNfc,
      icon: CreditCard,
      ariaLabel: 'Check-in using digital student NFC card tap',
    },
  ];

  return (
    <div
      role="region"
      aria-label="Attendance tracking and verification module"
      className="space-y-4 pb-8 animate-in fade-in duration-200"
    >
      {/* Top Banner with High-Contrast Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base sm:text-lg font-extrabold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <QrCode className="w-5 h-5 text-[#22396F] dark:text-[#FCF1D0]" aria-hidden="true" />
            <span>{t.attendance}</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-medium">
            {language === 'ar'
              ? 'متابعة سجل الغياب وتأكيد الحضور بوسائل ذكية متعددة'
              : 'Multi-method presence verification & absence quota monitor'}
          </p>
        </div>

        {/* Excuse / Appeal button */}
        <button
          type="button"
          onClick={() => setIsExcuseModalOpen(true)}
          className="py-2 px-3.5 rounded-xl bg-white dark:bg-[#0D1C42] hover:bg-slate-50 dark:hover:bg-[#22396F] text-[#010736] dark:text-[#FCF1D0] text-xs font-bold transition-all border border-slate-300 dark:border-[#22396F] shadow-xs active:scale-95 flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-[#22396F]"
          aria-label={t.submitExcuse}
        >
          <FileText className="w-4 h-4 text-[#22396F] dark:text-[#FCF1D0]" aria-hidden="true" />
          <span>{language === 'ar' ? 'تقديم عذر طبي' : 'Absence Excuse'}</span>
        </button>
      </div>

      {/* Main Multi-Method Verification Container */}
      <div className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-[#0D1C42] text-slate-900 dark:text-white shadow-md space-y-4 border border-slate-200 dark:border-[#22396F]/70 transition-colors">
        {/* Method Switcher Header Tabs */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span
              id="method-selector-label"
              className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300"
            >
              {language === 'ar' ? 'اختر طريقة تسجيل الحضور:' : 'Choose Attendance Method:'}
            </span>
            <span className="text-xs text-[#22396F] dark:text-[#FCF1D0] font-semibold">
              {language === 'ar' ? '4 وسائل معتمدة' : '4 Verified Channels'}
            </span>
          </div>

          {/* Accessible Tabs List */}
          <div
            role="radiogroup"
            aria-labelledby="method-selector-label"
            className="grid grid-cols-2 sm:grid-cols-4 gap-2"
          >
            {attendanceMethods.map((m) => {
              const Icon = m.icon;
              const isSelected = activeMethod === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  aria-label={m.ariaLabel}
                  onClick={() => {
                    setActiveMethod(m.id);
                    setFeedback(null);
                  }}
                  className={`p-2.5 rounded-2xl flex items-center gap-2 transition-all font-bold text-xs active:scale-95 border ${
                    isSelected
                      ? 'bg-[#22396F] text-[#FCF1D0] border-[#22396F] shadow-md ring-2 ring-[#FCF1D0]/40'
                      : 'bg-slate-50 dark:bg-[#010736]/70 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#010736] border-slate-200 dark:border-[#22396F]/50'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isSelected ? 'text-[#FCF1D0]' : 'text-[#22396F] dark:text-[#FCF1D0]'
                    }`}
                    aria-hidden="true"
                  />
                  <span className="truncate">{m.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Course & Session Selector Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs pt-1">
          <div>
            <label
              htmlFor="course-attendance-select"
              className="text-xs font-bold text-slate-700 dark:text-slate-200 block mb-1"
            >
              {t.catalog}
            </label>
            <select
              id="course-attendance-select"
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="w-full bg-slate-50 dark:bg-[#010736] border border-slate-300 dark:border-[#22396F] rounded-xl px-3 py-2 text-slate-900 dark:text-white text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#22396F]"
            >
              {registeredCourses.map((c) => (
                <option key={c.code} value={c.code} className="text-slate-900 bg-white">
                  {c.code} - {language === 'ar' ? c.titleAr : c.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              id="session-type-label"
              className="text-xs font-bold text-slate-700 dark:text-slate-200 block mb-1"
            >
              {language === 'ar' ? 'نوع الجلسة الأكاديمية' : 'Session Type'}
            </label>
            <div
              role="radiogroup"
              aria-labelledby="session-type-label"
              className="grid grid-cols-2 gap-1.5"
            >
              <button
                type="button"
                role="radio"
                aria-checked={sessionType === 'Lecture'}
                onClick={() => setSessionType('Lecture')}
                className={`py-2 rounded-xl text-xs sm:text-sm font-bold transition-all border ${
                  sessionType === 'Lecture'
                    ? 'bg-[#22396F] text-[#FCF1D0] border-[#22396F] shadow-xs'
                    : 'bg-slate-50 dark:bg-[#010736] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-[#22396F]/50 hover:bg-slate-100'
                }`}
              >
                {t.lecture}
              </button>
              <button
                type="button"
                role="radio"
                aria-checked={sessionType === 'Section'}
                onClick={() => setSessionType('Section')}
                className={`py-2 rounded-xl text-xs sm:text-sm font-bold transition-all border ${
                  sessionType === 'Section'
                    ? 'bg-[#22396F] text-[#FCF1D0] border-[#22396F] shadow-xs'
                    : 'bg-slate-50 dark:bg-[#010736] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-[#22396F]/50 hover:bg-slate-100'
                }`}
              >
                {t.section}
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Interactive Body based on Active Method */}
        <div className="pt-2">
          {/* METHOD 1: QR Code Scanner */}
          {activeMethod === 'qr_scan' && (
            <div className="space-y-3 animate-in fade-in duration-150">
              <div className="relative w-full h-44 rounded-2xl bg-gradient-to-br from-[#010736] to-[#0D1C42] border border-[#22396F] overflow-hidden flex flex-col items-center justify-center p-4">
                <div className="w-32 h-32 border-2 border-dashed border-[#FCF1D0]/70 rounded-2xl relative flex items-center justify-center">
                  {isScanningQr ? (
                    <>
                      <div className="absolute inset-x-0 h-1 bg-[#FCF1D0] shadow-md shadow-[#FCF1D0] animate-bounce" />
                      <span className="text-xs font-bold text-[#FCF1D0] animate-pulse">
                        {t.scanning}
                      </span>
                    </>
                  ) : (
                    <QrCode className="w-16 h-16 text-[#FCF1D0]/60" aria-hidden="true" />
                  )}
                  <div className="absolute -top-1 -left-1 w-3 h-3 border-t-2 border-l-2 border-[#FCF1D0]" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 border-t-2 border-r-2 border-[#FCF1D0]" />
                  <div className="absolute -bottom-1 -left-1 w-3 h-3 border-b-2 border-l-2 border-[#FCF1D0]" />
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 border-b-2 border-r-2 border-[#FCF1D0]" />
                </div>
                <p className="text-xs text-[#FCF1D0] font-mono mt-2 font-bold">
                  {language === 'ar' ? 'جلسة الهدف:' : 'Target:'} {currentSessionCode}
                </p>
              </div>

              <button
                type="button"
                onClick={handleQrCheckIn}
                disabled={isScanningQr}
                className="w-full py-2.5 sm:py-3 rounded-xl bg-[#22396F] hover:bg-[#010736] active:scale-98 text-[#FCF1D0] font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50 border border-[#22396F] focus-visible:ring-2 focus-visible:ring-[#FCF1D0]"
              >
                <Camera className="w-4 h-4" aria-hidden="true" />
                <span>{isScanningQr ? t.scanning : t.simulateQr}</span>
              </button>
            </div>
          )}

          {/* METHOD 2: Lecture PIN / OTP Code */}
          {activeMethod === 'lecture_pin' && (
            <form onSubmit={handlePinCheckIn} className="space-y-3 animate-in fade-in duration-150">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#010736] border border-slate-200 dark:border-[#22396F]/60 text-center space-y-2">
                <div className="flex items-center justify-center gap-1.5 text-xs font-bold text-[#22396F] dark:text-[#FCF1D0]">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {language === 'ar'
                      ? 'رمز الأستاذ المباشر المعروض بالقاعة'
                      : 'Live Instructor Lecture PIN'}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {language === 'ar'
                    ? 'أدخل الرمز المكون من 4 أرقام الذي يشاركه المحاضر على شاشة العرض'
                    : 'Enter the 4-digit numeric code projected on the hall screen by your instructor'}
                </p>

                <div className="max-w-xs mx-auto pt-1">
                  <label htmlFor="lecture-pin-input" className="sr-only">
                    {t.pinPlaceholder}
                  </label>
                  <input
                    id="lecture-pin-input"
                    type="text"
                    inputMode="numeric"
                    maxLength={4}
                    value={enteredPin}
                    onChange={(e) => setEnteredPin(e.target.value.replace(/\D/g, ''))}
                    placeholder="5 8 2 1"
                    className="w-full tracking-[0.5em] text-center px-4 py-2.5 rounded-xl bg-white dark:bg-[#0D1C42] border-2 border-[#22396F] text-lg font-mono font-extrabold text-[#010736] dark:text-[#FCF1D0] focus:ring-2 focus:ring-[#22396F] outline-none shadow-xs"
                    aria-required="true"
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setEnteredPin('5821')}
                  className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-[#010736] text-slate-700 dark:text-slate-200 text-xs font-bold border border-slate-200 dark:border-[#22396F]/50 transition-colors"
                >
                  {language === 'ar' ? 'تعبئة كود المحاضرة (5821)' : 'Autofill Demo PIN (5821)'}
                </button>
                <button
                  type="submit"
                  disabled={isSubmittingPin || enteredPin.length < 4}
                  className="flex-1 py-2.5 sm:py-3 rounded-xl bg-[#22396F] hover:bg-[#010736] active:scale-98 text-[#FCF1D0] font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50 border border-[#22396F]"
                >
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>{isSubmittingPin ? t.scanning : t.verifyPin}</span>
                </button>
              </div>
            </form>
          )}

          {/* METHOD 3: Campus Beacon & GPS Geofence Check-in */}
          {activeMethod === 'beacon_geo' && (
            <div className="space-y-3 animate-in fade-in duration-150">
              <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-[#010736] dark:to-[#0D1C42] border border-blue-200 dark:border-[#22396F] text-center space-y-3">
                <div className="relative w-16 h-16 mx-auto flex items-center justify-center">
                  <div
                    className={`absolute inset-0 rounded-full border-2 ${
                      beaconStatus === 'locked'
                        ? 'border-emerald-500 bg-emerald-500/10'
                        : isVerifyingBeacon
                        ? 'border-[#22396F] animate-ping'
                        : 'border-[#22396F]/40'
                    }`}
                  />
                  <div className="w-12 h-12 rounded-full bg-[#22396F] text-[#FCF1D0] flex items-center justify-center shadow-md">
                    <MapPin className="w-6 h-6 animate-pulse" aria-hidden="true" />
                  </div>
                </div>

                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                    {beaconStatus === 'locked'
                      ? t.beaconDetected
                      : isVerifyingBeacon
                      ? t.beaconSearching
                      : (language === 'ar' ? 'نظام الحساس الجغرافي الذكي (Classroom Beacon)' : 'Campus Hall Geo-Presence')}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                    {language === 'ar'
                      ? 'التحقق التلقائي من تواجد جهازك داخل النطاق الجغرافي لقاعة المحاضرات 302'
                      : 'Verifies real-time proximity inside designated lecture hall & campus geo-fence'}
                  </p>
                </div>

                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white dark:bg-[#010736] border border-slate-200 dark:border-[#22396F] text-xs font-mono font-bold text-slate-700 dark:text-[#FCF1D0]">
                  <span>Hall 302 (Building B) · Distance: 1.2m</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleBeaconCheckIn}
                disabled={isVerifyingBeacon}
                className="w-full py-2.5 sm:py-3 rounded-xl bg-[#22396F] hover:bg-[#010736] active:scale-98 text-[#FCF1D0] font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50 border border-[#22396F]"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>{isVerifyingBeacon ? t.scanning : t.checkInBeacon}</span>
              </button>
            </div>
          )}

          {/* METHOD 4: Digital Student Card NFC Tap */}
          {activeMethod === 'nfc_tap' && (
            <div className="space-y-3 animate-in fade-in duration-150">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-[#010736] border border-slate-200 dark:border-[#22396F] text-center space-y-3">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-tr from-[#010736] via-[#0D1C42] to-[#22396F] text-[#FCF1D0] flex items-center justify-center shadow-lg ring-2 ring-[#FCF1D0]/40">
                  <CreditCard className="w-8 h-8" aria-hidden="true" />
                </div>

                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                    {nfcTapped ? t.nfcSuccess : t.tapNfcToReader}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                    {language === 'ar'
                      ? 'مزامنة مشفرة فورية بين بطاقتك الجامعية الذكية وقارئ بوابة القاعة'
                      : 'Encrypted contactless verification between your mobile student badge and hall reader'}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleNfcCheckIn}
                disabled={isTappingNfc}
                className="w-full py-2.5 sm:py-3 rounded-xl bg-[#22396F] hover:bg-[#010736] active:scale-98 text-[#FCF1D0] font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50 border border-[#22396F]"
              >
                <CreditCard className="w-4 h-4" aria-hidden="true" />
                <span>{isTappingNfc ? t.scanning : t.simNfcTap}</span>
              </button>
            </div>
          )}
        </div>

        {/* Dynamic Live Feedback Banner */}
        {feedback && (
          <div
            role="status"
            aria-live="polite"
            className={`p-3 rounded-2xl text-xs sm:text-sm font-bold flex items-center gap-2 animate-in fade-in ${
              feedback.success
                ? 'bg-emerald-50 text-emerald-900 border border-emerald-300 dark:bg-emerald-950/50 dark:text-emerald-200 dark:border-emerald-800'
                : 'bg-rose-50 text-rose-900 border border-rose-300 dark:bg-rose-950/50 dark:text-rose-200 dark:border-rose-800'
            }`}
          >
            {feedback.success ? (
              <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
            ) : (
              <AlertCircle className="w-5 h-5 shrink-0 text-rose-600 dark:text-rose-400" aria-hidden="true" />
            )}
            <span>{feedback.message}</span>
          </div>
        )}
      </div>

      {/* Course Absence Limit Tracker Cards */}
      <section aria-labelledby="absence-tracker-heading" className="space-y-3">
        <div className="flex items-center justify-between">
          <h3
            id="absence-tracker-heading"
            className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white"
          >
            {t.attendanceSummary}
          </h3>
          <span className="text-xs text-slate-600 dark:text-slate-300 font-semibold">
            {language === 'ar' ? 'الحد الأقصى للغياب: 4 محاضرات' : 'Absence Limit: 4 sessions'}
          </span>
        </div>

        {registeredCourses.map((course) => {
          const totalAbsent = course.attendance.lecturesAbsent;
          const limit = course.attendance.absenceLimit; // 4
          const remaining = Math.max(0, limit - totalAbsent);
          const isCritical = totalAbsent >= 3;
          const isWarning = totalAbsent === 2;

          return (
            <article
              key={course.id}
              className={`p-4 rounded-3xl border shadow-xs transition-all ${
                isCritical
                  ? 'bg-rose-50/80 dark:bg-rose-950/30 border-rose-300 dark:border-rose-900'
                  : isWarning
                  ? 'bg-amber-50/80 dark:bg-amber-950/30 border-amber-300 dark:border-amber-900'
                  : 'bg-white dark:bg-[#0D1C42] border-slate-200 dark:border-[#22396F]/50'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-md bg-[#22396F] text-[#FCF1D0]">
                      {course.code}
                    </span>
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                      {language === 'ar' ? course.titleAr : course.title}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 font-medium">
                    {course.schedule[0].room} · {course.schedule[0].startTime} - {course.schedule[0].endTime}
                  </p>
                </div>

                <div className="text-end">
                  <span
                    className={`text-xs font-extrabold px-2.5 py-1 rounded-full ${
                      isCritical
                        ? 'bg-rose-100 text-rose-800 dark:bg-rose-900 dark:text-rose-100 border border-rose-400'
                        : isWarning
                        ? 'bg-amber-100 text-amber-900 dark:bg-amber-900 dark:text-amber-100 border border-amber-400'
                        : 'bg-blue-100 text-[#010736] dark:bg-[#010736] dark:text-[#FCF1D0] border border-[#22396F]/40'
                    }`}
                  >
                    {totalAbsent} / {limit} {language === 'ar' ? 'غياب' : 'Absences'}
                  </span>
                </div>
              </div>

              {/* Progress Visual Bar with Screen-Reader Accessible Meter */}
              <div
                role="progressbar"
                aria-valuenow={totalAbsent}
                aria-valuemin={0}
                aria-valuemax={limit}
                aria-label={`${course.code} absence rate`}
                className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5 my-3 overflow-hidden"
              >
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    isCritical ? 'bg-rose-600' : isWarning ? 'bg-amber-500' : 'bg-[#22396F]'
                  }`}
                  style={{ width: `${Math.min(100, (totalAbsent / limit) * 100)}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300 font-medium">
                <span>
                  {t.recordedAbsences}: <strong className="font-bold">{totalAbsent} recorded</strong>
                </span>
                <span className={isCritical ? 'text-rose-700 dark:text-rose-300 font-bold' : ''}>
                  {remaining} {t.remainingAbsences} ({isCritical ? t.criticalLimit : isWarning ? t.warningLimit : t.withinLimit})
                </span>
              </div>
            </article>
          );
        })}
      </section>

      {/* Attendance History Log with High-Contrast Badges */}
      <section aria-labelledby="history-log-heading" className="space-y-2.5">
        <h3
          id="history-log-heading"
          className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-white"
        >
          {t.attendanceHistory}
        </h3>

        <div className="space-y-2">
          {attendanceRecords.map((rec) => {
            const methodLabel =
              rec.verifiedMethod === 'qr_scan'
                ? t.methodQr
                : rec.verifiedMethod === 'lecture_pin'
                ? t.methodPin
                : rec.verifiedMethod === 'beacon_geo'
                ? t.methodBeacon
                : rec.verifiedMethod === 'nfc_tap'
                ? t.methodNfc
                : rec.verifiedMethod === 'excused_appeal'
                ? t.methodExcuse
                : 'Instructor Entry';

            return (
              <div
                key={rec.id}
                className="p-3.5 rounded-2xl bg-white dark:bg-[#0D1C42] border border-slate-200 dark:border-[#22396F]/50 shadow-xs flex items-center justify-between gap-3 text-xs sm:text-sm"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-3 h-3 rounded-full shrink-0 ${
                      rec.status === 'present'
                        ? 'bg-emerald-500'
                        : rec.status === 'absent'
                        ? 'bg-rose-500'
                        : rec.status === 'excused'
                        ? 'bg-blue-500'
                        : 'bg-amber-500'
                    }`}
                    aria-hidden="true"
                  />
                  <div>
                    <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-white">
                      <span>{rec.courseCode}</span>
                      <span className="text-xs px-2 py-0.5 rounded bg-slate-100 dark:bg-[#010736] text-slate-700 dark:text-[#FCF1D0] font-semibold border border-slate-200 dark:border-[#22396F]/40">
                        {rec.sessionType}
                      </span>
                    </div>
                    <span className="text-xs text-slate-600 dark:text-slate-300 block font-mono mt-0.5">
                      {rec.sessionCode} · <span className="font-semibold">{methodLabel}</span>
                    </span>
                    {rec.location && (
                      <span className="text-xs text-blue-600 dark:text-blue-300 block font-sans">
                        📍 {rec.location}
                      </span>
                    )}
                    {rec.note && (
                      <span className="text-xs text-slate-500 dark:text-slate-400 block italic">
                        {rec.note}
                      </span>
                    )}
                  </div>
                </div>

                <div className="text-end shrink-0">
                  <span className="text-xs text-slate-600 dark:text-slate-300 block font-mono">
                    {rec.date}
                  </span>
                  <span
                    className={`text-xs font-bold uppercase px-2 py-0.5 rounded-full inline-block mt-0.5 ${
                      rec.status === 'present'
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200'
                        : rec.status === 'absent'
                        ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200'
                        : rec.status === 'excused'
                        ? 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200'
                        : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200'
                    }`}
                  >
                    {rec.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Accessible Absence Excuse / Medical Appeal Modal */}
      {isExcuseModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="excuse-modal-title"
          className="fixed inset-0 z-50 bg-[#010736]/70 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150"
        >
          <div className="bg-white dark:bg-[#0D1C42] rounded-3xl p-5 max-w-sm w-full shadow-2xl border border-slate-200 dark:border-[#22396F] space-y-3 animate-in zoom-in-95">
            <div className="flex items-center justify-between">
              <h3
                id="excuse-modal-title"
                className="font-extrabold text-base text-slate-900 dark:text-white flex items-center gap-2"
              >
                <FileText className="w-5 h-5 text-[#22396F] dark:text-[#FCF1D0]" aria-hidden="true" />
                <span>{t.submitExcuse}</span>
              </h3>
              <button
                type="button"
                onClick={() => setIsExcuseModalOpen(false)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-white"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {excuseSubmittedSuccess ? (
              <div className="p-4 text-center text-emerald-600 dark:text-emerald-400 space-y-2">
                <CheckCircle2 className="w-10 h-10 mx-auto" aria-hidden="true" />
                <p className="text-sm font-bold">{t.excuseSubmitted}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmitExcuse} className="space-y-3 text-xs sm:text-sm">
                <div>
                  <label
                    htmlFor="excuse-course-select"
                    className="font-bold text-slate-700 dark:text-slate-200 block mb-1"
                  >
                    {t.catalog}
                  </label>
                  <select
                    id="excuse-course-select"
                    value={excuseCourse}
                    onChange={(e) => setExcuseCourse(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#010736] border border-slate-300 dark:border-[#22396F] text-slate-900 dark:text-white font-medium outline-none focus:ring-2 focus:ring-[#22396F]"
                  >
                    {registeredCourses.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.code} - {language === 'ar' ? c.titleAr : c.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="excuse-type-select"
                    className="font-bold text-slate-700 dark:text-slate-200 block mb-1"
                  >
                    {language === 'ar' ? 'نوع المحاضرة' : 'Session'}
                  </label>
                  <select
                    id="excuse-type-select"
                    value={excuseSessionType}
                    onChange={(e) => setExcuseSessionType(e.target.value as 'Lecture' | 'Section')}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#010736] border border-slate-300 dark:border-[#22396F] text-slate-900 dark:text-white font-medium outline-none focus:ring-2 focus:ring-[#22396F]"
                  >
                    <option value="Lecture">{t.lecture}</option>
                    <option value="Section">{t.section}</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="excuse-reason-textarea"
                    className="font-bold text-slate-700 dark:text-slate-200 block mb-1"
                  >
                    {t.excuseReason}
                  </label>
                  <textarea
                    id="excuse-reason-textarea"
                    rows={3}
                    value={excuseReason}
                    onChange={(e) => setExcuseReason(e.target.value)}
                    placeholder={
                      language === 'ar'
                        ? 'اكتب شرح الحالة الطبية أو الخطاب الرسمي للموافقة على العذر...'
                        : 'Explain medical condition or official university delegation...'
                    }
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-[#010736] border border-slate-300 dark:border-[#22396F] text-slate-900 dark:text-white font-medium outline-none focus:ring-2 focus:ring-[#22396F]"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="excuse-file-input"
                    className="font-bold text-slate-700 dark:text-slate-200 block mb-1"
                  >
                    {t.uploadExcuseDoc}
                  </label>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setExcuseFileName('hospital_medical_report.pdf')}
                      className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-[#010736] text-slate-700 dark:text-slate-200 text-xs font-bold border border-slate-300 dark:border-[#22396F] flex items-center gap-1.5"
                    >
                      <Paperclip className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        {excuseFileName || (language === 'ar' ? 'إرفاق التقرير الطبي' : 'Attach PDF Document')}
                      </span>
                    </button>
                    {excuseFileName && (
                      <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold">
                        ✓ Ready
                      </span>
                    )}
                  </div>
                </div>

                <div className="pt-2 flex gap-2">
                  <button
                    type="button"
                    onClick={() => setIsExcuseModalOpen(false)}
                    className="py-2.5 px-3 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#010736] text-xs font-semibold"
                  >
                    {t.cancel}
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 rounded-xl bg-[#22396F] hover:bg-[#010736] text-[#FCF1D0] font-bold text-xs sm:text-sm transition-colors shadow-sm"
                  >
                    {language === 'ar' ? 'إرسال العذر للاعتماد' : 'Submit Excuse For Approval'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
