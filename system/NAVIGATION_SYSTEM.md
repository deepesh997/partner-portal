# Navigation System Architecture (Header & Sidebar with RBAC)

## Overview
This document defines the complete architecture for a Role-Based Access Control (RBAC) navigation system that controls Header and Sidebar visibility based on user permissions. This system integrates with the existing User Management module.

---

## 📁 Recommended Folder Structure

```
/src/app/navigation/
├── README.md                           # Implementation guide
├── config/
│   ├── navigation-menu.config.ts       # Menu structure definition
│   ├── permissions.config.ts           # Permission definitions
│   └── role-mappings.config.ts         # Role-to-permission mappings
├── database/
│   ├── schema.sql                      # Database schema
│   ├── seed.sql                        # Default roles/permissions
│   └── migrations/
│       └── 001_navigation_rbac.sql
├── api/
│   ├── navigation.api.ts               # Get user's navigation menu
│   ├── permissions.api.ts              # Check user permissions
│   └── user-access.api.ts              # Manage user roles/access
├── types/
│   ├── navigation.types.ts             # Menu, route, breadcrumb types
│   ├── permission.types.ts             # Permission, role types
│   └── user-access.types.ts            # User access types
├── components/
│   ├── Header/
│   │   ├── Header.tsx                  # Main header component
│   │   ├── UserMenu.tsx                # User dropdown
│   │   ├── NotificationCenter.tsx      # Notifications
│   │   ├── GlobalSearch.tsx            # Search functionality
│   │   └── QuickActions.tsx            # Quick action menu
│   ├── Sidebar/
│   │   ├── Sidebar.tsx                 # Main sidebar component
│   │   ├── SidebarItem.tsx             # Individual menu item
│   │   ├── SidebarGroup.tsx            # Menu group/category
│   │   └── SidebarCollapse.tsx         # Collapse/expand control
│   └── ProtectedRoute.tsx              # Route guard component
├── hooks/
│   ├── useNavigation.ts                # Navigation state management
│   ├── usePermissions.ts               # Permission checking
│   ├── useUserAccess.ts                # Current user access
│   └── useRouteGuard.ts                # Route protection
├── utils/
│   ├── permission-checker.ts           # Permission validation logic
│   ├── navigation-builder.ts           # Build menu from permissions
│   ├── route-matcher.ts                # Match routes to permissions
│   └── access-logger.ts                # Log access attempts
└── styles/
    ├── header.module.css               # Header styles
    └── sidebar.module.css              # Sidebar styles
```

---

## 🗄️ Database Schema

### Tables to Create

#### 1. `navigation_menus`
Stores the navigation menu structure.

```sql
CREATE TABLE navigation_menus (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    parent_id UUID REFERENCES navigation_menus(id),
    key VARCHAR(100) UNIQUE NOT NULL,          -- e.g., 'products', 'partners'
    label VARCHAR(255) NOT NULL,                -- Display name
    icon VARCHAR(50),                           -- Lucide icon name
    route VARCHAR(255),                         -- React route path
    order_index INTEGER NOT NULL DEFAULT 0,     -- Display order
    is_external BOOLEAN DEFAULT FALSE,          -- External link flag
    external_url VARCHAR(500),
    badge_count INTEGER DEFAULT 0,              -- Notification badge
    is_visible BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP                        -- Soft delete
);
```

#### 2. `permissions`
Defines all available permissions in the system.

```sql
CREATE TABLE permissions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    key VARCHAR(100) UNIQUE NOT NULL,          -- e.g., 'products.view'
    name VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(100) NOT NULL,             -- e.g., 'products', 'partners'
    is_system BOOLEAN DEFAULT FALSE,            -- Cannot be deleted
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP
);
```

#### 3. `roles`
User roles for RBAC (extends existing User Management).

```sql
CREATE TABLE roles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    key VARCHAR(100) UNIQUE NOT NULL,          -- e.g., 'admin', 'partner_user'
    name VARCHAR(255) NOT NULL,
    description TEXT,
    type VARCHAR(20) NOT NULL,                  -- 'system' or 'custom'
    user_type VARCHAR(20) NOT NULL,             -- 'rockeye_admin' or 'partner'
    is_default BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    deleted_at TIMESTAMP
);
```

#### 4. `role_permissions`
Maps permissions to roles (many-to-many).

```sql
CREATE TABLE role_permissions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    role_id UUID REFERENCES roles(id),
    permission_id UUID REFERENCES permissions(id),
    granted BOOLEAN DEFAULT TRUE,               -- TRUE = grant, FALSE = deny
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(role_id, permission_id)
);
```

#### 5. `menu_permissions`
Maps permissions required to access each menu item.

```sql
CREATE TABLE menu_permissions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    menu_id UUID REFERENCES navigation_menus(id),
    permission_id UUID REFERENCES permissions(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(menu_id, permission_id)
);
```

#### 6. `user_roles`
Assigns roles to users (links to User Management).

```sql
CREATE TABLE user_roles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL,                      -- References users table
    role_id UUID REFERENCES roles(id),
    assigned_by UUID,                           -- Who assigned the role
    assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP,                       -- Optional expiration
    is_active BOOLEAN DEFAULT TRUE,
    UNIQUE(user_id, role_id)
);
```

#### 7. `access_logs`
Audit trail for all access attempts.

```sql
CREATE TABLE access_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL,
    resource_type VARCHAR(50) NOT NULL,         -- 'menu', 'route', 'api'
    resource_key VARCHAR(255) NOT NULL,
    action VARCHAR(50) NOT NULL,                -- 'view', 'access'
    result VARCHAR(20) NOT NULL,                -- 'granted', 'denied'
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 🎯 Permission System

### Permission Naming Convention
```
<module>.<action>
```

**Examples:**
- `products.view` - View products
- `products.create` - Create products
- `products.update` - Update products
- `products.delete` - Delete products
- `partners.manage` - Manage partners
- `users.manage` - Manage users

### Default Permissions (to seed)

```javascript
// Products Module
'products.view'
'products.create'
'products.update'
'products.delete'
'products.share'

// Partners Module
'partners.view'
'partners.create'
'partners.manage'
'partners.delete'

// Users Module
'users.view'
'users.create'
'users.manage'
'users.delete'

// Leads Module
'leads.view'
'leads.create'
'leads.update'
'leads.delete'

// Deals Module
'deals.view'
'deals.create'
'deals.update'
'deals.delete'

// Projects Module
'projects.view'
'projects.create'
'projects.manage'

// Settings Module
'settings.view'
'settings.update'

// Reports Module
'reports.view'
'reports.export'
```

---

## 👥 Default Roles

### ROCKEYE Admin Roles

#### 1. **Super Admin**
- All permissions (`*.*`)
- Full system access

#### 2. **Admin**
- Most permissions except system settings
- User management capabilities

#### 3. **Account Manager**
```javascript
permissions: [
  'products.view',
  'partners.view', 'partners.manage',
  'leads.*',
  'deals.*',
  'communications.*'
]
```

#### 4. **Success Manager**
```javascript
permissions: [
  'products.view',
  'partners.view', 'partners.manage',
  'projects.view',
  'communications.*'
]
```

#### 5. **Product Manager**
```javascript
permissions: [
  'products.*',
  'partners.view',
  'projects.view'
]
```

### Partner Roles

#### 1. **Partner Admin**
```javascript
permissions: [
  'products.view', 'products.share',
  'users.view', 'users.manage',  // Company users only
  'projects.view', 'projects.create',
  'communications.view', 'communications.create'
]
```

#### 2. **Partner Manager**
```javascript
permissions: [
  'products.view',
  'projects.view', 'projects.create',
  'communications.view'
]
```

#### 3. **Partner User**
```javascript
permissions: [
  'products.view',
  'projects.view',
  'communications.view'
]
```

---

## 📋 Navigation Menu Configuration

### Menu Structure Example

```typescript
// config/navigation-menu.config.ts

export const navigationMenuConfig = [
  {
    id: 'products',
    key: 'products',
    label: 'Products',
    icon: 'Package',
    route: '/products',
    requiredPermissions: ['products.view'],
    order: 1,
  },
  {
    id: 'partners',
    key: 'partners',
    label: 'Partners',
    icon: 'Users',
    requiredPermissions: ['partners.view'],
    order: 2,
    children: [
      {
        id: 'partner-onboarding',
        key: 'partner-onboarding',
        label: 'Partner Onboarding',
        route: '/partner-onboarding',
        requiredPermissions: ['partners.manage'],
      },
      {
        id: 'tier-management',
        key: 'tier-management',
        label: 'Tier Management',
        route: '/tier-management',
        requiredPermissions: ['partners.manage'],
      },
    ],
  },
  {
    id: 'leads',
    key: 'leads',
    label: 'Leads',
    icon: 'Target',
    route: '/leads',
    requiredPermissions: ['leads.view'],
    order: 3,
  },
  {
    id: 'projects',
    key: 'projects',
    label: 'Projects',
    icon: 'Briefcase',
    route: '/projects',
    requiredPermissions: ['projects.view'],
    order: 4,
  },
  {
    id: 'user-management',
    key: 'user-management',
    label: 'User Management',
    icon: 'Shield',
    route: '/user-management',
    requiredPermissions: ['users.manage'],
    order: 10,
    visibleFor: ['rockeye_admin'], // Only for ROCKEYE admins
  },
  {
    id: 'settings',
    key: 'settings',
    label: 'Settings',
    icon: 'Settings',
    route: '/settings',
    requiredPermissions: ['settings.view'],
    order: 99,
  },
];
```

---

## 🔧 Component Implementation

### Header Component

**Location:** `/src/app/navigation/components/Header/Header.tsx`

**Props:**
```typescript
interface HeaderProps {
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  user: User;
  onNavigate: (route: string) => void;
}
```

**Features:**
- Company logo/branding
- Global search (if user has search permissions)
- Notification center
- User profile dropdown menu
- Dark/light mode toggle
- Quick actions based on permissions

### Sidebar Component

**Location:** `/src/app/navigation/components/Sidebar/Sidebar.tsx`

**Props:**
```typescript
interface SidebarProps {
  isDarkMode: boolean;
  isOpen: boolean;
  onToggle: () => void;
  menuItems: NavigationMenuItem[];
  activePage: string;
  onNavigate: (page: string) => void;
}
```

**Features:**
- Collapsible/expandable
- Icon-based menu items
- Active state indication
- Badge notifications
- Nested menu support
- Tooltip on hover (when collapsed)

---

## 🔐 Integration with User Management

### Shared Data Points

1. **Users Table** - Both systems reference the same user records
2. **Roles** - Navigation extends User Management's role system
3. **Permissions** - New granular permissions for navigation
4. **User Groups** - Can be used to assign bulk permissions

### Integration Flow

```
User Management                 Navigation System
     │                                │
     ├── Defines Users                │
     ├── Defines Roles ──────────────►│ Extends with Permissions
     │                                │
     │                                ├── Builds Menu based on Permissions
     │                                ├── Guards Routes
     │                                └── Logs Access Attempts
     │                                │
     └────────────── Shares User/Role Data ──────────┘
```

### API Integration Points

#### From User Management (existing):
- `GET /api/users/:id` - Get user details
- `GET /api/users/:id/roles` - Get user's roles

#### New Navigation APIs:
- `GET /api/navigation/menu` - Get user's accessible menu
- `POST /api/permissions/check` - Check if user has permission
- `GET /api/user-access/current` - Get current user's full access info

---

## 📊 TypeScript Interfaces

### Core Types

```typescript
// types/navigation.types.ts

export interface NavigationMenuItem {
  id: string;
  key: string;
  label: string;
  icon?: string;
  route?: string;
  requiredPermissions?: string[];
  children?: NavigationMenuItem[];
  badge?: number;
  isExternal?: boolean;
  externalUrl?: string;
  order: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  userType: 'rockeye_admin' | 'partner';
  companyId?: string;
  roles: Role[];
  permissions: string[];
}

export interface Role {
  id: string;
  key: string;
  name: string;
  type: 'system' | 'custom';
  userType: 'rockeye_admin' | 'partner';
  permissions: Permission[];
}

export interface Permission {
  id: string;
  key: string;
  name: string;
  category: string;
}
```

---

## 🎨 Styling Guidelines

### Header Styles
- Fixed position at top
- Height: 64px
- Background: `bg-white dark:bg-neutral-900`
- Border bottom: `border-b border-slate-200 dark:border-neutral-700`
- Z-index: 50

### Sidebar Styles
- Fixed position on left
- Width (expanded): 256px
- Width (collapsed): 64px
- Background: `bg-white dark:bg-neutral-900`
- Border right: `border-r border-slate-200 dark:border-neutral-700`
- Transition: 200ms ease-in-out

### Navigation Item Styles
- Active: `bg-slate-100 dark:bg-neutral-800 text-black dark:text-white`
- Hover: `hover:bg-slate-50 dark:hover:bg-neutral-800`
- Icon size: 18px
- Font: text-sm font-light

---

## ✅ Implementation Checklist

### Phase 1: Database Setup
- [ ] Create database schema (`schema.sql`)
- [ ] Create seed file with default roles/permissions (`seed.sql`)
- [ ] Run migrations
- [ ] Verify tables created

### Phase 2: Core Files
- [ ] Create TypeScript types
- [ ] Create permission checker utility
- [ ] Create navigation builder utility
- [ ] Create API endpoints

### Phase 3: Components
- [ ] Build Header component
- [ ] Build Sidebar component
- [ ] Build UserMenu component
- [ ] Build NotificationCenter component
- [ ] Build ProtectedRoute component

### Phase 4: Hooks
- [ ] Create useNavigation hook
- [ ] Create usePermissions hook
- [ ] Create useUserAccess hook
- [ ] Create useRouteGuard hook

### Phase 5: Integration
- [ ] Integrate with User Management
- [ ] Replace hardcoded navigation in App.tsx
- [ ] Add permission checks to all pages
- [ ] Test with different user roles

### Phase 6: Testing & Documentation
- [ ] Write unit tests
- [ ] Write integration tests
- [ ] Create usage documentation
- [ ] Train users

---

## 🔍 Usage Examples

### Check Permission in Component

```typescript
import { usePermissions } from '@/app/navigation/hooks/usePermissions';

function ProductList() {
  const { hasPermission } = usePermissions();
  
  return (
    <div>
      {hasPermission('products.view') && <ProductGrid />}
      {hasPermission('products.create') && <CreateButton />}
    </div>
  );
}
```

### Protect Route

```typescript
import { ProtectedRoute } from '@/app/navigation/components/ProtectedRoute';

<Route 
  path="/products" 
  element={
    <ProtectedRoute permission="products.view">
      <ProductsPage />
    </ProtectedRoute>
  } 
/>
```

### Dynamic Menu

```typescript
import { useNavigation } from '@/app/navigation/hooks/useNavigation';

function Sidebar() {
  const { menuItems } = useNavigation();
  
  return (
    <nav>
      {menuItems.map(item => (
        <MenuItem key={item.key} item={item} />
      ))}
    </nav>
  );
}
```

---

## 📞 Support & Maintenance

**Owner:** Development Team  
**Last Updated:** January 28, 2025  
**Version:** 1.0.0  

For questions or updates, contact the development team.
