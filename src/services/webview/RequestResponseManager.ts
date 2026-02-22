type RequestHandlers<T> = {
    resolve: (value: T) => void;
    reject: (reason?: any) => void;
};

/**
 * Tracks WebView bridge requests and resolves/rejects them by request id.
 */
class RequestResponseManager<T = any> {
    private requests: Map<string, RequestHandlers<T>>;
    private currentId: number;

    constructor() {
        this.requests = new Map();
        this.currentId = 0;
    }

    /**
     * Generates an incremental request id.
     */
    private generateId(): number {
        return this.currentId++;
    }

    /**
     * Registers a request and returns id + promise pair.
     */
    createRequest(customId: string = ""): { id: string; promise: Promise<T> } {
        const id = customId || `${this.generateId()}`;

        const promise = new Promise<T>((resolve, reject) => {
            this.requests.set(id, { resolve, reject });
        });

        return { id, promise };
    }

    /**
     * Resolves a pending request by id and removes it from registry.
     */
    resolveRequest(id: string, data: T): void {
        const handlers = this.requests.get(id);
        if (handlers) {
            handlers.resolve(data);
            this.requests.delete(id);
        } else {
            console.warn(`Request with id ${id} not found in resolver.`);
        }
    }

    /**
     * Rejects a pending request by id and removes it from registry.
     */
    rejectRequest(id: string, error: any): void {
        const handlers = this.requests.get(id);
        if (handlers) {
            handlers.reject(error);
            this.requests.delete(id);
        } else {
            console.warn(`Request with id ${id} not found.`);
        }
    }
}

export const requestResponseManager = new RequestResponseManager<string>();
