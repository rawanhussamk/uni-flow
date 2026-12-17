import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/app_provider.dart';
import '../models/models.dart';

class AttendanceScreen extends StatefulWidget {
  const AttendanceScreen({super.key});

  @override
  State<AttendanceScreen> createState() => _AttendanceScreenState();
}

class _AttendanceScreenState extends State<AttendanceScreen> {
  bool _isScanning = false;
  String _selectedCourse = 'CS301';

  void _simulateScan() {
    setState(() => _isScanning = true);
    Future.delayed(const Duration(seconds: 1), () {
      setState(() => _isScanning = false);
      final provider = context.read<AppProvider>();
      provider.recordAttendanceQR(_selectedCourse);
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(
          backgroundColor: const Color(0xFF059669),
          content: Text('Attendance recorded for $_selectedCourse!'),
        ),
      );
    });
  }

  @override
  Widget build(BuildContext context) {
    final provider = context.watch<AppProvider>();
    final isAr = provider.isArabic;

    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        // Camera QR Viewfinder Card
        Container(
          padding: const EdgeInsets.all(18),
          decoration: BoxDecoration(
            gradient: const LinearGradient(
              colors: [Color(0xFF0F172A), Color(0xFF064E3B), Color(0xFF0F172A)],
              begin: Alignment.topLeft,
              end: Alignment.bottomRight,
            ),
            borderRadius: BorderRadius.circular(24),
          ),
          child: Column(
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text(
                    isAr ? 'مسح باركود الحضور الذكي' : 'Smart Attendance QR Scanner',
                    style: const TextStyle(color: Colors.white, fontWeight: FontWeight.bold, fontSize: 14),
                  ),
                  const Icon(Icons.qr_code_scanner, color: Color(0xFF34D399)),
                ],
              ),
              const SizedBox(height: 16),
              // Viewfinder square
              Container(
                width: 140,
                height: 140,
                decoration: BoxDecoration(
                  border: Border.all(color: const Color(0xFF34D399), width: 2),
                  borderRadius: BorderRadius.circular(16),
                  color: Colors.black26,
                ),
                child: Center(
                  child: _isScanning
                      ? const CircularProgressIndicator(color: Color(0xFF34D399))
                      : const Icon(Icons.qr_code, size: 70, color: Colors.white54),
                ),
              ),
              const SizedBox(height: 16),
              DropdownButton<String>(
                value: _selectedCourse,
                dropdownColor: const Color(0xFF0F172A),
                style: const TextStyle(color: Colors.white, fontWeight: FontWeight.bold),
                items: provider.registeredCourses.map((c) => DropdownMenuItem(value: c.code, child: Text('${c.code} - ${c.title}'))).toList(),
                onChanged: (v) => setState(() => _selectedCourse = v!),
              ),
              const SizedBox(height: 10),
              ElevatedButton.icon(
                style: ElevatedButton.styleFrom(
                  backgroundColor: const Color(0xFF059669),
                  foregroundColor: Colors.white,
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
                ),
                icon: const Icon(Icons.camera_alt),
                label: Text(isAr ? 'محاكاة مسح كود المحاضرة' : 'Simulate Session QR Check-in'),
                onPressed: _isScanning ? null : _simulateScan,
              ),
            ],
          ),
        ),
        const SizedBox(height: 20),

        Text(
          isAr ? 'متابعة حد الغياب لكل مقرر' : 'Absence Limits & Attendance Overview',
          style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 14),
        ),
        const SizedBox(height: 10),

        ...provider.registeredCourses.map((c) {
          final isCrit = c.lecturesAbsent >= 3;
          final isWarn = c.lecturesAbsent == 2;
          final color = isCrit ? Colors.red : (isWarn ? Colors.orange : const Color(0xFF059669));

          return Card(
            margin: const EdgeInsets.only(bottom: 10),
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(18)),
            child: Padding(
              padding: const EdgeInsets.all(14),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Text('${c.code} · ${isAr ? c.titleAr : c.title}', style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13)),
                      Container(
                        padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                        decoration: BoxDecoration(
                          color: color.withOpacity(0.12),
                          borderRadius: BorderRadius.circular(8),
                          border: Border.all(color: color),
                        ),
                        child: Text(
                          '${c.lecturesAbsent} of ${c.absenceLimit} Absences',
                          style: TextStyle(color: color, fontWeight: FontWeight.bold, fontSize: 11),
                        ),
                      ),
                    ],
                  ),
                  const SizedBox(height: 10),
                  LinearProgressIndicator(
                    value: c.lecturesAbsent / c.absenceLimit,
                    color: color,
                    backgroundColor: Colors.grey.shade200,
                    borderRadius: BorderRadius.circular(4),
                  ),
                  const SizedBox(height: 6),
                  Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Text('Attended: ${c.lecturesAttended}/${c.lecturesTotal}', style: const TextStyle(fontSize: 10, color: Colors.grey)),
                      Text(
                        isCrit ? 'Critical limit reached!' : (isWarn ? 'Warning: approaching limit' : 'Within safe limit'),
                        style: TextStyle(fontSize: 10, fontWeight: FontWeight.bold, color: color),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          );
        }),
      ],
    );
  }
}
