import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import '../providers/app_provider.dart';

class LoginScreen extends StatefulWidget {
  const LoginScreen({super.key});

  @override
  State<LoginScreen> createState() => _LoginScreenState();
}

class _LoginScreenState extends State<LoginScreen> {
  final _idController = TextEditingController(text: '202301842');
  final _passController = TextEditingController(text: 'pass123');
  bool _obscureText = true;
  bool _rememberMe = true;
  String? _errorMessage;

  void _handleLogin() {
    final provider = context.read<AppProvider>();
    final success = provider.login(_idController.text, _passController.text);
    if (!success) {
      setState(() {
        _errorMessage = provider.isArabic
            ? 'بيانات الدخول غير صحيحة'
            : 'Invalid Student ID or Password';
      });
    }
  }

  void _showBiometricDialog() {
    showDialog(
      context: context,
      builder: (ctx) => AlertDialog(
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(24)),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Icon(Icons.fingerprint, size: 72, color: Color(0xFF059669)),
            const SizedBox(height: 16),
            const Text(
              'Biometric Authentication',
              style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16),
            ),
            const SizedBox(height: 8),
            const Text(
              'Touch fingerprint sensor to verify student credentials',
              textAlign: TextAlign.center,
              style: TextStyle(fontSize: 12, color: Colors.grey),
            ),
            const SizedBox(height: 20),
            ElevatedButton(
              style: ElevatedButton.styleFrom(
                backgroundColor: const Color(0xFF059669),
                foregroundColor: Colors.white,
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
              ),
              onPressed: () {
                Navigator.pop(ctx);
                context.read<AppProvider>().biometricLogin();
              },
              child: const Text('Simulate Scan Success'),
            ),
          ],
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final provider = context.watch<AppProvider>();
    final isAr = provider.isArabic;

    return Scaffold(
      backgroundColor: const Color(0xFF0F172A),
      body: Center(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(24),
          child: Container(
            constraints: const BoxConstraints(maxWidth: 380),
            padding: const EdgeInsets.all(24),
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(32),
              boxShadow: [
                BoxShadow(
                  color: Colors.black.withOpacity(0.2),
                  blurRadius: 30,
                  offset: const Offset(0, 10),
                ),
              ],
            ),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                // Logo
                Container(
                  padding: const EdgeInsets.all(16),
                  decoration: BoxDecoration(
                    color: const Color(0xFF059669),
                    borderRadius: BorderRadius.circular(20),
                  ),
                  child: const Icon(Icons.school, size: 40, color: Colors.white),
                ),
                const SizedBox(height: 16),
                const Text(
                  'uni=flow',
                  style: TextStyle(fontSize: 22, fontWeight: FontWeight.bold, fontFamily: 'monospace'),
                ),
                Text(
                  isAr ? 'بوابة الطالب الذكية' : 'Smart University Portal',
                  style: const TextStyle(fontSize: 12, color: Colors.grey),
                ),
                const SizedBox(height: 24),

                if (_errorMessage != null)
                  Container(
                    padding: const EdgeInsets.all(10),
                    margin: const EdgeInsets.only(bottom: 16),
                    decoration: BoxDecoration(
                      color: Colors.red.shade50,
                      borderRadius: BorderRadius.circular(12),
                      border: Border.all(color: Colors.red.shade200),
                    ),
                    child: Text(_errorMessage!, style: TextStyle(color: Colors.red.shade800, fontSize: 12)),
                  ),

                // Student ID Input
                TextField(
                  controller: _idController,
                  decoration: InputDecoration(
                    labelText: isAr ? 'الرقم الجامعي' : 'Student ID',
                    prefixIcon: const Icon(Icons.person_outline),
                    border: OutlineInputBorder(borderRadius: BorderRadius.circular(16)),
                  ),
                ),
                const SizedBox(height: 14),

                // Password Input
                TextField(
                  controller: _passController,
                  obscureText: _obscureText,
                  decoration: InputDecoration(
                    labelText: isAr ? 'كلمة المرور' : 'Password',
                    prefixIcon: const Icon(Icons.lock_outline),
                    suffixIcon: IconButton(
                      icon: Icon(_obscureText ? Icons.visibility_off : Icons.visibility),
                      onPressed: () => setState(() => _obscureText = !_obscureText),
                    ),
                    border: OutlineInputBorder(borderRadius: BorderRadius.circular(16)),
                  ),
                ),
                const SizedBox(height: 10),

                // Remember me
                Row(
                  children: [
                    Checkbox(
                      value: _rememberMe,
                      activeColor: const Color(0xFF059669),
                      onChanged: (val) => setState(() => _rememberMe = val ?? false),
                    ),
                    Text(isAr ? 'تذكر بياناتي' : 'Remember me', style: const TextStyle(fontSize: 12)),
                    const Spacer(),
                    TextButton(
                      onPressed: () {},
                      child: Text(isAr ? 'نسيت كلمة المرور؟' : 'Forgot Password?', style: const TextStyle(fontSize: 12, color: Color(0xFF059669))),
                    ),
                  ],
                ),
                const SizedBox(height: 14),

                // Login Button
                SizedBox(
                  width: double.infinity,
                  height: 48,
                  child: ElevatedButton(
                    style: ElevatedButton.styleFrom(
                      backgroundColor: const Color(0xFF059669),
                      foregroundColor: Colors.white,
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
                    ),
                    onPressed: _handleLogin,
                    child: Text(isAr ? 'تسجيل الدخول' : 'Sign In', style: const TextStyle(fontWeight: FontWeight.bold)),
                  ),
                ),
                const SizedBox(height: 12),

                // Biometrics Button
                OutlinedButton.icon(
                  style: OutlinedButton.styleFrom(
                    minimumSize: const Size(double.infinity, 44),
                    side: const BorderSide(color: Color(0xFF059669)),
                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
                  ),
                  icon: const Icon(Icons.fingerprint, color: Color(0xFF059669)),
                  label: Text(
                    isAr ? 'الدخول بالبصمة البيومترية' : 'Biometric Fingerprint Sign In',
                    style: const TextStyle(color: Color(0xFF059669), fontWeight: FontWeight.bold, fontSize: 12),
                  ),
                  onPressed: _showBiometricDialog,
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
