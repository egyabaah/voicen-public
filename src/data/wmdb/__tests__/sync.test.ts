jest.mock('@nozbe/watermelondb/sync', () => ({ synchronize: jest.fn() }));
jest.mock('@/src/data/wmdb/database', () => ({ database: {} }));
jest.mock('@/src/services/supabase/supabase', () => ({ supabase: {} }));

import { synchronize } from '@nozbe/watermelondb/sync';
import syncDB, { isSyncInProgress } from '@/src/data/wmdb/sync';

const synchronizeMock = synchronize as jest.Mock;

describe('syncDB', () => {
    beforeEach(() => synchronizeMock.mockReset());

    it('reports a running sync and does not start a second one', async () => {
        let finish: () => void = () => {};
        synchronizeMock.mockImplementation(() => new Promise<void>(resolve => { finish = resolve; }));

        const first = syncDB();
        expect(isSyncInProgress()).toBe(true);
        await syncDB();
        expect(synchronizeMock).toHaveBeenCalledTimes(1);

        finish();
        await first;
        expect(isSyncInProgress()).toBe(false);
    });

    it('passes a failure on and allows the next sync', async () => {
        synchronizeMock.mockRejectedValueOnce(new Error('offline')).mockResolvedValueOnce(undefined);

        await expect(syncDB()).rejects.toThrow('offline');
        expect(isSyncInProgress()).toBe(false);
        await syncDB();
        expect(synchronizeMock).toHaveBeenCalledTimes(2);
    });
});
