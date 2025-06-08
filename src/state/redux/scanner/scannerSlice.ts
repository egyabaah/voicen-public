import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ScannedImage } from '@/src/types/props';

interface ScannerState {
    scannedImages: ScannedImage[];
}

const initialState: ScannerState = {
    scannedImages: []
};

const scannerSlice = createSlice({
    name: 'scanner',
    initialState,
    reducers: {
        setScannedImages: (state, action: PayloadAction<ScannedImage[]>) => {
            state.scannedImages = action.payload;
        },
        addScannedImage: (state, action: PayloadAction<ScannedImage>) => {
            state.scannedImages.push(action.payload);
        },
        removeScannedImage: (state, action: PayloadAction<number>) => {
            state.scannedImages = state.scannedImages.filter((_, index) => index !== action.payload);
        },
        updateScannedImage: (state, action: PayloadAction<{ index: number; image: ScannedImage }>) => {
            const { index, image } = action.payload;
            state.scannedImages[index] = image;
        },
        clearScannedImages: (state) => {
            state.scannedImages = [];
        }
    }
});

export const { 
    setScannedImages, 
    addScannedImage, 
    removeScannedImage, 
    updateScannedImage,
    clearScannedImages 
} = scannerSlice.actions;

export default scannerSlice.reducer; 