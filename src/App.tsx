import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { DataProvider } from './contexts/DataContext';
import { ToastProvider } from './contexts/ToastContext';
import { SidebarProvider, useSidebar } from './contexts/SidebarContext';
import { SettingsProvider } from './contexts/SettingsContext';
import ErrorBoundary from './components/ErrorBoundary';
import LoginForm from './components/Auth/LoginForm';
import RegisterForm from './components/Auth/RegisterForm';
import Header from './components/Layout/Header';
import Sidebar from './components/Layout/Sidebar';
import Dashboard from './components/Dashboard/Dashboard';
import SalaryManagement from './components/Salary/SalaryManagement';
import OvertimeTracking from './components/Overtime/OvertimeTracking';
import CalendarView from './components/Calendar/CalendarView';
import LeaveManagement from './components/Leaves/LeaveManagement';
import ReportsAnalytics from './components/Reports/ReportsAnalytics';
import Settings from './components/Settings/Settings';
import CompensationCalculators from './components/Calculators/CompensationCalculators';
import { firebase, auth, db, signInAnonymously, signOut } from './config/firebase';

// Firebase bağlantı testi (sadece development ortamında)
if (import.meta.env.DEV) {
  console.log('=== FIREBASE CONNECTION TEST ===');
  console.log('Firebase app initialized:', firebase);
  console.log('Firebase auth service:', auth);
  console.log('Firebase firestore service:', db);
  console.log('Window.firebase available:', (window as any).firebase);
  console.log('Window.firebaseAuth available:', (window as any).firebaseAuth);
  console.log('Window.firebaseDb available:', (window as any).firebaseDb);
  console.log('Window.auth available:', (window as any).auth);
  console.log('Window.db available:', (window as any).db);

  // Global scope test
  console.log('🔍 Global scope test:');
  console.log('typeof window.firebase:', typeof (window as any).firebase);
  console.log('typeof window.auth:', typeof (window as any).auth);
  console.log('typeof window.db:', typeof (window as any).db);

  console.log('=== END FIREBASE TEST ===');
}

const AuthWrapper: React.FC = () => {
  const [showLogin, setShowLogin] = useState(true);
  
  return (
    <div className="min-h-screen bg-gradient-purple-dark flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
            <span className="text-white text-2xl font-bold">₺</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">
            Maaş ve Çalışma Takibi
          </h1>
          <p className="text-gray-300">
            Maaşınızı, fazla mesainizi ve izinlerinizi kolayca yönetin
          </p>
        </div>
        
        <div className="bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-dark-lg p-8 border border-gray-700">
          {showLogin ? (
            <LoginForm onSwitchToRegister={() => setShowLogin(false)} />
          ) : (
            <RegisterForm onSwitchToLogin={() => setShowLogin(true)} />
          )}
        </div>
      </div>
    </div>
  );
};

const MainAppContent: React.FC = () => {
  const { user, isLoading } = useAuth();
  const { isCollapsed } = useSidebar();
  const [activeTab, setActiveTab] = useState('dashboard');

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-purple-dark flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400"></div>
      </div>
    );
  }

  if (!user) {
    return <AuthWrapper />;
  }

  const renderActiveComponent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard onNavigateToSettings={() => setActiveTab('settings')} />;
      case 'salary':
        return <SalaryManagement />;
      case 'overtime':
        return <OvertimeTracking />;
      case 'calendar':
        return <CalendarView />;
      case 'leaves':
        return <LeaveManagement />;
      case 'reports':
        return <ReportsAnalytics />;
      case 'settings':
        return <Settings />;
      case 'calculators':
        return <CompensationCalculators />;
      default:
        return <Dashboard onNavigateToSettings={() => setActiveTab('settings')} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-purple-dark">
      <Header />
      <div className="flex pt-16">
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
        <main 
          className={`flex-1 p-6 transition-all duration-300 ease-in-out ${
            isCollapsed ? 'md:ml-16' : 'md:ml-64'
          }`}
        >
          {renderActiveComponent()}
        </main>
      </div>
    </div>
  );
};

const MainApp: React.FC = () => {
  return (
    <SettingsProvider>
      <SidebarProvider>
        <MainAppContent />
      </SidebarProvider>
    </SettingsProvider>
  );
};

function App() {
  return (
    <ErrorBoundary>
      <ToastProvider>
        <AuthProvider>
          <DataProvider>
            <MainApp />
          </DataProvider>
        </AuthProvider>
      </ToastProvider>
    </ErrorBoundary>
  );
}

export default App;