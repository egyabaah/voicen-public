import storage from '@/src/data/rnmmkv/storage';

const STREAK_COUNT_KEY = 'engagement_streak_count';
const LONGEST_STREAK_KEY = 'engagement_longest_streak';
const LAST_READ_DATE_KEY = 'engagement_last_read_date';
const TOTAL_READING_DAYS_KEY = 'engagement_total_reading_days';

/**
 * Returns today's date string in YYYY-MM-DD format.
 */
function todayString(): string {
    return new Date().toISOString().split('T')[0];
}

/**
 * Returns yesterday's date string in YYYY-MM-DD format.
 */
function yesterdayString(): string {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return d.toISOString().split('T')[0];
}

/**
 * Manages daily reading streak tracking using MMKV for fast access.
 * Streak increments when the user reads on consecutive calendar days.
 */
export class StreakService {
    /**
     * Records a reading activity for today and updates the streak.
     * Safe to call multiple times a day — idempotent per calendar day.
     */
    static recordReadingActivity(): void {
        const today = todayString();
        const lastReadDate = storage.getString(LAST_READ_DATE_KEY);

        if (lastReadDate === today) {
            return; // Already counted today
        }

        const currentStreak = storage.getNumber(STREAK_COUNT_KEY) ?? 0;
        const longestStreak = storage.getNumber(LONGEST_STREAK_KEY) ?? 0;
        const totalDays = storage.getNumber(TOTAL_READING_DAYS_KEY) ?? 0;

        const isConsecutive = lastReadDate === yesterdayString();
        const newStreak = isConsecutive ? currentStreak + 1 : 1;

        storage.set(STREAK_COUNT_KEY, newStreak);
        storage.set(LAST_READ_DATE_KEY, today);
        storage.set(TOTAL_READING_DAYS_KEY, totalDays + 1);

        if (newStreak > longestStreak) {
            storage.set(LONGEST_STREAK_KEY, newStreak);
        }
    }

    /**
     * Returns the current consecutive reading streak in days.
     */
    static getCurrentStreak(): number {
        const lastReadDate = storage.getString(LAST_READ_DATE_KEY);
        const today = todayString();
        const yesterday = yesterdayString();

        // Streak is active if read today or yesterday (grace period)
        if (lastReadDate !== today && lastReadDate !== yesterday) {
            // Streak broken — reset
            if (lastReadDate && lastReadDate < yesterday) {
                storage.set(STREAK_COUNT_KEY, 0);
            }
            return 0;
        }

        return storage.getNumber(STREAK_COUNT_KEY) ?? 0;
    }

    /**
     * Returns the longest streak the user has ever achieved.
     */
    static getLongestStreak(): number {
        return storage.getNumber(LONGEST_STREAK_KEY) ?? 0;
    }

    /**
     * Returns the total number of days the user has read.
     */
    static getTotalReadingDays(): number {
        return storage.getNumber(TOTAL_READING_DAYS_KEY) ?? 0;
    }

    /**
     * Returns streak stats as a single object.
     */
    static getStreakStats(): { current: number; longest: number; totalDays: number } {
        return {
            current: StreakService.getCurrentStreak(),
            longest: StreakService.getLongestStreak(),
            totalDays: StreakService.getTotalReadingDays(),
        };
    }

    /**
     * Returns the last date the user read (YYYY-MM-DD), or null.
     */
    static getLastReadDate(): string | null {
        return storage.getString(LAST_READ_DATE_KEY) ?? null;
    }
}
