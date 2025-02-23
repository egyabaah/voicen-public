import { MimeTypes } from "@/src/types/mimeTypes";
import { supabase } from "../supabase/supabase";
import FileService from "./FileService";
import { writeFile } from "@dr.pogodin/react-native-fs";
import { B64_ENCODING } from "@/src/components/others/constants";


export default async function downloadFileFromSupabase(remoteUrl: string, userId: string) {
    console.log("DOWNLOADING FILE FROM SUPABASE.......")

    try {
        const filesDir = await FileService.ensureFilesDirectoryExists();
        const localPath = await FileService.ensureUniqueFileName(filesDir, remoteUrl);
        const path = `${userId}/${remoteUrl}`
        
        const { data, error } = await supabase.storage
            .from('documents')
            .download(path);

        if (error) throw error;

        // Convert blob to base64
        const blob = data as Blob;
        const reader = new FileReader();
        const base64Data = await new Promise<string>((resolve, reject) => {
            reader.onload = () => resolve(reader.result as string);
            reader.onerror = reject;
            reader.readAsDataURL(blob);
        });

        // Remove data URL prefix to get just the base64 string
        const base64Content = base64Data.split(',')[1];

        // Write to local file
        await writeFile(localPath, base64Content, B64_ENCODING);
        
        console.log('File downloaded successfully:', localPath);
        return localPath;

    } catch (err) {
        console.error('File upload failed:', err);
        throw err;
    }
}
