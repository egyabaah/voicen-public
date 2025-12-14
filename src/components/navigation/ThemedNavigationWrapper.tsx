import React from 'react';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useTheme } from '@/src/contexts/ThemeContext';
import { ThemeMode } from '@/src/types/Enums';
import { SystemBars } from 'react-native-edge-to-edge';

type Props = {
  children: React.ReactNode;
};

/**
 * Wraps children with react-navigation ThemeProvider,
 * syncing to the mode from AppThemeProvider (our custom theme context).
 */
export function ThemedNavigationWrapper({ children }: Props) {
  const { mode } = useTheme();
  return (
    <ThemeProvider value={mode === ThemeMode.DARK ? DarkTheme : DefaultTheme}>
        <SystemBars style={{ navigationBar: "dark", statusBar: "light" }} />
        {children}
    </ThemeProvider>
  );
}
