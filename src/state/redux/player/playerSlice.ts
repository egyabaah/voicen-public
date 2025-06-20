import { initializePlayers } from '@/src/services/playback/initializeEngines';
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';

interface PlayerState {
  isTrackPlayerInitialized: boolean;
  isTtsInitialized: boolean;
  isInitializing: boolean;
  error: string | null;
}

const initialState: PlayerState = {
  isTrackPlayerInitialized: false,
  isTtsInitialized: false,
  isInitializing: false,
  error: null,
};

export const initializeTrackPlayer = createAsyncThunk(
  'player/initializeTrackPlayer',
  async (_, { dispatch }) => {
    dispatch(startInitialization());
    try {
      await initializePlayers();
      dispatch(setTrackPlayerInitialized(true));
    } catch (error) {
      dispatch(setInitializationError((error as Error).message || 'Track player setup failed'));
      dispatch(setTrackPlayerInitialized(false));
    } finally {
      dispatch(finishInitialization());
    }
  }
);

const playerSlice = createSlice({
  name: 'player',
  initialState,
  reducers: {
    startInitialization: (state) => {
      state.isInitializing = true;
      state.error = null;
    },
    setTrackPlayerInitialized: (state, action: PayloadAction<boolean>) => {
      state.isTrackPlayerInitialized = action.payload;
    },
    setTtsInitialized: (state, action: PayloadAction<boolean>) => {
      state.isTtsInitialized = action.payload;
    },
    setInitializationError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.isInitializing = false;
    },
    finishInitialization: (state) => {
      state.isInitializing = false;
    },
    resetPlayerState: () => initialState
  },
});

export const {
  startInitialization,
  setTrackPlayerInitialized,
  setTtsInitialized,
  setInitializationError,
  finishInitialization,
  resetPlayerState
} = playerSlice.actions;

export default playerSlice.reducer; 