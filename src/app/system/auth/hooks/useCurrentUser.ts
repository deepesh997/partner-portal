import { useAuth } from '@/app/system/auth/AuthProvider';
import type { User } from '@/app/system/types/user.types';

/**
 * Hook to access current user information
 */
export function useCurrentUser(): User | null {
  const { user } = useAuth();
  return user;
}
