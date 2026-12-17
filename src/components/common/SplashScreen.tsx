import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { GraduationCap, ShieldCheck, Sparkles } from 'lucide-react';

interface SplashScreenProps {
  onFinish?: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const { language } = useApp();
  const [progress, setProgress] = useState(15);
  const [statusStep, setStatusStep] = useState(0);

  const stepsEn = [
    'Connecting to Secure Campus SIS...',
    'Verifying Student Credentials & Biometrics...',
    'Syncing Credit Hours & Gradebooks...',
    'Ready for Session',
  ];

  const stepsAr = [
    'الاتصال بالنظام الأكاديمي الموحد SIS...',
    'التحقق من بيانات الطالب والبصمة الذكية...',
    'مزامنة الساعات المعتمدة وسجل الدرجات...',
    'جاهز لبدء الجلسة الأكاديمية',
  ];

  const steps = language === 'ar' ? stepsAr : stepsEn;

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setProgress(45);
      setStatusStep(1);
    }, 450);

    const timer2 = setTimeout(() => {
      setProgress(80);
      setStatusStep(2);
    }, 950);

    const timer3 = setTimeout(() => {
      setProgress(100);
      setStatusStep(3);
    }, 1450);

    const timer4 = setTimeout(() => {
      if (onFinish) {
        onFinish();
      }
    }, 1800);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-b from-[#010736] via-[#0D1C42] to-[#22396F] flex flex-col items-center justify-between p-6 text-white overflow-hidden select-none animate-in fade-in duration-300">
      {/* Background Ambience */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-[#22396F]/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-[#FCF1D0]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Branding Tag */}
      <div className="pt-6 flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[#FCF1D0]/90 uppercase">
        <ShieldCheck className="w-4 h-4 text-[#FCF1D0]" />
        <span>{language === 'ar' ? 'بوابة الطالب المعتمدة' : 'Official Student Portal'}</span>
      </div>

      {/* Center Crest & Logo */}
      <div className="flex flex-col items-center text-center space-y-4">
        {/* Animated University Seal */}
        <div className="relative">
          <div className="w-24 h-24 rounded-3xl bg-gradient-to-tr from-[#010736] via-[#0D1C42] to-[#22396F] flex items-center justify-center shadow-2xl shadow-black/40 ring-2 ring-[#FCF1D0]/40 animate-pulse">
            <GraduationCap className="w-12 h-12 text-[#FCF1D0]" />
          </div>
          <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-[#FCF1D0]/20 flex items-center justify-center backdrop-blur-xs ring-1 ring-[#FCF1D0]/50">
            <Sparkles className="w-3.5 h-3.5 text-[#FCF1D0]" />
          </div>
        </div>

        {/* Brand Name */}
        <div>
          <h1 className="text-3xl font-black tracking-tight text-white">
            uni<span className="text-[#FCF1D0] ml-1">flow</span>
          </h1>
          <p className="text-xs text-[#FCF1D0]/80 font-medium tracking-wide mt-1">
            {language === 'ar' ? 'المنظومة الأكاديمية الذكية للطلاب' : 'Smart Student Information System'}
          </p>
        </div>
      </div>

      {/* Bottom Loading Progress Indicator */}
      <div className="w-full max-w-xs space-y-3 pb-8">
        <div className="flex items-center justify-between text-xs text-[#FCF1D0]/90 font-medium">
          <span className="truncate max-w-[210px]">{steps[statusStep]}</span>
          <span className="font-mono font-bold text-[#FCF1D0]">{progress}%</span>
        </div>

        {/* Progress Bar */}
        <div className="h-2 w-full bg-[#010736]/60 rounded-full overflow-hidden p-0.5 border border-[#22396F]/40">
          <div
            className="h-full bg-gradient-to-r from-[#22396F] via-[#22396F] to-[#FCF1D0] rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Skip button */}
        <div className="text-center pt-2">
          <button
            onClick={() => onFinish && onFinish()}
            className="text-[11px] text-[#FCF1D0]/70 hover:text-[#FCF1D0] transition-colors underline font-medium"
          >
            {language === 'ar' ? 'تخطي والبدء فوراً' : 'Tap to skip'}
          </button>
        </div>
      </div>
    </div>
  );
};
