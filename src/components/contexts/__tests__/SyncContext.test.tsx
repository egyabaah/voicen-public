const mockState = { isResetting: false };
const mockSaved: Record<string, unknown> = {};
const mockListeners: Record<'database' | 'network' | 'realtime', (event?: unknown) => Promise<void>> = {
    database: async () => {},
    network: async () => {},
    realtime: async () => {},
};
jest.mock('@/src/data/wmdb/sync', () => ({ __esModule: true, default: jest.fn() }));
jest.mock('@/src/data/wmdb/database', () => ({
    database: {
        withChangesForTables: () => ({
            pipe: () => ({
                subscribe: (listener: () => Promise<void>) => {
                    mockListeners.database = listener;
                    return { unsubscribe: () => {} };
                },
            }),
        }),
    },
}));
jest.mock('@/src/data/wmdb/services/BookService', () => ({
    __esModule: true,
    default: {
        getBookById: async (id: string) =>
            id === 'deleted' ? null : { id, localPath: `/books/${id}`, fileType: 'application/pdf' },
    },
}));
jest.mock('@/src/services/io/FileDownloadService', () => ({ __esModule: true, default: jest.fn() }));
jest.mock('@/src/services/io/FileUploadService', () => ({ __esModule: true, default: jest.fn() }));
jest.mock('@/src/services/supabase/supabase', () => {
    const channel = {
        on: (_type: string, _filter: unknown, listener: () => Promise<void>) => {
            mockListeners.realtime = listener;
            return channel;
        },
        subscribe: () => channel,
        unsubscribe: () => Promise.resolve(),
    };
    return { supabase: { channel: () => channel } };
});
jest.mock('@/src/data/rnmmkv/storage', () => ({
    __esModule: true,
    default: {
        getString: (key: string) => mockSaved[key] as string | undefined,
        set: (key: string, value: unknown) => { mockSaved[key] = value; },
    },
}));
jest.mock('@/src/state/redux/auth/authSlice', () => ({ selectIsResettingDatabase: () => mockState.isResetting }));
jest.mock('@react-native-community/netinfo', () => ({
    addEventListener: (listener: (event?: unknown) => Promise<void>) => {
        mockListeners.network = listener;
        return () => {};
    },
    useNetInfo: () => ({ isConnected: true }),
}));
jest.mock('react-native-mmkv', () => ({}));
jest.mock('react-redux', () => ({
    useSelector: (selector: (state: unknown) => unknown) =>
        selector({ auth: { session: { user: { id: 'user-1', is_anonymous: false } } } }),
}));
jest.mock('@/src/components/contexts/ModalContext', () => ({ useModal: () => ({ showAlert: jest.fn() }) }));

import React from 'react';
import { act, create, ReactTestRenderer } from 'react-test-renderer';
import syncDB from '@/src/data/wmdb/sync';
import downloadFileFromSupabase from '@/src/services/io/FileDownloadService';
import uploadFileToSupabase from '@/src/services/io/FileUploadService';
import { SyncProvider, useSync } from '@/src/components/contexts/SyncContext';
import { FILES_TO_BE_DOWNLOADED_IDS_STORAGE_KEY, FILES_TO_BE_UPLOADED_IDS_STORAGE_KEY, MAX_RETRIES, RETRY_DELAY_BASE } from '@/src/components/others/constants';

const syncDBMock = syncDB as jest.Mock;
const uploadMock = uploadFileToSupabase as jest.Mock;
const downloadMock = downloadFileFromSupabase as jest.Mock;
const savedIds = (key: string) => JSON.parse((mockSaved[key] as string) ?? '[]').map((item: { id: string }) => item.id);
const clearSaved = () => Object.keys(mockSaved).forEach((key) => delete mockSaved[key]);
const advance = (ms: number) => act(async () => { await jest.advanceTimersByTimeAsync(ms); });

describe('SyncProvider retries', () => {
    let app: ReactTestRenderer;

    const mount = () => act(async () => { app = create(<SyncProvider>{null}</SyncProvider>); });

    beforeEach(() => {
        jest.useFakeTimers();
        syncDBMock.mockReset();
        jest.spyOn(console, 'error').mockImplementation(() => {});
        jest.spyOn(console, 'warn').mockImplementation(() => {});
    });

    afterEach(async () => {
        await act(async () => { app.unmount(); });
        jest.useRealTimers();
        jest.restoreAllMocks();
    });

    it('syncs again after a failed sync, then stops', async () => {
        syncDBMock.mockRejectedValueOnce(new Error('offline')).mockResolvedValue(undefined);

        await mount();
        expect(syncDBMock).toHaveBeenCalledTimes(1);
        await advance(RETRY_DELAY_BASE - 1);
        expect(syncDBMock).toHaveBeenCalledTimes(1);
        await advance(1);
        expect(syncDBMock).toHaveBeenCalledTimes(2);
        await advance(RETRY_DELAY_BASE * 2 ** MAX_RETRIES);
        expect(syncDBMock).toHaveBeenCalledTimes(2);
    });

    it('gives up after the retry limit', async () => {
        syncDBMock.mockRejectedValue(new Error('offline'));

        await mount();
        await advance(RETRY_DELAY_BASE * 2 ** (MAX_RETRIES + 1));
        expect(syncDBMock).toHaveBeenCalledTimes(1 + MAX_RETRIES);
    });
});

describe('SyncProvider listeners', () => {
    let app: ReactTestRenderer;
    let enqueueFileUpload: (fileId: string) => Promise<void>;

    function Child() {
        enqueueFileUpload = useSync().enqueueFileUpload;
        return null;
    }
    const tree = () => <SyncProvider><Child /></SyncProvider>;

    // The network listener waits 3 seconds before it syncs.
    const fire = async (source: keyof typeof mockListeners) => {
        await act(async () => { await mockListeners[source]({ isInternetReachable: true }); });
        await advance(3000);
    };

    beforeEach(async () => {
        jest.useFakeTimers();
        mockState.isResetting = false;
        syncDBMock.mockReset().mockResolvedValue(undefined);
        uploadMock.mockReset();
        jest.spyOn(console, 'error').mockImplementation(() => {});
        await act(async () => { app = create(tree()); });
        await advance(1000);
    });

    afterEach(async () => {
        await act(async () => { app.unmount(); });
        mockState.isResetting = false;
        jest.useRealTimers();
        jest.restoreAllMocks();
    });

    it.each(['database', 'network', 'realtime'] as const)('a %s event syncs', async (source) => {
        syncDBMock.mockClear();
        await fire(source);
        expect(syncDBMock).toHaveBeenCalledTimes(1);
    });

    it.each(['database', 'network', 'realtime'] as const)('a %s event does not sync during a database reset', async (source) => {
        mockState.isResetting = true;
        await act(async () => { app.update(tree()); });
        syncDBMock.mockClear();
        await fire(source);
        expect(syncDBMock).not.toHaveBeenCalled();
    });

    it.each(['database', 'network', 'realtime'] as const)('a %s event uploads a file queued after the start', async (source) => {
        uploadMock.mockRejectedValueOnce(new Error('offline')).mockResolvedValue(undefined);
        await act(async () => { await enqueueFileUpload('book-1'); });
        await advance(1000);
        expect(uploadMock).toHaveBeenCalledTimes(1);

        await fire(source);
        expect(uploadMock).toHaveBeenCalledTimes(2);
        expect(uploadMock.mock.calls[1][1]).toBe('book-1');
    });
});

describe('SyncProvider saved queues', () => {
    let app: ReactTestRenderer;
    let context: ReturnType<typeof useSync>;

    function Child() {
        context = useSync();
        return null;
    }
    const start = () => act(async () => { app = create(<SyncProvider><Child /></SyncProvider>); });

    beforeEach(() => {
        jest.useFakeTimers();
        clearSaved();
        syncDBMock.mockReset().mockResolvedValue(undefined);
        uploadMock.mockReset().mockRejectedValue(new Error('offline'));
        downloadMock.mockReset().mockRejectedValue(new Error('offline'));
        jest.spyOn(console, 'error').mockImplementation(() => {});
    });

    afterEach(async () => {
        await act(async () => { app.unmount(); });
        clearSaved();
        jest.useRealTimers();
        jest.restoreAllMocks();
    });

    it('saves every file that waits for its transfer, once', async () => {
        await start();
        await act(async () => {
            await context.enqueueFileUpload('a');
            await context.enqueueFileUpload('b');
            await context.enqueueFileUpload('a');
            await context.enqueueFileDownload('c');
        });
        expect(savedIds(FILES_TO_BE_UPLOADED_IDS_STORAGE_KEY)).toEqual(['a', 'b']);
        expect(savedIds(FILES_TO_BE_DOWNLOADED_IDS_STORAGE_KEY)).toEqual(['c']);
    });

    it('keeps the files still waiting when one upload succeeds, also after a restart', async () => {
        await start();
        await act(async () => {
            await context.enqueueFileUpload('a');
            await context.enqueueFileUpload('b');
            await context.enqueueFileUpload('c');
        });
        uploadMock.mockImplementation(async (_path: string, id: string) => {
            if (id !== 'b') throw new Error('offline');
        });
        await act(async () => { await context.sync(); });
        await advance(1000);
        expect(savedIds(FILES_TO_BE_UPLOADED_IDS_STORAGE_KEY)).toEqual(['a', 'c']);

        await act(async () => { app.unmount(); });
        await start();
        expect(context.idsToBeUploaded.map((item) => item.id)).toEqual(['a', 'c']);
    });

    it('forgets an upload whose book was deleted', async () => {
        await start();
        await act(async () => {
            await context.enqueueFileUpload('deleted');
            await context.enqueueFileUpload('a');
        });
        await act(async () => { await context.sync(); });
        await advance(1000);
        expect(savedIds(FILES_TO_BE_UPLOADED_IDS_STORAGE_KEY)).toEqual(['a']);
    });
});
