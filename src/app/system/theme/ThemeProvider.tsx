import React, { createContext, useContext, useEffect, useState } from 'react';
import type { ThemeMode, ThemeContextValue } from '@/app/system/types/theme.types';
import { storage, STORAGE_KEYS } from '@/app/system/utils/storage';

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

interface ThemeProviderProps {
  children: React.ReactNode;
  defaultTheme?: ThemeMode;
}

export function ThemeProvider({ children, defaultTheme = 'light' }: ThemeProviderProps) {
  const [mode, setMode] = useState<ThemeMode>(() => {
    // Try to load from localStorage
    const stored = storage.get<ThemeMode>(STORAGE_KEYS.THEME);
    return stored || defaultTheme;
  });

  useEffect(() => {
    // Apply theme class to document
    const root = document.documentElement;
    
    // Remove both classes first
    root.classList.remove('light', 'dark');
    
    // Add current theme class
    root.classList.add(mode);
    
    // Persist to localStorage
    storage.set(STORAGE_KEYS.THEME, mode);
  }, [mode]);

  const toggleTheme = () => {
    setMode(prev => prev === 'light' ? 'dark' : 'light');
  };

  const setTheme = (newMode: ThemeMode) => {
    setMode(newMode);
  };

  const value: ThemeContextValue = {
    mode,
    isDarkMode: mode === 'dark',
    toggleTheme,
    setTheme,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}
