import { appSchema, tableSchema } from "@nozbe/watermelondb";
import { TableNames } from "../enums/TableNames";

export const AppSchema = appSchema({
    version: 3,
    tables: [
        tableSchema({
            name: TableNames.BOOKS,
            columns: [
                { name: "title", type: "string" },
                // Must not be uploaded
                { name: "local_path", type: "string", isOptional: true},
                { name: "remote_url", type: "string", isOptional: true },
                { name: "file_type", type: "string" },
                // Must be local for now
                { name: "thumbnail_path", type: "string", isOptional: true },
                // For books which have been converted to mp3
                { name: "audio_url", type: "string", isOptional: true },
                { name: "created_at", type: "number" },
                // { name: "updated_at", type: "number", isOptional: true },
                // { name: "deleted_at", type: "number", isOptional: true },
                { name: "last_read_at", type: "number" },
                { name: "last_read_page", type: "number", isOptional: true },
                { name: "last_read_sentence", type: "number", isOptional: true },
                { name: "word_count", type: "number", isOptional: true },
                { name: "last_parsed_page", type: "number", isOptional: true },
                { name: "read_progress", type: "number", isOptional: true },
                { name: "file_size", type: "number", isOptional: true },
                // Must not be uploaded
                { name: "is_deleted", type: "boolean", isOptional: true },
                { name: "is_completed_reading", type: "boolean", isOptional: true },
                // Must not be uploaded
                { name: "is_downloaded", type: "boolean", isOptional: true },
                // New
                { name: "language", type: "string", isOptional: true },
                { name: "total_pages", type: "number", isOptional: true },
                { name: "last_read_word", type: "number", isOptional: true },
                { name: "source_type", type: "string", isOptional: true }
            ]
        }),
        tableSchema({
            name: TableNames.NOTES,
            columns: [
                { name: "title", type: "string" },
                { name: "book_title", type: "string" },
                { name: "page", type: "number" },
                { name: "sentence_index", type: "number" },
                { name: "initial_text", type: "string" },
                { name: "current_text", type: "string", isOptional: true},
                { name: "created_at", type: "number" },
                { name: "updated_at", type: "number"},
                { name: "is_orphaned", type: "boolean", isOptional: true },
                // New
                { name: "color", type: "string", isIndexed: true, isOptional: true },
                // { name: "deleted_at", type: "number", isOptional: true },
                // { name: "deleted_at", type: "number", isOptional: true },
                { name: "book_id", type: "string", isIndexed: true, isOptional: true },
            ]
        }),
        tableSchema({
            name: TableNames.LIBRARY,
            columns: [
                { name: "title", type: "string" },
                { name: "description", type: "string", isOptional: true },
                { name: "created_at", type: "number" },
                // { name: "updated_at", type: "number", isOptional: true},
                // { name: "deleted_at", type: "number", isOptional: true }
            ]
        }),
        tableSchema({
            // Intersection table
            name: TableNames.LIBRARY_BOOKS,
            columns: [
                {name: "library_id",  type: "string", isIndexed: true},
                {name: "book_id",  type: "string", isIndexed: true},
                // { name: "updated_at", type: "number", isOptional: true },
                // { name: "deleted_at", type: "number", isOptional: true },
                { name: "created_at", type: "number" }
            ]
        }),
        tableSchema({
            name: TableNames.PRONOUNCIATION_DICTIONARY,
            columns: [
                { name: "word", type: "string" },           // The word itself
                { name: "phonetic", type: "string" }       // Phonetic representation of the word
            ]
        }),
        tableSchema({
            name: TableNames.VOICE_PREFERENCE,
            columns: [
                { name: "language_code", type: "string" },
                { name: "voice_id", type: "string", isOptional: true },
                { name: "locale", type: "string", isOptional: true },
            ]
        }),
        tableSchema({
            name: TableNames.READING_SESSIONS,
            columns: [
                { name: "date", type: "string", isIndexed: true },
                { name: "book_id", type: "string", isIndexed: true },
                { name: "duration_seconds", type: "number" },
                { name: "sentences_read", type: "number" },
                { name: "completed_goal", type: "boolean" },
                { name: "created_at", type: "number" },
            ]
        }),
    ]
})