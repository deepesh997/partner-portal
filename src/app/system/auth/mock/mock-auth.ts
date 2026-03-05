import type { User } from '@/app/system/types/user.types';
import { mockUsers } from './mock-users';
import { storage, STORAGE_KEYS } from '@/app/system/utils/storage';

/**
 * Mock login function
 */
export async function mockLogin(email: string, password: string): Promise<User> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Find user by email
  const user = mockUsers.find(u => u.email === email);
  
  if (!user) {
    throw new Error('Invalid credentials');
  }
  
  // In real app, validate password here
  // For mock, accept any password
  
  // Store auth token (mock)
  storage.set(STORAGE_KEYS.AUTH_TOKEN, `mock-token-${user.id}`);
  
  return user;
}

/**
 * Mock logout function
 */
export async function mockLogout(): Promise<void> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 300));
  
  // Clear auth token
  storage.remove(STORAGE_KEYS.AUTH_TOKEN);
}

/**
 * Mock get current user function
 */
export async function mockGetCurrentUser(): Promise<User | null> {
  // Check if auth token exists
  const token = storage.get<string>(STORAGE_KEYS.AUTH_TOKEN);
  
  if (!token) {
    return null;
  }
  
  // Extract user ID from token
  const userId = token.replace('mock-token-', '');
  
  // Find user
  const user = mockUsers.find(u => u.id === userId);
  
  return user || null;
}

/**
 * Mock refresh session function
 */
export async function mockRefreshSession(): Promise<User | null> {
  return mockGetCurrentUser();
}
