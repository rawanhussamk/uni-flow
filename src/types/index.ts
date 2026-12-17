export type Role = 'student' | 'professor' | 'admin';

export type Language = 'en' | 'ar';

export type ThemeMode = 'light' | 'dark' | 'system';

export type TextSize = 'normal' | 'large' | 'xlarge';

export type AccentColor = 'emerald' | 'blue' | 'indigo' | 'amber' | 'rose';

export type AttendanceMethod =
  | 'qr_scan'
  | 'lecture_pin'
  | 'beacon_geo'
  | 'nfc_tap'
  | 'manual_instructor'
  | 'excused_appeal';

export interface StudentProfile {
  id: string;
  studentId: string;
  name: string;
  nameAr: string;
  email: string;
  phone: string;
  faculty: string;
  facultyAr: string;
  department: string;
  departmentAr: string;
  academicLevel: string;
  academicLevelAr: string;
  academicAdvisor: {
    name: string;
    nameAr: string;
    title: string;
    email: string;
    office: string;
    officeHours: string;
  };
  currentSemester: string;
  currentSemesterAr: string;
  cgpa: number;
  sgpa: number;
  academicStanding: string;
  academicStandingAr: string;
  registeredHours: number;
  permittedHours: number;
  completedHours: number;
  totalDegreeHours: number;
  avatarUrl: string;
}

export interface FinancialInfo {
  currentSemester: string;
  studentBalance: number; // e.g. 36.24 LE
  balanceHoursCovered: number; // 0 Hrs
  academicPermittedHours: number; // 20
  registeredHours: number; // 17
  creditHourPrice: number; // 1631.441 LE
  creditHourDiscountRate: number; // 5%
  creditHourDiscountAmount: number; // 79.196 LE
  discountReason: string; // Scientific Excellence
  discountReasonAr: string;
  hourPriceAfterDiscount: number; // 1552.245 LE
  totalSemesterFee: number;
  paidAmount: number;
  outstandingDue: number;
  paymentDeadline: string;
  paymentStatus: 'partially_paid' | 'paid' | 'overdue' | 'pending';
}

export interface Transaction {
  id: string;
  referenceNo: string;
  date: string;
  title: string;
  titleAr: string;
  amount: number;
  method: 'fawry' | 'instapay' | 'credit_card' | 'cashier' | 'bank_deposit';
  status: 'completed' | 'pending' | 'failed';
  semester: string;
  notes?: string;
  receiptUrl?: string;
}

export interface Course {
  id: string;
  code: string;
  title: string;
  titleAr: string;
  creditHours: number;
  department: string;
  instructor: string;
  instructorAr: string;
  instructorEmail: string;
  prerequisites: string[];
  type: 'compulsory' | 'elective' | 'university_requirement';
  typeAr: string;
  availableSeats: number;
  totalSeats: number;
  schedule: {
    type: 'Lecture' | 'Section' | 'Lab';
    day: string; // 'Sunday', 'Monday', etc.
    startTime: string; // '09:00'
    endTime: string; // '10:30'
    room: string;
    building: string;
  }[];
  color: string;
  description: string;
}

export interface RegisteredCourse extends Course {
  registrationDate: string;
  attendance: {
    lecturesAttended: number;
    lecturesAbsent: number;
    lecturesTotal: number;
    sectionsAttended: number;
    sectionsAbsent: number;
    sectionsTotal: number;
    absenceLimit: number; // e.g. 4
    status: 'safe' | 'warning' | 'critical';
  };
  currentGradeScore?: number;
  letterGrade?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  questionAr: string;
  options: { id: string; text: string; textAr: string }[];
  correctOptionId: string;
  explanation: string;
  explanationAr: string;
  marks: number;
}

export interface Quiz {
  id: string;
  courseCode: string;
  courseTitle: string;
  title: string;
  titleAr: string;
  durationMinutes: number;
  totalMarks: number;
  deadline: string;
  status: 'upcoming' | 'available' | 'in_progress' | 'completed';
  allowedAttempts: number;
  attemptsUsed: number;
  lastScore?: number;
  questions: QuizQuestion[];
  isGraded: boolean;
}

export interface QuestionBankItem {
  id: string;
  courseCode: string;
  topic: string;
  topicAr: string;
  difficulty: 'easy' | 'medium' | 'hard';
  question: string;
  questionAr: string;
  options: { id: string; text: string; textAr: string }[];
  correctOptionId: string;
  explanation: string;
  explanationAr: string;
}

export interface OnlineMeeting {
  id: string;
  courseCode: string;
  courseTitle: string;
  title: string;
  instructor: string;
  date: string;
  time: string;
  duration: string;
  status: 'upcoming' | 'live' | 'ended';
  platform: 'zoom' | 'teams' | 'meet';
  joinUrl: string;
  recordingUrl?: string;
}

export interface CourseMaterial {
  id: string;
  courseCode: string;
  courseTitle: string;
  title: string;
  week: number;
  topic: string;
  fileType: 'pdf' | 'pptx' | 'docx' | 'video' | 'zip';
  size: string;
  uploadDate: string;
  downloadUrl: string;
  previewContent?: string;
  isCachedOffline?: boolean;
}

export interface Assignment {
  id: string;
  courseCode: string;
  courseTitle: string;
  title: string;
  titleAr: string;
  instructions: string;
  deadline: string;
  maxScore: number;
  earnedScore?: number;
  status: 'pending' | 'submitted' | 'graded' | 'late';
  submissionDate?: string;
  submittedFileName?: string;
  feedback?: string;
}

export interface AttendanceRecord {
  id: string;
  courseCode: string;
  courseTitle: string;
  date: string;
  sessionType: 'Lecture' | 'Section' | 'Lab';
  status: 'present' | 'absent' | 'late' | 'excused';
  sessionCode: string;
  verifiedMethod: AttendanceMethod;
  location?: string;
  note?: string;
}

export interface GradeItem {
  id: string;
  name: string;
  nameAr: string;
  category: 'assignment' | 'quiz' | 'classwork' | 'midterm' | 'practical' | 'final';
  maxMark: number;
  earnedMark: number;
  weightPercent: number;
  isPublished: boolean;
  date: string;
  feedback?: string;
}

export interface CourseGradebook {
  courseCode: string;
  courseTitle: string;
  creditHours: number;
  instructor: string;
  items: GradeItem[];
  totalMark: number;
  letterGrade: string;
  gradePoints: number;
  status: 'in_progress' | 'published';
}

export interface SemesterHistory {
  semesterId: string;
  semesterName: string;
  semesterNameAr: string;
  academicYear: string;
  sgpa: number;
  cgpa: number;
  registeredHours: number;
  earnedHours: number;
  standing: string;
  courses: {
    code: string;
    title: string;
    creditHours: number;
    grade: string;
    points: number;
    status: 'passed' | 'failed' | 'withdrawn';
  }[];
}

export interface DegreeCurriculumCourse {
  code: string;
  title: string;
  creditHours: number;
  semester: number; // 1 to 8
  prerequisites: string[];
  status: 'completed' | 'in_progress' | 'available' | 'locked';
  grade?: string;
  category: 'Major Compulsory' | 'Major Elective' | 'University Core' | 'Basic Science';
}

export interface Announcement {
  id: string;
  title: string;
  titleAr: string;
  summary: string;
  summaryAr: string;
  content: string;
  contentAr: string;
  category: 'university' | 'faculty' | 'exams' | 'financial' | 'registration';
  categoryLabel: string;
  categoryLabelAr: string;
  date: string;
  author: string;
  isUrgent?: boolean;
  isPinned?: boolean;
  actionUrl?: string;
  actionLabel?: string;
}

export interface UniversityAlert {
  id: string;
  title: string;
  titleAr: string;
  message: string;
  messageAr: string;
  level: 'info' | 'warning' | 'critical';
  category: 'absence' | 'financial' | 'quiz' | 'exam' | 'registration';
  date: string;
  actionRoute?: string;
  actionLabel?: string;
  read: boolean;
}

export interface StudentRequest {
  id: string;
  referenceNo: string;
  type: string;
  typeAr: string;
  date: string;
  status: 'submitted' | 'under_review' | 'approved' | 'rejected' | 'completed';
  notes: string;
  department: string;
}
