// Common Shared Types

export type Status = 'active' | 'inactive' | 'pending' | 'expired' | 'suspended';

export type ProductLifecycle = 'planning' | 'development' | 'beta' | 'production' | 'maintenance' | 'eol';

export type PartnerTier = 'platinum' | 'gold' | 'silver' | 'referral';

export interface PaginationParams {
  page: number;
  pageSize: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface FileUpload {
  id: string;
  name: string;
  size: number;
  type: string;
  url: string;
  uploadedAt: string;
}

export interface Address {
  street?: string;
  city?: string;
  state?: string;
  country?: string;
  postalCode?: string;
}
