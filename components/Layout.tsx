import React, { useState } from 'react';
import { Menu, Bell, User, BookOpen, Briefcase, LayoutDashboard, Map, LogOut, ChevronDown, Compass } from 'lucide-react';
import { UserRole } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  role: UserRole;
  setRole: (role: UserRole) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab, role, setRole }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'landing', label: 'Home', icon: LayoutDashboard, show: true },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, show: role !== 'guest' },
    { id: 'career-hub', label: 'Career Hub', icon: Compass, show: true },
    { id: 'courses', label: 'Learn', icon: BookOpen, show: true },
    { id: 'jobs', label: 'Work', icon: Briefcase, show: true },
    { id: 'pathways', label: 'Pathways', icon: Map, show: role === 'student' },
    { id: 'profile', label: 'Profile', icon: User, show: role !== 'guest' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Navigation Bar */}
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-8">
              {/* Logo */}
              <div 
                className="flex items-center gap-2 cursor-pointer" 
                onClick={() => setActiveTab('landing')}
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-emerald-500 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">M</span>
                </div>
                <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-emerald-600">
                  Masarak
                </span>
              </div>

              {/* Desktop Nav */}
              <div className="hidden md:flex space-x-1">
                {navItems.filter(item => item.show).map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                      activeTab === item.id
                        ? 'text-blue-600 bg-blue-50'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-4">
              {role !== 'guest' ? (
                <>
                  <button className="p-2 text-slate-500 hover:text-slate-700 relative">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                  </button>
                  <div className="h-8 w-px bg-slate-200 hidden sm:block"></div>
                  <div className="flex items-center gap-3 pl-2">
                    <img
                      src="https://picsum.photos/40/40"
                      alt="Profile"
                      className="w-8 h-8 rounded-full border-2 border-white shadow-sm"
                    />
                    <div className="hidden sm:block text-sm">
                      <p className="font-medium text-slate-700">Alex Chen</p>
                      <p className="text-xs text-slate-500 capitalize">{role}</p>
                    </div>
                    <button 
                      onClick={() => { setRole('guest'); setActiveTab('landing'); }}
                      className="text-slate-400 hover:text-red-500 ml-2"
                      title="Logout"
                    >
                      <LogOut className="w-4 h-4" />
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex gap-2">
                  <button 
                    onClick={() => { setRole('student'); setActiveTab('dashboard'); }}
                    className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-blue-600"
                  >
                    Log In
                  </button>
                  <button 
                    onClick={() => { setRole('student'); setActiveTab('dashboard'); }}
                    className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-md shadow-blue-600/20"
                  >
                    Get Started
                  </button>
                </div>
              )}
              
              {/* Mobile Menu Button */}
              <button 
                className="md:hidden p-2 text-slate-600"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.filter(item => item.show).map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${
                    activeTab === item.id
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <item.icon className="w-5 h-5" />
                    {item.label}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-auto">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-slate-900 flex items-center justify-center">
                <span className="text-white font-bold text-xs">M</span>
              </div>
              <span className="text-sm font-semibold text-slate-900">Masarak Platform</span>
            </div>
            <p className="text-slate-500 text-sm">© 2024 Masarak Inc. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};