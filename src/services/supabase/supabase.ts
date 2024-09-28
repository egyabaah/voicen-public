import { AppState } from 'react-native'
import 'react-native-url-polyfill/auto'
import { createClient, SupportedStorage } from '@supabase/supabase-js'
import {supabaseStorage} from '../../data/rnmmkv/storage';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;

const mmkvStorageConfig = {
    setItem: (key: string, data: string | number | boolean | Uint8Array) => {
        // console.log("settingsITEM: ", key); 
        supabaseStorage.set(key, `${data}`)
    },
    getItem: (key: string) : string | null => {
        // console.log(`gettingITEM: key: ${key} \n\n Value: ${storage.getString(key)}`); 
        return supabaseStorage.getString(key) ?? null
    },
    removeItem: (key: string) => {
        // console.log("removingITEM: ", key); 
        supabaseStorage.delete(key)
    },
} satisfies SupportedStorage

export function forceSignOut() {
    supabaseStorage.clearAll();
    
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
        // storage: AsyncStorage,
        storage: mmkvStorageConfig,
        autoRefreshToken: true,
        persistSession: true,
        // detectSessionInUrl: false,
    },
})

// Tells Supabase Auth to continuously refresh the session automatically
// if the app is in the foreground. When this is added, you will continue
// to receive `onAuthStateChange` events with the `TOKEN_REFRESHED` or
// `SIGNED_OUT` event if the user's session is terminated. This should
// only be registered once.
AppState.addEventListener('change', (state) => {
    if (state === 'active') {
        let sessionData = mmkvStorageConfig.getItem(`sb-your-project-ref-auth-token`)
        console.log("MsssS: ", sessionData)
        // if (sessionData!=undefined){
        //     sessionData = JSON.parse(sessionData)
        //     console.log("SESS: ", sessionData["access_token"])
        //     supabase.auth.setSession({access_token: sessionData["access_token"], refresh_token: sessionData["refresh_token"]},)
        // }
        supabase.auth.startAutoRefresh()
    } else {
        supabase.auth.stopAutoRefresh()
    }
})