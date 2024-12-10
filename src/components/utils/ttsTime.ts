/**
 * Estimate TTS Reading Time
 * @param text - The input text to estimate reading time for
 * @param wpm - Words per minute of the TTS system (default: 150)
 * @returns Estimated reading time in minutes and seconds as a string
 */
function estimateTtsTime(text: string, wpm: number = 150): string {
    // Count the words in the text
    const wordCount = text.split(/\s+/).filter(word => word).length;

    // Calculate base time in seconds
    const baseTimeSeconds = (wordCount / wpm) * 60;

    // Estimate pause times for punctuation (optional, adjust as needed)
    const punctuationPauses = (text.match(/\./g)?.length || 0) * 1 +  // 1 second for periods
                              (text.match(/,/g)?.length || 0) * 0.5; // 0.5 seconds for commas
    const totalTimeSeconds = baseTimeSeconds + punctuationPauses;

    // Convert total seconds to minutes and seconds
    const minutes = Math.floor(totalTimeSeconds / 60);
    const seconds = Math.round(totalTimeSeconds % 60);

    return `${minutes} minutes and ${seconds} seconds`;
}