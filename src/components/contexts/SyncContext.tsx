import { database } from "@/src/data/wmdb/database";
import { BookFields } from "@/src/data/wmdb/enums/ModelFields";
import { TableNames } from "@/src/data/wmdb/enums/TableNames";
import BookService from "@/src/data/wmdb/services/BookService";
import syncDB from "@/src/data/wmdb/sync";
import downloadFileFromSupabase from "@/src/services/io/FileDownloadService";
import uploadFileToSupabase from "@/src/services/io/FileUploadService";
import { supabase } from "@/src/services/supabase/supabase";
import { RootState } from "@/src/state/redux/store";
import { MimeTypes } from "@/src/types/mimeTypes";
import { addEventListener } from "@react-native-community/netinfo";
import { RealtimeChannel } from "@supabase/supabase-js";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useMMKV, useMMKVObject } from "react-native-mmkv";
import { useSelector } from "react-redux";
import { debounceTime, filter, skip } from "rxjs";
import { FILES_TO_BE_DOWNLOADED_IDS_STORAGE_KEY, FILES_TO_BE_UPLOADED_IDS_STORAGE_KEY } from "../others/constants";

type TSyncProviderValue = {
    isSyncing: boolean;
    sync: () => Promise<void>;
    enqueueFileUpload: (fileId: string) => void;
    enqueueFileDownload: (fileId: string) => void;
    // queueFileUpload: (fileId: string) => void;
}
const SyncContext = createContext<TSyncProviderValue>({ 
    isSyncing: false, 
    sync: () => Promise.resolve(),
    enqueueFileUpload: (fileId: string) => {},
    enqueueFileDownload: (fileId: string) => {} 
    // queueFileUpload: () => {} 
});
function useSync() {
    return useContext(SyncContext);
}

function SyncProvider({ children }: { children: React.ReactNode }) {
    const [isSyncing, setIsSyncing] = useState(false);
    const isSyncingRef = useRef(false);
    const user = useSelector((state: RootState) => state.auth.user)
    const isUploading = useRef(false);
    const MMKV = useMMKV({id: "general"})
    // A
    const [idsToBeUploaded, setIdsToBeUploaded] = useMMKVObject<string[]>(FILES_TO_BE_UPLOADED_IDS_STORAGE_KEY, MMKV);
    const [idsToBeDownloaded, setIdsToBeDownloaded] = useMMKVObject<string[]>(FILES_TO_BE_DOWNLOADED_IDS_STORAGE_KEY, MMKV);

    async function sync() {
        console.log("Syncing...", isSyncingRef.current);
        if (isSyncingRef.current === false) {
            try {
                isSyncingRef.current = true;
                console.log("Syncing...");
                if (!user?.id){
                    return;
                }
                
                setIsSyncing(true);
                await syncDB(); // Perform the actual sync
                await processFileUploads();
                await ProcessFileDownloads();
            } catch (error) {
                console.error("Error during sync:", error);
            } finally {
                setIsSyncing(false);
                isSyncingRef.current = false;
            }
        }
    }

    // Queue operations
    const enqueueId = (fileId: string, setList: (value: string[] | ((prevValue: string[] | undefined) => string[] | undefined) | undefined) => void) => {
        console.log("Adding to queue: ", fileId);
        setList(prev => {
            // Avoid duplicates
            if (prev?.includes(fileId)) return prev;
            return [...(prev || []), fileId];
        });
    };

    const removeFromList = (fileId: string, setList: (value: string[] | ((prevValue: string[] | undefined) => string[] | undefined) | undefined) => void) => {
        setList(prev => prev?.filter(id => id !== fileId));
    };

    const enqueueFileUpload = (fileId: string) => enqueueId(fileId, setIdsToBeUploaded);
    const enqueueFileDownload = (fileId: string) => enqueueId(fileId, setIdsToBeDownloaded);
    const removeFileFromUploadQueue = (fileId: string) => removeFromList(fileId, setIdsToBeUploaded);
    const removeFileFromDownloadQueue = (fileId: string) => removeFromList(fileId, setIdsToBeDownloaded);

    async function processFileUploads() {
        // const files = [...uploadQueueRef.current];
        // uploadQueueRef.current = []; // Clear the queue
        if (!idsToBeUploaded) return;

        console.log("Uploading...");
        console.log(idsToBeUploaded);
        console.log("Uploading...");
        for (const fileId of [...(idsToBeUploaded || [])]) {
            try {
                const book = await BookService.getBookById(fileId);
                if (book && user){

                    await uploadFileToSupabase(book.localPath!, book.id, book.fileType as MimeTypes, user?.id);
                    // setIdsToBeUploaded(prev=> prev?.filter(id => id !== fileId));
                    // Only remove from queue after successful upload
                    removeFileFromUploadQueue(fileId);
                    console.log("IDS to be uploaded: ", idsToBeUploaded);
                }

            } catch (error: any) {
                if (error?.statusCode && error?.statusCode === "409"){
                    removeFileFromUploadQueue(fileId);
                    console.log("IDS to be uploaded: ", idsToBeUploaded);
                    continue;
                }
                console.error('Upload exception:', error);
                // Re-queue failed uploads
            }
        }
    }

    // ProcessFileDownloads
    async function ProcessFileDownloads() {
        // if (!idsToBeDownloaded) return;

        for (const fileId of [...(idsToBeDownloaded || [])]) {
            try {
                const book = await BookService.getBookById(fileId);
                if (book && user){
                    console.log(book)

                    const localPath = await downloadFileFromSupabase(book.remoteUrl!, user?.id);
                    await BookService.updateBook(book.id, { [BookFields.LOCAL_PATH] : localPath } );
                    // setIdsToBeDownloaded(prev=> prev?.filter(id => id !== fileId));
                    // Only remove from queue after successful download
                    removeFileFromDownloadQueue(fileId);
                }

            } catch (error) {
                console.error('Upload exception:', error);
                // Re-queue failed uploads
            }
        }

    }

    useEffect(()=>{
        sync().then(()=>{})
    }, [idsToBeUploaded, idsToBeDownloaded])

    useEffect(() => {
        const subscription = database
            .withChangesForTables(Object.values(TableNames))
            .pipe(
                skip(1),
                // ignore records simply becoming `synced`
                filter(
                    (changes): changes is NonNullable<typeof changes> =>
                        changes !== null &&
                        !changes.every(change => change.record.syncStatus === 'synced'),
                ),
                // debounce to avoid syncing in the middle of related actions
                debounceTime(3000),
            )
            .subscribe(async () => await sync());
        return () => subscription.unsubscribe();
    }, []);

    useEffect(() => {
        // Trigger sync on network reachability
        const unsubscribe = addEventListener(async (state) => {
            if (state.isInternetReachable) {
                console.log("Internet reachable, triggering sync.");
                try {
                    await sync();
                } catch (error) {
                    console.error("Error syncing on network reachability:", error);
                }
            }
        });

        return () => unsubscribe();
    }, []);

    useEffect(()=>{
        // supabase.storage.from("documents/user_id").upload("id.pdf", )
        
        // const tables = ['books', 'library', 'library_books', 'notes', 'pronounciation_dictionary'];
        const tables = ['user_changes'];
        const channel = supabase.channel('db-changes')
        setupSupabaseChannel(channel, tables, sync);
        channel.subscribe();
        // supabase
        // .channel('todos')
        // .on("postgres_changes", { event: '*', schema: 'public'}, ()=>{
        //     Alert.alert("New book", "Supabase added new book!")
        // })
        // .subscribe()
        
        return () => {
            channel.unsubscribe()
            .then((value) => console.log("Unsubscribed from supabase channel: ", value))
            .catch((error) => console.error("Error unsubscribing from supabase channel: ", error));
        }
    }, [])

    function setupSupabaseChannel(channel: RealtimeChannel, tables: string[], syncCallback: () => Promise<void>) {
        tables.forEach((table) => {
            channel.on(
                'postgres_changes',
                { event: '*', schema: 'public', table },
                async (payload) => {
                    // console.log(`${table.toUpperCase()}: `, payload);
                    await syncCallback();
                }
            );
        });
    }

    const value = {
        isSyncing,
        sync,
        enqueueFileDownload,
        enqueueFileUpload
    };

    return <SyncContext.Provider value={value}>{children}</SyncContext.Provider>;
}

export { SyncContext, SyncProvider, useSync };
