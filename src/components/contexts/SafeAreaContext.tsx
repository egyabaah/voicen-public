import React, { createContext, useContext, useState } from 'react';
import { ColorValue } from 'react-native';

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
    const [shouldShowPadding, setShouldShowPadding] = useState(true);
    const [paddingColor, setPaddingColor] = useState<ColorValue>('transparent');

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