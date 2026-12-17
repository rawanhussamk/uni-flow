import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/app_provider.dart';

class FinancialScreen extends StatelessWidget {
  const FinancialScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final provider = context.watch<AppProvider>();
    final f = provider.financial;
    final isAr = provider.isArabic;

    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        // Balance Statement Box
        Container(
          padding: const EdgeInsets.all(18),
          decoration: BoxDecoration(
            color: const Color(0xFF0F172A),
            borderRadius: BorderRadius.circular(24),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Text(
                    'Semester: ${f.currentSemester}',
                    style: const TextStyle(color: Color(0xFFA7F3D0), fontWeight: FontWeight.bold, fontSize: 11, fontFamily: 'monospace'),
                  ),
                  Text(
                    '${f.studentBalance.toStringAsFixed(2)} LE',
                    style: const TextStyle(color: Color(0xFF34D399), fontWeight: FontWeight.bold, fontSize: 20),
                  ),
                ],
              ),
              Text(
                '[${f.balanceHoursCovered} Hrs Covered]',
                style: const TextStyle(color: Colors.white60, fontSize: 10),
              ),
              const Divider(color: Colors.white24, height: 24),
              _buildFinanceRow(isAr ? 'الساعات المسموحة' : 'Academic Permitted Hours', '${f.academicPermittedHours} Hrs'),
              _buildFinanceRow(isAr ? 'الساعات المسجلة' : 'Registered Hours', '${f.registeredHours} Hrs'),
              _buildFinanceRow(isAr ? 'سعر الساعة المعتمدة' : 'Credit Hour Price', '${f.creditHourPrice} LE'),
              _buildFinanceRow(isAr ? 'خصم التفوق العلمي (5%)' : 'Excellence Discount (5%)', '-${f.creditHourDiscountAmount} LE', color: const Color(0xFF34D399)),
              const Divider(color: Colors.white24, height: 20),
              _buildFinanceRow(isAr ? 'السعر النهائي بعد الخصم' : 'Hour Price After Discount', '${f.hourPriceAfterDiscount} LE', isBold: true),
              _buildFinanceRow(isAr ? 'إجمالي رسوم الفصل' : 'Total Semester Fee', '${f.totalSemesterFee} LE', isBold: true),
            ],
          ),
        ),
        const SizedBox(height: 16),

        // Add Payment Action
        SizedBox(
          width: double.infinity,
          height: 48,
          child: ElevatedButton.icon(
            style: ElevatedButton.styleFrom(
              backgroundColor: const Color(0xFF059669),
              foregroundColor: Colors.white,
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
            ),
            icon: const Icon(Icons.add),
            label: Text(isAr ? 'إضافة سداد جديد (فوري / إنستاباي / فيزا)' : 'Add Payment (Fawry / InstaPay / Card)'),
            onPressed: () => _showPaymentDialog(context),
          ),
        ),
        const SizedBox(height: 20),

        Text(
          isAr ? 'سجل العمليات والمدفوعات' : 'Transaction History',
          style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 14),
        ),
        const SizedBox(height: 10),

        ...provider.transactions.map((tx) => Card(
          margin: const EdgeInsets.only(bottom: 8),
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
          child: ListTile(
            leading: CircleAvatar(
              backgroundColor: const Color(0xFFECFDF5),
              child: const Icon(Icons.receipt_long, color: Color(0xFF059669)),
            ),
            title: Text(isAr ? tx.titleAr : tx.title, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 12)),
            subtitle: Text('Ref: ${tx.referenceNo} · ${tx.date}', style: const TextStyle(fontSize: 10, fontFamily: 'monospace')),
            trailing: Text(
              '${tx.amount.toStringAsFixed(2)} LE',
              style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13, color: Color(0xFF059669)),
            ),
          ),
        )),
      ],
    );
  }

  static Widget _buildFinanceRow(String label, String value, {Color? color, bool isBold = false}) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 2.5),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Text(label, style: TextStyle(color: Colors.white70, fontSize: 11, fontWeight: isBold ? FontWeight.bold : FontWeight.normal)),
          Text(value, style: TextStyle(color: color ?? Colors.white, fontSize: 11, fontWeight: FontWeight.bold, fontFamily: 'monospace')),
        ],
      ),
    );
  }

  void _showPaymentDialog(BuildContext context) {
    String method = 'fawry';
    final amountController = TextEditingController(text: '1000');

    showDialog(
      context: context,
      builder: (ctx) => StatefulBuilder(
        builder: (context, setState) => AlertDialog(
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
          title: const Text('Add Payment', style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16)),
          content: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              DropdownButtonFormField<String>(
                value: method,
                decoration: const InputDecoration(labelText: 'Payment Channel'),
                items: const [
                  DropdownMenuItem(value: 'fawry', child: Text('Fawry (Service Code 7882)')),
                  DropdownMenuItem(value: 'instapay', child: Text('InstaPay (uniflow@instapay)')),
                  DropdownMenuItem(value: 'credit_card', child: Text('Visa / MasterCard')),
                  DropdownMenuItem(value: 'cashier', child: Text('University Cashier')),
                ],
                onChanged: (v) => setState(() => method = v!),
              ),
              const SizedBox(height: 12),
              TextField(
                controller: amountController,
                keyboardType: TextInputType.number,
                decoration: const InputDecoration(labelText: 'Amount (LE)'),
              ),
            ],
          ),
          actions: [
            TextButton(onPressed: () => Navigator.pop(ctx), child: const Text('Cancel')),
            ElevatedButton(
              style: ElevatedButton.styleFrom(backgroundColor: const Color(0xFF059669), foregroundColor: Colors.white),
              onPressed: () {
                final amt = double.tryParse(amountController.text) ?? 1000.0;
                final ref = '${method.substring(0, 3).toUpperCase()}-${DateTime.now().millisecondsSinceEpoch.toString().substring(5)}';
                context.read<AppProvider>().addPayment(amt, method, ref);
                Navigator.pop(ctx);
                ScaffoldMessenger.of(context).showSnackBar(
                  SnackBar(content: Text('Payment of $amt LE via $method confirmed!')),
                );
              },
              child: const Text('Confirm Payment'),
            ),
          ],
        ),
      ),
    );
  }
}
