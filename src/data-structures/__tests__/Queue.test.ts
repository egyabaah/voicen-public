import Queue from '@/src/data-structures/Queue';

describe('Queue', () => {
    it('starts empty and reports zero count', () => {
        const q = new Queue<number>();
        expect(q.isEmpty()).toBe(true);
        expect(q.getCount()).toBe(0);
        expect(q.peek()).toBeUndefined();
        expect(q.dequeue()).toBeUndefined();
    });

    it('enqueues and dequeues elements in FIFO order', () => {
        const q = new Queue<number>();
        q.enqueue(1);
        q.enqueue(2);
        q.enqueue(3);

        expect(q.isEmpty()).toBe(false);
        expect(q.getCount()).toBe(3);
        expect(q.peek()).toBe(1);
        expect(q.dequeue()).toBe(1);
        expect(q.dequeue()).toBe(2);
        expect(q.dequeue()).toBe(3);
        expect(q.isEmpty()).toBe(true);
    });

    it('supports enqueueFront ahead of existing queued items', () => {
        const q = new Queue<string>();
        q.enqueue('b');
        q.enqueue('c');
        q.enqueueFront('a');

        expect(q.peek()).toBe('a');
        expect(q.getValues()).toEqual(['a', 'b', 'c']);
        expect(q.dequeue()).toBe('a');
        expect(q.dequeue()).toBe('b');
        expect(q.dequeue()).toBe('c');
    });

    it('checks membership across both internal stacks with contains', () => {
        const q = new Queue<number>();
        q.enqueue(10);
        q.enqueue(20);
        // Trigger flip so 10 and 20 sit on front_
        expect(q.peek()).toBe(10);
        // Enqueue 30 onto back_
        q.enqueue(30);

        expect(q.contains(10)).toBe(true);
        expect(q.contains(30)).toBe(true);
        expect(q.contains(99)).toBe(false);
    });

    it('removes a matching element from either stack and returns whether removed', () => {
        const q = new Queue<string>();
        q.enqueue('first');
        q.enqueue('second');
        expect(q.peek()).toBe('first');
        q.enqueue('third');

        expect(q.remove('second')).toBe(true);
        expect(q.remove('third')).toBe(true);
        expect(q.remove('missing')).toBe(false);
        expect(q.getValues()).toEqual(['first']);
    });

    it('returns non-mutating snapshot via getValues', () => {
        const q = new Queue<number>();
        q.enqueue(1);
        q.enqueue(2);
        expect(q.peek()).toBe(1);
        q.enqueue(3);

        expect(q.getValues()).toEqual([1, 2, 3]);
        expect(q.getCount()).toBe(3);
    });

    it('clears all queued items', () => {
        const q = new Queue<number>();
        q.enqueue(1);
        q.enqueueFront(0);
        q.clear();

        expect(q.isEmpty()).toBe(true);
        expect(q.getCount()).toBe(0);
        expect(q.getValues()).toEqual([]);
    });
});
