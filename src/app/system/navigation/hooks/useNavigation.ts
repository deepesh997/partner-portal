import { useMemo } from 'react';
import type { NavigationMenuItem } from '@/app/system/types/navigation.types';
import { useCurrentUser } from '@/app/system/auth/hooks/useCurrentUser';
import { hasPermission, isUserType } from '@/app/system/utils/permission-checker';
import { navigationMenuConfig } from '../config/menu-config';

/**
 * Hook to get filtered navigation menu based on user permissions
 */
export function useNavigation() {
  const user = useCurrentUser();

  const menuItems = useMemo(() => {
    if (!user) return [];

    return filterMenuItems(navigationMenuConfig, user);
  }, [user]);

  return {
    menuItems,
    isLoading: false,
  };
}

/**
 * Filter menu items based on user permissions and visibility rules
 */
function filterMenuItems(
  items: NavigationMenuItem[],
  user: ReturnType<typeof useCurrentUser>
): NavigationMenuItem[] {
  if (!user) return [];

  return items
    .filter(item => {
      // Check if item is visible
      if (item.isVisible === false) return false;

      // Check user type restriction
      if (item.visibleFor && !isUserType(user, item.visibleFor[0])) {
        return false;
      }

      // Check permissions
      if (item.requiredPermissions && item.requiredPermissions.length > 0) {
        const hasRequiredPermission = item.requiredPermissions.some(permission =>
          hasPermission(user, permission)
        );
        if (!hasRequiredPermission) return false;
      }

      return true;
    })
    .map(item => {
      // Recursively filter children
      if (item.children) {
        return {
          ...item,
          children: filterMenuItems(item.children, user),
        };
      }
      return item;
    })
    .sort((a, b) => a.order - b.order);
}
