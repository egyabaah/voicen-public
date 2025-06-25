import { initializePlayers } from '@/src/services/playback/initializeEngines';
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CustomPlayBackState } from '@/src/types/Enums';

interface PlayerState {
  isTrackPlayerInitialized: boolean;
  isTtsInitialized: boolean;
  isInitializing: boolean;
  error: string | null;
  appPlaybackState: CustomPlayBackState;
}

const initialState: PlayerState = {
  isTrackPlayerInitialized: false,
  isTtsInitialized: false,
  isInitializing: false,
  error: null,
  appPlaybackState: CustomPlayBackState.STOPPED,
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
    resetPlayerState: () => initialState,
    setAppPlaybackState: (state, action: PayloadAction<CustomPlayBackState>) => {
      state.appPlaybackState = action.payload;
    },
  },
});

export const {
  startInitialization,
  setTrackPlayerInitialized,
  setTtsInitialized,
  setInitializationError,
  finishInitialization,
  resetPlayerState,
  setAppPlaybackState
} = playerSlice.actions;

export default playerSlice.reducer; 