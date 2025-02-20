type RequestHandlers<T> = {
    resolve: (value: T) => void;
    reject: (reason?: any) => void;
};

class RequestResponseManager<T = any> {
    private requests: Map<string, RequestHandlers<T>>;
    private currentId: number;

    constructor() {
        this.requests = new Map();
        this.currentId = 0;
    }

    private generateId(): number {
        return this.currentId++;
    }

    createRequest(customId: string = ""): { id: string; promise: Promise<T> } {
        const id = customId || `${this.generateId()}`;

        const promise = new Promise<T>((resolve, reject) => {
            this.requests.set(id, { resolve, reject });
        });

        return { id, promise };
    }

    resolveRequest(id: string, data: T): void {
        const handlers = this.requests.get(id);
        if (handlers) {
            handlers.resolve(data);
            this.requests.delete(id);
        } else {
            console.warn(`Request with id ${id} not found in resolver.`);
        }
    }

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
