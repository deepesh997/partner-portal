// Spacing System
// Based on UI_KIT_SYSTEM.md specifications

export const spacing = {
  0: '0',
  0.5: '0.125rem',  // 2px
  1: '0.25rem',     // 4px
  1.5: '0.375rem',  // 6px
  2: '0.5rem',      // 8px
  2.5: '0.625rem',  // 10px
  3: '0.75rem',     // 12px
  4: '1rem',        // 16px
  5: '1.25rem',     // 20px
  6: '1.5rem',      // 24px
  8: '2rem',        // 32px
  10: '2.5rem',     // 40px
  12: '3rem',       // 48px
  16: '4rem',       // 64px
  20: '5rem',       // 80px
  24: '6rem',       // 96px
} as const;

export const semanticSpacing = {
  // Component internal spacing
  component: {
    xs: spacing[1],   // 4px
    sm: spacing[2],   // 8px
    md: spacing[3],   // 12px
    lg: spacing[4],   // 16px
  },
  
  // Between components
  stack: {
    xs: spacing[2],   // 8px
    sm: spacing[3],   // 12px
    md: spacing[4],   // 16px
    lg: spacing[6],   // 24px
    xl: spacing[8],   // 32px
  },
  
  // Container padding
  container: {
    sm: spacing[6],   // 24px - Mobile
    md: spacing[8],   // 32px - Desktop
    lg: spacing[12],  // 48px - Large
  },
  
  // Card spacing
  card: {
    padding: spacing[4],  // 16px
    gap: spacing[3],      // 12px
  },
  
  // Modal spacing
  modal: {
    padding: spacing[6],  // 24px
  },
} as const;
