export function sanitizeForFilename(title: string, maxLength: number = 50): string {
    if (!title) return 'untitled';

    // Keep only alphanumeric characters and spaces
    let sanitized = title.replace(/[^a-zA-Z0-9\s]/g, '')
        // Replace multiple spaces with a single space
        .replace(/\s+/g, ' ')
        // Trim whitespace
        .trim();
  
    // If after sanitization the string is empty, return 'untitled'
    if (!sanitized) return 'untitled';
  
    // Truncate if too long
    if (sanitized.length > maxLength) {
        // Try to truncate at a word boundary
        const truncated = sanitized.slice(0, maxLength);
        const lastSpace = truncated.lastIndexOf(' ');
        sanitized = lastSpace > 0 ? truncated.slice(0, lastSpace) : truncated;
    }
  
    return sanitized;
}