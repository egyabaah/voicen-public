/**
 * Queue Implementaton in typescript adapted from Closure library
 * @license
 * Copyright The Closure Library Authors.
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @fileoverview Datastructure: Queue.
 *
 * This file provides the implementation of a FIFO Queue structure.
 * API is similar to that of com.google.common.collect.IntQueue
 *
 * The implementation is a classic 2-stack queue.
 * There's a "front" stack and a "back" stack.
 * Items are pushed onto "back" and popped from "front".
 * When "front" is empty, we replace "front" with reverse(back).
 *
 * Example:
 * front                         back            op
 * []                            []              enqueue 1
 * []                            [1]             enqueue 2
 * []                            [1,2]           enqueue 3
 * []                            [1,2,3]         dequeue -> ...
 * [3,2,1]                       []              ... -> 1
 * [3,2]                         []              enqueue 4
 * [3,2]                         [4]             dequeue -> 2
 * [3]                           [4]
 *
 * Front and back are simple javascript arrays. We rely on
 * Array.push and Array.pop being O(1) amortized.
 *
 * Note: In V8, queues, up to a certain size, can be implemented
 * just fine using Array.push and Array.shift, but other JavaScript
 * engines do not have the optimization of Array.shift.
 */

class Queue<T> {
    /**
     * Front stack. Items are pop()'ed from here.
     * @private
     */
    private front_: T[] = [];

    /**
     * Back stack. Items are push()'ed here.
     * @private
     */
    private back_: T[] = [];

    /**
     * Flips the back stack onto the front stack if front is empty,
     * to prepare for peek() or dequeue().
     *
     * @private
     */
    private maybeFlip_(): void {
        if (this.front_.length === 0) {
            this.front_ = this.back_.reverse();
            this.back_ = [];
        }
    }

    /**
     * Puts the specified element on this queue.
     * @param element The element to be added to the queue.
     */
    enqueue(element: T): void {
        this.back_.push(element);
    }

    /**
     * Adds the specified element to the front of the queue.
     * @param element The element to be added to the front of the queue.
     */
    enqueueFront(element: T): void {
        this.front_.push(element);
    }

    /**
     * Retrieves and removes the head of this queue.
     * @return The element at the head of this queue. Returns undefined if the queue is empty.
     */
    dequeue(): T | undefined {
        this.maybeFlip_();
        return this.front_.pop();
    }

    /**
     * Retrieves but does not remove the head of this queue.
     * @return The element at the head of this queue. Returns undefined if the queue is empty.
     */
    peek(): T | undefined {
        this.maybeFlip_();
        return this.front_.at(-1);
    }

    /**
     * Returns the number of elements in this queue.
     * @return The number of elements in this queue.
     */
    getCount(): number {
        return this.front_.length + this.back_.length;
    }

    /**
     * Returns true if this queue contains no elements.
     * @return true if this queue contains no elements.
     */
    isEmpty(): boolean {
        return this.front_.length === 0 && this.back_.length === 0;
    }

    /**
     * Removes all elements from the queue.
     */
    clear(): void {
        this.front_ = [];
        this.back_ = [];
    }

    /**
     * Returns true if the given value is in the queue.
     * @param obj The value to look for.
     * @return Whether the object is in the queue.
     */
    contains(obj: T): boolean {
        return this.front_.includes(obj) || this.back_.includes(obj);
    }

    /**
     * Removes the first occurrence of a particular value from the queue.
     * @param obj Object to remove.
     * @return True if an element was removed.
     */
    remove(obj: T): boolean {
        const frontIndex = this.front_.lastIndexOf(obj);
        if (frontIndex !== -1) {
            this.front_.splice(frontIndex, 1);
            return true;
        }

        const backIndex = this.back_.indexOf(obj);
        if (backIndex !== -1) {
            this.back_.splice(backIndex, 1);
            return true;
        }

        return false;
    }

    /**
     * Returns all the values in the queue.
     * @return An array of the values in the queue.
     */
    getValues(): T[] {
        const res: T[] = [];
        // Add the front array in reverse, then the back array.
        for (let i = this.front_.length - 1; i >= 0; --i) {
            res.push(this.front_[i]);
        }
        return res.concat(this.back_);
    }
}

export default Queue;
