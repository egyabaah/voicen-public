import storage from '@/src/data/rnmmkv/storage';
import { database } from '@/src/data/wmdb/database';
import { TableNames } from '@/src/data/wmdb/enums/TableNames';
import { ReadingSessionColumns } from '@/src/data/wmdb/enums/TableColumns';
import ReadingSession from '@/src/data/wmdb/models/ReadingSession';
import { Q } from '@nozbe/watermelondb';
import { StreakService } from './StreakService';

const GOAL_TYPE_KEY = 'engagement_goal_type';
const GOAL_TARGET_KEY = 'engagement_goal_target';
const DAILY_PROGRESS_KEY = 'engagement_daily_progress';
const DAILY_PROGRESS_DATE_KEY = 'engagement_daily_progress_date';
const SESSION_DATE_KEY = 'engagement_session_date';

export type GoalType = 'time' | 'sentences';

export interface DailyGoal {
    type: GoalType;
    /** Target value: seconds for 'time', count for 'sentences'. */
    target: number;
    current: number;
    completedToday: boolean;
    percentage: number;
}

/**
 * Returns today's date string in YYYY-MM-DD format.
 */
function todayString(): string {
    return new Date().toISOString().split('T')[0];
}

/**
 * Manages daily reading goals with MMKV-backed progress tracking.
 * Default goal: 10 minutes (600 seconds) of listening per day.
 */
export class ReadingGoalService {
    private static readonly DEFAULT_GOAL_TYPE: GoalType = 'time';
    private static readonly DEFAULT_GOAL_TARGET = 600; // 10 minutes in seconds

    /**
     * Sets the user's daily reading goal.
     */
    static setGoal(type: GoalType, target: number): void {
        storage.set(GOAL_TYPE_KEY, type);
        storage.set(GOAL_TARGET_KEY, target);
    }

    /**
     * Returns the configured daily goal, with defaults if not yet set.
     */
    static getGoal(): { type: GoalType; target: number } {
        return {
            type: (storage.getString(GOAL_TYPE_KEY) as GoalType) ?? ReadingGoalService.DEFAULT_GOAL_TYPE,
            target: storage.getNumber(GOAL_TARGET_KEY) ?? ReadingGoalService.DEFAULT_GOAL_TARGET,
        };
    }

    /**
     * Resets today's progress counter when the calendar day changes.
     */
    private static ensureTodayProgress(): void {
        const today = todayString();
        const progressDate = storage.getString(DAILY_PROGRESS_DATE_KEY);
        if (progressDate !== today) {
            storage.set(DAILY_PROGRESS_KEY, 0);
            storage.set(DAILY_PROGRESS_DATE_KEY, today);
        }
    }

    /**
     * Adds incremental progress to today's reading goal.
     * @param value Seconds elapsed (for 'time') or sentences read (for 'sentences').
     * @returns Whether the goal was newly completed this call.
     */
    static addProgress(value: number): boolean {
        ReadingGoalService.ensureTodayProgress();

        const current = storage.getNumber(DAILY_PROGRESS_KEY) ?? 0;
        const { target } = ReadingGoalService.getGoal();
        const wasComplete = current >= target;
        const newValue = current + value;

        storage.set(DAILY_PROGRESS_KEY, newValue);

        // Record reading activity for streak tracking
        StreakService.recordReadingActivity();

        // Return true only on first completion
        return !wasComplete && newValue >= target;
    }

    /**
     * Returns the current state of today's daily goal.
     */
    static getDailyGoal(): DailyGoal {
        ReadingGoalService.ensureTodayProgress();

        const { type, target } = ReadingGoalService.getGoal();
        const current = storage.getNumber(DAILY_PROGRESS_KEY) ?? 0;

        return {
            type,
            target,
            current: Math.min(current, target),
            completedToday: current >= target,
            percentage: Math.min((current / target) * 100, 100),
        };
    }

    /**
     * Saves a completed reading session to WatermelonDB for history tracking.
     */
    static async saveSession(bookId: string, durationSeconds: number, sentencesRead: number): Promise<void> {
        try {
            const today = todayString();
            const { type, target } = ReadingGoalService.getGoal();
            const current = storage.getNumber(DAILY_PROGRESS_KEY) ?? 0;
            const completedGoal = current >= target;

            const sessions = database.get<ReadingSession>(TableNames.READING_SESSIONS);

            // Upsert — update existing session for today+book, or create one
            const existing = await sessions
                .query(
                    Q.where(ReadingSessionColumns.DATE, today),
                    Q.where(ReadingSessionColumns.BOOK_ID, bookId)
                )
                .fetch();

            await database.write(async () => {
                if (existing.length > 0) {
                    await existing[0].update(record => {
                        record.durationSeconds += durationSeconds;
                        record.sentencesRead += sentencesRead;
                        record.completedGoal = completedGoal;
                    });
                } else {
                    await sessions.create(record => {
                        record.date = today;
                        record.bookId = bookId;
                        record.durationSeconds = durationSeconds;
                        record.sentencesRead = sentencesRead;
                        record.completedGoal = completedGoal;
                    });
                }
            });
        } catch (error) {
            console.error('ReadingGoalService.saveSession error:', error);
        }
    }

    /**
     * Returns reading sessions for the past N days for chart/history display.
     */
    static async getRecentSessions(days: number = 7): Promise<ReadingSession[]> {
        try {
            const cutoff = new Date();
            cutoff.setDate(cutoff.getDate() - days);
            const cutoffStr = cutoff.toISOString().split('T')[0];

            return await database
                .get<ReadingSession>(TableNames.READING_SESSIONS)
                .query(Q.where(ReadingSessionColumns.DATE, Q.gte(cutoffStr)))
                .fetch();
        } catch {
            return [];
        }
    }

    /**
     * Returns total listening time in seconds across all sessions.
     */
    static async getTotalListeningSeconds(): Promise<number> {
        try {
            const all = await database
                .get<ReadingSession>(TableNames.READING_SESSIONS)
                .query()
                .fetch();
            return all.reduce((sum, s) => sum + s.durationSeconds, 0);
        } catch {
            return 0;
        }
    }
}
