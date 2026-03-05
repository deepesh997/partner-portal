import React, { useState, useEffect } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { storage, STORAGE_KEYS } from '@/app/system/utils/storage';
import { cn } from '@/app/system/utils/classnames';

interface MainLayoutProps {
  children: React.ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
    // Load from localStorage or default to true
    const stored = storage.get<boolean>(STORAGE_KEYS.SIDEBAR_COLLAPSED);
    return stored !== null ? !stored : true;
  });

  const toggleSidebar = () => {
    setIsSidebarOpen(prev => {
      const newValue = !prev;
      storage.set(STORAGE_KEYS.SIDEBAR_COLLAPSED, !newValue);
      return newValue;
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-neutral-900">
      {/* Header */}
      <Header onMenuClick={toggleSidebar} isSidebarOpen={isSidebarOpen} />

      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} />

      {/* Main Content */}
      <main
        className={cn(
          'pt-16 transition-all duration-200 ease-in-out',
          isSidebarOpen ? 'ml-64' : 'ml-16'
        )}
      >
        <div className="min-h-[calc(100vh-4rem)]">
          {children}
        </div>
      </main>
    </div>
  );
}
