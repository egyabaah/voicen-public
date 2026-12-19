import React, { createContext, ReactNode, RefObject, useContext, useRef, useState } from 'react';
import { TrueSheet } from '@lodev09/react-native-true-sheet';

type TSheetContextProviderValue = {
    fileMenuSheetRef: RefObject<TrueSheet | null>,
    downloadSheetRef: RefObject<TrueSheet | null>,
    sheetChildren?: ReactNode
    setSheetChildren: (children?: ReactNode) => void
}
// Create the Context
const SheetContext = createContext<TSheetContextProviderValue>({
    fileMenuSheetRef: {current: null},
    downloadSheetRef: {current: null},
    sheetChildren: null,
    setSheetChildren: () => {}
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
    const fileMenuSheetRef = useRef<TrueSheet>(null);
    const downloadSheetRef = useRef<TrueSheet>(null);
    const [sheetChildren, setSheetChildrenInternal] = useState<ReactNode>();
    function setSheetChildren(children?: ReactNode) {
        setSheetChildrenInternal(children);
    }
    return (
        <SheetContext.Provider value={{ fileMenuSheetRef, downloadSheetRef, sheetChildren, setSheetChildren }}>
            {children}
        </SheetContext.Provider>
    );
};
