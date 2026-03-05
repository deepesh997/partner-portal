import React from 'react';
import { Navigate } from 'react-router';
import { useAuth } from '@/app/system/auth/AuthProvider';
import { hasPermission } from '@/app/system/utils/permission-checker';
import { LoadingSpinner } from '@/app/system/components/LoadingSpinner';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredPermission?: string;
  requireAuth?: boolean;
}

export function ProtectedRoute({ 
  children, 
  requiredPermission,
  requireAuth = true,
}: ProtectedRouteProps) {
  const { user, isAuthenticated, isLoading } = useAuth();

  // Show loading while checking auth
  if (isLoading) {
    return <LoadingSpinner fullScreen text="Loading..." />;
  }

  // Check authentication
  if (requireAuth && !isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Check permission
  if (requiredPermission && !hasPermission(user, requiredPermission)) {
    return <Navigate to="/403" replace />;
  }

  return <>{children}</>;
}
