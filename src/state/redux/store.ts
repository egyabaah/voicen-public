import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./auth/authSlice";
import scannerReducer from "./scanner/scannerSlice";
import playerReducer from "./player/playerSlice";
import currentHighlightMarkerSliceReducer from "./highlightMarker/highlightMarkerSlice";

export const store = configureStore({
    reducer: {
        auth: authReducer,
        currentHighlightMarker: currentHighlightMarkerSliceReducer,
        scanner: scannerReducer,
        player: playerReducer
    }
})

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch