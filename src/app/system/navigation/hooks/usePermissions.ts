import { useCurrentUser } from '@/app/system/auth/hooks/useCurrentUser';
import { 
  hasPermission, 
  hasAnyPermission, 
  hasAllPermissions,
  hasRole,
  isRockeyeAdmin,
  isPartner,
} from '@/app/system/utils/permission-checker';

/**
 * Hook to check user permissions
 */
export function usePermissions() {
  const user = useCurrentUser();

  return {
    /**
     * Check if user has a specific permission
     */
    hasPermission: (permissionKey: string) => hasPermission(user, permissionKey),

    /**
     * Check if user has ANY of the specified permissions
     */
    hasAnyPermission: (permissionKeys: string[]) => hasAnyPermission(user, permissionKeys),

    /**
     * Check if user has ALL of the specified permissions
     */
    hasAllPermissions: (permissionKeys: string[]) => hasAllPermissions(user, permissionKeys),

    /**
     * Check if user has a specific role
     */
    hasRole: (roleKey: string) => hasRole(user, roleKey),

    /**
     * Check if user is ROCKEYE admin
     */
    isRockeyeAdmin: () => isRockeyeAdmin(user),

    /**
     * Check if user is partner
     */
    isPartner: () => isPartner(user),

    /**
     * Get user object
     */
    user,
  };
}
