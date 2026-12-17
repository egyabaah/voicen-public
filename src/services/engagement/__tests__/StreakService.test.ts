const mockStore = new Map<string, string | number | boolean>();

jest.mock('@/src/data/rnmmkv/storage', () => ({
    __esModule: true,
    default: {
        getString: (key: string) => {
            const val = mockStore.get(key);
            return typeof val === 'string' ? val : undefined;
        },
        getNumber: (key: string) => {
            const val = mockStore.get(key);
            return typeof val === 'number' ? val : undefined;
        },
        set: (key: string, value: string | number | boolean) => {
            mockStore.set(key, value);
        },
        delete: (key: string) => {
            mockStore.delete(key);
        },
    },
}));

import { StreakService } from '@/src/services/engagement/StreakService';

describe('StreakService', () => {
    beforeEach(() => {
        mockStore.clear();
        jest.useFakeTimers();
    });

    afterEach(() => {
        jest.useRealTimers();
    });

    it('returns zeroed stats when no activity has been recorded', () => {
        jest.setSystemTime(new Date('2026-08-01T12:00:00Z'));

        expect(StreakService.getStreakStats()).toEqual({
            current: 0,
            longest: 0,
            totalDays: 0,
        });
        expect(StreakService.getLastReadDate()).toBeNull();
    });

    it('records activity idempotently within the same calendar day', () => {
        jest.setSystemTime(new Date('2026-08-01T09:00:00Z'));
        StreakService.recordReadingActivity();

        jest.setSystemTime(new Date('2026-08-01T21:00:00Z'));
        StreakService.recordReadingActivity();

        expect(StreakService.getStreakStats()).toEqual({
            current: 1,
            longest: 1,
            totalDays: 1,
        });
        expect(StreakService.getLastReadDate()).toBe('2026-08-01');
    });

    it('increments streak across consecutive days and preserves grace period yesterday', () => {
        jest.setSystemTime(new Date('2026-08-01T10:00:00Z'));
        StreakService.recordReadingActivity();

        jest.setSystemTime(new Date('2026-08-02T10:00:00Z'));
        expect(StreakService.getCurrentStreak()).toBe(1);
        StreakService.recordReadingActivity();

        jest.setSystemTime(new Date('2026-08-03T10:00:00Z'));
        StreakService.recordReadingActivity();

        expect(StreakService.getStreakStats()).toEqual({
            current: 3,
            longest: 3,
            totalDays: 3,
        });
    });

    it('resets current streak after a missed day while keeping longest and totalDays', () => {
        jest.setSystemTime(new Date('2026-08-01T10:00:00Z'));
        StreakService.recordReadingActivity();
        jest.setSystemTime(new Date('2026-08-02T10:00:00Z'));
        StreakService.recordReadingActivity();

        // Skip Aug 3 and check on Aug 4
        jest.setSystemTime(new Date('2026-08-04T10:00:00Z'));
        expect(StreakService.getCurrentStreak()).toBe(0);
        expect(StreakService.getLongestStreak()).toBe(2);

        StreakService.recordReadingActivity();
        expect(StreakService.getStreakStats()).toEqual({
            current: 1,
            longest: 2,
            totalDays: 3,
        });
    });
});
