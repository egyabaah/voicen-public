import storage, { secStorage } from "@/src/data/rnmmkv/storage";
import Aes from 'react-native-aes-crypto';
import { HAS_PDF_TEXT_STORAGE_KEY, PDF_KEY_STORAGE_KEY, PDF_TEXT_STORAGE_KEY, PDF_VIEWER_VERSION_STORAGE_KEY } from "../../others/constants";

const decryptData = async (cipher: string, iv: string, key: string) => await Aes.decrypt(cipher, key, iv, 'aes-256-cbc')
        
export async function decryptString(cipher: string) {
    // const results = decodeB64(b64Key);
    try {
        const results = secStorage.getString(PDF_KEY_STORAGE_KEY);
        if (!results || !cipher) throw new Error("Something went wrong. Please try again");
        const decryptedData = await decryptData(cipher, results.substring(64), results.substring(0, 64));
        // console.log(decryptedData);
        storage.remove(HAS_PDF_TEXT_STORAGE_KEY)
        // secStorage.remove(PDF_TEXT_STORAGE_KEY);
        secStorage.remove(PDF_TEXT_STORAGE_KEY);
        secStorage.remove(PDF_VIEWER_VERSION_STORAGE_KEY);
        secStorage.set(PDF_TEXT_STORAGE_KEY, decryptedData);
        storage.set(HAS_PDF_TEXT_STORAGE_KEY, true)
    } catch (error: any) {
        throw new Error(`DSER01: ${error.message}`)
    }

}