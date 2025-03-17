export function generateRange(start: number, end: number): number[] {
    return Array.from({ length: end - start }, (_, i) => start + i);
}