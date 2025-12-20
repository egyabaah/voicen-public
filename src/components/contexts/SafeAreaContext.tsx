import React, { createContext, useContext, useEffect, useState } from 'react';
import { ColorValue } from 'react-native';
import { useTheme } from '@/src/contexts/ThemeContext';

interface SafeAreaContextType {
    shouldShowPadding: boolean;
    setShouldShowPadding: (show: boolean) => void;
    paddingColor: ColorValue;
    setPaddingColor: (color: ColorValue) => void;
}

const SafeAreaContext = createContext<SafeAreaContextType>({
    shouldShowPadding: true,
    setShouldShowPadding: () => {},
    paddingColor: 'transparent',
    setPaddingColor: () => {},
});

export const SafeAreaProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { colors, mode } = useTheme();
    const [shouldShowPadding, setShouldShowPadding] = useState(true);
    const [paddingColor, setPaddingColor] = useState<ColorValue>(colors.cardBackground);

    useEffect(() => {
        setPaddingColor(colors.cardBackground);
    }, [mode]);

    return (
        <SafeAreaContext.Provider value={{ 
            shouldShowPadding, 
            setShouldShowPadding,
            paddingColor,
            setPaddingColor
        }}>
            {children}
        </SafeAreaContext.Provider>
    );
};

export const useSafeArea = () => useContext(SafeAreaContext); 