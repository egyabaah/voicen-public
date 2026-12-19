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

describe('TextUtils sentence boundaries', () => {
    const split = (text: string) => TextUtils.splitTextIntoSentences(text).sentences;

    it('splits on CJK full stops, question and exclamation marks', () => {
        expect(split('他来了。我走了！你好吗？')).toEqual(['他来了。', '我走了！', '你好吗？']);
    });

    it('splits on the Devanagari danda', () => {
        expect(split('हम आए। तुम गए।')).toEqual(['हम आए।', 'तुम गए।']);
    });

    it('splits after an ellipsis followed by a capitalised word', () => {
        expect(split('Wait... What happened? Nothing.')).toEqual(['Wait...', 'What happened?', 'Nothing.']);
    });

    it('keeps combined end punctuation together', () => {
        expect(split('Really?! Yes.')).toEqual(['Really?!', 'Yes.']);
    });

    it('does not split inside decimal numbers', () => {
        expect(split('It costs 3.50 dollars. That is cheap.')).toEqual(['It costs 3.50 dollars.', 'That is cheap.']);
        expect(split('Version 2.0 shipped. Done.')).toEqual(['Version 2.0 shipped.', 'Done.']);
    });

    it('splits after a sentence that ends inside a closing parenthesis', () => {
        expect(split('She wrote (see page 4.) Then stopped.')).toEqual(['She wrote (see page 4.)', 'Then stopped.']);
    });

    it('splits before Spanish inverted question and exclamation marks', () => {
        expect(split('¿Qué tal? ¡Muy bien! Gracias.')).toEqual(['¿Qué tal?', '¡Muy bien!', 'Gracias.']);
    });
});

describe('TextUtils helpers', () => {
    it('detects punctuation-only strings', () => {
        expect(TextUtils.isOnlyPunctuation('...!?')).toBe(true);
        expect(TextUtils.isOnlyPunctuation('— “ ”')).toBe(true);
        expect(TextUtils.isOnlyPunctuation('a.')).toBe(false);
    });

    it('drops blank and punctuation-only sentences', () => {
        expect(TextUtils.filterSentences(['First.', '   ', '...', 'Second!', '”'])).toEqual(['First.', 'Second!']);
    });

    it('counts words and numbers in space-separated text', () => {
        expect(TextUtils.countWords('Hello world 42')).toBe(3);
        expect(TextUtils.countWords('snake_case counts once')).toBe(3);
        expect(TextUtils.countWords('')).toBe(0);
    });
});
