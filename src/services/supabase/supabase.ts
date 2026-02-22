import { AppState } from 'react-native'
import 'react-native-url-polyfill/auto'
import { createClient, SupportedStorage, Session } from '@supabase/supabase-js'
import {supabaseStorage} from '../../data/rnmmkv/storage';
import { SUPABASE_AUTH_TOKEN_STORAGE_KEY } from '@/src/components/others/constants';
import { database } from '@/src/data/wmdb/database';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;

export const supabaseMMKVStorageConfig = {
    // Persists Supabase auth payload into MMKV-backed storage.
    setItem: async (key: string, data: string) => {
        // console.log("settingsITEM: ", key, JSON.stringify(data)); 
        // supabaseStorage.delete(key);
        // supabaseStorage.set(key, JSON.stringify(data))
        supabaseStorage.set(key, data)
        // console.log("JUST: ", supabaseStorage.getString(key))
        // setting a value
        // await database.localStorage.set<string>(key, data);
        return new Promise((resolve, reject)=>{
            resolve()
        })
    },

    // Retrieves Supabase auth payload from MMKV-backed storage.
    getItem: async (key: string) : Promise<string | null> => {
        // console.log(`gettingITEM: key: ${key} ${supabaseStorage.contains(key)}\n\n Value: ${supabaseStorage.getString(key)}`); 
        // return supabaseStorage.getString(key) ?? null
        let result;
        result = supabaseStorage.getString(key);
        // if (!result) {
        //     const locStore = await database.localStorage.get<string>(key);
        //     if (locStore){
        //         supabaseStorage.set(key, locStore);
        //         result = locStore;
        //     }
        // }
        // result = result || await database.localStorage.get<string>(key);
        // result !== void ? result : null;
        // return result  ? result : null;
        return new Promise((resolve, reject)=>{
            resolve(result ?? null)
        })
    },

    // Clears Supabase auth payload from MMKV-backed storage.
    removeItem: async (key: string) => {
        // console.log("removingITEM: ", key); 
        // console.log("removingITEM: ", supabaseStorage.getAllKeys()); 
        // supabaseStorage.delete(key)
        supabaseStorage.set(key, "");
        // await database.localStorage.remove(key);
        return new Promise((resolve, reject)=>{
            resolve()
        })

    },
} satisfies SupportedStorage;

/**
 * Removes persisted auth token from local storage to force sign-out state.
 */
export async function forceSignOut() {
    await supabaseMMKVStorageConfig.removeItem(SUPABASE_AUTH_TOKEN_STORAGE_KEY)
    
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
        // storage: AsyncStorage,
        storage: supabaseMMKVStorageConfig,
        autoRefreshToken: true,
        persistSession: true,
        // detectSessionInUrl: false,
    },
    realtime: {
        params: {
            eventsPerSecond: 10
        }
    }
})


// async function restoreOfflineSession() {
//     const sessionData = await mmkvStorageConfig.getItem(`sb-your-project-ref-auth-token`)
//     if (sessionData) {
//         // console.log("SEDATA: ", sessionData)
//         const session: Session = JSON.parse(sessionData)
//         const response = await supabase.auth.setSession(session)
//         // console.log("Response: ", response)
//     }
// }

/**
 * Reads and parses the last persisted Supabase session from local storage.
 */
export async function getOfflineSession() {
    // console.log("GETTING OFFLINE SESSION: ", supabaseStorage.getString);
    // console.log("GETTING OFFLINE SESSION: ", supabaseStorage.getString("sb-your-project-ref-auth-token"));
    const sessionData = await supabaseMMKVStorageConfig.getItem(SUPABASE_AUTH_TOKEN_STORAGE_KEY);
    // console.log("SESSION DATA: ", sessionData);
    if (sessionData) {
        const session: Session = JSON.parse(sessionData);
        

        return session;
    }
    return null;
}

// Tells Supabase Auth to continuously refresh the session automatically
// if the app is in the foreground. When this is added, you will continue
// to receive `onAuthStateChange` events with the `TOKEN_REFRESHED` or
// `SIGNED_OUT` event if the user's session is terminated. This should
// only be registered once.
// Starts automatic token refresh when app returns to foreground.
AppState.addEventListener('change', async (state) => {
    if (state === 'active') {
        // await restoreOfflineSession()
        await supabase.auth.startAutoRefresh();
    }
    // Not needed for my app due to background play
    else {
        // await supabase.auth.stopAutoRefresh();
    }
})