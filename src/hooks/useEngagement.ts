import { useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { eventEmitter } from '@/src/components/utils/EventEmitter';
import { EngagementEvents } from '@/src/types/EventEmitterEvents';
import { DailyGoal } from '@/src/services/engagement/ReadingGoalService';
import { Achievement } from '@/src/services/engagement/AchievementService';
import {
    loadEngagementState,
    refreshEngagement,
    updateGoalProgress,
    addPendingAchievements,
    clearPendingAchievements,
    selectStreak,
    selectDailyGoal,
    selectPendingAchievements,
    selectUnlockedAchievements,
    selectEngagementStats,
} from '@/src/state/redux/engagement/engagementSlice';
import type { AppDispatch } from '@/src/state/redux/store';

/**
 * Provides engagement state and subscribes to live engagement events.
 * Mount once in a top-level layout to keep Redux state in sync.
 */
export function useEngagement() {
    const dispatch = useDispatch<AppDispatch>();

    const streak = useSelector(selectStreak);
    const dailyGoal = useSelector(selectDailyGoal);
    const pendingAchievements = useSelector(selectPendingAchievements);
    const unlockedAchievements = useSelector(selectUnlockedAchievements);
    const stats = useSelector(selectEngagementStats);

    // Load initial state on mount
    useEffect(() => {
        dispatch(loadEngagementState());
    }, [dispatch]);

    // Subscribe to live events from EngagementOrchestrator
    useEffect(() => {
        const onGoalProgress = (goal: DailyGoal) => {
            dispatch(updateGoalProgress(goal));
        };

        const onGoalCompleted = (goal: DailyGoal) => {
            dispatch(updateGoalProgress(goal));
        };

        const onSessionEnded = () => {
            dispatch(refreshEngagement());
        };

        const onAchievementUnlocked = (achievements: Achievement[]) => {
            dispatch(addPendingAchievements(achievements));
        };

        eventEmitter.on(EngagementEvents.GOAL_PROGRESS_UPDATED, onGoalProgress);
        eventEmitter.on(EngagementEvents.GOAL_COMPLETED, onGoalCompleted);
        eventEmitter.on(EngagementEvents.SESSION_ENDED, onSessionEnded);
        eventEmitter.on(EngagementEvents.ACHIEVEMENT_UNLOCKED, onAchievementUnlocked);

        return () => {
            eventEmitter.removeListener(EngagementEvents.GOAL_PROGRESS_UPDATED, onGoalProgress);
            eventEmitter.removeListener(EngagementEvents.GOAL_COMPLETED, onGoalCompleted);
            eventEmitter.removeListener(EngagementEvents.SESSION_ENDED, onSessionEnded);
            eventEmitter.removeListener(EngagementEvents.ACHIEVEMENT_UNLOCKED, onAchievementUnlocked);
        };
    }, [dispatch]);

    const dismissPendingAchievements = useCallback(() => {
        dispatch(clearPendingAchievements());
    }, [dispatch]);

    return {
        streak,
        dailyGoal,
        pendingAchievements,
        unlockedAchievements,
        stats,
        dismissPendingAchievements,
    };
}
