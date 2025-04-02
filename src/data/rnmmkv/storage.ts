import { MMKV } from "react-native-mmkv";

export const supabaseStorage = new MMKV({ 
    id: 'sbstorage',
    // encryptionKey: 'REDACTED_MMKV_KEY' 
})

/** Secured storage for app sensitive code */
export const secStorage = new MMKV({ 
    id: 'secstorage',
    // encryptionKey: 'REDACTED_MMKV_KEY' 
})

const storage = new MMKV({ 
    id: 'general',
    // encryptionKey: 'REDACTED_MMKV_KEY' 
})

export default storage;