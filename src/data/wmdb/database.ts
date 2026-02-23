import { Platform } from 'react-native'
import { Database } from '@nozbe/watermelondb'
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite'
import * as RNFS from '@dr.pogodin/react-native-fs';
import { AppSchema } from './models/schema'
import schemaMigrations from './models/migration'
import Book from './models/Book'
import Note from './models/Note'
import Library from './models/Library'
import LibraryBook from './models/LibraryBook'
import Phonetic from './models/Phonetic'
import VoicePreference from './models/VoicePreference'
import ReadingSession from './models/ReadingSession'
import { reloadAppAsync } from 'expo';
import { secStorage } from '../rnmmkv/storage';
import { DATABASE_NAME, DATABASE_NAME_STORAGE_KEY } from '@/src/components/others/constants';


export const renameExistingDatabase = async () => {
    try {
        if (secStorage.getString(DATABASE_NAME_STORAGE_KEY) != DATABASE_NAME) {
            const oldDbName = "testdb"
            const newDbName = "voicen_ai"
            const extension = Platform.OS === 'ios' ? '.db' : '.db';
    
            let dbDirPath = RNFS.DocumentDirectoryPath;
    
            if (Platform.OS === 'android') {
                const appDataPath = RNFS.DocumentDirectoryPath.split("/files")[0] // Usually /data/data/<package>
                dbDirPath = appDataPath
            }
    
            const filesToRename = [
                { old: `${oldDbName}${extension}`, new: `${newDbName}${extension}`, isMain: true },
                { old: `${oldDbName}${extension}-wal`, new: `${newDbName}${extension}-wal` },
                { old: `${oldDbName}${extension}-shm`, new: `${newDbName}${extension}-shm` },
            ]
    
            let wasRenamed = false
    
            for (const file of filesToRename) {
                const oldPath = `${dbDirPath}/${file.old}`
                const newPath = `${dbDirPath}/${file.new}`
    
                const exists = await RNFS.exists(oldPath)
                if (exists) {
                    // Check if destination exists and remove it to avoid duplicate error
                    const destExists = await RNFS.exists(newPath);
                    if (destExists) {
                        await RNFS.unlink(newPath);
                    }
                    await RNFS.moveFile(oldPath, newPath)
                    console.log(`Renamed: ${file.old} ➜ ${file.new}`)
                    if (file.isMain) {
                        wasRenamed = true
                    }
                } else {
                    console.log(`Not found (skipped): ${file.old}`)
                }
            }
            secStorage.set(DATABASE_NAME_STORAGE_KEY, DATABASE_NAME);
            if (wasRenamed) {
                await reloadAppAsync();
            }
        }
    } catch (error) {
        console.warn("Could not rename database files:", error)
    }
}


// Rename existing database before creating new adapter
// renameExistingDatabase().

const sqlAdapter = new SQLiteAdapter({
    schema: AppSchema,
    migrations: schemaMigrations,
    jsi: true,
    dbName: "voicen_ai",
    onSetUpError: error => { },

})

export const database = new Database({
    adapter: sqlAdapter,
    modelClasses: [
        Book,
        Note,
        Library,
        LibraryBook,
        Phonetic,
        VoicePreference,
        ReadingSession,
    ]
})