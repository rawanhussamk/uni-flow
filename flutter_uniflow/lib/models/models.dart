enum UserRole { student, professor, admin }

enum AbsenceStatus { safe, warning, critical }

class StudentProfile {
  final String id;
  final String studentId;
  final String name;
  final String nameAr;
  final String email;
  final String faculty;
  final String facultyAr;
  final String department;
  final String departmentAr;
  final String academicLevel;
  final String academicLevelAr;
  final String advisorName;
  final String advisorNameAr;
  final String advisorOffice;
  final String currentSemester;
  final String currentSemesterAr;
  final double cgpa;
  final double sgpa;
  final String standing;
  final String standingAr;
  int registeredHours;
  final int permittedHours;
  final int completedHours;
  final int totalDegreeHours;

  StudentProfile({
    required this.id,
    required this.studentId,
    required this.name,
    required this.nameAr,
    required this.email,
    required this.faculty,
    required this.facultyAr,
    required this.department,
    required this.departmentAr,
    required this.academicLevel,
    required this.academicLevelAr,
    required this.advisorName,
    required this.advisorNameAr,
    required this.advisorOffice,
    required this.currentSemester,
    required this.currentSemesterAr,
    required this.cgpa,
    required this.sgpa,
    required this.standing,
    required this.standingAr,
    required this.registeredHours,
    required this.permittedHours,
    required this.completedHours,
    required this.totalDegreeHours,
  });
}

class FinancialInfo {
  final String currentSemester;
  double studentBalance; // 36.24 LE
  final int balanceHoursCovered; // 0 Hrs
  final int academicPermittedHours; // 20
  final int registeredHours; // 17
  final double creditHourPrice; // 1631.441 LE
  final double creditHourDiscountRate; // 5%
  final double creditHourDiscountAmount; // 79.196 LE
  final String discountReason; // Scientific Excellence
  final double hourPriceAfterDiscount; // 1552.245 LE
  final double totalSemesterFee; // 26388.165 LE
  double paidAmount;

  FinancialInfo({
    required this.currentSemester,
    required this.studentBalance,
    required this.balanceHoursCovered,
    required this.academicPermittedHours,
    required this.registeredHours,
    required this.creditHourPrice,
    required this.creditHourDiscountRate,
    required this.creditHourDiscountAmount,
    required this.discountReason,
    required this.hourPriceAfterDiscount,
    required this.totalSemesterFee,
    required this.paidAmount,
  });
}

class TransactionRecord {
  final String id;
  final String referenceNo;
  final String date;
  final String title;
  final String titleAr;
  final double amount;
  final String method; // 'fawry', 'instapay', 'credit_card', 'cashier', 'bank'
  final String status;
  final String semester;

  TransactionRecord({
    required this.id,
    required this.referenceNo,
    required this.date,
    required this.title,
    required this.titleAr,
    required this.amount,
    required this.method,
    required this.status,
    required this.semester,
  });
}

class ScheduleSlot {
  final String type; // Lecture, Section, Lab
  final String day;
  final String startTime;
  final String endTime;
  final String room;
  final String building;

  ScheduleSlot({
    required this.type,
    required this.day,
    required this.startTime,
    required this.endTime,
    required this.room,
    required this.building,
  });
}

class Course {
  final String id;
  final String code;
  final String title;
  final String titleAr;
  final int creditHours;
  final String department;
  final String instructor;
  final String instructorAr;
  final List<String> prerequisites;
  final String type;
  final int availableSeats;
  final int totalSeats;
  final List<ScheduleSlot> schedule;
  final String description;

  Course({
    required this.id,
    required this.code,
    required this.title,
    required this.titleAr,
    required this.creditHours,
    required this.department,
    required this.instructor,
    required this.instructorAr,
    required this.prerequisites,
    required this.type,
    required this.availableSeats,
    required this.totalSeats,
    required this.schedule,
    required this.description,
  });
}

class RegisteredCourse extends Course {
  int lecturesAttended;
  int lecturesAbsent;
  final int lecturesTotal;
  final int absenceLimit; // 4
  double currentScore;
  String letterGrade;

  RegisteredCourse({
    required super.id,
    required super.code,
    required super.title,
    required super.titleAr,
    required super.creditHours,
    required super.department,
    required super.instructor,
    required super.instructorAr,
    required super.prerequisites,
    required super.type,
    required super.availableSeats,
    required super.totalSeats,
    required super.schedule,
    required super.description,
    required this.lecturesAttended,
    required this.lecturesAbsent,
    required this.lecturesTotal,
    required this.absenceLimit,
    required this.currentScore,
    required this.letterGrade,
  });

  AbsenceStatus get status {
    if (lecturesAbsent >= 3) return AbsenceStatus.critical;
    if (lecturesAbsent == 2) return AbsenceStatus.warning;
    return AbsenceStatus.safe;
  }
}

class QuizQuestion {
  final String id;
  final String question;
  final String questionAr;
  final List<String> options;
  final List<String> optionsAr;
  final int correctIndex;
  final String explanation;
  final String explanationAr;
  final double marks;

  QuizQuestion({
    required this.id,
    required this.question,
    required this.questionAr,
    required this.options,
    required this.optionsAr,
    required this.correctIndex,
    required this.explanation,
    required this.explanationAr,
    required this.marks,
  });
}

class Quiz {
  final String id;
  final String courseCode;
  final String title;
  final String titleAr;
  final int durationMinutes;
  final double totalMarks;
  final String deadline;
  final int allowedAttempts;
  int attemptsUsed;
  double? lastScore;
  final List<QuizQuestion> questions;

  Quiz({
    required this.id,
    required this.courseCode,
    required this.title,
    required this.titleAr,
    required this.durationMinutes,
    required this.totalMarks,
    required this.deadline,
    required this.allowedAttempts,
    required this.attemptsUsed,
    this.lastScore,
    required this.questions,
  });
}

class QuestionBankItem {
  final String id;
  final String courseCode;
  final String topic;
  final String question;
  final String questionAr;
  final List<String> options;
  final List<String> optionsAr;
  final int correctIndex;
  final String explanation;
  final String explanationAr;

  QuestionBankItem({
    required this.id,
    required this.courseCode,
    required this.topic,
    required this.question,
    required this.questionAr,
    required this.options,
    required this.optionsAr,
    required this.correctIndex,
    required this.explanation,
    required this.explanationAr,
  });
}

class GradeItem {
  final String id;
  final String name;
  final String nameAr;
  final double maxMark;
  double earnedMark;
  final double weightPercent;

  GradeItem({
    required this.id,
    required this.name,
    required this.nameAr,
    required this.maxMark,
    required this.earnedMark,
    required this.weightPercent,
  });
}

class CourseGradebook {
  final String courseCode;
  final String courseTitle;
  final int creditHours;
  final String instructor;
  final List<GradeItem> items;
  double totalMark;
  String letterGrade;
  double gradePoints;

  CourseGradebook({
    required this.courseCode,
    required this.courseTitle,
    required this.creditHours,
    required this.instructor,
    required this.items,
    required this.totalMark,
    required this.letterGrade,
    required this.gradePoints,
  });

  void recalculate() {
    totalMark = items.fold(0.0, (sum, item) => sum + item.earnedMark);
    if (totalMark >= 93) {
      letterGrade = 'A+';
      gradePoints = 4.0;
    } else if (totalMark >= 89) {
      letterGrade = 'A';
      gradePoints = 3.7;
    } else if (totalMark >= 84) {
      letterGrade = 'B+';
      gradePoints = 3.3;
    } else if (totalMark >= 80) {
      letterGrade = 'B';
      gradePoints = 3.0;
    } else if (totalMark >= 75) {
      letterGrade = 'C+';
      gradePoints = 2.7;
    } else if (totalMark >= 70) {
      letterGrade = 'C';
      gradePoints = 2.3;
    } else {
      letterGrade = 'D';
      gradePoints = 2.0;
    }
  }
}
