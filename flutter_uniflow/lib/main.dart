import 'package:flutter/material.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:provider/provider.dart';
import 'providers/app_provider.dart';
import 'screens/login_screen.dart';
import 'screens/home_dashboard.dart';
import 'screens/registration_screen.dart';
import 'screens/elearning_screen.dart';
import 'screens/attendance_screen.dart';
import 'screens/grades_screen.dart';
import 'screens/financial_screen.dart';

void main() {
  runApp(
    MultiProvider(
      providers: [
        ChangeNotifierProvider(create: (_) => AppProvider()),
      ],
      child: const UniFlowApp(),
    ),
  );
}

class UniFlowApp extends StatelessWidget {
  const UniFlowApp({super.key});

  @override
  Widget build(BuildContext context) {
    final provider = context.watch<AppProvider>();

    return MaterialApp(
      title: 'uni=flow',
      debugShowCheckedModeBanner: false,
      locale: provider.locale,
      supportedLocales: const [
        Locale('en', ''),
        Locale('ar', ''),
      ],
      localizationsDelegates: const [
        GlobalMaterialLocalizations.delegate,
        GlobalWidgetsLocalizations.delegate,
        GlobalCupertinoLocalizations.delegate,
      ],
      theme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF059669),
          primary: const Color(0xFF059669),
          secondary: const Color(0xFF0D9488),
        ),
        fontFamily: provider.isArabic ? 'Cairo' : 'Inter',
        appBarTheme: const AppBarTheme(
          elevation: 0,
          backgroundColor: Color(0xFF065F46),
          foregroundColor: Colors.white,
        ),
      ),
      home: provider.isAuthenticated ? const MainNavigationShell() : const LoginScreen(),
    );
  }
}

class MainNavigationShell extends StatelessWidget {
  const MainNavigationShell({super.key});

  @override
  Widget build(BuildContext context) {
    final provider = context.watch<AppProvider>();
    final isAr = provider.isArabic;

    final screens = const [
      HomeDashboard(),
      RegistrationScreen(),
      ELearningScreen(),
      AttendanceScreen(),
      GradesScreen(),
      FinancialScreen(),
    ];

    return Scaffold(
      appBar: AppBar(
        title: Row(
          children: [
            Container(
              padding: const EdgeInsets.all(6),
              decoration: BoxDecoration(
                color: Colors.white.withOpacity(0.15),
                borderRadius: BorderRadius.circular(10),
              ),
              child: const Icon(Icons.school, size: 20, color: Color(0xFFA7F3D0)),
            ),
            const SizedBox(width: 8),
            RichText(
              text: const TextSpan(
                style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold, fontFamily: 'monospace'),
                children: [
                  TextSpan(text: 'uni'),
                  TextSpan(text: '=', style: TextStyle(color: Color(0xFFA7F3D0))),
                  TextSpan(text: 'flow'),
                ],
              ),
            ),
          ],
        ),
        actions: [
          // Role switch badge
          Container(
            margin: const EdgeInsets.symmetric(vertical: 10),
            padding: const EdgeInsets.symmetric(horizontal: 8),
            decoration: BoxDecoration(
              color: Colors.white.withOpacity(0.2),
              borderRadius: BorderRadius.circular(8),
            ),
            child: DropdownButtonHideUnderline(
              child: DropdownButton<UserRole>(
                value: provider.role,
                dropdownColor: const Color(0xFF065F46),
                style: const TextStyle(color: Colors.white, fontSize: 11, fontWeight: FontWeight.bold),
                icon: const Icon(Icons.arrow_drop_down, color: Colors.white, size: 16),
                items: const [
                  DropdownMenuItem(value: UserRole.student, child: Text('🎓 Student')),
                  DropdownMenuItem(value: UserRole.professor, child: Text('👨‍🏫 Prof Mode')),
                  DropdownMenuItem(value: UserRole.admin, child: Text('🏛️ Admin')),
                ],
                onChanged: (r) => provider.setRole(r!),
              ),
            ),
          ),
          IconButton(
            icon: const Icon(Icons.language, size: 20),
            tooltip: 'Switch Language',
            onPressed: () => provider.toggleLanguage(),
          ),
        ],
      ),
      body: screens[provider.currentTabIndex],
      bottomNavigationBar: NavigationBar(
        selectedIndex: provider.currentTabIndex,
        onDestinationSelected: (idx) => provider.setTab(idx),
        destinations: [
          NavigationDestination(
            icon: const Icon(Icons.home_outlined),
            selectedIcon: const Icon(Icons.home, color: Color(0xFF059669)),
            label: isAr ? 'الرئيسية' : 'Home',
          ),
          NavigationDestination(
            icon: const Icon(Icons.menu_book_outlined),
            selectedIcon: const Icon(Icons.menu_book, color: Color(0xFF059669)),
            label: isAr ? 'التسجيل' : 'Register',
          ),
          NavigationDestination(
            icon: const Icon(Icons.school_outlined),
            selectedIcon: const Icon(Icons.school, color: Color(0xFF059669)),
            label: isAr ? 'التعليم' : 'E-Learn',
          ),
          NavigationDestination(
            icon: const Icon(Icons.qr_code_scanner_outlined),
            selectedIcon: const Icon(Icons.qr_code_scanner, color: Color(0xFF059669)),
            label: isAr ? 'الحضور' : 'Attendance',
          ),
          NavigationDestination(
            icon: const Icon(Icons.workspace_premium_outlined),
            selectedIcon: const Icon(Icons.workspace_premium, color: Color(0xFF059669)),
            label: isAr ? 'الدرجات' : 'Grades',
          ),
          NavigationDestination(
            icon: const Icon(Icons.account_balance_wallet_outlined),
            selectedIcon: const Icon(Icons.account_balance_wallet, color: Color(0xFF059669)),
            label: isAr ? 'المالية' : 'Finance',
          ),
        ],
      ),
    );
  }
}
