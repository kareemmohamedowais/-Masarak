import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { LandingPage } from './views/LandingPage';
import { StudentDashboard } from './views/StudentDashboard';
import { CourseCatalog } from './views/CourseCatalog';
import { CareerPathway } from './views/CareerPathway';
import { EmployerDashboard } from './views/EmployerDashboard';
import { JobBoard } from './views/JobBoard';
import { Profile } from './views/Profile';
import { CareerHub } from './views/CareerHub';
import { AICareerCoach } from './components/AICareerCoach';
import { Toast } from './components/Toast';
import { UserRole } from './types';

interface NotificationState {
  message: string;
  type: 'success' | 'info';
}

export default function App() {
  const [activeTab, setActiveTab] = useState('landing');
  const [userRole, setUserRole] = useState<UserRole>('guest');
  const [notification, setNotification] = useState<NotificationState | null>(null);

  const handleRoleChange = (role: UserRole) => {
    setUserRole(role);
    if (role === 'student') setActiveTab('dashboard');
    if (role === 'employer') setActiveTab('dashboard'); 
    if (role === 'guest') setActiveTab('landing');
    
    showNotification(`Welcome, ${role === 'employer' ? 'Employer' : 'Student'}!`, 'success');
  };

  const showNotification = (message: string, type: 'success' | 'info' = 'success') => {
    setNotification({ message, type });
  };

  const renderContent = () => {
    // If guest, mostly show landing unless browsing catalog or hub
    if (userRole === 'guest') {
        if (activeTab === 'landing') return <LandingPage onGetStarted={handleRoleChange} onNavigate={setActiveTab} />;
        if (activeTab === 'courses') return <CourseCatalog onNotify={showNotification} />;
        if (activeTab === 'career-hub') return (
          <CareerHub 
            onNotify={showNotification} 
            onNavigate={() => handleRoleChange('student')} 
            isGuest={true} 
          />
        );
        if (activeTab === 'jobs') return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-slate-900">Sign in to view jobs</h2>
                <button onClick={() => handleRoleChange('student')} className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg">Log In</button>
            </div>
        );
        return <LandingPage onGetStarted={handleRoleChange} onNavigate={setActiveTab} />;
    }

    // Authenticated Views
    switch (activeTab) {
      case 'landing':
        return <LandingPage onGetStarted={handleRoleChange} onNavigate={setActiveTab} />;
      case 'dashboard':
        return userRole === 'employer' 
          ? <EmployerDashboard onNotify={showNotification} /> 
          : <StudentDashboard onNavigate={setActiveTab} onNotify={showNotification} />;
      case 'courses':
        return <CourseCatalog onNotify={showNotification} />;
      case 'pathways':
        return <CareerPathway onNotify={showNotification} />;
      case 'jobs':
        return <JobBoard onNotify={showNotification} />;
      case 'career-hub':
        return <CareerHub onNotify={showNotification} onNavigate={setActiveTab} isGuest={false} />;
      case 'profile':
        return <Profile onNotify={showNotification} />;
      default:
        return <LandingPage onGetStarted={handleRoleChange} onNavigate={setActiveTab} />;
    }
  };

  return (
    <Layout 
      activeTab={activeTab} 
      setActiveTab={setActiveTab}
      role={userRole}
      setRole={handleRoleChange}
    >
      {renderContent()}
      <AICareerCoach />
      {notification && (
        <Toast 
          message={notification.message} 
          type={notification.type} 
          onClose={() => setNotification(null)} 
        />
      )}
    </Layout>
  );
}