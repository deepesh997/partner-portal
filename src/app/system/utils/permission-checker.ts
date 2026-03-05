// Permission Checker Utility

import type { User } from '@/app/system/types/user.types';

/**
 * Check if user has a specific permission
 */
export function hasPermission(user: User | null, permissionKey: string): boolean {
  if (!user) return false;
  
  // Super admin has all permissions
  if (user.permissions.includes('*.*')) return true;
  
  // Check exact permission match
  if (user.permissions.includes(permissionKey)) return true;
  
  // Check wildcard permissions (e.g., 'products.*')
  const [module] = permissionKey.split('.');
  if (user.permissions.includes(`${module}.*`)) return true;
  
  return false;
}

/**
 * Check if user has ANY of the specified permissions
 */
export function hasAnyPermission(user: User | null, permissionKeys: string[]): boolean {
  return permissionKeys.some(key => hasPermission(user, key));
}

/**
 * Check if user has ALL of the specified permissions
 */
export function hasAllPermissions(user: User | null, permissionKeys: string[]): boolean {
  return permissionKeys.every(key => hasPermission(user, key));
}

/**
 * Check if user belongs to a specific user type
 */
export function isUserType(user: User | null, userType: 'rockeye_admin' | 'partner'): boolean {
  return user?.userType === userType;
}

/**
 * Check if user is ROCKEYE admin
 */
export function isRockeyeAdmin(user: User | null): boolean {
  return isUserType(user, 'rockeye_admin');
}

/**
 * Check if user is partner
 */
export function isPartner(user: User | null): boolean {
  return isUserType(user, 'partner');
}

/**
 * Check if user has a specific role
 */
export function hasRole(user: User | null, roleKey: string): boolean {
  return user?.roles.some(role => role.key === roleKey) || false;
}

/**
 * Get all permission keys for a user
 */
export function getAllPermissions(user: User | null): string[] {
  return user?.permissions || [];
}
