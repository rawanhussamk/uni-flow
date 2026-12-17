import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/app_provider.dart';
import '../models/models.dart';

class GradesScreen extends StatelessWidget {
  const GradesScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final provider = context.watch<AppProvider>();
    final isAr = provider.isArabic;
    final isProfOrAdmin = provider.role == UserRole.professor || provider.role == UserRole.admin;
    final gb = provider.gradebooks.first;

    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        // Role adjustment alert
        if (isProfOrAdmin)
          Container(
            padding: const EdgeInsets.all(12),
            margin: const EdgeInsets.only(bottom: 14),
            decoration: BoxDecoration(
              color: const Color(0xFFFEF3C7),
              borderRadius: BorderRadius.circular(16),
              border: Border.all(color: const Color(0xFFF59E0B)),
            ),
            child: Row(
              children: [
                const Icon(Icons.edit_note, color: Color(0xFFB45309)),
                const SizedBox(width: 8),
                Expanded(
                  child: Text(
                    isAr
                      ? 'وضع الأستاذ والإدارة مفعّل: اضغط على أي درجة لتعديلها مباشرة'
                    : 'Professor/Admin Mode: Tap on any grade item to adjust marks in real-time.',
                    style: const TextStyle(fontSize: 11, fontWeight: FontWeight.bold, color: Color(0xFFB45309)),
                  ),
                ),
              ],
            ),
          ),

        // Course Header
        Container(
          padding: const EdgeInsets.all(18),
          decoration: BoxDecoration(
            color: const Color(0xFF0F172A),
            borderRadius: BorderRadius.circular(24),
          ),
          child: Column(
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(gb.courseCode, style: const TextStyle(color: Color(0xFFA7F3D0), fontWeight: FontWeight.bold, fontSize: 13, fontFamily: 'monospace')),
                      Text(gb.courseTitle, style: const TextStyle(color: Colors.white, fontWeight: FontWeight.bold, fontSize: 15)),
                      Text('Instructor: ${gb.instructor}', style: const TextStyle(color: Colors.white70, fontSize: 11)),
                    ],
                  ),
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.end,
                    children: [
                      Text('${gb.totalMark.toStringAsFixed(1)} / 100', style: const TextStyle(color: Color(0xFF34D399), fontWeight: FontWeight.bold, fontSize: 20)),
                      Text('${gb.letterGrade} (${gb.gradePoints} pts)', style: const TextStyle(color: Colors.white, fontSize: 12, fontWeight: FontWeight.bold)),
                    ],
                  ),
                ],
              ),
            ],
          ),
        ),
        const SizedBox(height: 16),

        Text(
          isAr ? 'توزيع الدرجات وسجل أعمال السنة' : 'Gradebook Breakdown',
          style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 14),
        ),
        const SizedBox(height: 10),

        ...gb.items.map((item) => Card(
          margin: const EdgeInsets.only(bottom: 8),
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
          child: ListTile(
            title: Text(isAr ? item.nameAr : item.name, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13)),
            subtitle: Text('Weight: ${item.weightPercent.toInt()}%', style: const TextStyle(fontSize: 11)),
            trailing: isProfOrAdmin
                ? IconButton(
                    icon: Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Text('${item.earnedMark} / ${item.maxMark}', style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13, color: Color(0xFF059669))),
                        const SizedBox(width: 4),
                        const Icon(Icons.edit, size: 16, color: Colors.orange),
                      ],
                    ),
                    onPressed: () => _showEditDialog(context, gb.courseCode, item),
                  )
                : Text('${item.earnedMark} / ${item.maxMark}', style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 14)),
          ),
        )),
      ],
    );
  }

  void _showEditDialog(BuildContext context, String courseCode, GradeItem item) {
    final controller = TextEditingController(text: item.earnedMark.toString());
    showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        title: Text('Adjust ${item.name}'),
        content: TextField(
          controller: controller,
          keyboardType: TextInputType.number,
          decoration: InputDecoration(
            labelText: 'Earned Mark (Max ${item.maxMark})',
          ),
        ),
        actions: [
          TextButton(onPressed: () => Navigator.pop(ctx), child: const Text('Cancel')),
          ElevatedButton(
            onPressed: () {
              final newMark = double.tryParse(controller.text) ?? item.earnedMark;
              context.read<AppProvider>().updateGradeItem(courseCode, item.id, newMark);
              Navigator.pop(ctx);
            },
            child: const Text('Save Mark'),
          ),
        ],
      ),
    );
  }
}
