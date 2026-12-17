import 'package:flutter/material.dart';
import '../models/models.dart';

class AppProvider extends ChangeNotifier {
  // Authentication & Role
  bool _isAuthenticated = true;
  UserRole _role = UserRole.student;
  Locale _locale = const Locale('en');

  bool get isAuthenticated => _isAuthenticated;
  UserRole get role => _role;
  Locale get locale => _locale;
  bool get isArabic => _locale.languageCode == 'ar';

  void setRole(UserRole role) {
    _role = role;
    notifyListeners();
  }

  void toggleLanguage() {
    _locale = _locale.languageCode == 'en' ? const Locale('ar') : const Locale('en');
    notifyListeners();
  }

  bool login(String studentId, String password) {
    if (studentId.isNotEmpty && password.isNotEmpty) {
      _isAuthenticated = true;
      notifyListeners();
      return true;
    }
    return false;
  }

  void biometricLogin() {
    _isAuthenticated = true;
    notifyListeners();
  }

  void logout() {
    _isAuthenticated = false;
    notifyListeners();
  }

  // Active Navigation Tab
  int _currentTabIndex = 0;
  int get currentTabIndex => _currentTabIndex;

  void setTab(int index) {
    _currentTabIndex = index;
    notifyListeners();
  }

  // Student Profile
  final StudentProfile student = StudentProfile(
    id: 'usr_202301842',
    studentId: '202301842',
    name: 'Sarah Ahmed Ibrahim',
    nameAr: 'سارة أحمد إبراهيم',
    email: 's.ibrahim@std.university.edu.eg',
    faculty: 'Faculty of Computer Science & AI',
    facultyAr: 'كلية الحاسبات والذكاء الاصطناعي',
    department: 'Software Engineering',
    departmentAr: 'هندسة البرمجيات',
    academicLevel: 'Level 3 - Junior',
    academicLevelAr: 'المستوى الثالث - الفرقة الثالثة',
    advisorName: 'Prof. Dr. Hazem Mostafa',
    advisorNameAr: 'أ.د. حازم مصطفى عبد الرحمن',
    advisorOffice: 'Building B - Room 304',
    currentSemester: '2026-2027 Fall',
    currentSemesterAr: 'فصل خريف 2026-2027',
    cgpa: 3.82,
    sgpa: 3.91,
    standing: 'High Honors / Excellent',
    standingAr: 'امتياز مع مرتبة الشرف الأولى',
    registeredHours: 17,
    permittedHours: 20,
    completedHours: 78,
    totalDegreeHours: 136,
  );

  // Exact Requested Financial Values
  final FinancialInfo financial = FinancialInfo(
    currentSemester: '2026-2027 Fall',
    studentBalance: 36.24, // 36.24 LE
    balanceHoursCovered: 0, // [0 Hrs]
    academicPermittedHours: 20, // 20
    registeredHours: 17, // 17
    creditHourPrice: 1631.441, // 1,631.441 LE
    creditHourDiscountRate: 5.0, // 5%
    creditHourDiscountAmount: 79.196, // 79.196 LE
    discountReason: 'Scientific Excellence',
    hourPriceAfterDiscount: 1552.245, // 1,552.245 LE
    totalSemesterFee: 26388.165,
    paidAmount: 26351.925,
  );

  // Transactions
  final List<TransactionRecord> transactions = [
    TransactionRecord(
      id: 'tx_1',
      referenceNo: 'FAW-849204812',
      date: '2026-10-02',
      title: 'Tuition Installment - Fall 2026',
      titleAr: 'سداد القسط الدراسي الأول - خريف 2026',
      amount: 15000.0,
      method: 'fawry',
      status: 'completed',
      semester: '2026-2027 Fall',
    ),
    TransactionRecord(
      id: 'tx_2',
      referenceNo: 'INSTA-88392104',
      date: '2026-10-12',
      title: 'Remaining Semester Tuition',
      titleAr: 'سداد باقي الرسوم عبر إنستاباي',
      amount: 11351.925,
      method: 'instapay',
      status: 'completed',
      semester: '2026-2027 Fall',
    ),
  ];

  void addPayment(double amount, String method, String ref) {
    financial.studentBalance += amount;
    financial.paidAmount += amount;
    transactions.insert(
      0,
      TransactionRecord(
        id: 'tx_${DateTime.now().millisecondsSinceEpoch}',
        referenceNo: ref,
        date: DateTime.now().toString().split(' ')[0],
        title: '$method Payment - \$${amount.toStringAsFixed(2)} LE',
        titleAr: 'سداد \$${amount.toStringAsFixed(2)} ج.م عبر $method',
        amount: amount,
        method: method,
        status: 'completed',
        semester: financial.currentSemester,
      ),
    );
    notifyListeners();
  }

  // Registered Courses (with attendance 1 of 4 and 3 of 4 warnings)
  final List<RegisteredCourse> registeredCourses = [
    RegisteredCourse(
      id: 'c1',
      code: 'CS301',
      title: 'Artificial Intelligence',
      titleAr: 'الذكاء الاصطناعي وتعلم الآلة',
      creditHours: 3,
      department: 'AI',
      instructor: 'Prof. Dr. Hazem Mostafa',
      instructorAr: 'أ.د. حازم مصطفى',
      prerequisites: ['CS201'],
      type: 'compulsory',
      availableSeats: 12,
      totalSeats: 60,
      schedule: [
        ScheduleSlot(type: 'Lecture', day: 'Sunday', startTime: '09:00', endTime: '11:00', room: 'Hall 402', building: 'Building B'),
      ],
      description: 'Foundations of intelligent agents and heuristic search.',
      lecturesAttended: 5,
      lecturesAbsent: 1, // 1 of 4 absences recorded - within limit!
      lecturesTotal: 6,
      absenceLimit: 4,
      currentScore: 89.0,
      letterGrade: 'A',
    ),
    RegisteredCourse(
      id: 'c2',
      code: 'SE308',
      title: 'Mobile Application Engineering',
      titleAr: 'هندسة تطبيقات الهواتف الذكية (Flutter)',
      creditHours: 3,
      department: 'SE',
      instructor: 'Eng. Amr El-Desouki',
      instructorAr: 'م. عمرو الدسوقي',
      prerequisites: ['CS201'],
      type: 'elective',
      availableSeats: 6,
      totalSeats: 50,
      schedule: [
        ScheduleSlot(type: 'Lecture', day: 'Sunday', startTime: '12:00', endTime: '14:00', room: 'Hall 105', building: 'Building C'),
      ],
      description: 'Cross-platform mobile development with Flutter & Dart.',
      lecturesAttended: 3,
      lecturesAbsent: 3, // 3 of 4 recorded - WARNING LIMIT!
      lecturesTotal: 6,
      absenceLimit: 4,
      currentScore: 91.0,
      letterGrade: 'A',
    ),
    RegisteredCourse(
      id: 'c3',
      code: 'SE302',
      title: 'Software Architecture & Patterns',
      titleAr: 'معمارية البرمجيات وأنماط التصميم',
      creditHours: 3,
      department: 'SE',
      instructor: 'Dr. Mona Al-Sayed',
      instructorAr: 'د. منى السيد',
      prerequisites: ['CS205'],
      type: 'compulsory',
      availableSeats: 8,
      totalSeats: 55,
      schedule: [
        ScheduleSlot(type: 'Lecture', day: 'Monday', startTime: '10:00', endTime: '12:00', room: 'Hall 201', building: 'Building A'),
      ],
      description: 'Microservices and architectural patterns.',
      lecturesAttended: 6,
      lecturesAbsent: 0,
      lecturesTotal: 6,
      absenceLimit: 4,
      currentScore: 94.0,
      letterGrade: 'A+',
    ),
  ];

  // Gradebooks with Professor/Admin edit support
  final List<CourseGradebook> gradebooks = [
    CourseGradebook(
      courseCode: 'CS301',
      courseTitle: 'Artificial Intelligence',
      creditHours: 3,
      instructor: 'Prof. Dr. Hazem Mostafa',
      totalMark: 89.0,
      letterGrade: 'A',
      gradePoints: 3.7,
      items: [
        GradeItem(id: 'i1', name: 'Assignments', nameAr: 'التكليفات والواجبات', maxMark: 10, earnedMark: 9, weightPercent: 10),
        GradeItem(id: 'i2', name: 'Quizzes', nameAr: 'الكويزات', maxMark: 10, earnedMark: 8, weightPercent: 10),
        GradeItem(id: 'i3', name: 'Classwork', nameAr: 'أعمال السنة', maxMark: 10, earnedMark: 9, weightPercent: 10),
        GradeItem(id: 'i4', name: 'Midterm Exam', nameAr: 'امتحان الميدتيرم', maxMark: 20, earnedMark: 16, weightPercent: 20),
        GradeItem(id: 'i5', name: 'Final Exam', nameAr: 'الامتحان التحريري النهائي', maxMark: 50, earnedMark: 47, weightPercent: 50),
      ],
    ),
  ];

  void updateGradeItem(String courseCode, String itemId, double newMark) {
    final gb = gradebooks.firstWhere((g) => g.courseCode == courseCode);
    final item = gb.items.firstWhere((i) => i.id == itemId);
    item.earnedMark = newMark.clamp(0.0, item.maxMark);
    gb.recalculate();
    notifyListeners();
  }

  // Attendance QR Record
  bool recordAttendanceQR(String courseCode) {
    final c = registeredCourses.firstWhere((x) => x.code == courseCode);
    c.lecturesAttended += 1;
    notifyListeners();
    return true;
  }
}
