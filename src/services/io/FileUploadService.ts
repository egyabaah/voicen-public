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
        // console.log("DAAAAAAAAA...............:", data)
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
    // console.log("UPLOADING FILE TO SUPABASE.......")

    try {
        // const userId = user?.id;
        // if (!userId) {
        //     throw new Error('User ID not found');
        // }
        // delay(3000)
        const uri ="file://" + localPath;
        // console.log("URI: ", uri);
        // const fileName = fileName;
        const arraybuffer = await fetch(uri).then((res) => res.arrayBuffer())

        let finalFileName = `${fileName}.${uri.split(".").pop()}`

        const filePath = `${userId}/${finalFileName}`;
        const contentType = mimeType;
        // console.log("FILE PATH: ", filePath);

        // const { data:data1 } = await supabase.storage.from("documents").list();
        // if(data1){
        //     console.log("DATA1: ", data1)
        // }

        // const isFileExistsOnSupabse = await checkFileExists(finalFileName, userId);
        const isFileExistsOnSupabse = await checkFileExists(filePath);
        // console.log("NANA: ", isFileExistsOnSupabse)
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
                        // console.log("Progress: ", progressEvent)
                        if (onProgress && progressEvent.progress) {
                            onProgress(progressEvent.progress); // Call this during download
                        }
                    },
                }
            )
            // Upload to Supabase
            // const { data, error } = await supabase.storage
            //     .from('documents')
            //     .upload(filePath, arraybuffer, { contentType });
    
            // if (error) throw error;
    
            // console.log('File uploaded successfully:', data);
    
            return data;
        }
        // console.log("File already uploaded")
        return {fullPath: filePath, path: finalFileName, id: "00000000001"};
    } catch (err) {
        console.error('File upload failed:', err);
        throw err;
    }
}
