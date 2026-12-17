import normalizeTtsRate from '@/src/components/utils/normalizeTtsRate';
import { sanitizeForFilename } from '@/src/components/utils/sanitizeForFilename';
import { formatTimestamp } from '@/src/services/duration/utils';

jest.mock('@/src/data/rnmmkv/storage', () => ({
    __esModule: true,
    default: {
        getNumber: jest.fn(),
        getString: jest.fn(),
        set: jest.fn(),
    },
}));

describe('normalizeTtsRate', () => {
    it('scales rates below 1.0 linearly by half', () => {
        expect(normalizeTtsRate(0.5)).toBeCloseTo(0.25);
        expect(normalizeTtsRate(0.8)).toBeCloseTo(0.4);
    });

    it('maps rates in [1.0, 2.0] onto [0.5, 0.75]', () => {
        expect(normalizeTtsRate(1.0)).toBeCloseTo(0.5);
        expect(normalizeTtsRate(1.5)).toBeCloseTo(0.625);
        expect(normalizeTtsRate(2.0)).toBeCloseTo(0.75);
    });

    it('maps rates above 2.0 up to 5.0 smoothly toward 0.99', () => {
        expect(normalizeTtsRate(3.5)).toBeCloseTo(0.87);
        expect(normalizeTtsRate(5.0)).toBeCloseTo(0.99);
    });
});

describe('sanitizeForFilename', () => {
    it('returns untitled for empty or punctuation-only titles', () => {
        expect(sanitizeForFilename('')).toBe('untitled');
        expect(sanitizeForFilename('!@#$%^&*()')).toBe('untitled');
    });

    it('strips unsupported characters and collapses repeated whitespace', () => {
        expect(sanitizeForFilename('My: Great / Book?  #1!')).toBe('My Great Book 1');
    });

    it('truncates long titles at word boundaries when possible', () => {
        const title = 'Introduction to Distributed Systems and Fault Tolerance';
        const result = sanitizeForFilename(title, 30);
        expect(result).toBe('Introduction to Distributed');
        expect(result.length).toBeLessThanOrEqual(30);
    });

    it('hard-truncates a single token longer than maxLength', () => {
        expect(sanitizeForFilename('Supercalifragilisticexpialidocious', 10)).toBe('Supercalif');
    });
});

describe('formatTimestamp', () => {
    it('returns 00:00 for negative or NaN inputs', () => {
        expect(formatTimestamp(-5)).toBe('00:00');
        expect(formatTimestamp(Number.NaN)).toBe('00:00');
    });

    it('formats durations under an hour as MM:SS', () => {
        expect(formatTimestamp(0)).toBe('00:00');
        expect(formatTimestamp(65)).toBe('01:05');
        expect(formatTimestamp(3599)).toBe('59:59');
    });

    it('formats durations of an hour or more as HH:MM:SS', () => {
        expect(formatTimestamp(3600)).toBe('01:00:00');
        expect(formatTimestamp(3661)).toBe('01:01:01');
    });
});
