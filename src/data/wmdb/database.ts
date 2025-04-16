import { Platform } from 'react-native'
import { Database } from '@nozbe/watermelondb'
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite'
import { AppSchema } from './models/schema'
import schemaMigrations from './models/migration'
import Book from './models/Book'
import Note from './models/Note'
import Library from './models/Library'
import LibraryBook from './models/LibraryBook'
import Phonetic from './models/Phonetic'
import VoicePreference from './models/VoicePreference'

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
        Phonetic,
        VoicePreference
    ]
})