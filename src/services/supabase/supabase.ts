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
        supabaseStorage.set(key, data)
        return new Promise((resolve)=>{
            resolve()
        })
    },

    // Retrieves Supabase auth payload from MMKV-backed storage.
    getItem: async (key: string) : Promise<string | null> => {
        const result = supabaseStorage.getString(key);
        return new Promise((resolve)=>{
            resolve(result ?? null)
        })
    },

    // Clears Supabase auth payload from MMKV-backed storage.
    removeItem: async (key: string) => {
        supabaseStorage.set(key, "");
        return new Promise((resolve)=>{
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
        storage: supabaseMMKVStorageConfig,
        autoRefreshToken: true,
        persistSession: true,
    },
    realtime: {
        params: {
            eventsPerSecond: 10
        }
    }
})

/**
 * Reads and parses the last persisted Supabase session from local storage.
 */
export async function getOfflineSession() {
    const sessionData = await supabaseMMKVStorageConfig.getItem(SUPABASE_AUTH_TOKEN_STORAGE_KEY);
    if (sessionData) {
        const session: Session = JSON.parse(sessionData);
        return session;
    }
    return null;
}

// Starts automatic token refresh when app returns to foreground.
AppState.addEventListener('change', async (state) => {
    if (state === 'active') {
        await supabase.auth.startAutoRefresh();
    }
})