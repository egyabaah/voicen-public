import { createMMKV } from "react-native-mmkv";

export const supabaseStorage = createMMKV({ 
    id: 'sbstorage',
    encryptionKey: 'REDACTED_MMKV_KEY' 
})

/** Secured storage for app sensitive code */
export const secStorage = createMMKV({ 
    id: 'secstorage',
    encryptionKey: 'REDACTED_MMKV_KEY' 
})

const storage = createMMKV({ 
    id: 'general',
    // encryptionKey: 'REDACTED_MMKV_KEY' 
})

export default storage;