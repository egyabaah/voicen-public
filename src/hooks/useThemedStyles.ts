// src/hooks/useThemedStyles.ts
import { useMemo } from 'react';
import { useTheme } from '@/src/contexts/ThemeContext';
import { TColorObject } from '../components/ui/colors';

export function useThemedStyles<T extends any>(makeStyles: (colors: TColorObject) => T) {
    const { colors } = useTheme();
    return useMemo(() => makeStyles(colors), [makeStyles, colors]);
}