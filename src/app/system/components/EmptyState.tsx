import React from 'react';
import * as LucideIcons from 'lucide-react';
import { cn } from '@/app/system/utils/classnames';

interface EmptyStateProps {
  icon?: keyof typeof LucideIcons;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

export function EmptyState({ 
  icon = 'Inbox', 
  title, 
  description,
  action,
  className 
}: EmptyStateProps) {
  const IconComponent = LucideIcons[icon] as React.ElementType;

  return (
    <div className={cn('flex flex-col items-center justify-center py-12 px-4', className)}>
      <div className="w-16 h-16 bg-slate-100 dark:bg-neutral-800 rounded-full flex items-center justify-center mb-4">
        <IconComponent className="w-8 h-8 text-slate-400 dark:text-neutral-500" />
      </div>
      
      <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">
        {title}
      </h3>
      
      {description && (
        <p className="text-sm text-slate-600 dark:text-neutral-400 text-center max-w-md mb-6">
          {description}
        </p>
      )}

      {action && (
        <button
          onClick={action.onClick}
          className="px-4 py-2 bg-black dark:bg-white text-white dark:text-black rounded-lg text-sm font-medium hover:bg-gray-800 dark:hover:bg-neutral-200 transition-colors"
        >
          {action.label}
        </button>
      )}
    </div>
  );
}
