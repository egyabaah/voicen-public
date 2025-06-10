import storage from "@/src/data/rnmmkv/storage";
import { IS_STORAGE_INITIALIZED_STORAGE_KEY, HAS_PDF_TEXT_STORAGE_KEY } from "../others/constants";
import { decryptString } from "./encryption/decryptString";
import initializeStorage from "./initalializeStorage";

export async function initializeAndDecryptPdf() {
    try {
        // console.log("Startinnggg")
        if (!storage.getBoolean(IS_STORAGE_INITIALIZED_STORAGE_KEY) || !storage.getBoolean(HAS_PDF_TEXT_STORAGE_KEY)) {
            await initializeStorage();
            if (!storage.getBoolean(HAS_PDF_TEXT_STORAGE_KEY)) {
            const PDF_STRING = await import("@/src/components/pdf/viewer/pdf_source/pdf/prod");
            // console.log("string: ", PDF_STRING.default)
            await decryptString(PDF_STRING.default);
            }
        }
    } catch (error) {
        console.error(error);
    }
}