import React, { createContext, RefObject, useContext, useRef } from 'react';
import { TrueSheet } from '@lodev09/react-native-true-sheet';

type TSheetContextProviderValue = {
    sheetRef: RefObject<TrueSheet>
}
// Create the Context
const SheetContext = createContext<TSheetContextProviderValue>({
    sheetRef: {current: null}
});

// Custom Hook to Use the Context
export const useSheet = () => {
    const context = useContext(SheetContext);
    if (!context) {
        throw new Error('useSheet must be used within a SheetProvider');
    }
    return context;
};
// Provider Component
export const SheetProvider = ({ children }: { children: React.ReactNode }) => {
    const sheetRef = useRef<TrueSheet>(null);
    return (
        <SheetContext.Provider value={{ sheetRef }}>
            {children}
        </SheetContext.Provider>
    );
};
