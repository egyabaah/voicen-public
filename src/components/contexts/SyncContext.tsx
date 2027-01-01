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
import React, { createContext, useContext, useEffect, useRef, useState } from "react";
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
    const latestSyncRef = useRef<() => Promise<void>>(() => Promise.resolve());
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
    const queuesRef = useRef({ upload: idsToBeUploaded, download: idsToBeDownloaded });
    const isSyncing1Ref = useRef(false);
    const isResettingDatabase = useSelector(selectIsResettingDatabase);

    const isConnected = useNetInfo().isConnected;

    async function _sync() {
        try {
            if (isResettingDatabase) return;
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
        await latestSyncRef.current(); // 🔹 Await sync to ensure retries happen sequentially
    }

    async function sync() {
        if (isSyncingRef.current === false) {
            uploadDownloadQueue.current = [];
            let failed = false;
            try {
                // Do not sync anonymous user's files
                if (user && user.is_anonymous){
                    setQueue('download', []);
                    setQueue('upload', []);
                }
                isSyncingRef.current = true;
                if (!user?.id){
                    return;
                }
                
                setIsSyncing(true);
                await _sync();
                retryCountRef.current = 0;
            } catch (error) {
                console.error("Sync failed:", error);
                failed = true;
            } 
            finally {
                isProcessingDownloadRef.current = false;
                isProcessingUploadRef.current = false;
                isSyncingRef.current = false;
                setIsSyncing(false);
            }
            // Retry only after the flags above are released: sync() returns at once while one is running.
            if (failed) {
                await retrySync();
            }
        }
    }
    // Retries and the listeners below outlive the render that started them, so they must use
    // the user, queues and reset flag of the latest render.
    latestSyncRef.current = sync;

    function onProgress(progress: number) {
        storage.set(CURRENT_TRANSFER_PROGRESS_STORAGE_KEY, progress);
    }

    // Queue operations
    const setQueue = (type: TDownloadQueueItem['type'], items: TDownloadQueueItem[]) => {
        queuesRef.current[type] = items;
        (type === 'upload' ? setIdsToBeUploaded : setIdsToBeDownloaded)(items);
    };

    // React may run a state updater later, so the list to save comes from the ref, not from the updater.
    const saveQueue = (type: TDownloadQueueItem['type'], items: TDownloadQueueItem[]) => {
        setQueue(type, items);
        storage.set(
            type === 'upload' ? FILES_TO_BE_UPLOADED_IDS_STORAGE_KEY : FILES_TO_BE_DOWNLOADED_IDS_STORAGE_KEY,
            JSON.stringify(items),
        );
    };

    const addToQueue = (fileId: string, type: TDownloadQueueItem['type']) => {
        const queue = queuesRef.current[type];
        // Avoid duplicates
        if (queue.some(item => item.id === fileId)) return;
        saveQueue(type, [...queue, { id: fileId, type }]);
    };

    const removeFromQueue = (fileId: string, type: TDownloadQueueItem['type']) => {
        saveQueue(type, queuesRef.current[type].filter(item => item.id !== fileId));
    };

    const enqueueFileUpload = async (fileId: string) => addToQueue(fileId, 'upload');
    const enqueueFileDownload = async (fileId: string) => addToQueue(fileId, 'download');
    const removeFileFromUploadQueue = async (fileId: string) => removeFromQueue(fileId, 'upload');
    const removeFileFromDownloadQueue = async (fileId: string) => removeFromQueue(fileId, 'download');

    async function processFileUploads() {
        if (!idsToBeUploaded) return;

        const currentUploadIds = [...(idsToBeUploaded || [])];
        isProcessingUploadRef.current = true;
        for (const item of currentUploadIds) {
            const fileId = item.id;
            try {
                const book = await BookService.getBookById(fileId);
                if (!book) {
                    // The book was deleted while its file waited. A leftover entry would block signing out.
                    await removeFileFromUploadQueue(fileId);
                    continue;
                }
                if (user){

                    storage.set(CURRENT_TRANSFER_ID_STORAGE_KEY, fileId);
                    storage.set(CURRENT_TRANSFER_PROGRESS_STORAGE_KEY, 0);
                    await uploadFileToSupabase(book.localPath!, book.id, book.fileType as MimeTypes, user?.id, onProgress);
                    // Only remove from queue after successful upload
                    await removeFileFromUploadQueue(fileId);
                }

            } catch (error: any) {
                if (error?.statusCode && error?.statusCode === "409"){
                    await removeFileFromUploadQueue(fileId);
                    continue;
                }
                console.error('Upload exception:', error);
                // Re-queue failed uploads
            } finally {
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

                    storage.set(CURRENT_TRANSFER_ID_STORAGE_KEY, fileId);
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
                    // Only remove from queue after successful download
                    await removeFileFromDownloadQueue(fileId);
                }

            } catch (error) {
                console.error('Download exception:', error);
                // Re-queue failed uploads
            } finally {
                storage.set(CURRENT_TRANSFER_ID_STORAGE_KEY, '');
                storage.set(CURRENT_TRANSFER_PROGRESS_STORAGE_KEY, 0);
            }
        }

    }

    async function callSync() {
        await sync();
    }

    async function fetchDataFromLocalStorage() {
        try {
            const uploadedStr = storage.getString(FILES_TO_BE_UPLOADED_IDS_STORAGE_KEY);
            if (uploadedStr) {
                setQueue('upload', JSON.parse(uploadedStr) as TDownloadQueueItem[]);
            }
        } catch (e) {
            console.warn('Failed to parse uploaded queue from MMKV:', e);
        }
        try {
            const downloadedStr = storage.getString(FILES_TO_BE_DOWNLOADED_IDS_STORAGE_KEY);
            if (downloadedStr) {
                setQueue('download', JSON.parse(downloadedStr) as TDownloadQueueItem[]);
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
                await latestSyncRef.current();
            });
        return () => subscription.unsubscribe();
    }, []);

    useEffect(() => {
        // Trigger sync on network reachability
        const unsubscribe = addEventListener(async (state) => {
            if (state.isInternetReachable) {
                setTimeout(async () =>{
                    try {
                        await latestSyncRef.current();
                    } catch (error) {
                        console.error("Error syncing on network reachability:", error);
                    }
                }, 3000);
            }
        });

        return () => unsubscribe();
    }, []);

    useEffect(()=>{
        
        const tables = ['user_changes'];
        const channel = supabase.channel('db-changes')
        setupSupabaseChannel(channel, tables, () => latestSyncRef.current());
        channel.subscribe();
        
        return () => {
            channel.unsubscribe()
            .then((value) => {
            })
            .catch((error) => {
            });
        }
    }, [])

    function setupSupabaseChannel(channel: RealtimeChannel, tables: string[], syncCallback: () => Promise<void>) {
        tables.forEach((table) => {
            channel.on(
                'postgres_changes',
                { event: '*', schema: 'public', table },
                async (payload) => {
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
