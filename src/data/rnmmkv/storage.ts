import { MMKV } from "react-native-mmkv";

// Encryption keys come from the environment so they are not stored in the repository.
// Production builds must keep the values used by earlier releases, or installed apps
// cannot open their existing encrypted storage.
const supabaseEncryptionKey = process.env.EXPO_PUBLIC_MMKV_SUPABASE_ENCRYPTION_KEY || undefined;
const secureEncryptionKey = process.env.EXPO_PUBLIC_MMKV_SECURE_ENCRYPTION_KEY || undefined;

if (__DEV__ && (!supabaseEncryptionKey || !secureEncryptionKey)) {
    console.warn("MMKV encryption keys are not set; encrypted storage will be created unencrypted.");
}

export const supabaseStorage = new MMKV({ 
    id: 'sbstorage',
    encryptionKey: supabaseEncryptionKey
})

/** Secured storage for app sensitive code */
export const secStorage = new MMKV({ 
    id: 'secstorage',
    encryptionKey: secureEncryptionKey
})

const storage = new MMKV({ 
    id: 'general',
})

export default storage;
