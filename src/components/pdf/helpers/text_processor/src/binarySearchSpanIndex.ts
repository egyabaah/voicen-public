import { TSpanDetails } from "./types";

/**
 * Searches for index of a span in ranges, in which target(index of text) can be 
 * found using binary search algorithm.
 * @param ranges - Array of SpanDetails to be searched
 * @param target - Beginning/Ending Index of text whose spans is being searched for
 * @param startKeyIndex - Initial Lower bound for binary search
 * @param isStart - Determines if target is the beginning or end index of text
 * @param endKeyIndex - Initial Upper bound for binary search
 * @returns - Index of span or -1 if text span is not found
 */
export function binarySearchSpanIndex(ranges: TSpanDetails[], target: number, startKeyIndex: number, isStart: boolean = true, endKeyIndex: number | null = null): number {
    let low = startKeyIndex;
    let high = endKeyIndex !== null ? endKeyIndex : ranges.length - 1;
    let endOffset = isStart ? 1 : 0;
  
    while (low <= high) {
      const mid: number = Math.floor((low + high) / 2);
      const range = ranges[mid];
  
      if (target >= range.firstCharIndex && target <= range.lastCharIndex - endOffset) {
        return mid;
      } else if (target < range.firstCharIndex) {
        high = mid - 1;
      } else {
        low = mid + 1;
      }
    }
  
    return -1; // Return -1 if the target is not found
  }