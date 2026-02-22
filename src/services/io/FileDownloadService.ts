import { B64_ENCODING, DOCUMENTS_BUCKET, SUPABASE_STORAGE_URL } from "@/src/components/others/constants";
import { writeFile } from "@dr.pogodin/react-native-fs";
import supabaseApi from "../api/axios";
import FileService from "./FileService";

/**
 * Downloads a document from Supabase storage and saves it to local storage.
 */
export default async function downloadFileFromSupabase(remoteUrl: string, userId: string, onProgress?: (progress: number) => void) {
    // console.log("DOWNLOADING FILE FROM SUPABASE.......", remoteUrl)

    try {
        const filesDir = await FileService.ensureFilesDirectoryExists();
        const localPath = await FileService.ensureUniqueFileName(filesDir, remoteUrl);
        const path = `${userId}/${remoteUrl}`;
        // const path = `${userId}/yCBlK3ShOU6gpM4Z.pdf`;

        // supabase.auth.getUser().then((user) => {
        //     user.data.user.
        // })

        // const { data } = await supabase.storage
        // .from('documents')
        // .createSignedUrl(path, 2000)
        // console.log(data2)
        
        const downloadUrl = `/${SUPABASE_STORAGE_URL}/${DOCUMENTS_BUCKET}/${userId}/${remoteUrl}`

        const { data } = await supabaseApi.get(downloadUrl, {
            responseType: 'blob',
            onDownloadProgress(progressEvent) {
                // console.log("Progress: ", progressEvent)
                if (onProgress && progressEvent.progress) {
                    onProgress(progressEvent.progress); // Call this during download
                }
            },
        })

        // const { data, error } = await supabase.storage
        //     .from('documents')
        //     .download(path);
        

        // if (error) throw error;

        // Convert blob to base64
        const blob = data as Blob;
        const reader = new FileReader();
        const base64Data = await new Promise<string>((resolve, reject) => {
            reader.onload = () => resolve(reader.result as string);
            reader.onerror = reject;
            reader.readAsDataURL(blob);
        });
        // console.log("DATA: ", base64Data)

        // Remove data URL prefix to get just the base64 string
        const base64Content = base64Data.split(',')[1];

        // Write to local file
        await writeFile(localPath, base64Content, B64_ENCODING);
        
        // console.log('File downloaded successfully:', localPath);
        return localPath;

    } catch (err) {
        // console.log(err.response)
        console.error('File upload failed:', err);
        throw err;
    }
}
