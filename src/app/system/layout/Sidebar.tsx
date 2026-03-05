import React from 'react';
import { useLocation, useNavigate } from 'react-router';
import * as LucideIcons from 'lucide-react';
import { useNavigation } from '@/app/system/navigation/hooks/useNavigation';
import { cn } from '@/app/system/utils/classnames';
import type { NavigationMenuItem } from '@/app/system/types/navigation.types';

interface SidebarProps {
  isOpen: boolean;
}

export function Sidebar({ isOpen }: SidebarProps) {
  const { menuItems } = useNavigation();
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavigate = (route: string) => {
    navigate(route);
  };

  return (
    <aside
      className={cn(
        'fixed left-0 top-16 bottom-0 bg-white dark:bg-neutral-900 border-r border-slate-200 dark:border-neutral-700 transition-all duration-200 ease-in-out z-40',
        isOpen ? 'w-64' : 'w-16'
      )}
    >
      <nav className="h-full overflow-y-auto py-4">
        <div className="space-y-1 px-2">
          {menuItems.map(item => (
            <SidebarItem
              key={item.id}
              item={item}
              isCollapsed={!isOpen}
              isActive={location.pathname === item.route}
              onClick={() => item.route && handleNavigate(item.route)}
            />
          ))}
        </div>
      </nav>
    </aside>
  );
}

interface SidebarItemProps {
  item: NavigationMenuItem;
  isCollapsed: boolean;
  isActive: boolean;
  onClick: () => void;
}

function SidebarItem({ item, isCollapsed, isActive, onClick }: SidebarItemProps) {
  // Get icon component
  const IconComponent = item.icon 
    ? (LucideIcons[item.icon as keyof typeof LucideIcons] as React.ElementType)
    : null;

  return (
    <button
      onClick={onClick}
      className={cn(
        'w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-sm font-light',
        isActive
          ? 'bg-slate-100 dark:bg-neutral-800 text-black dark:text-white'
          : 'text-slate-700 dark:text-neutral-300 hover:bg-slate-50 dark:hover:bg-neutral-800'
      )}
      title={isCollapsed ? item.label : undefined}
    >
      {IconComponent && (
        <IconComponent className="w-[18px] h-[18px] flex-shrink-0" />
      )}
      
      {!isCollapsed && (
        <>
          <span className="flex-1 text-left">{item.label}</span>
          {item.badge && item.badge > 0 && (
            <span className="px-2 py-0.5 bg-red-500 text-white text-xs rounded-full">
              {item.badge}
            </span>
          )}
        </>
      )}
    </button>
  );
}
