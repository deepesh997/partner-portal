import React from 'react';
import { cn } from '@/app/system/utils/classnames';

interface PageContainerProps {
  children: React.ReactNode;
  className?: string;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
}

const maxWidthClasses = {
  sm: 'max-w-3xl',
  md: 'max-w-5xl',
  lg: 'max-w-7xl',
  xl: 'max-w-[1400px]',
  '2xl': 'max-w-[1600px]',
  full: 'max-w-full',
};

export function PageContainer({ 
  children, 
  className,
  maxWidth = 'xl' 
}: PageContainerProps) {
  return (
    <div className={cn('w-full mx-auto px-6 py-6', maxWidthClasses[maxWidth], className)}>
      {children}
    </div>
  );
}
