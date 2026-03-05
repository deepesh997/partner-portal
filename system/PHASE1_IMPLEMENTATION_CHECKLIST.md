# Phase 1 Implementation Checklist for VIBE Code

## Overview
This document outlines the **actual code files** that need to be created under `/src/app/system/` folder before starting VIBE code generation. These are foundational components that all other pages depend on.

---

## 🎯 Phase 1: Core Infrastructure (HIGH PRIORITY)

### 1. Layout System (`/src/app/system/layout/`)

#### **Main Layout Components:**
- [ ] `/src/app/system/layout/MainLayout.tsx`
  - Combines Header + Sidebar + Main Content Area
  - Manages sidebar collapse state
  - Handles responsive behavior
  - Props: `children`, `isDarkMode`, `user`

- [ ] `/src/app/system/layout/Header.tsx`
  - Fixed top header
  - Logo/branding on left
  - Global search (center)
  - Notification bell icon
  - Dark mode toggle
  - User profile dropdown (right)
  - Height: 64px

- [ ] `/src/app/system/layout/Sidebar.tsx`
  - Collapsible sidebar (256px → 64px)
  - Dynamic menu items based on permissions
  - Active state highlighting
  - Icon + label (collapsed shows only icon)
  - Smooth transitions (200ms)

- [ ] `/src/app/system/layout/MainContent.tsx`
  - Main content wrapper
  - Chat-style interface area
  - Adjusts margin based on sidebar state
  - Padding and max-width constraints

#### **Supporting Components:**
- [ ] `/src/app/system/layout/UserMenu.tsx`
  - Dropdown menu for user profile
  - Shows: Profile, Settings, Logout
  - Avatar with user initials

- [ ] `/src/app/system/layout/NotificationCenter.tsx`
  - Notification bell with badge count
  - Dropdown list of notifications
  - Mark as read functionality

- [ ] `/src/app/system/layout/GlobalSearch.tsx`
  - Search input in header
  - Search across products, partners, leads, etc.
  - Keyboard shortcut (Cmd+K / Ctrl+K)

- [ ] `/src/app/system/layout/SidebarItem.tsx`
  - Individual menu item
  - Icon + label
  - Active state
  - Badge count (optional)
  - Tooltip when collapsed

---

### 2. Navigation System (`/src/app/system/navigation/`)

#### **Navigation Configuration:**
- [ ] `/src/app/system/navigation/config/menu-config.ts`
  - Menu structure definition
  - Navigation items with routes, icons, permissions
  - Hierarchical structure support

- [ ] `/src/app/system/navigation/config/routes-config.ts`
  - All app routes defined
  - Protected routes mapping
  - Route metadata (title, breadcrumb, permissions)

#### **Navigation Hooks:**
- [ ] `/src/app/system/navigation/hooks/useNavigation.ts`
  - Get current user's accessible menu
  - Filter menu by permissions
  - Active page detection

- [ ] `/src/app/system/navigation/hooks/usePermissions.ts`
  - Check if user has permission
  - `hasPermission(key: string): boolean`
  - `hasAnyPermission(keys: string[]): boolean`

- [ ] `/src/app/system/navigation/hooks/useBreadcrumbs.ts`
  - Generate breadcrumbs from current route
  - Return breadcrumb trail array

#### **Route Guards:**
- [ ] `/src/app/system/navigation/guards/ProtectedRoute.tsx`
  - Wraps routes that require authentication
  - Checks user permissions
  - Redirects to login or 403 page

- [ ] `/src/app/system/navigation/guards/RoleGuard.tsx`
  - Guards routes by user role
  - ROCKEYE admin vs Partner checks

---

### 3. Theme System (`/src/app/system/theme/`)

#### **Theme Provider:**
- [ ] `/src/app/system/theme/ThemeProvider.tsx`
  - React Context for theme
  - Manages dark/light mode state
  - Persists preference to localStorage
  - Applies theme class to document

- [ ] `/src/app/system/theme/hooks/useTheme.ts`
  - Access current theme
  - Toggle theme function
  - `{ isDarkMode, toggleTheme }`

- [ ] `/src/app/system/theme/hooks/useColorMode.ts`
  - Get current color mode
  - Set color mode

#### **Theme Foundation Files:**
- [ ] `/src/app/system/theme/foundation/colors.ts`
  - Export color palette (from UI_KIT_SYSTEM.md)
  - Semantic color mappings

- [ ] `/src/app/system/theme/foundation/typography.ts`
  - Font families, sizes, weights
  - Typography presets

- [ ] `/src/app/system/theme/foundation/spacing.ts`
  - Spacing scale and semantic spacing

---

### 4. Authentication & User Context (`/src/app/system/auth/`)

#### **Auth Context:**
- [ ] `/src/app/system/auth/AuthProvider.tsx`
  - User session management
  - Current user state
  - Login/logout functions
  - Persist session to localStorage

- [ ] `/src/app/system/auth/hooks/useAuth.ts`
  - Access current user
  - Check if authenticated
  - `{ user, isAuthenticated, login, logout }`

- [ ] `/src/app/system/auth/hooks/useCurrentUser.ts`
  - Get current user details
  - User type, roles, permissions

#### **Mock Auth (for development):**
- [ ] `/src/app/system/auth/mock/mock-users.ts`
  - Mock user data for testing
  - ROCKEYE admin users
  - Partner users with different roles

- [ ] `/src/app/system/auth/mock/mock-auth.ts`
  - Mock login function
  - Mock session management

---

### 5. Shared Components (`/src/app/system/components/`)

#### **Common UI Components:**
- [ ] `/src/app/system/components/PageContainer.tsx`
  - Standard page wrapper
  - Consistent padding and max-width
  - Background color

- [ ] `/src/app/system/components/PageHeader.tsx`
  - Page title
  - Breadcrumbs
  - Action buttons area

- [ ] `/src/app/system/components/EmptyState.tsx`
  - Icon + message for empty states
  - Optional CTA button

- [ ] `/src/app/system/components/LoadingSpinner.tsx`
  - Loading indicator
  - Full page or inline variants

- [ ] `/src/app/system/components/ErrorBoundary.tsx`
  - Catch React errors
  - Display error UI
  - Log errors

- [ ] `/src/app/system/components/ConfirmDialog.tsx`
  - Reusable confirmation modal
  - Yes/No actions
  - Custom message

---

### 6. Utilities & Helpers (`/src/app/system/utils/`)

#### **Common Utilities:**
- [ ] `/src/app/system/utils/classnames.ts`
  - Merge classnames utility
  - Conditional class helper

- [ ] `/src/app/system/utils/date-helpers.ts`
  - Format dates
  - Relative time (e.g., "2 hours ago")
  - Date comparisons

- [ ] `/src/app/system/utils/string-helpers.ts`
  - Truncate text
  - Capitalize
  - Slugify

- [ ] `/src/app/system/utils/permission-checker.ts`
  - Core permission validation logic
  - Role-based checks

- [ ] `/src/app/system/utils/storage.ts`
  - localStorage wrapper
  - Type-safe storage helpers

---

### 7. TypeScript Types (`/src/app/system/types/`)

#### **Core Type Definitions:**
- [ ] `/src/app/system/types/user.types.ts`
  - User interface
  - UserType enum
  - Role interface
  - Permission interface

- [ ] `/src/app/system/types/navigation.types.ts`
  - NavigationMenuItem interface
  - Route interface
  - Breadcrumb interface

- [ ] `/src/app/system/types/theme.types.ts`
  - ThemeMode type
  - ThemeContextValue interface

- [ ] `/src/app/system/types/common.types.ts`
  - Common shared types
  - Status enums
  - Generic response types

---

### 8. API/Data Layer (`/src/app/system/api/`)

#### **API Client:**
- [ ] `/src/app/system/api/client.ts`
  - Fetch wrapper
  - Base URL configuration
  - Error handling
  - Request/response interceptors

- [ ] `/src/app/system/api/endpoints.ts`
  - All API endpoint constants
  - Organized by module

#### **Mock Data (for development):**
- [ ] `/src/app/system/api/mock/mock-navigation.ts`
  - Mock navigation menu data

- [ ] `/src/app/system/api/mock/mock-permissions.ts`
  - Mock permissions data

---

### 9. Main App Entry Point Updates

#### **App.tsx Updates:**
- [ ] Wrap with `ThemeProvider`
- [ ] Wrap with `AuthProvider`
- [ ] Use `MainLayout` component
- [ ] Configure React Router with route guards

#### **routes.ts Updates:**
- [ ] Import all page components
- [ ] Add ProtectedRoute wrappers
- [ ] Configure breadcrumbs metadata

---

## 📋 Implementation Order (Recommended)

### **Week 1: Foundation**
1. Theme System (ThemeProvider, colors, typography)
2. Auth Context (mock users for now)
3. TypeScript types (all core types)

### **Week 2: Layout**
4. Header component
5. Sidebar component
6. MainLayout wrapper
7. MainContent area

### **Week 3: Navigation**
8. Navigation config files
9. Navigation hooks
10. Route guards
11. Breadcrumbs

### **Week 4: Shared Components**
12. PageContainer, PageHeader
13. EmptyState, LoadingSpinner
14. ConfirmDialog, ErrorBoundary

### **Week 5: Integration**
15. Update App.tsx with all providers
16. Test with different user roles
17. Ensure all existing pages work with new layout

---

## 🎨 Visual Reference (What It Should Look Like)

```
┌─────────────────────────────────────────────────────────────┐
│  [Logo]  [Search...]       🔔 🌙 [User Avatar ▼]   ← HEADER │
├──────────┬──────────────────────────────────────────────────┤
│          │                                                   │
│  [🏠]    │  Page Title                    [+ New Button]    │
│  [📦]    │  ───────────────────────────────────────────     │
│  [👥]    │                                                   │
│  [🎯]    │                                                   │
│  [💼]    │         MAIN CONTENT AREA                        │
│  [⚙️]    │         (Chat-style or Page Content)             │
│          │                                                   │
│  SIDEBAR │                                                   │
│          │                                                   │
│          │                                                   │
└──────────┴───────────────────────────────────────────────────┘
```

**When Collapsed:**
```
┌─────────────────────────────────────────────────────────────┐
│  [Logo]  [Search...]       🔔 🌙 [User Avatar ▼]   ← HEADER │
├───┬─────────────────────────────────────────────────────────┤
│   │                                                          │
│ 🏠│  Page Title                    [+ New Button]           │
│ 📦│  ───────────────────────────────────────────────        │
│ 👥│                                                          │
│ 🎯│                                                          │
│ 💼│         MAIN CONTENT AREA (EXPANDED)                    │
│ ⚙️│                                                          │
│   │                                                          │
│ S │                                                          │
│ B │                                                          │
└───┴──────────────────────────────────────────────────────────┘
```

---

## ✅ Definition of Done

Before moving to VIBE Code generation, ensure:

- [ ] Header renders with all interactive elements
- [ ] Sidebar collapses/expands smoothly
- [ ] Dark mode toggle works across all components
- [ ] Navigation menu filters based on mock user permissions
- [ ] Protected routes redirect correctly
- [ ] Breadcrumbs generate automatically
- [ ] All existing pages render within MainLayout
- [ ] Theme persists across page refreshes
- [ ] User session persists across page refreshes
- [ ] TypeScript has no errors
- [ ] All components are responsive (mobile/desktop)

---

## 🚀 After Phase 1 Completion

Once the above is complete, you can:

1. ✅ Generate VIBE code with confidence (structure is ready)
2. ✅ Dynamically add new pages that inherit the layout
3. ✅ Permission-based features work automatically
4. ✅ Consistent UI/UX across all pages
5. ✅ Easy to extend and maintain

---

## 📞 Notes

- All mock data should be realistic and match real-world scenarios
- Components should be fully typed with TypeScript
- Follow the UI_KIT_SYSTEM.md design guidelines
- Use Tailwind CSS for all styling
- Follow React best practices (hooks, context, etc.)

**Owner:** Development Team  
**Last Updated:** January 28, 2026  
**Version:** 1.0.0
