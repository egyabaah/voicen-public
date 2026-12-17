import TextUtils from '@/src/services/processors/document/helpers/TextUtils';

describe('TextUtils', () => {
    it('returns empty sentences and zero wordCount for empty input', () => {
        expect(TextUtils.splitTextIntoSentences('')).toEqual({
            sentences: [],
            wordCount: 0,
        });
    });

    it('splits standard sentences ending with periods, question marks, and exclamation marks', () => {
        const result = TextUtils.splitTextIntoSentences(
            'First sentence ends here. Is this the second? Yes it is! Final one.'
        );

        expect(result.sentences).toEqual([
            'First sentence ends here.',
            'Is this the second?',
            'Yes it is!',
            'Final one.',
        ]);
        expect(result.wordCount).toBe(13);
    });

    it('does not split on lowercase non-breaking honorific prefixes', () => {
        const result = TextUtils.splitTextIntoSentences('Meet dr. Smith at noon. Then leave.');
        expect(result.sentences).toEqual([
            'Meet dr. Smith at noon.',
            'Then leave.',
        ]);
    });

    it('preserves mid-sentence ellipses without breaking inside a sentence', () => {
        const result = TextUtils.splitTextIntoSentences(
            'He paused... and thought. Then he left.'
        );
        expect(result.sentences).toEqual([
            'He paused... and thought.',
            'Then he left.',
        ]);
    });

    it('filters out empty or punctuation-only fragments', () => {
        expect(TextUtils.isOnlyPunctuation('... !? ')).toBe(true);
        expect(TextUtils.isOnlyPunctuation('Hello!')).toBe(false);

        expect(TextUtils.filterSentences(['Hello world.', '   ', '...', 'Goodbye.'])).toEqual([
            'Hello world.',
            'Goodbye.',
        ]);
    });

    it('counts alphanumeric word tokens and handles empty text', () => {
        expect(TextUtils.countWords('Hello, world! 42 items.')).toBe(4);
        expect(TextUtils.countWords('foo_bar baz')).toBe(2);
        expect(TextUtils.countWords('')).toBe(0);
    });

    it('distinguishes alphabetic characters from digits and punctuation with isLetter', () => {
        expect(TextUtils.isLetter('a')).toBe(true);
        expect(TextUtils.isLetter('Z')).toBe(true);
        expect(TextUtils.isLetter('5')).toBe(false);
        expect(TextUtils.isLetter('.')).toBe(false);
    });
});
