import { useTheme } from '@/app/system/theme/ThemeProvider';
import type { ThemeContextValue } from '@/app/system/types/theme.types';

/**
 * Hook to access theme state and actions
 */
export function useColorMode(): ThemeContextValue {
  return useTheme();
}
