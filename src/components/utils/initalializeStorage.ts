import storage, { secStorage } from "@/src/data/rnmmkv/storage";
import { IS_STORAGE_INITIALIZED_STORAGE_KEY, PDF_KEY_STORAGE_KEY } from "../others/constants";
import decodeB64 from "./encryption/decodeB64";

async function _initializeStorage() {
    try{
        if (!storage.getBoolean(IS_STORAGE_INITIALIZED_STORAGE_KEY)){
            const key = await import("../pdf/viewer/pdf_source/pdf/prod/key");
            // console.log("KEY: ", key.default)
            const decodedKey = decodeB64(key.default);
            secStorage.set(PDF_KEY_STORAGE_KEY, decodedKey);
            storage.set(IS_STORAGE_INITIALIZED_STORAGE_KEY, true);
        }
    } catch (error) {

    }
}

export default async function initializeStorage(){
    await _initializeStorage();
}