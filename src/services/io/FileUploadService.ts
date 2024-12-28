import { MimeTypes } from "@/src/types/mimeTypes";
import { supabase } from "../supabase/supabase";


export default async function uploadFileToSupabase(localPath: string, fileName: string,  mimeType: MimeTypes, userId: string) {
    console.log("UPLOADING FILE TO SUPABASE.......")

    try {
        // const userId = user?.id;
        // if (!userId) {
        //     throw new Error('User ID not found');
        // }
        // delay(3000)
        const uri ="file://" + localPath;
        console.log("URI: ", uri);
        // const fileName = fileName;
        const arraybuffer = await fetch(uri).then((res) => res.arrayBuffer())

        const filePath = `${userId}/${fileName}.${uri.split(".").pop()}`;
        const contentType = mimeType;
        // console.log("FILE PATH: ", filePath);

        // const { data:data1 } = await supabase.storage.from("documents").list();
        // if(data1){
        //     console.log("DATA1: ", data1)
        // }

        // Upload to Supabase
        const { data, error } = await supabase.storage
            .from('documents')
            .upload(filePath, arraybuffer, { contentType });

        if (error) throw error;

        console.log('File uploaded successfully:', data);
        return data;
    } catch (err) {
        console.error('File upload failed:', err);
        throw err;
    }
}
