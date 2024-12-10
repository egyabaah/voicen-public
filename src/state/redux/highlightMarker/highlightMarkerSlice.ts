import { THighlightMarkerProps } from "@/src/types/props";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: THighlightMarkerProps = {
    currentPageIndex: 0,
    currentSentenceIndex: 0,
    currentWordStartIndex: 0,
    currentWordEndIndex: 0,
}

const currentHighlightMarkerSlice =  createSlice({
    name: 'currentHighlightMarker',
    initialState,
    reducers: {
        setCurrentPage: (state, action: PayloadAction<number>) => {            
            state.currentPageIndex = action.payload;
        },
        setCurrentSentence: (state, action: PayloadAction<number>) => {
            state.currentSentenceIndex = action.payload;
        },
        setCurrentWord: (state, action: PayloadAction<{ startIndex: number, endIndex: number }>) => {
            state.currentWordStartIndex = action.payload.startIndex;
            state.currentWordEndIndex = action.payload.endIndex;
        },
        setCurrentHighlightMarker: (state, action: PayloadAction<THighlightMarkerProps>) => {
            state.currentPageIndex = action.payload.currentPageIndex;
            state.currentSentenceIndex = action.payload.currentSentenceIndex;
            state.currentWordStartIndex = action.payload.currentWordStartIndex;
            state.currentWordEndIndex = action.payload.currentWordEndIndex;
        }
    }
})

export const { setCurrentPage, setCurrentSentence, setCurrentWord, setCurrentHighlightMarker } = currentHighlightMarkerSlice.actions;
export default currentHighlightMarkerSlice.reducer;