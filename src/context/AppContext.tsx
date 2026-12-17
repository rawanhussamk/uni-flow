import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Role,
  Language,
  ThemeMode,
  TextSize,
  AccentColor,
  StudentProfile,
  FinancialInfo,
  Transaction,
  Course,
  RegisteredCourse,
  Quiz,
  QuestionBankItem,
  OnlineMeeting,
  CourseMaterial,
  Assignment,
  AttendanceRecord,
  AttendanceMethod,
  CourseGradebook,
  SemesterHistory,
  DegreeCurriculumCourse,
  Announcement,
  UniversityAlert,
  StudentRequest,
} from '../types';
import {
  mockStudent,
  mockFinancial,
  mockTransactions,
  mockCoursesCatalog,
  initialRegisteredCourses,
  mockQuizzes,
  mockQuestionBank,
  mockMeetings,
  mockMaterials,
  mockAssignments,
  mockAttendanceRecords,
  initialGradebooks,
  mockSemesterHistories,
  mockProgramCurriculum,
  mockAnnouncements,
  mockAlerts,
  mockStudentRequests,
} from '../data/mockData';
import { translations } from '../data/translations';

interface ToastData {
  id: string;
  message: string;
  type: 'success' | 'warning' | 'error' | 'info';
}

interface AppContextType {
  // Auth & Role (Student Only)
  isAuthenticated: boolean;
  setIsAuthenticated: (val: boolean) => void;
  role: Role;
  setRole: (r: Role) => void;
  login: (id: string, pass: string) => boolean;
  biometricLogin: () => void;
  logout: () => void;

  // Splash Screen
  showSplash: boolean;
  setShowSplash: (show: boolean) => void;

  // Preferences & Localization
  language: Language;
  setLanguage: (lang: Language) => void;
  t: typeof translations['en'];
  theme: ThemeMode;
  setTheme: (t: ThemeMode) => void;
  toggleTheme: () => void;
  textSize: TextSize;
  setTextSize: (s: TextSize) => void;
  toggleTextSize: () => void;
  accent: AccentColor;
  setAccent: (a: AccentColor) => void;
  deviceFrame: 'mobile' | 'expanded';
  setDeviceFrame: (frame: 'mobile' | 'expanded') => void;

  // Navigation & Drawers
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isSideMenuOpen: boolean;
  setIsSideMenuOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isAlertModalOpen: boolean;
  setIsAlertModalOpen: (open: boolean) => void;

  // Feedback & Toast notifications
  toast: ToastData | null;
  showToast: (message: string, type?: 'success' | 'warning' | 'error' | 'info') => void;
  clearToast: () => void;

  // Data & Mutators
  student: StudentProfile;
  financial: FinancialInfo;
  transactions: Transaction[];
  addPayment: (amount: number, method: Transaction['method'], referenceNo?: string) => void;
  
  // Registration & Courses
  catalogCourses: Course[];
  registeredCourses: RegisteredCourse[];
  registerCourse: (course: Course) => { success: boolean; message: string };
  dropCourse: (courseId: string) => { success: boolean; message: string };
  
  // E-Learning
  quizzes: Quiz[];
  recordQuizResult: (quizId: string, score: number) => void;
  questionBank: QuestionBankItem[];
  meetings: OnlineMeeting[];
  materials: CourseMaterial[];
  toggleMaterialOffline: (id: string) => void;
  assignments: Assignment[];
  submitAssignment: (asgId: string, fileName: string) => void;

  // Attendance (Supports Multiple Methods)
  attendanceRecords: AttendanceRecord[];
  recordQrAttendance: (sessionCode: string, courseCode: string, sessionType: 'Lecture' | 'Section') => { success: boolean; message: string };
  recordAttendanceMethod: (
    method: AttendanceMethod,
    sessionCode: string,
    courseCode: string,
    sessionType: 'Lecture' | 'Section',
    meta?: { pinCode?: string; location?: string; reason?: string }
  ) => { success: boolean; message: string };
  submitAbsenceExcuse: (
    courseCode: string,
    sessionType: 'Lecture' | 'Section',
    reason: string,
    fileMockName?: string
  ) => { success: boolean; message: string };
  
  // Grades
  gradebooks: CourseGradebook[];
  updateGradeItem: (courseCode: string, itemId: string, newMark: number) => void;
  requestGradeReview: (courseCode: string, reason: string) => void;

  // History
  semesterHistories: SemesterHistory[];
  programCurriculum: DegreeCurriculumCourse[];

  // Alerts & Announcements
  announcements: Announcement[];
  alerts: UniversityAlert[];
  unreadAlertCount: number;
  markAlertRead: (id: string) => void;
  markAllAlertsRead: () => void;

  // Student Requests
  studentRequests: StudentRequest[];
  createStudentRequest: (type: string, notes: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [showSplash, setShowSplash] = useState<boolean>(true);
  const [role, setRole] = useState<Role>('student');
  const [language, setLanguage] = useState<Language>('en');
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('uniflow_theme');
    return saved === 'dark' ? 'dark' : 'light';
  });
  const [textSize, setTextSizeState] = useState<TextSize>(() => {
    const saved = localStorage.getItem('uniflow_textsize');
    return (saved as TextSize) || 'normal';
  });
  const [accent, setAccent] = useState<AccentColor>('blue');
  const [deviceFrame, setDeviceFrame] = useState<'mobile' | 'expanded'>('mobile');
  const [activeTab, setActiveTab] = useState<string>('home');
  const [isSideMenuOpen, setIsSideMenuOpen] = useState<boolean>(false);
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isAlertModalOpen, setIsAlertModalOpen] = useState<boolean>(false);

  // Toast feedback state
  const [toast, setToast] = useState<ToastData | null>(null);

  const showToast = (message: string, type: 'success' | 'warning' | 'error' | 'info' = 'info') => {
    const id = `toast_${Date.now()}`;
    setToast({ id, message, type });
  };

  const clearToast = () => {
    setToast(null);
  };

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'light' ? 'dark' : 'light';
      localStorage.setItem('uniflow_theme', next);
      return next;
    });
  };

  const setTextSize = (size: TextSize) => {
    setTextSizeState(size);
    localStorage.setItem('uniflow_textsize', size);
    document.documentElement.setAttribute('data-text-size', size);
  };

  const toggleTextSize = () => {
    setTextSizeState((prev) => {
      const next = prev === 'normal' ? 'large' : prev === 'large' ? 'xlarge' : 'normal';
      localStorage.setItem('uniflow_textsize', next);
      document.documentElement.setAttribute('data-text-size', next);
      return next;
    });
  };

  // Sync theme with HTML document
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Sync text size with HTML document
  useEffect(() => {
    document.documentElement.setAttribute('data-text-size', textSize);
  }, [textSize]);

  // Data states
  const [student, setStudent] = useState<StudentProfile>(mockStudent);
  const [financial, setFinancial] = useState<FinancialInfo>(mockFinancial);
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions);
  const [catalogCourses] = useState<Course[]>(mockCoursesCatalog);
  const [registeredCourses, setRegisteredCourses] = useState<RegisteredCourse[]>(initialRegisteredCourses);
  const [quizzes, setQuizzes] = useState<Quiz[]>(mockQuizzes);
  const [questionBank] = useState<QuestionBankItem[]>(mockQuestionBank);
  const [meetings] = useState<OnlineMeeting[]>(mockMeetings);
  const [materials, setMaterials] = useState<CourseMaterial[]>(mockMaterials);
  const [assignments, setAssignments] = useState<Assignment[]>(mockAssignments);
  const [attendanceRecords, setAttendanceRecords] = useState<AttendanceRecord[]>(mockAttendanceRecords);
  const [gradebooks, setGradebooks] = useState<CourseGradebook[]>(initialGradebooks);
  const [semesterHistories] = useState<SemesterHistory[]>(mockSemesterHistories);
  const [programCurriculum] = useState<DegreeCurriculumCourse[]>(mockProgramCurriculum);
  const [announcements] = useState<Announcement[]>(mockAnnouncements);
  const [alerts, setAlerts] = useState<UniversityAlert[]>(mockAlerts);
  const [studentRequests, setStudentRequests] = useState<StudentRequest[]>(mockStudentRequests);

  // Set RTL direction attribute on root container when Arabic is chosen
  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const t = translations[language];

  // Auth methods
  const login = (id: string, pass: string) => {
    if (id.trim() && pass.trim()) {
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const biometricLogin = () => {
    setIsAuthenticated(true);
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  // Financial mutator
  const addPayment = (amount: number, method: Transaction['method'], referenceNo?: string) => {
    const ref = referenceNo || `TX-${Math.floor(100000 + Math.random() * 900000)}`;
    const newTx: Transaction = {
      id: `tx_${Date.now()}`,
      referenceNo: ref,
      date: new Date().toISOString().split('T')[0],
      title: `${method.toUpperCase()} Payment - ${amount.toLocaleString()} LE`,
      titleAr: `سداد مبلغ ${amount.toLocaleString()} ج.م عبر ${method}`,
      amount,
      method,
      status: 'completed',
      semester: financial.currentSemester,
      receiptUrl: `#receipt-${ref}`,
    };

    setTransactions((prev) => [newTx, ...prev]);
    setFinancial((prev) => {
      const updatedBalance = prev.studentBalance + amount;
      return {
        ...prev,
        studentBalance: parseFloat(updatedBalance.toFixed(2)),
        paidAmount: prev.paidAmount + amount,
      };
    });
  };

  // Course registration mutator
  const registerCourse = (course: Course): { success: boolean; message: string } => {
    // Check if already registered
    if (registeredCourses.some((c) => c.id === course.id)) {
      return { success: false, message: 'You are already registered for this course.' };
    }

    // Check credit hours limit
    const currentCredits = registeredCourses.reduce((sum, c) => sum + c.creditHours, 0);
    if (currentCredits + course.creditHours > student.permittedHours) {
      return {
        success: false,
        message: `Adding this course exceeds your maximum permitted limit of ${student.permittedHours} credit hours.`,
      };
    }

    // Check timetable conflict
    const hasConflict = registeredCourses.some((existing) =>
      existing.schedule.some((s1) =>
        course.schedule.some(
          (s2) =>
            s1.day === s2.day &&
            ((s2.startTime >= s1.startTime && s2.startTime < s1.endTime) ||
              (s2.endTime > s1.startTime && s2.endTime <= s1.endTime))
        )
      )
    );

    if (hasConflict) {
      return {
        success: false,
        message: 'Timetable conflict detected! This course overlaps with an existing scheduled lecture/section.',
      };
    }

    const newRegistered: RegisteredCourse = {
      ...course,
      registrationDate: new Date().toISOString().split('T')[0],
      attendance: {
        lecturesAttended: 0,
        lecturesAbsent: 0,
        lecturesTotal: 0,
        sectionsAttended: 0,
        sectionsAbsent: 0,
        sectionsTotal: 0,
        absenceLimit: 4,
        status: 'safe',
      },
      currentGradeScore: 100,
      letterGrade: 'A+',
    };

    setRegisteredCourses((prev) => [...prev, newRegistered]);
    setStudent((prev) => ({
      ...prev,
      registeredHours: prev.registeredHours + course.creditHours,
    }));

    return { success: true, message: `Successfully registered for ${course.code} - ${course.title}!` };
  };

  const dropCourse = (courseId: string): { success: boolean; message: string } => {
    const courseToDrop = registeredCourses.find((c) => c.id === courseId);
    if (!courseToDrop) {
      return { success: false, message: 'Course not found in registered list.' };
    }

    setRegisteredCourses((prev) => prev.filter((c) => c.id !== courseId));
    setStudent((prev) => ({
      ...prev,
      registeredHours: Math.max(0, prev.registeredHours - courseToDrop.creditHours),
    }));

    return { success: true, message: `Dropped ${courseToDrop.code} from current registration.` };
  };

  // Quizzes
  const recordQuizResult = (quizId: string, score: number) => {
    setQuizzes((prev) =>
      prev.map((q) =>
        q.id === quizId
          ? {
              ...q,
              attemptsUsed: q.attemptsUsed + 1,
              lastScore: score,
              status: 'completed',
            }
          : q
      )
    );
  };

  // Material offline caching
  const toggleMaterialOffline = (id: string) => {
    setMaterials((prev) =>
      prev.map((m) => (m.id === id ? { ...m, isCachedOffline: !m.isCachedOffline } : m))
    );
  };

  // Assignments
  const submitAssignment = (asgId: string, fileName: string) => {
    setAssignments((prev) =>
      prev.map((a) =>
        a.id === asgId
          ? {
              ...a,
              status: 'submitted',
              submissionDate: new Date().toISOString().replace('T', ' ').slice(0, 16),
              submittedFileName: fileName,
            }
          : a
      )
    );
  };

  // Attendance: Multi-Method (QR, Lecture PIN, Beacon/GPS, NFC Tap)
  const recordAttendanceMethod = (
    method: AttendanceMethod,
    sessionCode: string,
    courseCode: string,
    sessionType: 'Lecture' | 'Section',
    meta?: { pinCode?: string; location?: string; reason?: string }
  ): { success: boolean; message: string } => {
    const today = new Date().toISOString().split('T')[0];
    const duplicate = attendanceRecords.some(
      (r) => r.courseCode === courseCode && r.date === today && r.sessionType === sessionType
    );

    if (duplicate) {
      return { success: false, message: t.duplicateScan };
    }

    const courseTitle = registeredCourses.find((c) => c.code === courseCode)?.title || courseCode;
    const newRecord: AttendanceRecord = {
      id: `att_${Date.now()}`,
      courseCode,
      courseTitle,
      date: today,
      sessionType,
      status: 'present',
      sessionCode,
      verifiedMethod: method,
      location: meta?.location || (method === 'beacon_geo' ? 'Hall 302, Building B' : undefined),
      note: meta?.pinCode ? `PIN: ${meta.pinCode}` : undefined,
    };

    setAttendanceRecords((prev) => [newRecord, ...prev]);

    // Update registered course count
    setRegisteredCourses((prev) =>
      prev.map((c) => {
        if (c.code === courseCode) {
          return {
            ...c,
            attendance: {
              ...c.attendance,
              lecturesAttended: sessionType === 'Lecture' ? c.attendance.lecturesAttended + 1 : c.attendance.lecturesAttended,
              sectionsAttended: sessionType === 'Section' ? c.attendance.sectionsAttended + 1 : c.attendance.sectionsAttended,
              lecturesTotal: sessionType === 'Lecture' ? c.attendance.lecturesTotal + 1 : c.attendance.lecturesTotal,
              sectionsTotal: sessionType === 'Section' ? c.attendance.sectionsTotal + 1 : c.attendance.sectionsTotal,
            },
          };
        }
        return c;
      })
    );

    if (method === 'lecture_pin') return { success: true, message: t.pinSuccess };
    if (method === 'beacon_geo') return { success: true, message: t.beaconSuccess };
    if (method === 'nfc_tap') return { success: true, message: t.nfcSuccessMsg };
    return { success: true, message: t.scanSuccess };
  };

  const recordQrAttendance = (sessionCode: string, courseCode: string, sessionType: 'Lecture' | 'Section'): { success: boolean; message: string } => {
    return recordAttendanceMethod('qr_scan', sessionCode, courseCode, sessionType);
  };

  const submitAbsenceExcuse = (
    courseCode: string,
    sessionType: 'Lecture' | 'Section',
    reason: string,
    fileMockName?: string
  ): { success: boolean; message: string } => {
    const today = new Date().toISOString().split('T')[0];
    const courseTitle = registeredCourses.find((c) => c.code === courseCode)?.title || courseCode;
    const newRecord: AttendanceRecord = {
      id: `att_excuse_${Date.now()}`,
      courseCode,
      courseTitle,
      date: today,
      sessionType,
      status: 'excused',
      sessionCode: `${courseCode}-${sessionType.toUpperCase()}-EXCUSE`,
      verifiedMethod: 'excused_appeal',
      note: `${reason}${fileMockName ? ` (Attached: ${fileMockName})` : ''}`,
    };

    setAttendanceRecords((prev) => [newRecord, ...prev]);
    createStudentRequest(
      `Medical/Absence Excuse: ${courseCode} (${sessionType})`,
      `${reason} - Attached: ${fileMockName || 'medical_documentation.pdf'}`
    );

    return { success: true, message: t.excuseSubmitted };
  };

  // Grade adjustment (Professor / Admin capability)
  const updateGradeItem = (courseCode: string, itemId: string, newMark: number) => {
    setGradebooks((prev) =>
      prev.map((gb) => {
        if (gb.courseCode !== courseCode) return gb;

        const updatedItems = gb.items.map((item) => {
          if (item.id === itemId) {
            return { ...item, earnedMark: Math.min(item.maxMark, Math.max(0, newMark)) };
          }
          return item;
        });

        // Recalculate totalMark
        const newTotal = updatedItems.reduce((acc, curr) => acc + curr.earnedMark, 0);

        let letter = 'F';
        let points = 0.0;
        if (newTotal >= 93) {
          letter = 'A+';
          points = 4.0;
        } else if (newTotal >= 89) {
          letter = 'A';
          points = 3.7;
        } else if (newTotal >= 84) {
          letter = 'B+';
          points = 3.3;
        } else if (newTotal >= 80) {
          letter = 'B';
          points = 3.0;
        } else if (newTotal >= 75) {
          letter = 'C+';
          points = 2.7;
        } else if (newTotal >= 70) {
          letter = 'C';
          points = 2.3;
        } else if (newTotal >= 60) {
          letter = 'D';
          points = 2.0;
        }

        return {
          ...gb,
          items: updatedItems,
          totalMark: Math.round(newTotal * 10) / 10,
          letterGrade: letter,
          gradePoints: points,
        };
      })
    );
  };

  const requestGradeReview = (courseCode: string, reason: string) => {
    const newReq: StudentRequest = {
      id: `req_${Date.now()}`,
      referenceNo: `REV-${Math.floor(1000 + Math.random() * 9000)}`,
      type: `Grade Review Appeal: ${courseCode}`,
      typeAr: `طلب مراجعة رصد درجات: ${courseCode}`,
      date: new Date().toISOString().split('T')[0],
      status: 'under_review',
      notes: reason,
      department: 'Academic Committee',
    };
    setStudentRequests((prev) => [newReq, ...prev]);
  };

  // Alerts
  const unreadAlertCount = alerts.filter((a) => !a.read).length;

  const markAlertRead = (id: string) => {
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, read: true } : a)));
  };

  const markAllAlertsRead = () => {
    setAlerts((prev) => prev.map((a) => ({ ...a, read: true })));
  };

  // Student requests
  const createStudentRequest = (type: string, notes: string) => {
    const newReq: StudentRequest = {
      id: `req_${Date.now()}`,
      referenceNo: `REQ-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      type,
      typeAr: type,
      date: new Date().toISOString().split('T')[0],
      status: 'submitted',
      notes,
      department: 'Student Affairs',
    };
    setStudentRequests((prev) => [newReq, ...prev]);
  };

  return (
    <AppContext.Provider
      value={{
        isAuthenticated,
        setIsAuthenticated,
        role,
        setRole,
        login,
        biometricLogin,
        logout,
        showSplash,
        setShowSplash,
        language,
        setLanguage,
        t,
        theme,
        setTheme,
        toggleTheme,
        textSize,
        setTextSize,
        toggleTextSize,
        accent,
        setAccent,
        deviceFrame,
        setDeviceFrame,
        activeTab,
        setActiveTab,
        isSideMenuOpen,
        setIsSideMenuOpen,
        isSearchOpen,
        setIsSearchOpen,
        isAlertModalOpen,
        setIsAlertModalOpen,
        toast,
        showToast,
        clearToast,
        student,
        financial,
        transactions,
        addPayment,
        catalogCourses,
        registeredCourses,
        registerCourse,
        dropCourse,
        quizzes,
        recordQuizResult,
        questionBank,
        meetings,
        materials,
        toggleMaterialOffline,
        assignments,
        submitAssignment,
        attendanceRecords,
        recordQrAttendance,
        recordAttendanceMethod,
        submitAbsenceExcuse,
        gradebooks,
        updateGradeItem,
        requestGradeReview,
        semesterHistories,
        programCurriculum,
        announcements,
        alerts,
        unreadAlertCount,
        markAlertRead,
        markAllAlertsRead,
        studentRequests,
        createStudentRequest,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
