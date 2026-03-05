// Color Palette System
// Based on UI_KIT_SYSTEM.md specifications

export const colors = {
  // PRIMARY BRAND COLORS
  primary: {
    50: '#f0f9ff',
    100: '#e0f2fe',
    200: '#bae6fd',
    300: '#7dd3fc',
    400: '#38bdf8',
    500: '#0ea5e9',
    600: '#0284c7',
    700: '#0369a1',
    800: '#075985',
    900: '#0c4a6e',
  },
  
  // NEUTRAL - LIGHT MODE (Slate)
  slate: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
  },
  
  // NEUTRAL - DARK MODE (Neutral)
  neutral: {
    50: '#fafafa',
    100: '#f5f5f5',
    200: '#e5e5e5',
    300: '#d4d4d4',
    400: '#a3a3a3',
    500: '#737373',
    600: '#525252',
    700: '#404040',
    800: '#262626',
    900: '#171717',
  },
  
  // SEMANTIC COLORS
  success: {
    50: '#f0fdf4',
    500: '#22c55e',
    600: '#16a34a',
    700: '#15803d',
  },
  warning: {
    50: '#fffbeb',
    500: '#f97316',
    600: '#ea580c',
  },
  error: {
    50: '#fef2f2',
    500: '#ef4444',
    600: '#dc2626',
  },
  info: {
    50: '#eff6ff',
    500: '#3b82f6',
    600: '#2563eb',
  },
  
  // TIER COLORS
  tier: {
    platinum: '#e5e4e2',
    gold: '#ffd700',
    silver: '#c0c0c0',
    referral: '#ff8c42',
  },
  
  // LIFECYCLE COLORS (6-state product lifecycle)
  lifecycle: {
    planning: '#3b82f6',
    development: '#6366f1',
    beta: '#f59e0b',
    production: '#22c55e',
    maintenance: '#ec4899',
    eol: '#6b7280',
  },
  
  // STATUS COLORS
  status: {
    active: '#22c55e',
    inactive: '#6b7280',
    pending: '#f97316',
    expired: '#ef4444',
    suspended: '#ef4444',
  },
  
  // SPECIAL COLORS
  black: '#000000',
  white: '#ffffff',
} as const;

// Theme-aware color tokens
export const lightModeColors = {
  text: {
    primary: colors.slate[900],
    secondary: colors.slate[600],
    tertiary: colors.slate[500],
    disabled: colors.slate[400],
  },
  background: {
    primary: colors.white,
    secondary: colors.slate[50],
    tertiary: colors.slate[100],
  },
  border: colors.slate[200],
} as const;

export const darkModeColors = {
  text: {
    primary: colors.neutral[50],
    secondary: colors.neutral[300],
    tertiary: colors.neutral[400],
    disabled: colors.neutral[600],
  },
  background: {
    primary: colors.neutral[900],
    secondary: colors.neutral[800],
    tertiary: colors.neutral[700],
  },
  border: colors.neutral[700],
} as const;
