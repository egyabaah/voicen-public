import { Platform } from 'react-native'
import { Database } from '@nozbe/watermelondb'
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite'
import { AppSchema } from './model/schema'
import schemaMigrations from './model/migration'
import Book from './model/Book'
import Note from './model/Note'
import Library from './model/Library'
import LibraryBook from './model/BookLibrary'
import Phonetic from './model/Phonetic'

// import schema from './model/schema'
// import migrations from './model/migrations'

const sqlAdapter = new SQLiteAdapter({
    schema: AppSchema,
    migrations: schemaMigrations,
    // jsi: true,
    dbName: "testdb",
    onSetUpError: error => {},
    
})

export const database = new Database({
    adapter: sqlAdapter,
    modelClasses: [
        Book,
        Note,
        Library,
        LibraryBook,
        Phonetic
    ]
})