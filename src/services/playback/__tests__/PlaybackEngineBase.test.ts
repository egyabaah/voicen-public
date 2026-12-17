const mockNetInfoUnsubscribe = jest.fn();
const mockSentryCaptureException = jest.fn();

jest.mock('@react-native-community/netinfo', () => ({
    __esModule: true,
    default: {
        addEventListener: jest.fn(() => mockNetInfoUnsubscribe),
    },
}));

jest.mock('@sentry/react-native', () => ({
    captureException: (...args: unknown[]) => mockSentryCaptureException(...args),
}));

jest.mock('@/src/data/wmdb/services/BookService', () => ({
    __esModule: true,
    default: {
        getBookById: jest.fn(),
        updateBook: jest.fn(),
    },
}));

jest.mock('@/src/services/text/textService', () => ({
    TextService: {
        getInstance: jest.fn(() => ({
            fetchSentenceBatch: jest.fn(),
            getNextSentence: jest.fn(),
            getPreviousSentence: jest.fn(),
            fetchNextSentenceBatch: jest.fn(),
            fetchPreviousSentenceBatch: jest.fn(),
        })),
    },
}));

jest.mock('@/src/services/webview/webviewService', () => ({
    __esModule: true,
    default: {
        getInstance: jest.fn(() => ({
            highlightCurrentSentence: jest.fn(),
        })),
    },
}));

jest.mock('@/src/state/redux/store', () => ({
    store: {
        dispatch: jest.fn(),
    },
}));

jest.mock('@/src/state/redux/player/playerSlice', () => ({
    setAppPlaybackState: jest.fn((state) => ({ type: 'player/setAppPlaybackState', payload: state })),
}));

import { eventEmitter } from '@/src/components/utils/EventEmitter';
import { EventEmitterEvents } from '@/src/types/EventEmitterEvents';
import { TSentenceDetail } from '@/src/types/types';
import PlaybackEngineBase, { PlaybackStatus } from '@/src/services/playback/base/PlaybackEngineBase';

class TestPlaybackEngine extends PlaybackEngineBase {
    public stopSpy = jest.fn(async () => {});
    public addSentenceError: Error | null = null;

    protected async addSentenceToUtteranceMarkers(_sentenceDetail: TSentenceDetail): Promise<void> {
        if (this.addSentenceError) {
            throw this.addSentenceError;
        }
    }

    async enqueueBatchForTest(batch: TSentenceDetail[]): Promise<void> {
        await this.addSentenceBatchToUtteranceMarkers(batch);
    }

    async play(): Promise<void> {}
    async pause(): Promise<void> {}
    async stop(): Promise<void> {
        await this.stopSpy();
    }
    async seek(): Promise<void> {}
    getStatus(): PlaybackStatus {
        return { isPlaying: false, position: 0 };
    }
    async seekForward(): Promise<void> {}
    async seekPrevious(): Promise<void> {}
    async setSpeechRate(): Promise<void> {}
    async setPitch(): Promise<void> {}
    async setVoice(): Promise<void> {}
}

describe('PlaybackEngineBase', () => {
    beforeEach(() => {
        jest.clearAllMocks();
        eventEmitter.removeAllListeners(EventEmitterEvents.TXT_SENTENCE_CLICKED);
    });

    it('unsubscribes NetInfo, clears sentence-click listeners, and stops playback on cleanup', async () => {
        const engine = new TestPlaybackEngine('book-1');
        expect(eventEmitter.listenerCount(EventEmitterEvents.TXT_SENTENCE_CLICKED)).toBe(1);

        await engine.cleanup();

        expect(mockNetInfoUnsubscribe).toHaveBeenCalledTimes(1);
        expect(eventEmitter.listenerCount(EventEmitterEvents.TXT_SENTENCE_CLICKED)).toBe(0);
        expect(engine.stopSpy).toHaveBeenCalledTimes(1);
    });

    it('logs and reports batch enqueue failures to Sentry instead of swallowing silently', async () => {
        const consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
        try {
            const engine = new TestPlaybackEngine('book-1');
            const failure = new Error('TTS queue failure');
            engine.addSentenceError = failure;

            await engine.enqueueBatchForTest([
                { pageIndex: 0, sentenceIndex: 0, sentence: 'Hello world.' },
            ]);

            expect(consoleErrorSpy).toHaveBeenCalledWith('Failed to enqueue sentence batch:', failure);
            expect(mockSentryCaptureException).toHaveBeenCalledWith(failure);
        } finally {
            consoleErrorSpy.mockRestore();
        }
    });
});
