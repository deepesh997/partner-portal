import React, { useState } from 'react';
import { Search, Bell, Moon, Sun, Menu, ChevronDown } from 'lucide-react';
import { useTheme } from '@/app/system/theme/ThemeProvider';
import { useAuth } from '@/app/system/auth/AuthProvider';
import { getInitials } from '@/app/system/utils/string-helpers';

interface HeaderProps {
  onMenuClick: () => void;
  isSidebarOpen: boolean;
}

export function Header({ onMenuClick, isSidebarOpen }: HeaderProps) {
  const { isDarkMode, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
      // Redirect will be handled by auth state change
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white dark:bg-neutral-900 border-b border-slate-200 dark:border-neutral-700 z-50">
      <div className="h-full flex items-center justify-between px-4 gap-4">
        {/* Left: Menu button + Logo */}
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="p-2 hover:bg-slate-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
            aria-label="Toggle sidebar"
          >
            <Menu className="w-5 h-5 text-slate-700 dark:text-neutral-300" />
          </button>
          
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-black dark:bg-white rounded-lg flex items-center justify-center">
              <span className="text-white dark:text-black font-bold text-sm">R</span>
            </div>
            <span className="font-semibold text-lg text-slate-900 dark:text-white hidden sm:block">
              ROCKEYE
            </span>
          </div>
        </div>

        {/* Center: Global Search */}
        <div className="flex-1 max-w-2xl hidden md:block">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-neutral-500" />
            <input
              type="text"
              placeholder="Search products, partners, leads..."
              className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 rounded-lg text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
        </div>

        {/* Right: Notifications + Theme Toggle + User Menu */}
        <div className="flex items-center gap-2">
          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 hover:bg-slate-100 dark:hover:bg-neutral-800 rounded-lg transition-colors relative"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5 text-slate-700 dark:text-neutral-300" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            {/* Notifications Dropdown */}
            {showNotifications && (
              <>
                <div 
                  className="fixed inset-0 z-40" 
                  onClick={() => setShowNotifications(false)}
                />
                <div className="absolute right-0 top-full mt-2 w-80 bg-white dark:bg-neutral-800 rounded-lg shadow-lg border border-slate-200 dark:border-neutral-700 z-50">
                  <div className="p-4 border-b border-slate-200 dark:border-neutral-700">
                    <h3 className="font-semibold text-slate-900 dark:text-white">Notifications</h3>
                  </div>
                  <div className="p-4 text-sm text-slate-600 dark:text-neutral-400">
                    No new notifications
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 hover:bg-slate-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
            aria-label="Toggle theme"
          >
            {isDarkMode ? (
              <Sun className="w-5 h-5 text-slate-700 dark:text-neutral-300" />
            ) : (
              <Moon className="w-5 h-5 text-slate-700 dark:text-neutral-300" />
            )}
          </button>

          {/* User Menu */}
          {user && (
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2 p-2 hover:bg-slate-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
              >
                <div className="w-8 h-8 bg-slate-200 dark:bg-neutral-700 rounded-full flex items-center justify-center">
                  <span className="text-sm font-medium text-slate-700 dark:text-neutral-300">
                    {getInitials(user.fullName)}
                  </span>
                </div>
                <ChevronDown className="w-4 h-4 text-slate-700 dark:text-neutral-300 hidden sm:block" />
              </button>

              {/* User Dropdown */}
              {showUserMenu && (
                <>
                  <div 
                    className="fixed inset-0 z-40" 
                    onClick={() => setShowUserMenu(false)}
                  />
                  <div className="absolute right-0 top-full mt-2 w-64 bg-white dark:bg-neutral-800 rounded-lg shadow-lg border border-slate-200 dark:border-neutral-700 z-50">
                    <div className="p-4 border-b border-slate-200 dark:border-neutral-700">
                      <p className="font-medium text-slate-900 dark:text-white">{user.fullName}</p>
                      <p className="text-sm text-slate-600 dark:text-neutral-400">{user.email}</p>
                      {user.companyName && (
                        <p className="text-xs text-slate-500 dark:text-neutral-500 mt-1">{user.companyName}</p>
                      )}
                    </div>
                    <div className="p-2">
                      <button
                        onClick={() => {/* Navigate to profile */}}
                        className="w-full px-3 py-2 text-left text-sm text-slate-700 dark:text-neutral-300 hover:bg-slate-100 dark:hover:bg-neutral-700 rounded-lg transition-colors"
                      >
                        My Profile
                      </button>
                      <button
                        onClick={() => {/* Navigate to settings */}}
                        className="w-full px-3 py-2 text-left text-sm text-slate-700 dark:text-neutral-300 hover:bg-slate-100 dark:hover:bg-neutral-700 rounded-lg transition-colors"
                      >
                        Settings
                      </button>
                    </div>
                    <div className="p-2 border-t border-slate-200 dark:border-neutral-700">
                      <button
                        onClick={handleLogout}
                        className="w-full px-3 py-2 text-left text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                      >
                        Logout
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
