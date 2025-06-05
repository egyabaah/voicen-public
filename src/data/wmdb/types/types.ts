import { Relation } from "@nozbe/watermelondb"
import { BookFields, LibraryBooksFields, LibraryFields, NoteFields, PhoneticFields, VoicePreferenceFields } from "../enums/ModelFields";
import Book from "../models/Book";

export type BookFieldTypes = {
    [BookFields.TITLE]: string;
    [BookFields.LOCAL_PATH]?: string | null;
    [BookFields.REMOTE_URL]?: string | null;
    [BookFields.FILE_TYPE]: string;
    [BookFields.SOURCE_TYPE]: string | null;
    [BookFields.THUMBNAIL_PATH]?: string | null;
    [BookFields.AUDIO_URL]?: string | null;
    [BookFields.LAST_READ_AT]: Date;
    [BookFields.LAST_READ_PAGE]?: number | null;
    [BookFields.LAST_READ_SENTENCE]?: number | null;
    [BookFields.WORD_COUNT]?: number | null;
    [BookFields.LAST_PARSED_PAGE]?: number | null;
    [BookFields.READ_PROGRESS]?: number | null;
    [BookFields.FILE_SIZE]?: number | null;
    [BookFields.IS_DELETED]?: boolean | null;
    [BookFields.IS_COMPLETED_READING]?: boolean | null;
    [BookFields.IS_DOWNLOADED]?: boolean | null;
    [BookFields.CREATED_AT]: Date;
    [BookFields.LANGUAGE]?: string | null;
    [BookFields.TOTAL_PAGES]?: number | null;
    [BookFields.LAST_READ_WORD]?: number | null;
};

// Library field types
export type LibraryFieldTypes = {
    [LibraryFields.TITLE]: string;
    [LibraryFields.DESCRIPTION]: string;
    [LibraryFields.CREATED_AT]: Date;
};

// LibraryBook field types
export type LibraryBooksFieldTypes = {
    [LibraryBooksFields.CREATED_AT]: Date;
    [LibraryBooksFields.BOOK_ID]: string;
    [LibraryBooksFields.LIBRARY_ID]: string;
};

// Note field types
export type NoteFieldTypes = {
    [NoteFields.TITLE]: string;
    [NoteFields.BOOK_TITLE]: string;
    [NoteFields.BOOK]: Book;
    [NoteFields.PAGE]: number;
    [NoteFields.SENTENCE_INDEX]: number;
    [NoteFields.INITIAL_TEXT]: string;
    [NoteFields.CURRENT_TEXT]?: string | null;
    [NoteFields.CREATED_AT]: Date;
    [NoteFields.UPDATED_AT]?: Date | null;
    [NoteFields.IS_ORPHANED]?: boolean | null;
    [NoteFields.COLOR]?: string | null;
};

// Phonetic field types
export type PhoneticFieldTypes = {
    [PhoneticFields.WORD]: string;
    [PhoneticFields.PHONETIC]: string;
};

export type VoicePreferenceFieldTypes = {
    [VoicePreferenceFields.LANGUAGE]: string;
    [VoicePreferenceFields.VOICE]?: string;
    [VoicePreferenceFields.LOCALE]?: string;
};