export enum MimeTypes {
    // Document Types
    PDF = 'application/pdf',
    DOC = 'application/msword',
    DOCX = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    XLS = 'application/vnd.ms-excel',
    XLSX = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    PPT = 'application/vnd.ms-powerpoint',
    PPTX = 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    EPUB = 'application/epub+zip',
    KINDLE = 'application/vnd.amazon.ebook',

    // Image Types
    PNG = 'image/png',
    JPEG = 'image/jpeg',

    // Audio/Video Types
    MP3 = 'audio/mpeg',
    MP4 = 'video/mp4',

    // Text Types
    TXT = 'text/plain',
    HTML = 'text/html',
    CSV = 'text/csv',

    // Compressed File Types
    ZIP = 'application/zip',
    JSON = 'application/json',
}

// Mapping for UI-friendly labels
export const MimeTypeLabels: Record<MimeTypes | SupportedMimeTypes, string> = {
    [MimeTypes.PDF]: 'PDF',
    [MimeTypes.DOC]: 'DOC',
    [MimeTypes.DOCX]: 'DOCX',
    [MimeTypes.XLS]: 'XLS',
    [MimeTypes.XLSX]: 'XLSX',
    [MimeTypes.PPT]: 'PPT',
    [MimeTypes.PPTX]: 'PPTX',
    [MimeTypes.EPUB]: 'EPUB',
    [MimeTypes.KINDLE]: 'Kindle',

    [MimeTypes.PNG]: 'PNG',
    [MimeTypes.JPEG]: 'JPEG',

    [MimeTypes.MP3]: 'MP3',
    [MimeTypes.MP4]: 'MP4',

    [MimeTypes.TXT]: 'TXT',
    [MimeTypes.HTML]: 'HTML',
    [MimeTypes.CSV]: 'CSV',

    [MimeTypes.ZIP]: 'ZIP',
    [MimeTypes.JSON]: 'JSON',
};

export enum SupportedMimeTypes {
    PDF = 'application/pdf',
    // DOC = 'application/msword',
    // XLS = 'application/vnd.ms-excel',
    // PPT = 'application/vnd.ms-powerpoint',
    // EPUB = 'application/epub+zip',
    // KINDLE = 'application/vnd.amazon.ebook',
    // PNG = 'image/png',
    // JPEG = 'image/jpeg',
    // MP3 = 'audio/mpeg',
    // MP4 = 'video/mp4',
    TXT = 'text/plain',
    // HTML = 'text/html',
    // ZIP = 'application/zip',
    // JSON = 'application/json',
    // CSV = 'text/csv',
}

export enum DocumentSourceType {
    SCAN= 'SCAN',      // Directly added PDF
    WEB = 'WEB',           // Converted from web page
    UNKNOWN = 'unknown'    // Default/unknown source
}

// // Example usage
// const fileMimeType: MimeTypes = MimeTypes.DOCX;
// const uiLabel = MimeTypeLabels[fileMimeType]; // Returns "Word Document (DOCX)"

// console.log(uiLabel); // Outputs: Word Document (DOCX)
