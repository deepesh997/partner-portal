// Navigation Type Definitions

export interface NavigationMenuItem {
  id: string;
  key: string;
  label: string;
  icon?: string; // Lucide icon name
  route?: string;
  requiredPermissions?: string[];
  visibleFor?: ('rockeye_admin' | 'partner')[];
  children?: NavigationMenuItem[];
  badge?: number;
  badgeVariant?: 'default' | 'success' | 'warning' | 'error';
  isExternal?: boolean;
  externalUrl?: string;
  order: number;
  isVisible?: boolean;
}

export interface Route {
  path: string;
  component: React.ComponentType;
  title: string;
  requiredPermissions?: string[];
  requireAuth: boolean;
  breadcrumb?: string;
  metadata?: RouteMetadata;
}

export interface RouteMetadata {
  title: string;
  description?: string;
  keywords?: string[];
}

export interface Breadcrumb {
  label: string;
  path?: string;
  isActive: boolean;
}

export interface NavigationState {
  menuItems: NavigationMenuItem[];
  activeRoute: string;
  breadcrumbs: Breadcrumb[];
  isLoading: boolean;
}
