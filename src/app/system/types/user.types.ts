// User Type Definitions
export type UserType = 'rockeye_admin' | 'partner';

export type UserStatus = 'active' | 'inactive' | 'suspended';

export interface Permission {
  id: string;
  key: string;
  name: string;
  description?: string;
  category: string;
}

export interface Role {
  id: string;
  key: string;
  name: string;
  description?: string;
  type: 'system' | 'custom';
  userType: UserType;
  permissions: Permission[];
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  fullName: string;
  avatar?: string;
  userType: UserType;
  status: UserStatus;
  companyId?: string;
  companyName?: string;
  roles: Role[];
  permissions: string[]; // Array of permission keys
  createdAt: string;
  lastLogin?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
