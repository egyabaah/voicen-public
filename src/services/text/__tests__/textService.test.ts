type PageMap = Record<number, string[]>;

const mockPages: PageMap = {
    0: ['P0S0.', 'P0S1.', 'P0S2.'],
    1: ['P1S0.', 'P1S1.'],
    2: ['P2S0.', 'P2S1.'],
};

const mockProcessed = new Set<number>([0, 1, 2]);
const mockMarkPageActive = jest.fn();
const mockMarkPageInactive = jest.fn();
const mockGetPageText = jest.fn(async (pageIndex: number) => {
    mockProcessed.add(pageIndex);
});

const mockDocumentProcessor = {
    get totalPageCount() {
        return Object.keys(mockPages).length;
    },
    isPageProcessed: (pageIndex: number) => mockProcessed.has(pageIndex),
    getPageText: mockGetPageText,
    getPageManager: (pageIndex: number) => {
        const sentences = mockPages[pageIndex];
        if (!sentences) return null;
        return { getSentences: () => sentences };
    },
    markPageActive: mockMarkPageActive,
    markPageInactive: mockMarkPageInactive,
};

jest.mock('@/src/services/ServiceManager', () => ({
    __esModule: true,
    default: {
        getService: jest.fn(() => mockDocumentProcessor),
    },
}));

import { TextService } from '@/src/services/text/textService';

describe('TextService', () => {
    let textService: TextService;

    beforeEach(() => {
        mockProcessed.clear();
        mockProcessed.add(0);
        mockProcessed.add(1);
        mockProcessed.add(2);
        jest.clearAllMocks();
        // Reset singleton between tests
        (TextService as unknown as { instance: TextService | null }).instance = null;
        textService = TextService.getInstance();
        textService.reset();
    });

    it('returns an empty array when pageIndex is at or beyond totalPageCount', async () => {
        expect(await textService.fetchSentenceBatch(3, 0, 5)).toEqual([]);
        expect(await textService.fetchSentenceBatch(10, 0, 5)).toEqual([]);
    });

    it('fetches a partial batch within one page and advances sequentially with getNextSentence', async () => {
        const batch = await textService.fetchSentenceBatch(0, 0, 2);

        expect(batch).toEqual([
            { sentence: 'P0S0.', pageIndex: 0, sentenceIndex: 0 },
            { sentence: 'P0S1.', pageIndex: 0, sentenceIndex: 1 },
        ]);
        expect(mockMarkPageActive).toHaveBeenCalledWith(0);

        const next = await textService.getNextSentence();
        expect(next).toEqual({ sentence: 'P0S2.', pageIndex: 0, sentenceIndex: 2 });
    });

    it('spans across page boundaries when a batch exceeds the current page', async () => {
        const batch = await textService.fetchSentenceBatch(0, 1, 3);

        expect(batch).toEqual([
            { sentence: 'P0S1.', pageIndex: 0, sentenceIndex: 1 },
            { sentence: 'P0S2.', pageIndex: 0, sentenceIndex: 2 },
            { sentence: 'P1S0.', pageIndex: 1, sentenceIndex: 0 },
        ]);

        const next = await textService.getNextSentence();
        expect(next).toEqual({ sentence: 'P1S1.', pageIndex: 1, sentenceIndex: 1 });
    });

    it('stops cleanly at the last sentence of the last page without overflowing pageIndex', async () => {
        const batch = await textService.fetchSentenceBatch(2, 0, 10);

        expect(batch).toEqual([
            { sentence: 'P2S0.', pageIndex: 2, sentenceIndex: 0 },
            { sentence: 'P2S1.', pageIndex: 2, sentenceIndex: 1 },
        ]);
        expect(textService.isAtLastSentenceOfLastPage()).toBe(true);
        expect(await textService.getNextSentence()).toBeNull();
    });

    it('fetches next and previous sentence batches across page boundaries', async () => {
        const nextFromEndOfPage0 = await textService.fetchNextSentenceBatch({
            utteranceId: 1,
            pageIndex: 0,
            sentenceIndex: 2,
            sentence: 'P0S2.',
        });
        expect(nextFromEndOfPage0[0]).toEqual({
            sentence: 'P1S0.',
            pageIndex: 1,
            sentenceIndex: 0,
        });

        const prevFromStartOfPage1 = await textService.fetchPreviousSentenceBatch({
            utteranceId: 2,
            pageIndex: 1,
            sentenceIndex: 0,
            sentence: 'P1S0.',
        });
        expect(prevFromStartOfPage1[0]).toEqual({
            sentence: 'P0S2.',
            pageIndex: 0,
            sentenceIndex: 2,
        });
    });

    it('clamps fetchPreviousSentenceBatch to page 0 sentence 0 at the start of a book', async () => {
        const batch = await textService.fetchPreviousSentenceBatch({
            utteranceId: 0,
            pageIndex: 0,
            sentenceIndex: 0,
            sentence: 'P0S0.',
        });
        expect(batch[0]).toEqual({
            sentence: 'P0S0.',
            pageIndex: 0,
            sentenceIndex: 0,
        });
    });

    it('advances to sentence 0 of the next page when a batch ends exactly at a page boundary', async () => {
        const batch = await textService.fetchSentenceBatch(0, 0, mockPages[0].length);
        expect(batch).toEqual([
            { sentence: 'P0S0.', pageIndex: 0, sentenceIndex: 0 },
            { sentence: 'P0S1.', pageIndex: 0, sentenceIndex: 1 },
            { sentence: 'P0S2.', pageIndex: 0, sentenceIndex: 2 },
        ]);

        const next = await textService.getNextSentence();
        expect(next).toEqual({ sentence: 'P1S0.', pageIndex: 1, sentenceIndex: 0 });
    });
});
