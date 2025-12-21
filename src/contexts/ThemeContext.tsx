import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useColorScheme as useSystemColorScheme } from 'react-native';
import Colors, { TColorObject } from '@/src/components/ui/colors';
import storage from '@/src/data/rnmmkv/storage';
import { ThemeMode } from '@/src/types/Enums';
import { THEME_STORAGE_KEY } from '../components/others/constants';

type ThemeContextType = {
  mode: ThemeMode;
  setMode: (mode: ThemeMode, shouldSave?: boolean) => void;
  toggle: () => void;
  colors: TColorObject;
  clearPreference: () => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const system = useSystemColorScheme();
  // Initialize from storage or fall back to system
  const [mode, setModeState] = useState<ThemeMode>(() => {
    const saved = storage.getString(THEME_STORAGE_KEY) as ThemeMode | undefined;
    if (saved === ThemeMode.LIGHT || saved === ThemeMode.DARK) return saved;
    return system === 'dark' ? ThemeMode.DARK : ThemeMode.LIGHT;
  });

  // Persist mode changes to storage
  const setMode = useCallback((newMode: ThemeMode, shouldSave: boolean = true) => {
    setModeState(newMode);
    if (shouldSave) {
      storage.set(THEME_STORAGE_KEY, newMode);
    }
  }, []);

  const toggle = useCallback(() => {
    setMode(mode === ThemeMode.DARK ? ThemeMode.LIGHT : ThemeMode.DARK);
  }, [mode, setMode]);

  // Clear user preference and revert to system
  const clearPreference = useCallback(() => {
    storage.delete(THEME_STORAGE_KEY);
    setModeState(system === 'dark' ? ThemeMode.DARK : ThemeMode.LIGHT);
  }, [system]);

  // Update mode if system changes and no user preference is set
  useEffect(() => {
    const saved = storage.getString(THEME_STORAGE_KEY);
    if (!saved && system && system !== (mode === ThemeMode.DARK ? 'dark' : 'light')) {
      setModeState(system === 'dark' ? ThemeMode.DARK : ThemeMode.LIGHT);
    }
  }, [system, mode]);

  const colors = useMemo(() => (mode === ThemeMode.DARK ? Colors.dark : Colors.light), [mode]);

  return (
    <ThemeContext.Provider value={{ mode, setMode, toggle, colors, clearPreference }}>
      {children}
    </ThemeContext.Provider>
  );
};

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
