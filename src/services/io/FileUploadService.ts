import { MimeTypes } from "@/src/types/mimeTypes";
import { supabase } from "../supabase/supabase";
import supabaseApi from "../api/axios";
import { SUPABASE_STORAGE_URL, DOCUMENTS_BUCKET } from "@/src/components/others/constants";

/**
 * Checks whether a target file path already exists in the Supabase documents bucket.
 */
async function checkFileExists(path: string): Promise<boolean> {
    try {
        const { data, error } = await supabase
            .storage
            .from(DOCUMENTS_BUCKET)
            .exists(path)
            // .list(`${userId}`, {
            //     search: filePath
            // });

        if (typeof data === 'boolean') {
            return data;
        }
        if (error) {
            console.error('Error checking file existence:', error);
            return false;
        }

        return data;
    } catch (error) {
        console.error('Error checking file existence:', error);
        return false;
    }
}

/**
 * Uploads a local file to Supabase storage unless a file with the same path already exists.
 */
export default async function uploadFileToSupabase(localPath: string, fileName: string,  mimeType: MimeTypes, userId: string, onProgress?: (progress: number) => void) {

    try {
        const uri ="file://" + localPath;
        const arraybuffer = await fetch(uri).then((res) => res.arrayBuffer())

        let finalFileName = `${fileName}.${uri.split(".").pop()}`

        const filePath = `${userId}/${finalFileName}`;
        const contentType = mimeType;

        const isFileExistsOnSupabse = await checkFileExists(filePath);
        // Check if file already exists on supabase
        if (!isFileExistsOnSupabse) {
            const uploadUrl = `/${SUPABASE_STORAGE_URL}/${DOCUMENTS_BUCKET}/${filePath}`
            const { data } = await supabaseApi.post(
                uploadUrl, 
                arraybuffer,
                {
                    headers: {
                        'Content-Type': contentType,  // Use the mimeType passed to the function
                        'x-upsert': 'false'  // Prevent overwriting if file exists
                    },
                    onUploadProgress(progressEvent: any) {
                        if (onProgress && progressEvent.progress) {
                            onProgress(progressEvent.progress); // Call this during download
                        }
                    },
                }
            )
    
            return data;
        }
        return {fullPath: filePath, path: finalFileName, id: "00000000001"};
    } catch (err) {
        console.error('File upload failed:', err);
        throw err;
    }
}
