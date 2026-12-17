import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/app_provider.dart';

class RegistrationScreen extends StatelessWidget {
  const RegistrationScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final provider = context.watch<AppProvider>();
    final isAr = provider.isArabic;
    final totalCredits = provider.registeredCourses.fold(0, (sum, c) => sum + c.creditHours);

    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        // Credit hours summary
        Container(
          padding: const EdgeInsets.all(16),
          decoration: BoxDecoration(
            color: const Color(0xFF0F172A),
            borderRadius: BorderRadius.circular(20),
          ),
          child: Column(
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text(
                    isAr ? 'الساعات المسجلة الحالية' : 'Registered Hours',
                    style: const TextStyle(color: Colors.white70, fontSize: 12),
                  ),
                  Text(
                    '$totalCredits / ${provider.student.permittedHours} Hrs',
                    style: const TextStyle(color: Color(0xFF34D399), fontWeight: FontWeight.bold, fontSize: 16),
                  ),
                ],
              ),
              const SizedBox(height: 8),
              LinearProgressIndicator(
                value: totalCredits / provider.student.permittedHours,
                color: const Color(0xFF059669),
                backgroundColor: Colors.white24,
                borderRadius: BorderRadius.circular(4),
              ),
            ],
          ),
        ),
        const SizedBox(height: 16),

        Text(
          isAr ? 'المقررات المسجلة والجدول الدراسي' : 'Registered Courses & Schedule',
          style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 14),
        ),
        const SizedBox(height: 10),

        ...provider.registeredCourses.map((c) => Card(
          margin: const EdgeInsets.only(bottom: 10),
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
          child: Padding(
            padding: const EdgeInsets.all(14),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text(c.code, style: const TextStyle(fontWeight: FontWeight.bold, color: Color(0xFF059669), fontFamily: 'monospace')),
                    Text('${c.creditHours} Credits', style: const TextStyle(fontSize: 11, color: Colors.grey)),
                  ],
                ),
                Text(isAr ? c.titleAr : c.title, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 14)),
                Text('Instructor: ${isAr ? c.instructorAr : c.instructor}', style: const TextStyle(fontSize: 11, color: Colors.grey)),
                const Divider(height: 16),
                Row(
                  children: [
                    const Icon(Icons.schedule, size: 14, color: Colors.grey),
                    const SizedBox(width: 4),
                    Text('${c.schedule[0].day} ${c.schedule[0].startTime}-${c.schedule[0].endTime}', style: const TextStyle(fontSize: 11)),
                    const Spacer(),
                    const Icon(Icons.room, size: 14, color: Colors.grey),
                    const SizedBox(width: 4),
                    Text(c.schedule[0].room, style: const TextStyle(fontSize: 11)),
                  ],
                ),
              ],
            ),
          ),
        )),
      ],
    );
  }
}
