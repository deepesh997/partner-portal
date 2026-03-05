# System Infrastructure - Index

## Quick Reference

This folder contains the core system infrastructure for the Partner Portal CRM.

### 🗂️ Structure

```
/src/app/system/
├── types/              # TypeScript type definitions
├── theme/              # Theme system (dark/light mode)
├── auth/               # Authentication & user management
├── navigation/         # Navigation & routing system
├── layout/             # Layout components (Header, Sidebar, MainLayout)
├── components/         # Shared UI components
├── utils/              # Utility functions
└── pages/              # System pages (Login, Dashboard)
```

### 🚀 Quick Start

#### 1. Use Theme

```tsx
import { useTheme } from '@/app/system/theme/ThemeProvider';

function MyComponent() {
  const { isDarkMode, toggleTheme } = useTheme();
  // ...
}
```

#### 2. Use Auth

```tsx
import { useAuth } from '@/app/system/auth/AuthProvider';
import { useCurrentUser } from '@/app/system/auth/hooks/useCurrentUser';

function MyComponent() {
  const { user, isAuthenticated, logout } = useAuth();
  const currentUser = useCurrentUser();
  // ...
}
```

#### 3. Check Permissions

```tsx
import { usePermissions } from '@/app/system/navigation/hooks/usePermissions';

function MyComponent() {
  const { hasPermission, isRockeyeAdmin } = usePermissions();
  
  if (hasPermission('products.create')) {
    // Show create button
  }
}
```

#### 4. Use Navigation

```tsx
import { useNavigation } from '@/app/system/navigation/hooks/useNavigation';

function MySidebar() {
  const { menuItems } = useNavigation();
  // Automatically filtered by user permissions
}
```

#### 5. Protect Routes

```tsx
import { ProtectedRoute } from '@/app/system/navigation/guards/ProtectedRoute';

<Route 
  path="/products" 
  element={
    <ProtectedRoute requiredPermission="products.view">
      <ProductsPage />
    </ProtectedRoute>
  } 
/>
```

### 📦 Components

- **PageContainer** - Standard page wrapper with padding
- **PageHeader** - Page title, description, actions
- **EmptyState** - Empty state with icon and CTA
- **LoadingSpinner** - Loading indicator
- **ConfirmDialog** - Confirmation modal

### 🎨 Design System

All components follow the design system defined in `/system/UI_KIT_SYSTEM.md`:

- **Colors:** Slate (light mode), Neutral (dark mode)
- **Font:** Inter
- **Buttons:** Black/white primary, bordered secondary
- **Badges:** Gray border, gray text, colored dot only
- **Cards:** 12px radius, subtle border
- **Spacing:** 4px base unit

### 🔐 Mock Users (for testing)

- **admin@rockeye.com** - Super Admin (ROCKEYE)
- **john.manager@rockeye.com** - Account Manager (ROCKEYE)
- **lisa@acmecorp.com** - Partner Admin (Acme Corp)
- **mike@techstart.io** - Partner User (TechStart)

Password: any value (mock auth)

### 📝 Next Steps

1. Replace `/src/app/App.tsx` with `/src/app/App_new.tsx`
2. Test with different user roles
3. Add more pages using the system components
4. Customize menu items in `/src/app/system/navigation/config/menu-config.ts`
5. Add more permissions as needed

---

**Created:** January 28, 2026  
**Version:** 1.0.0
