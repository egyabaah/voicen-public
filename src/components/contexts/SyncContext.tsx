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
import { addEventListener, useNetInfo } from "@react-native-community/netinfo";
import { RealtimeChannel } from "@supabase/supabase-js";
import React, { createContext, Dispatch, SetStateAction, useContext, useEffect, useRef, useState } from "react";
import { useMMKV, useMMKVNumber, useMMKVObject, useMMKVString } from "react-native-mmkv";
import { useSelector } from "react-redux";
import { debounceTime, filter, skip } from "rxjs";
import { CURRENT_TRANSFER_ID_STORAGE_KEY, CURRENT_TRANSFER_PROGRESS_STORAGE_KEY, FILES_TO_BE_DOWNLOADED_IDS_STORAGE_KEY, FILES_TO_BE_UPLOADED_IDS_STORAGE_KEY, MAX_RETRIES, RETRY_DELAY_BASE } from "../others/constants";
import storage from "@/src/data/rnmmkv/storage";
import { TDownloadQueueItem } from "@/src/types/props";
import { Alert } from "react-native";
import { useModal } from "./ModalContext";
import { selectIsResettingDatabase } from "@/src/state/redux/auth/authSlice";

type TSyncProviderValue = {
    isSyncing: boolean;
    idsToBeDownloaded: TDownloadQueueItem[];
    idsToBeUploaded: TDownloadQueueItem[];
    sync: () => Promise<void>;
    enqueueFileUpload: (fileId: string) => Promise<void>;
    enqueueFileDownload: (fileId: string) => Promise<void>;
    isResettingDatabase: boolean;
    // queueFileUpload: (fileId: string) => void;
}
const SyncContext = createContext<TSyncProviderValue>({ 
    isSyncing: false, 
    sync: () => Promise.resolve(),
    enqueueFileUpload: (fileId: string) => Promise.resolve(),
    enqueueFileDownload: (fileId: string) => Promise.resolve(),
    idsToBeDownloaded: [],
    idsToBeUploaded: [],
    isResettingDatabase: false
    // queueFileUpload: () => {} 
});
function useSync() {
    return useContext(SyncContext);
}

function SyncProvider({ children }: { children: React.ReactNode }) {
    const { showAlert } = useModal();
    const [isSyncing, setIsSyncing] = useState(false);
    const isSyncingRef = useRef(false);
    const isProcessingUploadRef = useRef(false);
    const isProcessingDownloadRef = useRef(false);
    const retryCountRef = useRef(0);
    const uploadDownloadQueue = useRef<number[]>([]);
    const user = useSelector((state: RootState) => state.auth.session?.user);
    const isUploading = useRef(false);
    const [idsToBeUploaded, setIdsToBeUploaded] = useState<TDownloadQueueItem[]>(()=>{
        const result = storage.getString(FILES_TO_BE_UPLOADED_IDS_STORAGE_KEY)
        if (result) {
            return JSON.parse(result)  as TDownloadQueueItem[];
        }
        return [];
    });
    const [idsToBeDownloaded, setIdsToBeDownloaded] = useState<TDownloadQueueItem[]>(()=>{
        const result = storage.getString(FILES_TO_BE_DOWNLOADED_IDS_STORAGE_KEY)
        if (result) {
            return JSON.parse(result) as TDownloadQueueItem[];
        }
        return [];
    });
    const isSyncing1Ref = useRef(false);
    const isResettingDatabase = useSelector(selectIsResettingDatabase);

    // const [idsToBeUploaded, setIdsToBeUploaded] = useMMKVObject<TDownloadQueueItem[]>(FILES_TO_BE_UPLOADED_IDS_STORAGE_KEY, storage);
    // const [idsToBeDownloaded, setIdsToBeDownloaded] = useMMKVObject<TDownloadQueueItem[]>(FILES_TO_BE_DOWNLOADED_IDS_STORAGE_KEY, storage);
    // const [currentTransferId, setCurrentTransferId] = useMMKVString(CURRENT_TRANSFER_ID_STORAGE_KEY, storage);
    // const [currentTransferProgress, setCurrentTransferProgress] = useMMKVNumber(CURRENT_TRANSFER_PROGRESS_STORAGE_KEY, storage);
    const isConnected = useNetInfo().isConnected;


    async function _sync() {
        try {
            if (isResettingDatabase) return;
            // console.log("CALLING SYNC................")
            await syncDB(); // Perform the actual sync
            await processFileUploads();
            await ProcessFileDownloads();
        } catch (error) {
            throw error;
        }
    }

    async function retrySync() {
        if (retryCountRef.current >= MAX_RETRIES) {
            console.error("Max retries reached. Sync failed.");
            return; // 🔹 Stop retrying after limit is hit
        }
    
        const delay = RETRY_DELAY_BASE * Math.pow(2, retryCountRef.current); // Exponential backoff
        retryCountRef.current += 1;
    
        console.warn(`Retrying sync in ${delay / 1000} seconds... (Attempt ${retryCountRef.current}/${MAX_RETRIES})`);
        
        await new Promise(resolve => setTimeout(resolve, delay)); // Delay before retrying
        await sync(); // 🔹 Await sync to ensure retries happen sequentially
    }

    async function sync() {
        // console.log("Syncing...", isSyncingRef.current);
        if (isSyncingRef.current === false) {
            uploadDownloadQueue.current = [];
            try {
                // Do not sync anonymous user's files
                if (user && user.is_anonymous){
                    // console.log("NOT SYNCING")
                    setIdsToBeDownloaded([]);
                    setIdsToBeUploaded([]);
                    // return;
                }
                isSyncingRef.current = true;
                // console.log("Syncing...");
                if (!user?.id){
                    return;
                }
                
                setIsSyncing(true);
                await _sync();
                retryCountRef.current = 0;
            } catch (error) {
                console.error("Sync failed:", error);
                await retrySync();
            } 
            finally {
                isProcessingDownloadRef.current = false;
                isProcessingUploadRef.current = false;
                isSyncingRef.current = false;
                setIsSyncing(false);
            }
        }
    }

    function onProgress(progress: number) {
        storage.set(CURRENT_TRANSFER_PROGRESS_STORAGE_KEY, progress);
        // setCurrentTransferProgress(progress);
    }

    // Queue operations
    const enqueueId = async (fileId: string, type: 'upload' | 'download', setList: Dispatch<SetStateAction<TDownloadQueueItem[]>>)=> {
        // console.log("Adding to queue: ", fileId);
        try {
            const newItem = { id: fileId, type: type};
            let newList: TDownloadQueueItem[] = [];
            setList(prev => {
                // Avoid duplicates
                if (prev?.some(item=>item.id === fileId)) return prev;
                newList = [...(prev || []), newItem];
                return newList;
            });
            if (newList.length > 0) {
                if (type === 'upload'){
                    storage.set(FILES_TO_BE_UPLOADED_IDS_STORAGE_KEY, JSON.stringify(newList || []));
                    // await database.localStorage.set<TDownloadQueueItem[]>(FILES_TO_BE_UPLOADED_IDS_STORAGE_KEY, newList || []);
                } else {
                    storage.set(FILES_TO_BE_DOWNLOADED_IDS_STORAGE_KEY, JSON.stringify(newList || []));
                    // await database.localStorage.set<TDownloadQueueItem[]>(FILES_TO_BE_DOWNLOADED_IDS_STORAGE_KEY, newList || []);
                }
            }
        } catch (error) {
            console.log("EID ERRROR: ", error);
            throw error
        }
    };

    const removeFromList = async (fileId: string, type: 'upload' | 'download', setList: Dispatch<SetStateAction<TDownloadQueueItem[]>>) => {
        let newList: TDownloadQueueItem[] = [];
        setList(prev => {
            newList = prev?.filter(item => item.id !== fileId)
            return newList;
        });
        if (type === 'upload'){
            storage.set(FILES_TO_BE_UPLOADED_IDS_STORAGE_KEY, JSON.stringify(newList || []));
            // await database.localStorage.set<TDownloadQueueItem[]>(FILES_TO_BE_UPLOADED_IDS_STORAGE_KEY, newList || []);
        } else {
            storage.set(FILES_TO_BE_DOWNLOADED_IDS_STORAGE_KEY, JSON.stringify(newList || []));
            // await database.localStorage.set<TDownloadQueueItem[]>(FILES_TO_BE_DOWNLOADED_IDS_STORAGE_KEY, newList || []);

        }
    };

    const enqueueFileUpload = async (fileId: string) => await enqueueId(fileId, "upload", setIdsToBeUploaded);
    const enqueueFileDownload = async (fileId: string) => await enqueueId(fileId, "download", setIdsToBeDownloaded);
    const removeFileFromUploadQueue = async (fileId: string) => await removeFromList(fileId, "upload", setIdsToBeUploaded);
    const removeFileFromDownloadQueue = async (fileId: string) => await removeFromList(fileId, "download", setIdsToBeDownloaded);

    async function processFileUploads() {
        // const files = [...uploadQueueRef.current];
        // uploadQueueRef.current = []; // Clear the queue
        if (!idsToBeUploaded) return;

        // console.log("Uploading...");
        // console.log(idsToBeUploaded);
        // console.log("Uploading...");
        const currentUploadIds = [...(idsToBeUploaded || [])];
        isProcessingUploadRef.current = true;
        for (const item of currentUploadIds) {
            const fileId = item.id;
            try {
                const book = await BookService.getBookById(fileId);
                if (book && user){

                    storage.set(CURRENT_TRANSFER_ID_STORAGE_KEY, fileId);
                    storage.set(CURRENT_TRANSFER_PROGRESS_STORAGE_KEY, 0);
                    // setCurrentTransferProgress(0);
                    await uploadFileToSupabase(book.localPath!, book.id, book.fileType as MimeTypes, user?.id, onProgress);
                    // setIdsToBeUploaded(prev=> prev?.filter(id => id !== fileId));
                    // Only remove from queue after successful upload
                    await removeFileFromUploadQueue(fileId);
                    // console.log("IDS to be uploaded: ", idsToBeUploaded);
                }

            } catch (error: any) {
                if (error?.statusCode && error?.statusCode === "409"){
                    await removeFileFromUploadQueue(fileId);
                    // console.log("IDS to be uploaded: ", idsToBeUploaded);
                    continue;
                }
                console.error('Upload exception:', error);
                // Re-queue failed uploads
            } finally {
                // storage.delete(CURRENT_TRANSFER_ID_STORAGE_KEY);
                // storage.delete(CURRENT_TRANSFER_PROGRESS_STORAGE_KEY);
                storage.set(CURRENT_TRANSFER_ID_STORAGE_KEY, '');
                storage.set(CURRENT_TRANSFER_PROGRESS_STORAGE_KEY, 0);
            }
        }
    }

    // ProcessFileDownloads
    async function ProcessFileDownloads() {
        if (!idsToBeDownloaded) return;

        const currentDownloadIds = [...(idsToBeDownloaded || [])];
        isProcessingDownloadRef.current = true;
        for (const item of currentDownloadIds) {
            const fileId = item.id;
            try {
                const book = await BookService.getBookById(fileId);
                if (book && user){
                    // console.log(book)

                    // setCurrentTransferId(fileId);
                    storage.set(CURRENT_TRANSFER_ID_STORAGE_KEY, fileId);
                    // setCurrentTransferProgress(0);
                    storage.set(CURRENT_TRANSFER_PROGRESS_STORAGE_KEY, 0);
                    if (!book.remoteUrl) {
                        const errorMessage = `${book.title}'s file not found on server. Please ensure upload is complete from the original device you added the document.`
                        showAlert({
                            title: "ERROR", 
                            message: errorMessage,
                            confirmText: "OK",
                        });
                        await removeFileFromDownloadQueue(fileId);
                        continue;
                    }
                    const localPath = await downloadFileFromSupabase(book.remoteUrl!, user?.id, onProgress);
                    await BookService.updateBook(book.id, { [BookFields.LOCAL_PATH] : localPath } );
                    // setIdsToBeDownloaded(prev=> prev?.filter(id => id !== fileId));
                    // Only remove from queue after successful download
                    await removeFileFromDownloadQueue(fileId);
                }

            } catch (error) {
                console.error('Download exception:', error);
                // Re-queue failed uploads
            } finally {
                // storage.delete(CURRENT_TRANSFER_ID_STORAGE_KEY);
                // storage.delete(CURRENT_TRANSFER_PROGRESS_STORAGE_KEY);
                storage.set(CURRENT_TRANSFER_ID_STORAGE_KEY, '');
                storage.set(CURRENT_TRANSFER_PROGRESS_STORAGE_KEY, 0);
            }
        }

    }

    async function callSync() {
        // console.log("Calling Sync..........................................")
        await sync();
    }

    // useEffect(()=>{
    //     // sync().then(()=>{})
    //     if (isSyncingRef.current && isProcessingDownloadRef.current && isProcessingUploadRef.current){
    //         uploadDownloadQueue.current.push(1);
    //     } else {
    //         callSync();
    //     }
    // }, [idsToBeUploaded, idsToBeDownloaded, isConnected])

    async function fetchDataFromLocalStorage() {
        try {
            const uploadedStr = storage.getString(FILES_TO_BE_UPLOADED_IDS_STORAGE_KEY);
            if (uploadedStr) {
                setIdsToBeUploaded(JSON.parse(uploadedStr) as TDownloadQueueItem[]);
            }
        } catch (e) {
            console.warn('Failed to parse uploaded queue from MMKV:', e);
        }
        try {
            const downloadedStr = storage.getString(FILES_TO_BE_DOWNLOADED_IDS_STORAGE_KEY);
            if (downloadedStr) {
                setIdsToBeDownloaded(JSON.parse(downloadedStr) as TDownloadQueueItem[]);
            }
        } catch (e) {
            console.warn('Failed to parse downloaded queue from MMKV:', e);
        }
    }

    useEffect(()=>{
        fetchDataFromLocalStorage();
    }, [])


    useEffect(() => {
        if (isSyncing1Ref.current) return; // 🔹 Prevent recursive calls
        isSyncing1Ref.current = true;

        if (isSyncingRef.current && isProcessingDownloadRef.current && isProcessingUploadRef.current) {
            uploadDownloadQueue.current.push(1);
        } else {
            callSync();
        }

        setTimeout(() => (isSyncing1Ref.current = false), 1000); // Reset after 1s (adjust as needed)
    }, [idsToBeUploaded, idsToBeDownloaded, isConnected]);
    
    useEffect(()=>{
        if (uploadDownloadQueue.current.length > 0 && !isSyncingRef.current){
            callSync();
        }
    }, [isSyncing])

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
            .subscribe(async () => {
                if (!isResettingDatabase) {
                    await sync();
                }
            });
        return () => subscription.unsubscribe();
    }, []);


    useEffect(() => {
        // Trigger sync on network reachability
        const unsubscribe = addEventListener(async (state) => {
            if (state.isInternetReachable) {
                // console.log("Internet reachable, triggering sync.");
                setTimeout(async () =>{
                    try {
                        await sync();
                    } catch (error) {
                        console.error("Error syncing on network reachability:", error);
                    }
                }, 3000);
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
            .then((value) => {
                // console.log("Unsubscribed from supabase channel: ", value)
            })
            .catch((error) => {
                // console.error("Error unsubscribing from supabase channel: ", error)
            });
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
        idsToBeDownloaded,
        idsToBeUploaded,
        sync,
        enqueueFileDownload,
        enqueueFileUpload,
        isResettingDatabase
    };

    return <SyncContext.Provider value={value}>{children}</SyncContext.Provider>;
}

export { SyncContext, SyncProvider, useSync };
