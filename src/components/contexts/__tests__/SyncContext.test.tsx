jest.mock('@/src/data/wmdb/sync', () => ({ __esModule: true, default: jest.fn() }));
jest.mock('@/src/data/wmdb/database', () => ({
    database: {
        withChangesForTables: () => ({ pipe: () => ({ subscribe: () => ({ unsubscribe: () => {} }) }) }),
    },
}));
jest.mock('@/src/data/wmdb/services/BookService', () => ({ __esModule: true, default: {} }));
jest.mock('@/src/services/io/FileDownloadService', () => ({ __esModule: true, default: jest.fn() }));
jest.mock('@/src/services/io/FileUploadService', () => ({ __esModule: true, default: jest.fn() }));
jest.mock('@/src/services/supabase/supabase', () => {
    const channel = { on: () => channel, subscribe: () => channel, unsubscribe: () => Promise.resolve() };
    return { supabase: { channel: () => channel } };
});
jest.mock('@/src/data/rnmmkv/storage', () => ({
    __esModule: true,
    default: { getString: () => undefined, set: () => {} },
}));
jest.mock('@/src/state/redux/auth/authSlice', () => ({ selectIsResettingDatabase: () => false }));
jest.mock('@react-native-community/netinfo', () => ({
    addEventListener: () => () => {},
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
import { SyncProvider } from '@/src/components/contexts/SyncContext';
import { MAX_RETRIES, RETRY_DELAY_BASE } from '@/src/components/others/constants';

const syncDBMock = syncDB as jest.Mock;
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
