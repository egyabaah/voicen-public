import { BookFields, LibraryFields } from "../enums/ModelFields";
import { BookColumns, LibraryBooksColumns, LibraryColumns, NoteColumns, PronunciationDictionaryColumns, VoicePreferenceColumns } from "../enums/TableColumns";
import { TableNames } from "../enums/TableNames";
import Book from "../models/Book";
import Library from "../models/Library";
import LibraryBook from "../models/LibraryBook";
import Note from "../models/Note";
import Phonetic from "../models/Phonetic";
import VoicePreference from "../models/VoicePreference";


export type TTableConfig = {
    [TableNames.BOOKS]: {
        columnNames: BookColumns[]; // Column names for User table
        value: Book[]; // Array of User model instances
        model: Book;
    };
    [TableNames.LIBRARY]: {
        columnNames: LibraryColumns[]; // Column names for User table
        value: Library[]; // Array of User model instances
        model: Library;
    },
    [TableNames.LIBRARY_BOOKS]: {
        columnNames: LibraryBooksColumns[]; // Column names for User table
        value: LibraryBook[]; // Array of User model instances  
        model: LibraryBook;
    },
    [TableNames.NOTES]: {
        columnNames: NoteColumns[]; // Column names for User table
        value: Note[]; // Array of User model instances
        model: Note;
    },
    [TableNames.PRONOUNCIATION_DICTIONARY]: {
        columnNames: PronunciationDictionaryColumns[]; // Column names for User table 
        value: Phonetic[];
        model: Phonetic;
    },
    [TableNames.VOICE_PREFERENCE]: {
        columnNames: VoicePreferenceColumns[]; // Column names for User table 
        value: VoicePreference[];
        model: VoicePreference;
    }
};