import React, { useState } from 'react';
import {
  Sparkles, Activity, Bell, HeadphonesIcon, Ellipsis,
  UserCircle, Building2, LogOut, Sun, Moon
} from 'lucide-react';
import { useTheme } from '@/app/system/theme/ThemeProvider';
import { useAuth } from '@/app/system/auth/AuthProvider';
const logoIcon = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' class='lucide lucide-hexagon'%3E%3Cpath d='M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z'/%3E%3C/svg%3E";

interface ChatHeaderProps {
  isSidebarOpen: boolean;
  currentPageTitle?: string;
}

export function ChatHeader({ isSidebarOpen, currentPageTitle = 'Dashboard' }: ChatHeaderProps) {
  const { isDarkMode, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isAIAssistantOpen, setIsAIAssistantOpen] = useState(false);
  const [isWhatNextOpen, setIsWhatNextOpen] = useState(false);
  const [isSupportOpen, setIsSupportOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <header
      className="fixed top-0 right-0 h-11 bg-white dark:bg-neutral-950 border-b border-slate-200 dark:border-neutral-800 z-40 transition-all duration-300"
      style={{
        left: isSidebarOpen ? '256px' : '45px'
      }}
    >
      <div className="h-full flex items-center justify-between px-4">
        {/* Left: Logo + Page Title */}
        <div className="flex items-center gap-3">
          <img src={logoIcon} alt="Logo" className="w-5 h-5" />
          <span className="text-sm font-light text-black dark:text-white">
            {currentPageTitle}
          </span>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-4 relative">
          {/* AI Assistant */}
          <button
            onClick={() => setIsAIAssistantOpen(!isAIAssistantOpen)}
            className="flex items-center gap-2 text-sm font-medium px-3 py-1.5 rounded-lg text-black dark:text-white hover:bg-slate-100 dark:hover:bg-neutral-800 transition-colors"
          >
            <Sparkles className="w-5 h-5" strokeWidth={1.5} />
            <span>AI Assistant</span>
          </button>

          {/* What Next */}
          <button
            onClick={() => setIsWhatNextOpen(!isWhatNextOpen)}
            className="flex items-center gap-2 text-sm font-medium px-3 py-1.5 rounded-lg text-black dark:text-white hover:bg-slate-100 dark:hover:bg-neutral-800 transition-colors"
          >
            <Activity className="w-5 h-5" strokeWidth={1.5} />
            <span>What Next</span>
          </button>

          {/* Notification */}
          <div className="relative">
            <button
              onClick={() => setIsNotificationOpen(!isNotificationOpen)}
              className="relative text-black dark:text-white hover:text-slate-600 dark:hover:text-neutral-300 transition-colors"
            >
              <Bell className="w-5 h-5" strokeWidth={1.5} />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            {/* Notification Dropdown */}
            {isNotificationOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setIsNotificationOpen(false)}
                />
                <div className="absolute top-full right-0 mt-2 w-80 rounded-xl shadow-lg border bg-white dark:bg-neutral-800 border-slate-200 dark:border-neutral-700 z-20">
                  <div className="p-4 border-b border-slate-200 dark:border-neutral-700">
                    <h3 className="font-semibold text-black dark:text-white">Notifications</h3>
                  </div>
                  <div className="p-4 text-sm text-slate-600 dark:text-neutral-400">
                    No new notifications
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Support */}
          <button
            onClick={() => setIsSupportOpen(!isSupportOpen)}
            className="text-black dark:text-white hover:text-slate-600 dark:hover:text-neutral-300 transition-colors"
          >
            <HeadphonesIcon className="w-5 h-5" strokeWidth={1.5} />
          </button>

          {/* Theme Toggle (hidden in menu) */}
          <button
            onClick={toggleTheme}
            className="text-black dark:text-white hover:text-slate-600 dark:hover:text-neutral-300 transition-colors"
          >
            {isDarkMode ? (
              <Sun className="w-5 h-5" strokeWidth={1.5} />
            ) : (
              <Moon className="w-5 h-5" strokeWidth={1.5} />
            )}
          </button>

          {/* Menu */}
          <div className="relative">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-black dark:text-white hover:text-slate-600 dark:hover:text-neutral-300 transition-colors"
            >
              <Ellipsis className="w-5 h-5" strokeWidth={1.5} />
            </button>

            {/* Menu Dropdown */}
            {isMenuOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setIsMenuOpen(false)}
                />
                <div className="absolute top-full right-0 mt-2 w-56 rounded-xl shadow-lg border bg-white dark:bg-neutral-800 border-slate-200 dark:border-neutral-700 py-1 z-20">
                  {/* User Info Section */}
                  {user && (
                    <div className="px-4 py-3 border-b border-slate-200 dark:border-neutral-700">
                      <p className="text-sm font-medium text-black dark:text-white">
                        {user.fullName}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-neutral-400">
                        {user.email}
                      </p>
                      {user.companyName && (
                        <p className="text-xs text-slate-500 dark:text-neutral-500 mt-1">
                          {user.companyName}
                        </p>
                      )}
                    </div>
                  )}

                  {/* My Profile */}
                  <button
                    onClick={() => {
                      setIsMenuOpen(false);
                      // Navigate to profile
                    }}
                    className="w-full px-4 py-2 text-left text-[13px] font-normal hover:bg-slate-50 dark:hover:bg-neutral-700 transition-colors flex items-center gap-3"
                  >
                    <UserCircle className="w-5 h-5 text-slate-600 dark:text-neutral-300" strokeWidth={1.5} />
                    <span className="text-slate-700 dark:text-neutral-200">My Profile</span>
                  </button>

                  {/* Business Profile */}
                  <button
                    onClick={() => {
                      setIsMenuOpen(false);
                      // Navigate to business profile
                    }}
                    className="w-full px-4 py-2 text-left text-[13px] font-normal hover:bg-slate-50 dark:hover:bg-neutral-700 transition-colors flex items-center gap-3"
                  >
                    <Building2 className="w-5 h-5 text-slate-600 dark:text-neutral-300" strokeWidth={1.5} />
                    <span className="text-slate-700 dark:text-neutral-200">Business Profile</span>
                  </button>

                  <div className="border-t border-slate-200 dark:border-neutral-700 my-1"></div>

                  {/* Logout */}
                  <button
                    onClick={() => {
                      setIsMenuOpen(false);
                      handleLogout();
                    }}
                    className="w-full px-4 py-2 text-left text-[13px] font-normal hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors flex items-center gap-3"
                  >
                    <LogOut className="w-5 h-5 text-red-600 dark:text-red-400" strokeWidth={1.5} />
                    <span className="text-red-600 dark:text-red-400">Logout</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
