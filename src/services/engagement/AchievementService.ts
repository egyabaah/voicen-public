import storage from '@/src/data/rnmmkv/storage';
import { StreakService } from './StreakService';
import { ReadingGoalService } from './ReadingGoalService';

const UNLOCKED_ACHIEVEMENTS_KEY = 'engagement_unlocked_achievements';

export interface Achievement {
    id: string;
    name: string;
    description: string;
    icon: string;
    unlockedAt?: string; // ISO date string
}

/**
 * All available achievements in the app.
 */
export const ALL_ACHIEVEMENTS: Omit<Achievement, 'unlockedAt'>[] = [
    {
        id: 'first_listen',
        name: 'First Listen',
        description: 'Complete your first listening session.',
        icon: '🎧',
    },
    {
        id: 'first_book',
        name: 'First Chapter',
        description: 'Finish reading your first book.',
        icon: '📖',
    },
    {
        id: 'goal_crusher',
        name: 'Goal Crusher',
        description: 'Complete your daily reading goal.',
        icon: '✅',
    },
    {
        id: 'streak_3',
        name: 'Consistent Reader',
        description: 'Maintain a 3-day reading streak.',
        icon: '🔥',
    },
    {
        id: 'streak_7',
        name: 'Week Warrior',
        description: 'Maintain a 7-day reading streak.',
        icon: '⚡',
    },
    {
        id: 'streak_30',
        name: 'Marathon Reader',
        description: 'Maintain a 30-day reading streak.',
        icon: '🏆',
    },
    {
        id: 'speed_demon',
        name: 'Speed Demon',
        description: 'Listen at 2× speed for at least 5 minutes.',
        icon: '🚀',
    },
    {
        id: 'night_owl',
        name: 'Night Owl',
        description: 'Read after 10 PM.',
        icon: '🌙',
    },
    {
        id: 'early_bird',
        name: 'Early Bird',
        description: 'Read before 7 AM.',
        icon: '🌅',
    },
    {
        id: 'hour_listener',
        name: 'Tuned In',
        description: 'Listen for a total of 1 hour.',
        icon: '⏱️',
    },
    {
        id: 'ten_hour_listener',
        name: 'Dedicated',
        description: 'Listen for a total of 10 hours.',
        icon: '🎖️',
    },
];

/**
 * Manages achievement unlocking and querying with MMKV persistence.
 */
export class AchievementService {
    /**
     * Returns the map of unlocked achievement IDs to their unlock timestamps.
     */
    private static getUnlockedMap(): Record<string, string> {
        const raw = storage.getString(UNLOCKED_ACHIEVEMENTS_KEY);
        return raw ? JSON.parse(raw) : {};
    }

    /**
     * Persists the unlocked achievements map to MMKV.
     */
    private static saveUnlockedMap(map: Record<string, string>): void {
        storage.set(UNLOCKED_ACHIEVEMENTS_KEY, JSON.stringify(map));
    }

    /**
     * Unlocks an achievement if not already unlocked.
     * @returns The achievement if newly unlocked, or null if already owned.
     */
    static unlock(id: string): Achievement | null {
        const map = AchievementService.getUnlockedMap();
        if (map[id]) return null; // Already unlocked

        const def = ALL_ACHIEVEMENTS.find(a => a.id === id);
        if (!def) return null;

        map[id] = new Date().toISOString();
        AchievementService.saveUnlockedMap(map);

        return { ...def, unlockedAt: map[id] };
    }

    /**
     * Returns all achievements with unlock status merged in.
     */
    static getAllAchievements(): Achievement[] {
        const map = AchievementService.getUnlockedMap();
        return ALL_ACHIEVEMENTS.map(def => ({
            ...def,
            unlockedAt: map[def.id],
        }));
    }

    /**
     * Returns only the achievements the user has unlocked.
     */
    static getUnlockedAchievements(): Achievement[] {
        return AchievementService.getAllAchievements().filter(a => !!a.unlockedAt);
    }

    /**
     * Checks and unlocks any achievements earned based on current engagement state.
     * Call after each reading session or goal completion.
     * @returns Array of newly unlocked achievements.
     */
    static async checkAndUnlock(context: {
        totalListeningSeconds: number;
        goalCompletedToday: boolean;
        bookCompleted: boolean;
        speedRate?: number;
    }): Promise<Achievement[]> {
        const newlyUnlocked: Achievement[] = [];

        const streak = StreakService.getCurrentStreak();
        const hour = new Date().getHours();

        const tryUnlock = (id: string) => {
            const result = AchievementService.unlock(id);
            if (result) newlyUnlocked.push(result);
        };

        // First listen
        if (context.totalListeningSeconds >= 30) {
            tryUnlock('first_listen');
        }

        // First book
        if (context.bookCompleted) {
            tryUnlock('first_book');
        }

        // Daily goal
        if (context.goalCompletedToday) {
            tryUnlock('goal_crusher');
        }

        // Streaks
        if (streak >= 3) tryUnlock('streak_3');
        if (streak >= 7) tryUnlock('streak_7');
        if (streak >= 30) tryUnlock('streak_30');

        // Speed demon
        if (context.speedRate && context.speedRate >= 2.0) {
            tryUnlock('speed_demon');
        }

        // Time of day
        if (hour >= 22 || hour < 0) tryUnlock('night_owl');
        if (hour < 7) tryUnlock('early_bird');

        // Cumulative listening
        if (context.totalListeningSeconds >= 3600) tryUnlock('hour_listener');
        if (context.totalListeningSeconds >= 36000) tryUnlock('ten_hour_listener');

        return newlyUnlocked;
    }

    /**
     * Returns whether a specific achievement is unlocked.
     */
    static isUnlocked(id: string): boolean {
        const map = AchievementService.getUnlockedMap();
        return !!map[id];
    }
}
