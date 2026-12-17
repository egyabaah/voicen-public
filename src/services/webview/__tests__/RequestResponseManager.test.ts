import { requestResponseManager } from '@/src/services/webview/RequestResponseManager';

describe('RequestResponseManager', () => {
    it('assigns incremental string IDs when no custom ID is supplied', () => {
        const req1 = requestResponseManager.createRequest();
        const req2 = requestResponseManager.createRequest();

        expect(Number(req2.id)).toBe(Number(req1.id) + 1);

        requestResponseManager.resolveRequest(req1.id, 'ok-1');
        requestResponseManager.resolveRequest(req2.id, 'ok-2');
        return Promise.all([
            expect(req1.promise).resolves.toBe('ok-1'),
            expect(req2.promise).resolves.toBe('ok-2'),
        ]);
    });

    it('resolves a pending custom-ID request with the provided payload', async () => {
        const { id, promise } = requestResponseManager.createRequest('page_1_5');
        expect(id).toBe('page_1_5');

        requestResponseManager.resolveRequest(id, 'extracted-text');
        await expect(promise).resolves.toBe('extracted-text');
    });

    it('rejects a pending request with the provided error', async () => {
        const { id, promise } = requestResponseManager.createRequest('page_err');
        const failure = new Error('WebView timeout');

        requestResponseManager.rejectRequest(id, failure);
        await expect(promise).rejects.toThrow('WebView timeout');
    });

    it('removes settled requests and warns on duplicate or unknown IDs', async () => {
        const warnSpy = jest.spyOn(console, 'warn').mockImplementation(() => {});
        try {
            const { id, promise } = requestResponseManager.createRequest('once');
            requestResponseManager.resolveRequest(id, 'done');
            await expect(promise).resolves.toBe('done');

            requestResponseManager.resolveRequest(id, 'duplicate');
            requestResponseManager.rejectRequest('non-existent-id', new Error('nope'));

            expect(warnSpy).toHaveBeenCalledTimes(2);
        } finally {
            warnSpy.mockRestore();
        }
    });
});
