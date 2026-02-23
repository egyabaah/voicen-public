// Enums for each table
export enum BookColumns {
    TITLE = "title",
    LOCAL_PATH = "local_path",
    REMOTE_URL = "remote_url",
    FILE_TYPE = "file_type",
    THUMBNAIL_PATH = "thumbnail_path",
    AUDIO_URL = "audio_url",
    LAST_READ_AT = "last_read_at",
    LAST_READ_PAGE = "last_read_page",
    LAST_READ_SENTENCE = "last_read_sentence",
    WORD_COUNT = "word_count",
    LAST_PARSED_PAGE = "last_parsed_page",
    READ_PROGRESS = "read_progress",
    FILE_SIZE = "file_size",
    IS_DELETED = "is_deleted",
    IS_COMPLETED_READING = "is_completed_reading",
    IS_DOWNLOADED = "is_downloaded",
    CREATED_AT = "created_at",
    TOTAL_PAGES = "total_pages",
    LANGUAGE = "language",
    LAST_READ_WORD = "last_read_word",
    SOURCE_TYPE = "source_type"
}

export enum NoteColumns {
    TITLE = "title",
    BOOK_TITLE = "book_title",
    PAGE = "page",
    SENTENCE_INDEX = "sentence_index",
    INITIAL_TEXT = "initial_text",
    CURRENT_TEXT = "current_text",
    CREATED_AT = "created_at",
    UPDATED_AT = "updated_at",
    BOOK_ID = "book_id",
    IS_ORPHANED = "is_orphaned",
    COLOR = "color"
}

export enum LibraryColumns {
    TITLE = "title",
    DESCRIPTION = "description",
    CREATED_AT = "created_at"
}

export enum LibraryBooksColumns {
    LIBRARY_ID = "library_id",
    BOOK_ID = "book_id",
    CREATED_AT = "created_at"
}

export enum PronunciationDictionaryColumns {
    WORD = "word",
    PHONETIC = "phonetic"
}

export enum VoicePreferenceColumns {
    LANGUAGE_CODE = "language_code",
    VOICE_ID = "voice_id", 
    LOCALE = "locale", 
}

export enum ReadingSessionColumns {
    DATE = "date",
    BOOK_ID = "book_id",
    DURATION_SECONDS = "duration_seconds",
    SENTENCES_READ = "sentences_read",
    COMPLETED_GOAL = "completed_goal",
    CREATED_AT = "created_at",

}
