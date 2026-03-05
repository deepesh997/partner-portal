import React, { useState, useEffect } from 'react';
import { ChatHeader } from './ChatHeader';
import { ChatSidebar } from './ChatSidebar';
import { storage, STORAGE_KEYS } from '@/app/system/utils/storage';
import { cn } from '@/app/system/utils/classnames';

interface ChatLayoutProps {
  children: React.ReactNode;
  pageTitle?: string;
}

export function ChatLayout({ children, pageTitle }: ChatLayoutProps) {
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
    <div className="min-h-screen bg-white dark:bg-neutral-900">
      {/* ChatGPT-style Sidebar */}
      <ChatSidebar isOpen={isSidebarOpen} onToggle={toggleSidebar} />

      {/* ChatGPT-style Header */}
      <ChatHeader isSidebarOpen={isSidebarOpen} currentPageTitle={pageTitle} />

      {/* Main Content */}
      <main
        className={cn(
          'pt-11 transition-all duration-300',
          isSidebarOpen ? 'ml-64' : 'ml-[45px]'
        )}
      >
        <div className="min-h-[calc(100vh-44px)]">
          {children}
        </div>
      </main>
    </div>
  );
}
