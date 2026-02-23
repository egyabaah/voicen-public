// Enums for model field names
export enum BookFields {
    TITLE = "title",
    LOCAL_PATH = "localPath",
    REMOTE_URL = "remoteUrl",
    FILE_TYPE = "fileType",
    THUMBNAIL_PATH = "thumbnailPath",
    AUDIO_URL = "audioUrl",
    LAST_READ_AT = "lastReadAt",
    LAST_READ_PAGE = "lastReadPage",
    LAST_READ_SENTENCE = "lastReadSentence",
    WORD_COUNT = "wordCount",
    LAST_PARSED_PAGE = "lastParsedPage",
    READ_PROGRESS = "readProgress",
    FILE_SIZE = "fileSize",
    IS_DOWNLOADED = "isDownloaded",
    IS_DELETED = "isDeleted",
    IS_COMPLETED_READING = "isCompletedReading",
    CREATED_AT = "createdAt",
    ID = "id",
    LANGUAGE = "language",
    TOTAL_PAGES = "totalPages",
    LAST_READ_WORD = "lastReadWord",
    SOURCE_TYPE = "sourceType"
}

export enum NoteFields {
    TITLE = "title",
    BOOK_TITLE = "bookTitle",
    PAGE = "page",
    SENTENCE_INDEX = "sentenceIndex",
    INITIAL_TEXT = "initialText",
    CURRENT_TEXT = "currentText",
    CREATED_AT = "createdAt",
    UPDATED_AT = "updatedAt",
    BOOK = "book",
    IS_ORPHANED = "isOrphaned",
    COLOR = "color"
}

export enum LibraryFields {
    TITLE = "title",
    DESCRIPTION = "description",
    CREATED_AT = "createdAt"
}

export enum LibraryBooksFields {
    LIBRARY_ID = "libraryId",
    BOOK_ID = "bookId",
    CREATED_AT = "createdAt"
}

export enum PhoneticFields {
    WORD = "word",
    PHONETIC = "phonetic"
}

export enum VoicePreferenceFields {
    LANGUAGE = "language",
    VOICE = "voice",
    LOCALE = "locale", 
}

export enum ReadingSessionFields {
    DATE = "date",
    BOOK_ID = "bookId",
    DURATION_SECONDS = "durationSeconds",
    SENTENCES_READ = "sentencesRead",
    COMPLETED_GOAL = "completedGoal",
    CREATED_AT = "createdAt",
}
