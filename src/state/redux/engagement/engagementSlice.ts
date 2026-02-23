import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { StreakService } from '@/src/services/engagement/StreakService';
import { ReadingGoalService, DailyGoal } from '@/src/services/engagement/ReadingGoalService';
import { AchievementService, Achievement } from '@/src/services/engagement/AchievementService';
import type { RootState } from '../store';

export interface EngagementState {
    streak: number;
    longestStreak: number;
    totalReadingDays: number;
    dailyGoal: DailyGoal;
    unlockedAchievements: Achievement[];
    /** Achievement(s) waiting to be shown in a toast/modal. */
    pendingAchievements: Achievement[];
    isLoaded: boolean;
}

const defaultGoal: DailyGoal = {
    type: 'time',
    target: 600,
    current: 0,
    completedToday: false,
    percentage: 0,
};

const initialState: EngagementState = {
    streak: 0,
    longestStreak: 0,
    totalReadingDays: 0,
    dailyGoal: defaultGoal,
    unlockedAchievements: [],
    pendingAchievements: [],
    isLoaded: false,
};

/**
 * Loads all engagement state from MMKV + WatermelonDB on app start.
 */
export const loadEngagementState = createAsyncThunk('engagement/load', async () => {
    const stats = StreakService.getStreakStats();
    const dailyGoal = ReadingGoalService.getDailyGoal();
    const unlockedAchievements = AchievementService.getUnlockedAchievements();
    return { stats, dailyGoal, unlockedAchievements };
});

const engagementSlice = createSlice({
    name: 'engagement',
    initialState,
    reducers: {
        /** Refreshes streak and goal from services (call after a session ends). */
        refreshEngagement(state) {
            const stats = StreakService.getStreakStats();
            state.streak = stats.current;
            state.longestStreak = stats.longest;
            state.totalReadingDays = stats.totalDays;
            state.dailyGoal = ReadingGoalService.getDailyGoal();
            state.unlockedAchievements = AchievementService.getUnlockedAchievements();
        },
        /** Updates only the daily goal progress (called during playback). */
        updateGoalProgress(state, action: PayloadAction<DailyGoal>) {
            state.dailyGoal = action.payload;
        },
        /** Queues newly unlocked achievements for toast display. */
        addPendingAchievements(state, action: PayloadAction<Achievement[]>) {
            state.pendingAchievements.push(...action.payload);
            state.unlockedAchievements = AchievementService.getUnlockedAchievements();
        },
        /** Clears the toast queue after they've been shown. */
        clearPendingAchievements(state) {
            state.pendingAchievements = [];
        },
        /** Sets the user's daily goal preference. */
        setGoalPreference(state, action: PayloadAction<{ type: DailyGoal['type']; target: number }>) {
            ReadingGoalService.setGoal(action.payload.type, action.payload.target);
            state.dailyGoal = ReadingGoalService.getDailyGoal();
        },
    },
    extraReducers: builder => {
        builder.addCase(loadEngagementState.fulfilled, (state, action) => {
            const { stats, dailyGoal, unlockedAchievements } = action.payload;
            state.streak = stats.current;
            state.longestStreak = stats.longest;
            state.totalReadingDays = stats.totalDays;
            state.dailyGoal = dailyGoal;
            state.unlockedAchievements = unlockedAchievements;
            state.isLoaded = true;
        });
    },
});

export const {
    refreshEngagement,
    updateGoalProgress,
    addPendingAchievements,
    clearPendingAchievements,
    setGoalPreference,
} = engagementSlice.actions;

// Selectors
export const selectStreak = (state: RootState) => state.engagement.streak;
export const selectDailyGoal = (state: RootState) => state.engagement.dailyGoal;
export const selectPendingAchievements = (state: RootState) => state.engagement.pendingAchievements;
export const selectUnlockedAchievements = (state: RootState) => state.engagement.unlockedAchievements;
export const selectEngagementStats = (state: RootState) => ({
    streak: state.engagement.streak,
    longestStreak: state.engagement.longestStreak,
    totalReadingDays: state.engagement.totalReadingDays,
});

export default engagementSlice.reducer;
