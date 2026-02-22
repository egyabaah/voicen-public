import { DEFAULT_SPEED, DEFAULT_WPM, INITIAL_SPEED_STORAGE_KEY } from "@/src/components/others/constants";
import normalizeTtsRate from "@/src/components/utils/normalizeTtsRate";
import storage from "@/src/data/rnmmkv/storage";

/**
 * @param wordCount total words to comput durationfor
 * Computes an estimated reading duration (in seconds) from a word count.
 * Uses persisted playback speed and normalized TTS rate to scale the estimate.
 * @returns duration of reading words in seconds
 */
export function computeReadingDuration(wordCount: number): number {
    if (wordCount <= 0) return 0; // Edge case: No words, no reading time needed

    const storedSpeed = storage.getNumber(INITIAL_SPEED_STORAGE_KEY) ?? DEFAULT_SPEED;
    const normalizedSpeed = normalizeTtsRate(storedSpeed) || 1;
    // const normalizedSpeed = storedSpeed;
    // console.log("STORED: ", normalizedSpeed);
    
    const readingTimeMinutes = wordCount / (normalizedSpeed * (DEFAULT_WPM * 2));
    return (readingTimeMinutes * 60); // Convert to seconds
}

/**
 * Formats a duration in seconds into `MM:SS` or `HH:MM:SS` display format.
 */
export function formatTimestamp(seconds: number): string {
    // "worklet";
    if (isNaN(seconds) || seconds < 0) return "00:00";

    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);

    if (hrs > 0) {
        return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    } else {
        return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    }
}

