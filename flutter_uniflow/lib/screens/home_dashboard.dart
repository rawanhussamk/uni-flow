import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/app_provider.dart';

class HomeDashboard extends StatelessWidget {
  const HomeDashboard({super.key});

  @override
  Widget build(BuildContext context) {
    final provider = context.watch<AppProvider>();
    final s = provider.student;
    final f = provider.financial;
    final isAr = provider.isArabic;

    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        // 1. Student Hero Profile Card
        Container(
          padding: const EdgeInsets.all(18),
          decoration: BoxDecoration(
            gradient: const LinearGradient(
              colors: [Color(0xFF065F46), Color(0xFF0F766E), Color(0xFF0F172A)],
              begin: Alignment.topLeft,
              end: Alignment.bottomRight,
            ),
            borderRadius: BorderRadius.circular(24),
            boxShadow: [
              BoxShadow(color: Colors.black.withOpacity(0.15), blurRadius: 10, offset: const Offset(0, 4)),
            ],
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  CircleAvatar(
                    radius: 26,
                    backgroundColor: Colors.white.withOpacity(0.2),
                    child: const Icon(Icons.person, color: Colors.white, size: 30),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          isAr ? 'صباح الخير 👋' : 'Good Morning 👋',
                          style: const TextStyle(color: Color(0xFFA7F3D0), fontSize: 12, fontWeight: FontWeight.bold),
                        ),
                        Text(
                          isAr ? s.nameAr : s.name,
                          style: const TextStyle(color: Colors.white, fontSize: 16, fontWeight: FontWeight.bold),
                        ),
                        Text(
                          'ID: ${s.studentId} · ${isAr ? s.currentSemesterAr : s.currentSemester}',
                          style: TextStyle(color: Colors.white.withOpacity(0.8), fontSize: 11, fontFamily: 'monospace'),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
              const Divider(color: Colors.white24, height: 24),
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(isAr ? 'الكلية والقسم' : 'Faculty & Dept', style: const TextStyle(color: Colors.white60, fontSize: 10)),
                      Text(isAr ? s.departmentAr : s.department, style: const TextStyle(color: Colors.white, fontSize: 11, fontWeight: FontWeight.bold)),
                    ],
                  ),
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.end,
                    children: [
                      Text(isAr ? 'المرشد الأكاديمي' : 'Academic Advisor', style: const TextStyle(color: Colors.white60, fontSize: 10)),
                      Text(isAr ? s.advisorNameAr : s.advisorName, style: const TextStyle(color: Colors.white, fontSize: 11, fontWeight: FontWeight.bold)),
                    ],
                  ),
                ],
              ),
            ],
          ),
        ),
        const SizedBox(height: 14),

        // 2. Urgent Warning Banner (Absence Limit Warning: 3 of 4)
        Container(
          padding: const EdgeInsets.all(12),
          decoration: BoxDecoration(
            color: Colors.red.shade50,
            borderRadius: BorderRadius.circular(16),
            border: Border.all(color: Colors.red.shade300),
          ),
          child: Row(
            children: [
              Container(
                padding: const EdgeInsets.all(8),
                decoration: BoxDecoration(color: Colors.red.shade600, borderRadius: BorderRadius.circular(10)),
                child: const Icon(Icons.warning_amber_rounded, color: Colors.white, size: 20),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      isAr ? 'تحذير اقتراب من حد الحرمان' : 'Critical Absence Limit Warning',
                      style: TextStyle(fontWeight: FontWeight.bold, fontSize: 12, color: Colors.red.shade900),
                    ),
                    Text(
                      isAr
                        ? 'مقرر SE308: تم تسجيل 3 من أصل 4 غيابات مسموحة!'
                        : 'Mobile App (SE308): 3 of 4 absences recorded - Limit reached!',
                      style: TextStyle(fontSize: 11, color: Colors.red.shade800),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
        const SizedBox(height: 14),

        // 3. Academic Summary Metric Cards
        Row(
          children: [
            _buildStatCard(isAr ? 'المعدل التراكمي' : 'CGPA', s.cgpa.toStringAsFixed(2), '/ 4.00', const Color(0xFF059669)),
            const SizedBox(width: 8),
            _buildStatCard(isAr ? 'معدل الفصل' : 'SGPA', s.sgpa.toStringAsFixed(2), '/ 4.00', const Color(0xFF0D9488)),
            const SizedBox(width: 8),
            _buildStatCard(isAr ? 'الساعات المسجلة' : 'Registered', '${s.registeredHours}', 'Hrs', const Color(0xFF2563EB)),
            const SizedBox(width: 8),
            _buildStatCard(isAr ? 'المنجزة' : 'Done', '${s.completedHours}', '/ 136', const Color(0xFF7C3AED)),
          ],
        ),
        const SizedBox(height: 14),

        // 4. Financial Status Card (Explicitly requested values)
        Container(
          padding: const EdgeInsets.all(16),
          decoration: BoxDecoration(
            color: const Color(0xFFF0FDF4),
            borderRadius: BorderRadius.circular(20),
            border: Border.all(color: const Color(0xFFBBF7D0)),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Row(
                    children: [
                      Container(
                        padding: const EdgeInsets.all(6),
                        decoration: BoxDecoration(color: const Color(0xFF059669), borderRadius: BorderRadius.circular(10)),
                        child: const Icon(Icons.wallet, color: Colors.white, size: 16),
                      ),
                      const SizedBox(width: 8),
                      Text(
                        isAr ? 'الملخص المالي' : 'Financial Summary',
                        style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13),
                      ),
                    ],
                  ),
                  TextButton(
                    onPressed: () => provider.setTab(5),
                    child: Text(isAr ? 'التفاصيل ➔' : 'View Statement ➔', style: const TextStyle(fontSize: 11, color: Color(0xFF059669), fontWeight: FontWeight.bold)),
                  ),
                ],
              ),
              const SizedBox(height: 8),
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(isAr ? 'رصيد حساب الطالب' : 'Student Balance', style: const TextStyle(fontSize: 10, color: Colors.grey)),
                      Text('${f.studentBalance.toStringAsFixed(2)} LE', style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
                      Text('[${f.balanceHoursCovered} Hrs Covered]', style: const TextStyle(fontSize: 9, color: Colors.grey)),
                    ],
                  ),
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.end,
                    children: [
                      Text(isAr ? 'السعر بعد الخصم' : 'Hour Price After 5% Discount', style: const TextStyle(fontSize: 10, color: Colors.grey)),
                      Text('${f.hourPriceAfterDiscount} LE', style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 14, color: Color(0xFF059669))),
                      Text('${f.creditHourPrice} LE Base', style: const TextStyle(fontSize: 9, decoration: TextDecoration.lineThrough, color: Colors.grey)),
                    ],
                  ),
                ],
              ),
            ],
          ),
        ),
        const SizedBox(height: 14),

        // 5. Today's Plan (Lectures)
        Text(isAr ? 'جدول اليوم والمحاضرات' : "Today's Plan (Lectures)", style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 14)),
        const SizedBox(height: 8),
        ...provider.registeredCourses.take(2).map(
          (c) => Container(
            margin: const EdgeInsets.only(bottom: 8),
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(16),
              border: Border.all(color: Colors.grey.shade200),
            ),
            child: Row(
              children: [
                Container(width: 4, height: 40, decoration: BoxDecoration(color: const Color(0xFF059669), borderRadius: BorderRadius.circular(2))),
                const SizedBox(width: 10),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text('${c.code} · ${isAr ? c.titleAr : c.title}', style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 12)),
                      Text('${c.schedule[0].startTime} - ${c.schedule[0].endTime} · ${c.schedule[0].room}', style: const TextStyle(fontSize: 11, color: Colors.grey)),
                    ],
                  ),
                ),
                IconButton(
                  icon: const Icon(Icons.qr_code_scanner, color: Color(0xFF059669)),
                  onPressed: () => provider.setTab(3),
                ),
              ],
            ),
          ),
        ),
      ],
    );
  }

  Widget _buildStatCard(String label, String value, String sub, Color color) {
    return Expanded(
      child: Container(
        padding: const EdgeInsets.all(10),
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: Colors.grey.shade200),
        ),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(label, style: const TextStyle(fontSize: 9, color: Colors.grey, fontWeight: FontWeight.bold)),
            const SizedBox(height: 4),
            Row(
              children: [
                Text(value, style: TextStyle(fontWeight: FontWeight.bold, fontSize: 15, color: color)),
                const SizedBox(width: 2),
                Text(sub, style: const TextStyle(fontSize: 8, color: Colors.grey)),
              ],
            ),
          ],
        ),
      ),
    );
  }
}
