import { DEFAULT_SPEED, DEFAULT_WPM, INITIAL_SPEED_STORAGE_KEY } from "@/src/components/others/constants";
import normalizeTtsRate from "@/src/components/utils/normalizeTtsRate";
import storage from "@/src/data/rnmmkv/storage";

export function computeReadingDuration(wordCount: number): number {
    if (wordCount <= 0) return 0; // Edge case: No words, no reading time needed

    const storedSpeed = storage.getNumber(INITIAL_SPEED_STORAGE_KEY) ?? DEFAULT_SPEED;
    const normalizedSpeed = normalizeTtsRate(storedSpeed) || 1;
    
    const readingTimeMinutes = wordCount / (normalizedSpeed * DEFAULT_WPM);
    return readingTimeMinutes * 60; // Convert to seconds
}
