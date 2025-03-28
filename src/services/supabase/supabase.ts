import { AppState } from 'react-native'
import 'react-native-url-polyfill/auto'
import { createClient, SupportedStorage, Session } from '@supabase/supabase-js'
import storage, {supabaseStorage} from '../../data/rnmmkv/storage';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;

const mmkvStorageConfig = {
    setItem: async (key: string, data: string | number | boolean | Uint8Array) => {
        // console.log("settingsITEM: ", key); 
        // supabaseStorage.delete(key);
        supabaseStorage.set(key, `${data}`)
    },
    getItem: async (key: string) : Promise<string | null> => {
        // console.log(`gettingITEM: key: ${key} \n\n Value: ${supabaseStorage.getString(key)}`); 
        return supabaseStorage.getString(key) ?? null
    },
    removeItem: async (key: string) => {
        // console.log("removingITEM: ", key); 
        supabaseStorage.delete(key)
    },
} satisfies SupportedStorage;

export function forceSignOut() {
    supabaseStorage.clearAll();
    
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
        // storage: AsyncStorage,
        storage: mmkvStorageConfig,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
    },
    realtime: {
        params: {
            eventsPerSecond: 10
        }
    }
})

async function restoreOfflineSession() {
    const sessionData = await mmkvStorageConfig.getItem(`sb-your-project-ref-auth-token`)
    if (sessionData) {
        // console.log("SEDATA: ", sessionData)
        const session: Session = JSON.parse(sessionData)
        const response = await supabase.auth.setSession(session)
        // console.log("Response: ", response)
    }
}

export async function getOfflineSession() {
    // console.log("GETTING OFFLINE SESSION: ", supabaseStorage.getString);
    // console.log("GETTING OFFLINE SESSION: ", supabaseStorage.getString("sb-your-project-ref-auth-token"));
    const sessionData = await mmkvStorageConfig.getItem("sb-your-project-ref-auth-token");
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
AppState.addEventListener('change', async (state) => {
    if (state === 'active') {
        // await restoreOfflineSession()
        await supabase.auth.startAutoRefresh();
    }
    // Not needed for my app due to background play
    //  else {
    //     await supabase.auth.stopAutoRefresh();
    // }
})