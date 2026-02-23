import { eventEmitter } from '@/src/components/utils/EventEmitter';
import { EngagementEvents } from '@/src/types/EventEmitterEvents';
import { StreakService } from './StreakService';
import { ReadingGoalService } from './ReadingGoalService';
import { AchievementService, Achievement } from './AchievementService';
import storage from '@/src/data/rnmmkv/storage';

const SPEED_TRACKING_KEY = 'engagement_speed_tracking_seconds';
const SPEED_TRACKING_RATE_KEY = 'engagement_speed_tracking_rate';

/**
 * Central orchestrator that connects playback events to the engagement system.
 * Tracks listening time, emits goal/streak/achievement events, and coordinates
 * StreakService, ReadingGoalService, and AchievementService.
 */
export class EngagementOrchestrator {
    private static instance: EngagementOrchestrator | null = null;
    private sessionStartTime: number | null = null;
    private sessionBookId: string = '';
    private sessionSentences: number = 0;
    private sessionSeconds: number = 0;
    private tickIntervalId: ReturnType<typeof setInterval> | null = null;
    private currentSpeedRate: number = 1.0;

    private constructor() {}

    /**
     * Returns singleton instance.
     */
    static getInstance(): EngagementOrchestrator {
        if (!EngagementOrchestrator.instance) {
            EngagementOrchestrator.instance = new EngagementOrchestrator();
        }
        return EngagementOrchestrator.instance;
    }

    /**
     * Starts a listening session for the given book.
     */
    startSession(bookId: string): void {
        this.sessionBookId = bookId;
        this.sessionStartTime = Date.now();
        this.sessionSentences = 0;
        this.sessionSeconds = 0;
        this.startTicking();
    }

    /**
     * Called every second while playback is active to accumulate session time.
     */
    private startTicking(): void {
        this.stopTicking();
        this.tickIntervalId = setInterval(() => {
            this.sessionSeconds += 1;

            const goalJustCompleted = ReadingGoalService.addProgress(1);

            if (goalJustCompleted) {
                const goal = ReadingGoalService.getDailyGoal();
                eventEmitter.emit(EngagementEvents.GOAL_COMPLETED, goal);
                this.runAchievementCheck(false);
            }

            // Emit progress update every 5 seconds for UI reactivity
            if (this.sessionSeconds % 5 === 0) {
                eventEmitter.emit(EngagementEvents.GOAL_PROGRESS_UPDATED, ReadingGoalService.getDailyGoal());
            }

            // Track high-speed listening for speed achievement
            if (this.currentSpeedRate >= 2.0) {
                const prev = storage.getNumber(SPEED_TRACKING_KEY) ?? 0;
                storage.set(SPEED_TRACKING_KEY, prev + 1);
                if (prev + 1 >= 300) { // 5 minutes at 2x
                    this.runAchievementCheck(false);
                }
            }
        }, 1000);
    }

    /**
     * Stops the tick timer without ending the session.
     */
    private stopTicking(): void {
        if (this.tickIntervalId) {
            clearInterval(this.tickIntervalId);
            this.tickIntervalId = null;
        }
    }

    /**
     * Records a sentence being read/listened to.
     */
    recordSentence(): void {
        this.sessionSentences += 1;
    }

    /**
     * Updates the current playback rate for achievement tracking.
     */
    setSpeedRate(rate: number): void {
        this.currentSpeedRate = rate;
        storage.set(SPEED_TRACKING_RATE_KEY, rate);
    }

    /**
     * Pauses the listening time accumulation (called when player pauses).
     */
    pauseSession(): void {
        this.stopTicking();
    }

    /**
     * Resumes time accumulation after a pause.
     */
    resumeSession(): void {
        if (this.sessionBookId) {
            this.startTicking();
        }
    }

    /**
     * Ends the current session, saves it to the database, checks achievements,
     * and emits a session summary event.
     */
    async endSession(bookCompleted: boolean = false): Promise<void> {
        this.stopTicking();

        if (!this.sessionBookId || this.sessionSeconds < 5) {
            return; // Too short to record
        }

        // Save session record
        await ReadingGoalService.saveSession(
            this.sessionBookId,
            this.sessionSeconds,
            this.sessionSentences
        );

        // Run achievement checks
        const newAchievements = await this.runAchievementCheck(bookCompleted);

        // Emit session summary for UI
        eventEmitter.emit(EngagementEvents.SESSION_ENDED, {
            durationSeconds: this.sessionSeconds,
            sentencesRead: this.sessionSentences,
            streak: StreakService.getCurrentStreak(),
            newAchievements,
        });

        this.sessionBookId = '';
        this.sessionSeconds = 0;
        this.sessionSentences = 0;
    }

    /**
     * Runs the achievement check pipeline and returns newly unlocked items.
     */
    private async runAchievementCheck(bookCompleted: boolean): Promise<Achievement[]> {
        const totalSeconds = await ReadingGoalService.getTotalListeningSeconds();
        const goal = ReadingGoalService.getDailyGoal();

        const newAchievements = await AchievementService.checkAndUnlock({
            totalListeningSeconds: totalSeconds,
            goalCompletedToday: goal.completedToday,
            bookCompleted,
            speedRate: storage.getNumber(SPEED_TRACKING_RATE_KEY) ?? 1.0,
        });

        if (newAchievements.length > 0) {
            eventEmitter.emit(EngagementEvents.ACHIEVEMENT_UNLOCKED, newAchievements);
        }

        return newAchievements;
    }

    /**
     * Handles book completion event to trigger relevant achievement checks.
     */
    async onBookCompleted(bookId: string): Promise<void> {
        await this.endSession(true);
    }
}
