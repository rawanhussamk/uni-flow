import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  User,
  Shield,
  Globe,
  Palette,
  Fingerprint,
  Mail,
  Phone,
  Building,
  GraduationCap,
  Calendar,
  Lock,
  LogOut,
  CheckCircle2,
  Send,
  Sparkles,
  ChevronRight,
  Clock,
} from 'lucide-react';

export const AccountProfileView: React.FC = () => {
  const {
    student,
    financial,
    language,
    setLanguage,
    theme,
    setTheme,
    accent,
    setAccent,
    studentRequests,
    createStudentRequest,
    logout,
    t,
  } = useApp();

  const [isChangePassOpen, setIsChangePassOpen] = useState(false);
  const [oldPass, setOldPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [passChanged, setPassChanged] = useState(false);

  // Advisor appointment state
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);
  const [appointmentDate, setAppointmentDate] = useState('2026-10-21');
  const [appointmentTopic, setAppointmentTopic] = useState('Graduation project track advising');
  const [appointmentBooked, setAppointmentBooked] = useState(false);

  // New Student Request state
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [requestType, setRequestType] = useState('Official Academic Transcript (EN)');
  const [requestNotes, setRequestNotes] = useState('');

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPass.length >= 6) {
      setPassChanged(true);
      setTimeout(() => {
        setPassChanged(false);
        setIsChangePassOpen(false);
        setOldPass('');
        setNewPass('');
      }, 1500);
    }
  };

  const handleBookAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    setAppointmentBooked(true);
    setTimeout(() => {
      setAppointmentBooked(false);
      setIsAppointmentOpen(false);
    }, 1800);
  };

  const handleCreateRequest = (e: React.FormEvent) => {
    e.preventDefault();
    createStudentRequest(requestType, requestNotes || 'Standard request submission');
    setIsRequestModalOpen(false);
    setRequestNotes('');
  };

  return (
    <div className="space-y-4 pb-8 animate-in fade-in duration-200">
      {/* Header Banner */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <User className="w-5 h-5 text-blue-600" />
            {t.studentProfile}
          </h2>
          <p className="text-xs text-slate-500">
            {language === 'ar' ? 'الملف الشخصي وإعدادات الأمان والمظهر' : 'Student record, personal settings & advisor services'}
          </p>
        </div>

        <button
          onClick={logout}
          className="py-1.5 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold flex items-center gap-1 transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>{t.logout}</span>
        </button>
      </div>

      {/* Official Student Card */}
      <div className="p-5 rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        <div className="flex items-center gap-3.5 pb-4 border-b border-slate-100 dark:border-slate-800">
          <img
            src={student.avatarUrl}
            alt={student.name}
            className="w-16 h-16 rounded-2xl object-cover ring-2 ring-blue-500/30 shadow-md"
          />
          <div>
            <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
              {language === 'ar' ? student.nameAr : student.name}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 font-mono mt-0.5">
              ID: {student.studentId}
            </p>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 mt-1 inline-block border border-blue-200 dark:border-blue-800">
              {language === 'ar' ? student.academicLevelAr : student.academicLevel}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-700 dark:text-slate-300 font-medium">
          <div>
            <span className="text-slate-500 dark:text-slate-400 text-xs font-bold block">{t.faculty}</span>
            <span className="font-semibold block text-slate-900 dark:text-white">{language === 'ar' ? student.facultyAr : student.faculty}</span>
          </div>
          <div>
            <span className="text-slate-500 dark:text-slate-400 text-xs font-bold block">{t.department}</span>
            <span className="font-semibold block text-slate-900 dark:text-white">{language === 'ar' ? student.departmentAr : student.department}</span>
          </div>
          <div>
            <span className="text-slate-500 dark:text-slate-400 text-xs font-bold block">University Email</span>
            <span className="font-mono text-blue-700 dark:text-blue-300 font-semibold block">{student.email}</span>
          </div>
          <div>
            <span className="text-slate-500 dark:text-slate-400 text-xs font-bold block">Credit Hours (Done / Left)</span>
            <span className="font-mono font-bold block text-slate-900 dark:text-white">
              {student.completedHours} Done · {student.totalDegreeHours - student.completedHours} Left
            </span>
          </div>
        </div>
      </div>

      {/* Academic Advisor Card */}
      <div className="p-4 rounded-3xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 flex items-center justify-center">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                {t.academicAdvisor}
              </span>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                {language === 'ar' ? student.academicAdvisor.nameAr : student.academicAdvisor.name}
              </h4>
              <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                {student.academicAdvisor.title}
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsAppointmentOpen(true)}
            className="py-1.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition-colors shrink-0 shadow-xs"
          >
            {language === 'ar' ? 'حجز موعد' : 'Book Advising'}
          </button>
        </div>

        <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-400 pt-2 border-t border-slate-200/60 dark:border-slate-700">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-slate-500" />
            {student.academicAdvisor.officeHours}
          </span>
          <span>{student.academicAdvisor.office}</span>
        </div>
      </div>

      {/* Settings & Customization (Language, Themes, Password) */}
      <div className="p-5 rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-800 shadow-xs space-y-4">
        <h3 className="font-bold text-xs uppercase tracking-wider text-slate-600 dark:text-slate-400">
          {t.themeAppearance} & {t.languageSetting}
        </h3>

        {/* Language Switch */}
        <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 text-xs">
          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200 font-semibold">
            <Globe className="w-4 h-4 text-blue-600" />
            <span>{t.languageSetting}</span>
          </div>
          <div className="flex gap-1">
            <button
              onClick={() => setLanguage('en')}
              className={`px-3 py-1 rounded-xl text-xs font-bold transition-colors ${
                language === 'en'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              English
            </button>
            <button
              onClick={() => setLanguage('ar')}
              className={`px-3 py-1 rounded-xl text-xs font-bold transition-colors ${
                language === 'ar'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              العربية (RTL)
            </button>
          </div>
        </div>

        {/* Accent Color Picker */}
        <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 text-xs space-y-2">
          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200 font-semibold">
            <Palette className="w-4 h-4 text-blue-600" />
            <span>{t.accentColor}</span>
          </div>
          <div className="flex items-center gap-3">
            {[
              { id: 'blue', bg: 'bg-blue-600' },
              { id: 'indigo', bg: 'bg-indigo-600' },
              { id: 'emerald', bg: 'bg-emerald-600' },
              { id: 'amber', bg: 'bg-amber-600' },
              { id: 'rose', bg: 'bg-rose-600' },
            ].map((c) => (
              <button
                key={c.id}
                onClick={() => setAccent(c.id as any)}
                className={`w-7 h-7 rounded-full ${c.bg} transition-transform ${
                  accent === c.id ? 'ring-4 ring-slate-400 scale-110' : 'opacity-80 hover:opacity-100'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Password & Security */}
        <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 text-xs">
          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200 font-semibold">
            <Lock className="w-4 h-4 text-blue-600" />
            <span>{t.password}</span>
          </div>
          <button
            onClick={() => setIsChangePassOpen(true)}
            className="text-xs font-bold text-blue-600 hover:underline"
          >
            {language === 'ar' ? 'تغيير كلمة المرور' : 'Change Password'}
          </button>
        </div>
      </div>

      {/* University Service Requests */}
      <div className="p-5 rounded-3xl bg-white dark:bg-slate-800/90 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-xs uppercase tracking-wider text-slate-400">
            {t.studentRequests}
          </h3>
          <button
            onClick={() => setIsRequestModalOpen(true)}
            className="text-xs font-bold text-blue-600 hover:underline"
          >
            + {t.submitNewRequest}
          </button>
        </div>

        <div className="space-y-2">
          {studentRequests.map((req) => (
            <div
              key={req.id}
              className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700 text-xs flex items-center justify-between gap-2"
            >
              <div>
                <span className="font-mono text-xs font-semibold text-slate-500 dark:text-slate-400 block">
                  {req.referenceNo} · {req.date}
                </span>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white mt-0.5">
                  {req.type}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 font-medium">{req.notes}</p>
              </div>

              <span
                className={`text-xs font-bold px-2.5 py-0.5 rounded-full capitalize shrink-0 ${
                  req.status === 'approved'
                    ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200 dark:border-blue-800'
                    : 'bg-amber-100 text-amber-800 border border-amber-200'
                }`}
              >
                {req.status.replace('_', ' ')}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Password Change Modal */}
      {isChangePassOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="change-pass-title"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 max-w-sm w-full shadow-2xl border border-slate-200 dark:border-slate-800 space-y-3">
            <h3 id="change-pass-title" className="font-bold text-sm text-slate-900 dark:text-white">
              {language === 'ar' ? 'تغيير كلمة المرور' : 'Change Account Password'}
            </h3>
            {passChanged ? (
              <div role="status" aria-live="polite" className="p-4 text-center text-blue-600 text-xs font-bold">
                <CheckCircle2 className="w-8 h-8 mx-auto mb-1" />
                <span>Password updated successfully!</span>
              </div>
            ) : (
              <form onSubmit={handleChangePassword} className="space-y-3 text-xs">
                <div>
                  <label htmlFor="current-pass-input" className="text-slate-700 dark:text-slate-300 font-semibold block mb-1">
                    Current Password
                  </label>
                  <input
                    id="current-pass-input"
                    type="password"
                    value={oldPass}
                    onChange={(e) => setOldPass(e.target.value)}
                    placeholder="••••••••"
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none text-slate-900 dark:text-white"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="new-pass-input" className="text-slate-700 dark:text-slate-300 font-semibold block mb-1">
                    New Password
                  </label>
                  <input
                    id="new-pass-input"
                    type="password"
                    value={newPass}
                    onChange={(e) => setNewPass(e.target.value)}
                    placeholder="Min 6 characters"
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none text-slate-900 dark:text-white"
                    required
                  />
                </div>
                <div className="flex gap-2 pt-2">
                  <button
                    type="submit"
                    className="flex-1 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition-colors"
                  >
                    {t.save}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsChangePassOpen(false)}
                    className="py-2 px-3 text-slate-600 dark:text-slate-400 hover:text-slate-900 text-xs font-semibold"
                  >
                    {t.cancel}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Advisor Appointment Modal */}
      {isAppointmentOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="advisor-modal-title"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 max-w-sm w-full shadow-2xl border border-slate-200 dark:border-slate-800 space-y-3">
            <h3 id="advisor-modal-title" className="font-bold text-sm text-slate-900 dark:text-white">
              {t.bookAppointment}
            </h3>
            {appointmentBooked ? (
              <div role="status" aria-live="polite" className="p-4 text-center text-blue-600 text-xs font-bold">
                <CheckCircle2 className="w-8 h-8 mx-auto mb-1" />
                <span>Advising session booked with Prof. Hazem!</span>
              </div>
            ) : (
              <form onSubmit={handleBookAppointment} className="space-y-3 text-xs">
                <div>
                  <label htmlFor="advising-date-select" className="text-slate-700 dark:text-slate-300 font-semibold block mb-1">
                    Select Date & Slot
                  </label>
                  <select
                    id="advising-date-select"
                    value={appointmentDate}
                    onChange={(e) => setAppointmentDate(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none text-slate-900 dark:text-white font-medium"
                  >
                    <option value="2026-10-21">Wednesday Oct 21 - 11:30 AM</option>
                    <option value="2026-10-26">Monday Oct 26 - 12:00 PM</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="advising-topic-input" className="text-slate-700 dark:text-slate-300 font-semibold block mb-1">
                    Advising Discussion Topic
                  </label>
                  <input
                    id="advising-topic-input"
                    type="text"
                    value={appointmentTopic}
                    onChange={(e) => setAppointmentTopic(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none text-slate-900 dark:text-white font-medium"
                    required
                  />
                </div>
                <div className="flex gap-2 pt-2">
                  <button
                    type="submit"
                    className="flex-1 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition-colors"
                  >
                    Confirm Booking
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsAppointmentOpen(false)}
                    className="py-2 px-3 text-slate-600 dark:text-slate-400 text-xs font-semibold"
                  >
                    {t.cancel}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* New Request Modal */}
      {isRequestModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="new-request-title"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-5 max-w-sm w-full shadow-2xl border border-slate-200 dark:border-slate-800 space-y-3">
            <h3 id="new-request-title" className="font-bold text-sm text-slate-900 dark:text-white">
              {t.submitNewRequest}
            </h3>
            <form onSubmit={handleCreateRequest} className="space-y-3 text-xs">
              <div>
                <label htmlFor="service-type-select" className="text-slate-700 dark:text-slate-300 font-semibold block mb-1">
                  Service Type
                </label>
                <select
                  id="service-type-select"
                  value={requestType}
                  onChange={(e) => setRequestType(e.target.value)}
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none text-slate-900 dark:text-white font-medium"
                >
                  <option value="Official Academic Transcript (EN)">Official Academic Transcript (EN)</option>
                  <option value="Enrollment Verification Certificate">Enrollment Verification Certificate</option>
                  <option value="Military Service Postponement Form">Military Service Postponement Form</option>
                  <option value="Medical Excuse Verification">Medical Excuse Verification</option>
                </select>
              </div>
              <div>
                <label htmlFor="request-notes-textarea" className="text-slate-700 dark:text-slate-300 font-semibold block mb-1">
                  Purpose / Notes
                </label>
                <textarea
                  id="request-notes-textarea"
                  rows={2}
                  value={requestNotes}
                  onChange={(e) => setRequestNotes(e.target.value)}
                  placeholder="Specify recipient entity or purpose..."
                  className="w-full p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 outline-none text-slate-900 dark:text-white font-medium"
                />
              </div>
              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs transition-colors"
                >
                  Submit Request
                </button>
                <button
                  type="button"
                  onClick={() => setIsRequestModalOpen(false)}
                  className="py-2 px-3 text-slate-600 dark:text-slate-400 text-xs font-semibold"
                >
                  {t.cancel}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
