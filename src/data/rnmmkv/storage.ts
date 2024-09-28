import { MMKV } from "react-native-mmkv";

export const supabaseStorage = new MMKV({ 
    id: 'supabase-storage',
    encryptionKey: 'REDACTED_MMKV_KEY' 
})

const storage = new MMKV({ 
    id: 'general',
    // encryptionKey: 'REDACTED_MMKV_KEY' 
})

export default storage;