jest.mock('@/src/data/rnmmkv/storage', () => {
    const store = new Map<string, unknown>();
    return {
        __esModule: true,
        default: {
            set: (key: string, value: unknown) => { store.set(key, value); },
            getString: (key: string) => store.get(key) as string | undefined,
            getBuffer: (key: string) => store.get(key) as ArrayBuffer | undefined,
            contains: (key: string) => store.has(key),
            getAllKeys: () => [...store.keys()],
            clearAll: () => store.clear(),
        },
    };
});

import storage from '@/src/data/rnmmkv/storage';
import StorageService from '@/src/services/storage/StorageService';
import { ASCENT_CACHE_STORAGE_KEY_PREFIX } from '@/src/components/others/constants';

const newService = () => {
    StorageService.instance = null;
    return StorageService.getInstance();
};

describe('StorageService', () => {
    beforeEach(() => {
        (storage as unknown as { clearAll: () => void }).clearAll();
    });

    it('returns the same instance until reset', () => {
        const service = newService();
        expect(StorageService.getInstance()).toBe(service);
    });

    it('stores pages compressed and reads them back', () => {
        const service = newService();
        const text = 'Page text with ünïcödé and 😀. '.repeat(20);

        expect(service.isPageSaved('book', 3)).toBe(false);
        expect(service.getPage('book', 3)).toBeNull();

        service.savePage('book', 3, text);

        expect(service.isPageSaved('book', 3)).toBe(true);
        expect(storage.getBuffer('book_3')).toBeInstanceOf(ArrayBuffer);
        expect(service.getPage('book', 3)).toBe(text);
    });

    it('keeps the first saved version of a page', () => {
        const service = newService();
        service.savePage('book', 0, 'original');
        service.savePage('book', 0, 'replacement');
        expect(service.getPage('book', 0)).toBe('original');
    });

    it('keeps pages of different books apart', () => {
        const service = newService();
        service.savePage('a', 0, 'from a');
        service.savePage('b', 0, 'from b');
        expect(service.getPage('a', 0)).toBe('from a');
        expect(service.getPage('b', 0)).toBe('from b');
    });

    it('stores sentence audio paths per book, voice, page and sentence', () => {
        const service = newService();
        expect(service.isSentenceAudioSaved('book', 'voice', 1, 2)).toBe(false);
        expect(service.getSentenceAudioFilePath('book', 'voice', 1, 2)).toBeNull();

        service.saveSentenceAudioFilePath('book', 'voice', 1, 2, '/audio/1_2.ogg');

        expect(service.isSentenceAudioSaved('book', 'voice', 1, 2)).toBe(true);
        expect(service.getSentenceAudioFilePath('book', 'voice', 1, 2)).toBe('/audio/1_2.ogg');
        expect(service.isSentenceAudioSaved('book', 'other-voice', 1, 2)).toBe(false);
    });

    it('round-trips the font ascent cache', () => {
        const service = newService();
        expect(service.getAscentCache('book')).toBeNull();

        const cache = new Map([['Helvetica', 0.718], ['Times', 0.683]]);
        service.saveAscentCache('book', cache);

        expect(service.getAscentCache('book')).toEqual(cache);
    });

    it('returns null for an unreadable ascent cache', () => {
        const service = newService();
        const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
        storage.set(`${ASCENT_CACHE_STORAGE_KEY_PREFIX}book`, 'not json');

        expect(service.getAscentCache('book')).toBeNull();
        expect(errorSpy).toHaveBeenCalled();
        errorSpy.mockRestore();
    });
});
