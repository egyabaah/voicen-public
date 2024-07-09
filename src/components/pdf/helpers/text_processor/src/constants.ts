// custom breaker
export const tempSentenceEnd = "\n"



// Symbols that TTS bypasses when text starts with them
export const ttsSymbols = /^[\^\.,:'"\s(){}\[\]:;\\/|’]/;

export const ascentCache = new Map<string, number>([
    // Fill with font ascent values
]);

export const pageWidth = 612; // Example value, replace with actual page width
export const pageHeight = 719; 