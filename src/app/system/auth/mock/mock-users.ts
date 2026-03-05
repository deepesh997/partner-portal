import type { User, Role, Permission } from '@/app/system/types/user.types';

// Mock Permissions
export const mockPermissions: Permission[] = [
  { id: '1', key: '*.*', name: 'All Permissions', category: 'system' },
  { id: '2', key: 'products.view', name: 'View Products', category: 'products' },
  { id: '3', key: 'products.create', name: 'Create Products', category: 'products' },
  { id: '4', key: 'products.update', name: 'Update Products', category: 'products' },
  { id: '5', key: 'products.delete', name: 'Delete Products', category: 'products' },
  { id: '6', key: 'products.share', name: 'Share Products', category: 'products' },
  { id: '7', key: 'partners.view', name: 'View Partners', category: 'partners' },
  { id: '8', key: 'partners.manage', name: 'Manage Partners', category: 'partners' },
  { id: '9', key: 'users.view', name: 'View Users', category: 'users' },
  { id: '10', key: 'users.manage', name: 'Manage Users', category: 'users' },
  { id: '11', key: 'leads.view', name: 'View Leads', category: 'leads' },
  { id: '12', key: 'leads.create', name: 'Create Leads', category: 'leads' },
  { id: '13', key: 'deals.view', name: 'View Deals', category: 'deals' },
  { id: '14', key: 'projects.view', name: 'View Projects', category: 'projects' },
  { id: '15', key: 'projects.create', name: 'Create Projects', category: 'projects' },
  { id: '16', key: 'settings.view', name: 'View Settings', category: 'settings' },
  { id: '17', key: 'settings.update', name: 'Update Settings', category: 'settings' },
];

// Mock Roles
export const mockRoles: Role[] = [
  {
    id: 'role-1',
    key: 'super_admin',
    name: 'Super Admin',
    description: 'Full system access',
    type: 'system',
    userType: 'rockeye_admin',
    permissions: mockPermissions,
  },
  {
    id: 'role-2',
    key: 'admin',
    name: 'Admin',
    description: 'Administrative access',
    type: 'system',
    userType: 'rockeye_admin',
    permissions: mockPermissions.filter(p => !p.key.includes('settings')),
  },
  {
    id: 'role-3',
    key: 'account_manager',
    name: 'Account Manager',
    description: 'Manage partners and leads',
    type: 'system',
    userType: 'rockeye_admin',
    permissions: mockPermissions.filter(p => 
      p.key.includes('products.view') || 
      p.key.includes('partners') || 
      p.key.includes('leads') ||
      p.key.includes('deals')
    ),
  },
  {
    id: 'role-4',
    key: 'partner_admin',
    name: 'Partner Admin',
    description: 'Partner company administrator',
    type: 'system',
    userType: 'partner',
    permissions: mockPermissions.filter(p => 
      p.key.includes('products.view') || 
      p.key.includes('products.share') ||
      p.key.includes('users.view') ||
      p.key.includes('users.manage') ||
      p.key.includes('projects')
    ),
  },
  {
    id: 'role-5',
    key: 'partner_user',
    name: 'Partner User',
    description: 'Basic partner access',
    type: 'system',
    userType: 'partner',
    permissions: mockPermissions.filter(p => 
      p.key.includes('products.view') || 
      p.key.includes('projects.view')
    ),
  },
];

// Mock Users
export const mockUsers: User[] = [
  {
    id: 'user-1',
    email: 'admin@rockeye.com',
    firstName: 'Sarah',
    lastName: 'Admin',
    fullName: 'Sarah Admin',
    userType: 'rockeye_admin',
    status: 'active',
    roles: [mockRoles[0]], // Super Admin
    permissions: ['*.*'],
    createdAt: '2024-01-01T00:00:00Z',
    lastLogin: '2026-01-28T10:00:00Z',
  },
  {
    id: 'user-2',
    email: 'john.manager@rockeye.com',
    firstName: 'John',
    lastName: 'Manager',
    fullName: 'John Manager',
    userType: 'rockeye_admin',
    status: 'active',
    roles: [mockRoles[2]], // Account Manager
    permissions: [
      'products.view',
      'partners.view',
      'partners.manage',
      'leads.view',
      'leads.create',
      'deals.view',
    ],
    createdAt: '2024-02-01T00:00:00Z',
    lastLogin: '2026-01-28T09:30:00Z',
  },
  {
    id: 'user-3',
    email: 'lisa@acmecorp.com',
    firstName: 'Lisa',
    lastName: 'Williams',
    fullName: 'Lisa Williams',
    userType: 'partner',
    status: 'active',
    companyId: 'company-1',
    companyName: 'Acme Corporation',
    roles: [mockRoles[3]], // Partner Admin
    permissions: [
      'products.view',
      'products.share',
      'users.view',
      'users.manage',
      'projects.view',
      'projects.create',
    ],
    createdAt: '2024-03-01T00:00:00Z',
    lastLogin: '2026-01-28T08:45:00Z',
  },
  {
    id: 'user-4',
    email: 'mike@techstart.io',
    firstName: 'Mike',
    lastName: 'Chen',
    fullName: 'Mike Chen',
    userType: 'partner',
    status: 'active',
    companyId: 'company-2',
    companyName: 'TechStart Solutions',
    roles: [mockRoles[4]], // Partner User
    permissions: [
      'products.view',
      'projects.view',
    ],
    createdAt: '2024-04-01T00:00:00Z',
    lastLogin: '2026-01-27T16:20:00Z',
  },
];
