/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { MobileShell } from './components/common/MobileShell';
import { SplashScreen } from './components/common/SplashScreen';
import { LoginScreen } from './components/auth/LoginScreen';
import { HomeDashboard } from './components/home/HomeDashboard';
import { RegistrationView } from './components/registration/RegistrationView';
import { ELearningView } from './components/elearning/ELearningView';
import { AttendanceView } from './components/attendance/AttendanceView';
import { GradesView } from './components/grades/GradesView';
import { StudyHistoryView } from './components/history/StudyHistoryView';
import { FinancialView } from './components/financial/FinancialView';
import { AccountProfileView } from './components/account/AccountProfileView';
import { AnnouncementsView } from './components/announcements/AnnouncementsView';

const MainAppContent: React.FC = () => {
  const { isAuthenticated, showSplash, setShowSplash, activeTab } = useApp();

  // If splash screen is active, display it with high priority
  if (showSplash) {
    return <SplashScreen onFinish={() => setShowSplash(false)} />;
  }

  if (!isAuthenticated) {
    return <LoginScreen />;
  }

  const renderActiveView = () => {
    switch (activeTab) {
      case 'home':
        return <HomeDashboard />;
      case 'registration':
        return <RegistrationView />;
      case 'elearning':
        return <ELearningView />;
      case 'attendance':
        return <AttendanceView />;
      case 'grades':
        return <GradesView />;
      case 'history':
        return <StudyHistoryView />;
      case 'financial':
        return <FinancialView />;
      case 'account':
        return <AccountProfileView />;
      case 'announcements':
        return <AnnouncementsView />;
      default:
        return <HomeDashboard />;
    }
  };

  return <MobileShell>{renderActiveView()}</MobileShell>;
};

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}
