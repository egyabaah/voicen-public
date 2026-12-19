jest.mock('@/src/data/rnmmkv/storage', () => {
    const store = new Map<string, unknown>();
    return {
        __esModule: true,
        default: {
            set: (key: string, value: unknown) => { store.set(key, value); },
            getString: (key: string) => store.get(key),
            getBuffer: (key: string) => store.get(key),
            contains: (key: string) => store.has(key),
            getAllKeys: () => [...store.keys()],
        },
    };
});

import PdfPageManager from '@/src/services/processors/document/helpers/PdfPageManager';

describe('PdfPageManager.normalize', () => {
    const normalized = (text: string) => new PdfPageManager(0).normalize(text)[1];

    it('joins a word hyphenated across a line break', () => {
        expect(normalized('exam-\nple text')).toBe('example text');
    });

    it('turns line breaks between words into spaces', () => {
        expect(normalized('line one\nline two')).toBe('line one line two');
    });

    it('replaces typographic quotes with plain ones', () => {
        expect(normalized('“Quoted” ‘text’')).toBe('"Quoted" \'text\'');
    });

    it('expands ligatures and vulgar fractions', () => {
        expect(normalized('eﬃcient')).toBe('efficient');
        expect(normalized('½ cup')).toBe('1/2 cup');
    });

    it('maps the Unicode hyphen to an ASCII hyphen', () => {
        expect(normalized('a‐b')).toBe('a-b');
    });

    it('returns the original text alongside the normalized text', () => {
        const [original, result] = new PdfPageManager(0).normalize('plain text');
        expect(original).toBe('plain text');
        expect(result).toBe('plain text');
    });
});
