import { MMKV } from "react-native-mmkv";

const storage = new MMKV({ 
    id: 'supabase-storage',
    encryptionKey: 'REDACTED_MMKV_KEY' 
})

export default storage;