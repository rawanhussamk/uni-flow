import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  GraduationCap,
  Fingerprint,
  Eye,
  EyeOff,
  Lock,
  User,
  AlertCircle,
  CheckCircle2,
  Sparkles,
  Sun,
  Moon,
  Globe,
  ShieldCheck,
  Type,
} from 'lucide-react';

export const LoginScreen: React.FC = () => {
  const {
    login,
    biometricLogin,
    setShowSplash,
    theme,
    toggleTheme,
    textSize,
    toggleTextSize,
    language,
    setLanguage,
    showToast,
    t,
  } = useApp();

  const [studentId, setStudentId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);

  // Biometric scanner modal simulation state
  const [isScanningBiometric, setIsScanningBiometric] = useState(false);
  const [biometricStatus, setBiometricStatus] = useState<'idle' | 'scanning' | 'success' | 'failed'>('idle');

  // Forgot password flow
  const [isForgotPasswordOpen, setIsForgotPasswordOpen] = useState(false);
  const [recoveryEmail, setRecoveryEmail] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [recoveryStep, setRecoveryStep] = useState<1 | 2 | 3>(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (isLocked) {
      setErrorMessage(
        language === 'ar'
          ? 'تم تعليق محاولات تسجيل الدخول مؤقتاً لحماية حسابك الجامعي. يرجى الانتظار.'
          : 'Too many failed attempts. Login is temporarily throttled to protect your student account.'
      );
      showToast(
        language === 'ar' ? 'محاولات دخول مقفلة مؤقتاً' : 'Account temporarily throttled',
        'error'
      );
      return;
    }

    if (!studentId.trim() || !password.trim()) {
      const msg =
        language === 'ar'
          ? 'يرجى إدخال الرقم الجامعي وكلمة المرور للمتابعة.'
          : 'Please enter both your Student ID and Password.';
      setErrorMessage(msg);
      showToast(msg, 'warning');
      return;
    }

    const success = login(studentId, password);
    if (!success) {
      const nextFailures = failedAttempts + 1;
      setFailedAttempts(nextFailures);
      if (nextFailures >= 3) {
        setIsLocked(true);
        setTimeout(() => {
          setIsLocked(false);
          setFailedAttempts(0);
        }, 15000);
      }
      const msg =
        language === 'ar'
          ? 'بيانات الدخول غير صحيحة. يرجى التأكد من الرقم الجامعي وكلمة المرور.'
          : 'Invalid credentials. Please verify your Student ID and Password.';
      setErrorMessage(msg);
      showToast(msg, 'error');
    } else {
      showToast(
        language === 'ar' ? 'مرحباً بك مجدداً في بوابة uni flow!' : 'Welcome back to uni flow!',
        'success'
      );
    }
  };

  const triggerBiometricScan = () => {
    setIsScanningBiometric(true);
    setBiometricStatus('scanning');

    setTimeout(() => {
      setBiometricStatus('success');
      showToast(
        language === 'ar'
          ? 'تمت المصادقة الحيوية بنجاح عبر بصمة الإصبع'
          : 'Biometric fingerprint identity verified',
        'success'
      );
      setTimeout(() => {
        setIsScanningBiometric(false);
        biometricLogin();
      }, 700);
    }, 1200);
  };

  const handleSendOtp = () => {
    if (!recoveryEmail.trim() || !recoveryEmail.includes('@')) {
      showToast(
        language === 'ar' ? 'يرجى إدخال بريد جامعي صحيح' : 'Please enter a valid university email',
        'warning'
      );
      return;
    }
    setRecoveryStep(2);
    showToast(
      language === 'ar' ? 'تم إرسال رمز التحقق إلى بريدك' : 'OTP verification code sent',
      'info'
    );
  };

  const handleVerifyOtp = () => {
    if (otpCode.length < 4) {
      showToast(
        language === 'ar' ? 'يرجى إدخال رمز التحقق المكون من 6 أرقام' : 'Please enter the 6-digit code',
        'warning'
      );
      return;
    }
    setRecoveryStep(3);
  };

  const handleCompleteReset = () => {
    if (newPassword.length < 6) {
      showToast(
        language === 'ar' ? 'كلمة المرور يجب أن لا تقل عن 6 أحرف' : 'Password must be at least 6 characters',
        'warning'
      );
      return;
    }
    setPassword(newPassword);
    setIsForgotPasswordOpen(false);
    setRecoveryStep(1);
    setErrorMessage('');
    showToast(
      language === 'ar' ? 'تم تحديث كلمة المرور بنجاح. يمكنك الدخول الآن.' : 'Password reset successfully.',
      'success'
    );
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-[#010736] text-slate-800 dark:text-slate-100 flex flex-col justify-center items-center p-4 relative overflow-hidden select-none transition-colors duration-200">
      {/* Background Ambience & Glow with #22396F & #FCF1D0 */}
      <div className="absolute top-0 -left-20 w-96 h-96 bg-[#22396F]/10 dark:bg-[#22396F]/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 -right-20 w-96 h-96 bg-[#0D1C42]/10 dark:bg-[#0D1C42]/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#FCF1D0]/20 dark:bg-[#FCF1D0]/5 rounded-full blur-3xl pointer-events-none" />

      {/* Top Bar: Theme, Text Size, Language & Splash Trigger */}
      <header className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between max-w-sm mx-auto" role="toolbar" aria-label="Login screen utilities">
        <button
          type="button"
          onClick={() => setShowSplash(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-[#0D1C42]/90 hover:bg-slate-50 dark:hover:bg-[#22396F] text-[#010736] dark:text-[#FCF1D0] text-xs font-bold backdrop-blur-md border border-slate-300 dark:border-[#22396F]/70 transition-all active:scale-95 shadow-xs"
          title="Play splash screen intro"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#22396F] dark:text-[#FCF1D0]" aria-hidden="true" />
          <span>{language === 'ar' ? 'شاشة البداية' : 'Splash'}</span>
        </button>

        <div className="flex items-center gap-1.5">
          {/* Text Size Accessibility Toggle */}
          <button
            type="button"
            onClick={() => {
              toggleTextSize();
              showToast(
                textSize === 'normal'
                  ? (language === 'ar' ? 'تم تكبير الخط (115%)' : 'Font size: Large')
                  : textSize === 'large'
                  ? (language === 'ar' ? 'تم تكبير الخط (130%)' : 'Font size: Extra Large')
                  : (language === 'ar' ? 'الخط القياسي (100%)' : 'Font size: Standard'),
                'info'
              );
            }}
            className="p-2 rounded-full bg-white dark:bg-[#0D1C42]/90 hover:bg-slate-50 dark:hover:bg-[#22396F] text-[#010736] dark:text-[#FCF1D0] text-xs font-bold backdrop-blur-md border border-slate-300 dark:border-[#22396F]/70 transition-all active:scale-95 shadow-xs flex items-center gap-0.5"
            title={`${t.textSize}: ${textSize}`}
            aria-label={`${t.textSize}: ${textSize}`}
          >
            <Type className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-[10px] font-mono font-black">{textSize === 'normal' ? 'A' : textSize === 'large' ? 'A+' : 'A++'}</span>
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-full bg-white dark:bg-[#0D1C42]/90 hover:bg-slate-50 dark:hover:bg-[#22396F] text-[#010736] dark:text-[#FCF1D0] text-xs backdrop-blur-md border border-slate-300 dark:border-[#22396F]/70 transition-all active:scale-95 shadow-xs"
            title="Toggle Theme"
            aria-label={theme === 'dark' ? 'Switch to Light theme' : 'Switch to Dark theme'}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-[#FCF1D0]" aria-hidden="true" /> : <Moon className="w-4 h-4 text-[#22396F]" aria-hidden="true" />}
          </button>

          {/* Language Toggle */}
          <button
            type="button"
            onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
            className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-white dark:bg-[#0D1C42]/90 hover:bg-slate-50 dark:hover:bg-[#22396F] text-[#010736] dark:text-[#FCF1D0] text-xs font-bold backdrop-blur-md border border-slate-300 dark:border-[#22396F]/70 transition-all active:scale-95 shadow-xs"
            aria-label={language === 'en' ? 'تبديل إلى العربية' : 'Switch to English'}
          >
            <Globe className="w-3.5 h-3.5 text-[#22396F] dark:text-[#FCF1D0]" aria-hidden="true" />
            <span>{language === 'en' ? 'عربي' : 'EN'}</span>
          </button>
        </div>
      </header>

      {/* Main Login Card */}
      <div className="w-full max-w-sm bg-white dark:bg-[#0D1C42] rounded-3xl p-6 shadow-xl border border-slate-300 dark:border-[#22396F]/70 relative z-10 animate-in fade-in zoom-in-95 duration-200">
        {/* University Crest Header */}
        <div className="text-center mb-5">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-gradient-to-tr from-[#010736] via-[#0D1C42] to-[#22396F] flex items-center justify-center text-[#FCF1D0] shadow-lg shadow-black/20 mb-3 ring-2 ring-[#FCF1D0]/40" aria-hidden="true">
            <GraduationCap className="w-8 h-8 text-[#FCF1D0]" />
          </div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
            uni<span className="text-[#22396F] dark:text-[#FCF1D0] ml-1">flow</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-200 font-semibold mt-1">
            {language === 'ar' ? 'بوابة تسجيل دخول الطلاب المعتمدة' : 'Official Student Portal Access'}
          </p>
        </div>

        {/* Quick 1-Click Student Demo Credentials */}
        <div className="mb-4 p-3.5 rounded-2xl bg-slate-50 dark:bg-[#010736] border border-slate-300 dark:border-[#22396F] text-xs">
          <div className="flex items-center justify-between text-[#010736] dark:text-[#FCF1D0] font-extrabold mb-1.5">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#22396F] dark:text-[#FCF1D0]" aria-hidden="true" />
              <span>{language === 'ar' ? 'حساب تجريبي للطالب:' : 'Student Demo Access:'}</span>
            </span>
            <span className="text-xs text-[#22396F] dark:text-[#FCF1D0] font-mono font-bold">ID: 202301842</span>
          </div>
          <button
            type="button"
            onClick={() => {
              setStudentId('202301842');
              setPassword('pass123');
              showToast(
                language === 'ar'
                  ? 'تم تجهيز بيانات الطالب: سارة إبراهيم'
                  : 'Loaded credentials for Sarah Ibrahim',
                'info'
              );
            }}
            className="w-full py-2 px-3 rounded-xl bg-[#22396F] hover:bg-[#010736] text-[#FCF1D0] font-bold text-xs transition-all flex items-center justify-center gap-1.5 shadow-xs active:scale-[0.98] border border-[#22396F]"
          >
            <span>🎓 {language === 'ar' ? 'تعبئة بيانات الطالب بنقرة واحدة' : 'Auto-Fill Student Credentials'}</span>
          </button>
        </div>

        {/* Error Feedback Message */}
        {errorMessage && (
          <div
            role="alert"
            aria-live="assertive"
            className="mb-4 p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-300 dark:border-rose-900 flex items-start gap-2.5 text-rose-900 dark:text-rose-200 text-xs sm:text-sm font-semibold animate-in slide-in-from-top-1"
          >
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-rose-600 dark:text-rose-400" aria-hidden="true" />
            <p className="leading-snug">{errorMessage}</p>
          </div>
        )}

        {/* Credential Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Student ID Field */}
          <div>
            <label
              htmlFor="student-id-field"
              className="block text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 mb-1.5"
            >
              {t.studentId}
            </label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
                <User className="w-4 h-4" aria-hidden="true" />
              </div>
              <input
                id="student-id-field"
                type="text"
                value={studentId}
                onChange={(e) => {
                  setStudentId(e.target.value);
                  if (errorMessage) setErrorMessage('');
                }}
                placeholder="e.g. 202301842"
                aria-required="true"
                aria-invalid={Boolean(errorMessage)}
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 dark:bg-[#010736] border border-slate-300 dark:border-[#22396F] text-xs sm:text-sm font-bold text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#22396F] transition-all font-mono"
                disabled={isLocked}
              />
            </div>
          </div>

          {/* Password Field */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="password-field"
                className="block text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200"
              >
                {t.password}
              </label>
              <button
                type="button"
                onClick={() => setIsForgotPasswordOpen(true)}
                className="text-xs font-bold text-[#22396F] dark:text-[#FCF1D0] hover:underline"
              >
                {t.forgotPassword}
              </button>
            </div>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500">
                <Lock className="w-4 h-4" aria-hidden="true" />
              </div>
              <input
                id="password-field"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errorMessage) setErrorMessage('');
                }}
                placeholder="••••••••"
                aria-required="true"
                aria-invalid={Boolean(errorMessage)}
                className="w-full pl-9 pr-10 py-2.5 rounded-xl bg-slate-50 dark:bg-[#010736] border border-slate-300 dark:border-[#22396F] text-xs sm:text-sm font-bold text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#22396F] transition-all"
                disabled={isLocked}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" aria-hidden="true" /> : <Eye className="w-4 h-4" aria-hidden="true" />}
              </button>
            </div>
          </div>

          {/* Remember Me */}
          <div className="flex items-center justify-between text-xs sm:text-sm pt-0.5">
            <label className="flex items-center gap-2 cursor-pointer text-slate-700 dark:text-slate-200 font-bold">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded text-[#22396F] focus:ring-[#22396F] w-4 h-4"
              />
              <span>{t.rememberMe}</span>
            </label>
          </div>

          {/* Sign In Primary Button */}
          <button
            type="submit"
            disabled={isLocked}
            className="w-full py-2.5 sm:py-3 px-4 rounded-xl bg-[#22396F] hover:bg-[#010736] active:scale-[0.98] text-[#FCF1D0] text-xs sm:text-sm font-bold shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50 border border-[#22396F]"
          >
            <span>{t.login}</span>
          </button>
        </form>

        {/* Divider */}
        <div className="relative my-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-300 dark:border-[#22396F]/50" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-white dark:bg-[#0D1C42] px-2 text-slate-600 dark:text-slate-300 font-bold tracking-wider">
              {language === 'ar' ? 'أو عبر البصمة الحيوية' : 'or authenticate with'}
            </span>
          </div>
        </div>

        {/* Biometric Fingerprint Button */}
        <button
          type="button"
          onClick={triggerBiometricScan}
          className="w-full py-2.5 px-4 rounded-xl border border-[#22396F]/50 dark:border-[#FCF1D0]/40 bg-[#FCF1D0]/30 hover:bg-[#FCF1D0]/50 dark:bg-[#010736]/60 dark:hover:bg-[#010736] text-[#010736] dark:text-[#FCF1D0] font-bold text-xs flex items-center justify-center gap-2 transition-all active:scale-[0.98] shadow-xs"
        >
          <Fingerprint className="w-5 h-5 text-[#22396F] dark:text-[#FCF1D0] animate-pulse" />
          <span>{t.biometricLogin}</span>
        </button>
      </div>

      {/* Biometric Scanner Modal Simulation */}
      {isScanningBiometric && (
        <div className="fixed inset-0 z-50 bg-[#010736]/80 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white dark:bg-[#0D1C42] rounded-3xl p-6 max-w-xs w-full text-center shadow-2xl border border-slate-200 dark:border-[#22396F] animate-in zoom-in-95">
            <div className="relative w-24 h-24 mx-auto mb-4 flex items-center justify-center">
              <div
                className={`absolute inset-0 rounded-full border-2 ${
                  biometricStatus === 'success'
                    ? 'border-[#FCF1D0] bg-[#FCF1D0]/20 animate-ping'
                    : 'border-[#22396F] animate-pulse'
                }`}
              />
              <div
                className={`w-18 h-18 rounded-full flex items-center justify-center transition-all ${
                  biometricStatus === 'success'
                    ? 'bg-[#22396F] text-[#FCF1D0]'
                    : 'bg-[#FCF1D0]/30 dark:bg-[#010736] text-[#22396F] dark:text-[#FCF1D0]'
                }`}
              >
                {biometricStatus === 'success' ? (
                  <CheckCircle2 className="w-10 h-10 text-[#FCF1D0]" />
                ) : (
                  <Fingerprint className="w-10 h-10 animate-pulse text-[#22396F] dark:text-[#FCF1D0]" />
                )}
              </div>
            </div>

            <h3 className="font-extrabold text-sm text-slate-900 dark:text-white mb-1">
              {biometricStatus === 'success'
                ? (language === 'ar' ? 'تمت مطابقة البصمة بنجاح' : 'Fingerprint Verified')
                : (language === 'ar' ? 'جاري قراءة البصمة الذكية...' : 'Scanning Biometric Sensor...')}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-300 mb-4">
              {biometricStatus === 'success'
                ? (language === 'ar' ? 'أهلاً بك يا سارة إبراهيم' : 'Student identity verified: Sarah Ibrahim')
                : (language === 'ar' ? 'ضع إصبعك على مستشعر البصمة للمصادقة' : 'Touch device biometric sensor to authenticate')}
            </p>

            <button
              onClick={() => setIsScanningBiometric(false)}
              className="py-1.5 px-4 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition-colors"
            >
              {t.cancel}
            </button>
          </div>
        </div>
      )}

      {/* Forgot Password Modal */}
      {isForgotPasswordOpen && (
        <div className="fixed inset-0 z-50 bg-[#010736]/80 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white dark:bg-[#0D1C42] rounded-3xl p-6 max-w-sm w-full shadow-2xl border border-slate-200 dark:border-[#22396F] animate-in zoom-in-95">
            <h3 className="font-extrabold text-sm text-slate-900 dark:text-white mb-1">
              {t.resetPassword}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-300 mb-4">
              {recoveryStep === 1 && (language === 'ar' ? 'أدخل بريدك الجامعي لإرسال كود التحقق OTP' : 'Enter your university email to receive a recovery OTP code.')}
              {recoveryStep === 2 && (language === 'ar' ? 'أدخل الرمز المكون من 6 أرقام المرسل لهاتفك أو بريدك' : 'Enter the 6-digit verification code sent to your email.')}
              {recoveryStep === 3 && (language === 'ar' ? 'أدخل كلمة المرور الجديدة لحسابك الجامعي' : 'Choose your new secure university account password.')}
            </p>

            {recoveryStep === 1 && (
              <div className="space-y-3">
                <input
                  type="email"
                  value={recoveryEmail}
                  onChange={(e) => setRecoveryEmail(e.target.value)}
                  placeholder="s.ibrahim@std.university.edu.eg"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#010736] border border-slate-200 dark:border-[#22396F] text-xs font-medium focus:ring-2 focus:ring-[#22396F] outline-none text-slate-900 dark:text-white"
                />
                <button
                  type="button"
                  onClick={handleSendOtp}
                  className="w-full py-2 rounded-xl bg-[#22396F] text-[#FCF1D0] font-bold text-xs hover:bg-[#010736]"
                >
                  {t.sendOtp}
                </button>
              </div>
            )}

            {recoveryStep === 2 && (
              <div className="space-y-3">
                <input
                  type="text"
                  maxLength={6}
                  value={otpCode}
                  onChange={(e) => setOtpCode(e.target.value)}
                  placeholder="849201"
                  className="w-full tracking-widest text-center px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#010736] border border-slate-200 dark:border-[#22396F] text-sm font-mono font-bold focus:ring-2 focus:ring-[#22396F] outline-none text-slate-900 dark:text-white"
                />
                <button
                  type="button"
                  onClick={handleVerifyOtp}
                  className="w-full py-2 rounded-xl bg-[#22396F] text-[#FCF1D0] font-bold text-xs hover:bg-[#010736]"
                >
                  {language === 'ar' ? 'التحقق والمتابعة' : 'Verify Code'}
                </button>
              </div>
            )}

            {recoveryStep === 3 && (
              <div className="space-y-3">
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder={language === 'ar' ? 'كلمة المرور الجديدة' : 'New password (min 6 chars)'}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#010736] border border-slate-200 dark:border-[#22396F] text-xs font-medium focus:ring-2 focus:ring-[#22396F] outline-none text-slate-900 dark:text-white"
                />
                <button
                  type="button"
                  onClick={handleCompleteReset}
                  className="w-full py-2 rounded-xl bg-[#22396F] text-[#FCF1D0] font-bold text-xs hover:bg-[#010736]"
                >
                  {t.verifyAndReset}
                </button>
              </div>
            )}

            <button
              onClick={() => {
                setIsForgotPasswordOpen(false);
                setRecoveryStep(1);
              }}
              className="mt-3 w-full py-1.5 text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 font-medium"
            >
              {t.cancel}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
