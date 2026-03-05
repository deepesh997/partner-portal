import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import {
  SquarePen, Package, Target, MessageSquare, Briefcase,
  LayoutDashboard, Clock, Settings, PanelLeft, ChevronDown, ChevronRight
} from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { useNavigation } from '@/app/system/navigation/hooks/useNavigation';
import { cn } from '@/app/system/utils/classnames';
import type { NavigationMenuItem } from '@/app/system/types/navigation.types';
const logoIcon = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' class='lucide lucide-hexagon'%3E%3Cpath d='M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z'/%3E%3C/svg%3E";

interface ChatSidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

export function ChatSidebar({ isOpen, onToggle }: ChatSidebarProps) {
  const { menuItems } = useNavigation();
  const location = useLocation();
  const navigate = useNavigate();
  const [isLogoHovered, setIsLogoHovered] = useState(false);
  const [isChatHistoryExpanded, setIsChatHistoryExpanded] = useState(true);

  const handleNavigate = (route: string) => {
    navigate(route);
  };

  // Fixed bottom items
  const bottomItems = [
    { icon: LayoutDashboard, label: 'Dashboard', route: '/dashboard' },
    { icon: Clock, label: 'History', route: '/history' },
    { icon: Settings, label: 'Settings', route: '/settings' },
  ];

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 h-full transition-all duration-300 z-30',
        isOpen ? 'w-64' : 'w-[45px]',
        'bg-white dark:bg-neutral-950 border-r border-slate-200 dark:border-neutral-800'
      )}
    >
      <div className="flex flex-col h-full pb-3">
        {/* Top Section */}
        <div className="flex flex-col gap-0.5">
          {/* Logo/Toggle */}
          {isOpen ? (
            <div className="mx-1 h-11 flex items-center justify-between px-2">
              <button
                onClick={onToggle}
                className="flex items-center gap-2 cursor-pointer"
              >
                <img src={logoIcon} alt="Logo" className="w-5 h-5" />
                <span className="font-medium text-sm text-black dark:text-white">ROCKEYE</span>
              </button>
              <button
                onClick={onToggle}
                className="text-slate-400 dark:text-neutral-500 hover:text-black dark:hover:text-white transition-colors"
              >
                <PanelLeft className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>
          ) : (
            <button
              onClick={onToggle}
              onMouseEnter={() => setIsLogoHovered(true)}
              onMouseLeave={() => setIsLogoHovered(false)}
              className="mx-1 h-11 flex items-center justify-center text-black dark:text-white transition-colors"
            >
              {isLogoHovered ? (
                <PanelLeft className="w-5 h-5" strokeWidth={1.5} />
              ) : (
                <img src={logoIcon} alt="Logo" className="w-5 h-5" />
              )}
            </button>
          )}

          {/* New Chat */}
          <SidebarButton
            icon={SquarePen}
            label="New Chat"
            isCollapsed={!isOpen}
            isActive={location.pathname === '/new-chat'}
            onClick={() => handleNavigate('/new-chat')}
          />

          {/* Main Navigation Items */}
          {menuItems.map(item => (
            <SidebarButton
              key={item.id}
              icon={item.icon ? (LucideIcons[item.icon as keyof typeof LucideIcons] as any) : Package}
              label={item.label}
              isCollapsed={!isOpen}
              isActive={location.pathname === item.route}
              onClick={() => item.route && handleNavigate(item.route)}
              badge={item.badge}
            />
          ))}
        </div>

        {/* Middle Section - Chat History */}
        {isOpen && (
          <div className="flex-1 overflow-y-auto mt-4">
            <div className="px-2">
              <button
                onClick={() => setIsChatHistoryExpanded(!isChatHistoryExpanded)}
                className="w-full flex items-center justify-between px-2 py-1.5 text-xs font-medium text-slate-600 dark:text-neutral-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <span>Chat History</span>
                {isChatHistoryExpanded ? (
                  <ChevronDown className="w-4 h-4" />
                ) : (
                  <ChevronRight className="w-4 h-4" />
                )}
              </button>

              {isChatHistoryExpanded && (
                <div className="mt-1 space-y-0.5">
                  {/* Placeholder chat history items */}
                  <button className="w-full px-3 py-2 text-left text-sm text-slate-600 dark:text-neutral-400 hover:bg-slate-100 dark:hover:bg-neutral-800 rounded-lg transition-colors truncate">
                    Product launch discussion
                  </button>
                  <button className="w-full px-3 py-2 text-left text-sm text-slate-600 dark:text-neutral-400 hover:bg-slate-100 dark:hover:bg-neutral-800 rounded-lg transition-colors truncate">
                    Lead qualification review
                  </button>
                  <button className="w-full px-3 py-2 text-left text-sm text-slate-600 dark:text-neutral-400 hover:bg-slate-100 dark:hover:bg-neutral-800 rounded-lg transition-colors truncate">
                    Project timeline planning
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Bottom Section - Fixed Items */}
        <div className="mt-auto flex flex-col gap-0.5 pt-2 border-t border-slate-200 dark:border-neutral-800">
          {bottomItems.map(item => (
            <SidebarButton
              key={item.route}
              icon={item.icon}
              label={item.label}
              isCollapsed={!isOpen}
              isActive={location.pathname === item.route}
              onClick={() => handleNavigate(item.route)}
            />
          ))}
        </div>
      </div>
    </aside>
  );
}

interface SidebarButtonProps {
  icon: React.ElementType;
  label: string;
  isCollapsed: boolean;
  isActive: boolean;
  onClick: () => void;
  badge?: number;
  badgeLabel?: string;
}

function SidebarButton({
  icon: Icon,
  label,
  isCollapsed,
  isActive,
  onClick,
  badge,
  badgeLabel
}: SidebarButtonProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'mx-1 h-9 flex items-center rounded-lg transition-colors',
        isCollapsed ? 'justify-center' : 'px-3 gap-2 justify-start',
        isActive
          ? 'bg-slate-100 dark:bg-neutral-800 text-black dark:text-white'
          : 'text-black dark:text-white hover:bg-slate-100 dark:hover:bg-neutral-800'
      )}
      title={isCollapsed ? label : undefined}
    >
      <div className="relative shrink-0">
        <Icon className="w-[18px] h-[18px]" strokeWidth={1.5} />
        {!isCollapsed && badge && badge > 0 && (
          <span className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
        )}
      </div>

      {!isCollapsed && (
        <>
          <span className="text-sm font-light flex-1 text-left">{label}</span>
          {badgeLabel && (
            <span className="px-1.5 py-0.5 rounded text-[10px] font-medium bg-blue-500/20 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400">
              {badgeLabel}
            </span>
          )}
        </>
      )}
    </button>
  );
}
