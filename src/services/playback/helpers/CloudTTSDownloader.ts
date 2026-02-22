import { FunctionsHttpError, RealtimeChannel, SupabaseClient } from '@supabase/supabase-js';
import { supabase } from '../../supabase/supabase';
import { TGenerateCloudTTSOptions, TGenerateCloudTTSPosition, TGenerateCloudTTSResult, TTTSError } from '@/src/types/types';
import { downloadTtsFromSupabase } from '../../io/TtsDownloader';
import StorageService from '../../storage/StorageService';
import FileService from '../../io/FileService';
import { TTS_DEFAULT_ERROR_DISPLAY_KEY } from '@/src/components/others/constants';
import axios, { isAxiosError } from 'axios';
import supabaseApi from '../../api/axios';

// Type for timeout IDs (adjust if necessary for your environment)
type TimeoutId = number | NodeJS.Timeout;

type TTSQueueItem = {
    options: TGenerateCloudTTSOptions;
    position: TGenerateCloudTTSPosition;
    resolve: (info: { channelName: string, expectedFilename: string }) => void;
    reject: (err: any) => void;
};
// Enums for TTS state status and type
export enum TTSSentenceStatus {
    Pending = 'pending',
    Generating = 'generating',
    Ready = 'ready',
    Failed = 'failed',
}

export enum TTSSentenceType {
    Async = 'async',
    Sync = 'sync',
}

const MAX_RETRIES = 3;
const BASE_DELAY = 1000; // 1 second base delay


/**
 * Coordinates cloud TTS generation, realtime subscriptions, retries, and downloads.
 */
export class CloudTTSDownloaderService {
    static instance: CloudTTSDownloaderService | null = null;
    private supabase: SupabaseClient = supabase;
    // Map to store active Realtime channel subscriptions, keyed by channelName (TTS ID)
    private channels = new Map<string, RealtimeChannel>();
    // Map to store ongoing download Promises, keyed by remote path (URL)
    private ongoingDownloads = new Map<string, Promise<string | undefined>>();
    // Store position data needed for saving/caching, keyed by filename (e.g., 'abc.ogg')
    private pendingPositions = new Map<string, TGenerateCloudTTSPosition>();
    // Store resolve functions for pending async TTS generations, keyed by filename
    private pendingResolves = new Map<string, (path: string) => void>();
    // Store reject functions for pending async TTS generations, keyed by filename
    private pendingRejects = new Map<string, (reason?: any) => void>();
    // Store overall timeout timer IDs, keyed by filename
    private overallTimeoutTimers = new Map<string, TimeoutId>();
    // Store retry counts for timeout loop, keyed by filename
    private timeoutLoopRetryCounts = new Map<string, number>();
    // Store subscription retry counts, keyed by channelName
    private subscriptionRetries = new Map<string, number>();
    private readonly MAX_SUBSCRIPTION_RETRIES = 2;

    // Configurable overall timeout duration in milliseconds
    private readonly ASYNC_TTS_TIMEOUT_MS = 5000; // e.g., 5 seconds
    // Configurable timeout durations in milliseconds
    private readonly ASYNC_TTS_RETRY_INTERVAL_MS = 10000; // Check every 10 seconds
    private readonly TOTAL_ASYNC_TTS_TIMEOUT_MS = 40000; // Total timeout of 40 seconds
    private readonly TIMEOUT_LOOP_BASE_DELAY_MS = 2000; // 2 seconds

    // --- TTS Generation Queue ---
    private ttsGenerationQueue: TTSQueueItem[] = [];
    private isProcessingTTSQueue = false;
    private readonly TTS_BATCH_SIZE = 2;
    // Map to track TTS state for each sentence (by expected filename)
    private ttsStateMap = new Map<string, { channelName: string, expectedFilename: string, status: TTSSentenceStatus, type: TTSSentenceType }>();
    private channelNameToTTSStateKey = new Map<string, string>();

    private constructor() {}

    /**
     * Returns the singleton cloud TTS downloader service.
     */
    public static getInstance(): CloudTTSDownloaderService {
        if (!CloudTTSDownloaderService.instance) {
            CloudTTSDownloaderService.instance = new CloudTTSDownloaderService();
        }
        return CloudTTSDownloaderService.instance;
    }

    // --- Helper Functions ---
    /**
     * Extracts a filename from an absolute or relative storage path.
     */
    private extractFilenameFromPath(path: string): string | null {
        try {
            // Use URL parsing for potentially more robust path handling
            const url = new URL(path, 'http://dummybase/'); // Provide a dummy base if path is relative
            const pathname = url.pathname;
            const parts = pathname.split('/');
            const filename = parts[parts.length - 1];
            // Basic check if it looks like a filename
            return filename && filename.includes('.') ? filename : null;
        } catch (e) {
            // Fallback for simple string splitting if URL parsing fails
            const parts = path.split('/');
            const filename = parts[parts.length - 1];
            return filename && filename.includes('.') ? filename : null;
        }
    }

    /**
     * Converts a filename into the realtime channel identifier.
     */
    private getChannelNameFromFilename(filename: string): string {
        // Assuming filename is ID.extension (e.g., abcdef.ogg)
        return filename.substring(0, filename.lastIndexOf('.')) || filename;
        // return filename.split('.')[0];
    }

    /**
     * Builds the expected Supabase storage path for generated TTS audio.
     */
    private generateTtsPath(position: TGenerateCloudTTSPosition, channelName: string): string {
        const voiceModel = position.voiceModel || "0";
        // Consider making the base path configurable if it changes
        return `public/${voiceModel}/audio/${channelName}.ogg`;
    }

    // --- Centralized Cleanup and Promise Resolution ---

    /** Handles successful download completion for async TTS. */
    private handleDownloadSuccess(localPath: string, filename: string): void {
        // console.log(`Async TTS download successful for ${filename}. Path: ${localPath}`);
        const resolver = this.pendingResolves.get(filename);
        const rejecter = this.pendingRejects.get(filename); // Needed for cleanup

        if (resolver) {
            // console.log("RESOLVER: ", resolver)
            resolver(localPath); // Resolve the original generateTTS promise
        } else {
            console.warn(`No pending resolver found for ${filename} on success.`);
        }

        // Perform cleanup regardless of whether resolver was found
        this.cleanupPendingState(filename);
    }

    /** Handles failure for async TTS (timeout or errors). */
    private handleDownloadFailure(error: any, filename: string, errorDisplayKey: string = TTS_DEFAULT_ERROR_DISPLAY_KEY): void {
        console.error(`Async TTS processing failed for ${filename}:`, error);
        const rejecter = this.pendingRejects.get(filename);
        const resolver = this.pendingResolves.get(filename); // Needed for cleanup
        const ttsError: TTTSError = {
            error: error instanceof Error ? error : new Error(String(error)),
            errorDisplayKey
        };
    
        if (rejecter) {
            rejecter(ttsError); // Reject the original generateTTS promise
        } else {
            console.warn(`No pending rejecter found for ${filename} on failure.`);
        }

        // Perform cleanup regardless of whether rejecter was found
        this.cleanupPendingState(filename);
    }

    /** Centralized cleanup logic. */
    private cleanupPendingState(filename: string): void {
        const channelName = this.getChannelNameFromFilename(filename);
        

        // Clear overall timeout timer
        const timerId = this.overallTimeoutTimers.get(filename);
        if (timerId) {
            clearTimeout(timerId);
            this.overallTimeoutTimers.delete(filename);
            // console.log(`Cleared overall timeout for ${filename}.`);
        }

        // Clear pending state maps
        this.pendingResolves.delete(filename);
        this.pendingRejects.delete(filename);
        this.pendingPositions.delete(filename); // Position data no longer needed

        try {
            // Unsubscribe and remove channel reference
            this.unsubscribe(channelName); // Safe to call even if not subscribed
        } catch (err) { }


        // Clear subscription retry count
        this.subscriptionRetries.delete(channelName);

        // Clear timeout loop retry count
        this.timeoutLoopRetryCounts.delete(filename);
        const ttsStateKey = this.channelNameToTTSStateKey.get(channelName);

        if (ttsStateKey) {
            this.ttsStateMap.delete(ttsStateKey);
            this.channelNameToTTSStateKey.delete(channelName);
        }

        // console.log(`Cleaned up pending state for ${filename}.`);
    }

    /**
     * Runs the async timeout/retry loop for deferred TTS generation downloads.
     */
    private _startTimeoutLoop(
        filename: string,
        channelName: string,
        position: TGenerateCloudTTSPosition,
        startTime: number
    ): void {
        // console.log("Retryig.....................")
        if (!this.pendingResolves.has(filename) && !this.pendingRejects.has(filename)) {
            // console.log(`Timeout loop check for ${filename}: Already resolved/rejected.`);
            const timerId = this.overallTimeoutTimers.get(filename);
            if (timerId) {
                clearTimeout(timerId);
                this.overallTimeoutTimers.delete(filename);
            }
            this.timeoutLoopRetryCounts.delete(filename); // cleanup
            return;
        }
    
        const elapsed = Date.now() - startTime;
    
        // Base Case: Total Timeout Reached
        if (elapsed >= this.TOTAL_ASYNC_TTS_TIMEOUT_MS) {
            // console.warn(`Total timeout (${this.TOTAL_ASYNC_TTS_TIMEOUT_MS}ms) reached for ${filename}. Attempting final direct download.`);
            this.overallTimeoutTimers.delete(filename);
            this.timeoutLoopRetryCounts.delete(filename); // cleanup
    
            const finalDownloadPath = this.generateTtsPath(position, channelName);
    
            (async () => {
                try {
                    const existingDownloadPromise = this.ongoingDownloads.get(finalDownloadPath);
                    let localPath: string | undefined;
                    if (existingDownloadPromise) {
                        localPath = await existingDownloadPromise;
                        return
                    } else {
                        // console.log("Calling downloader from final timeout");
                        localPath = await this.downloadTTS(finalDownloadPath);
                    }
                    if (localPath) {
                        // console.log(`Final download attempt successful for ${filename} after total timeout.`);
                        if (this.pendingResolves.has(filename) || this.pendingRejects.has(filename)) {
                            this.handleDownloadSuccess(localPath, filename);
                        } else {
                            
                            // console.log(`Final download success for ${filename}, but it was already settled.`);
                        }
                    } else {
                        throw new Error("Final download attempt returned no path.");
                    }
                } catch (finalErr: any) {
                    console.error(`Final download attempt failed for ${filename}:`, finalErr);
                    if (this.pendingResolves.has(filename) || this.pendingRejects.has(filename)) {
                        this.handleDownloadFailure(new Error(`TTS timed out after ${this.TOTAL_ASYNC_TTS_TIMEOUT_MS}ms and final download failed: ${finalErr.message || finalErr}`), filename);
                    } else {
                        // console.log(`Final download failure for ${filename}, but it was already settled.`);
                    }
                }
            })();
            return;
        }
    
        // --- Exponential Backoff ---
        const retryCount = this.timeoutLoopRetryCounts.get(filename) || 0;
        const delay = this.TIMEOUT_LOOP_BASE_DELAY_MS * Math.pow(2, retryCount); // 2s, 4s, 8s, 16s, ...
        this.timeoutLoopRetryCounts.set(filename, retryCount + 1);
    
        const downloadPath = this.generateTtsPath(position, channelName);
        (async () => {
            try {
                if (this.ongoingDownloads.has(downloadPath)) return;
                // console.log("Calling downloader from timeout loop");
                const localPath = await this.downloadTTS(downloadPath);
                if (localPath) {
                    // console.log(`Retry download successful for ${filename}.`);
                    if (this.pendingResolves.has(filename) || this.pendingRejects.has(filename)) {
                        this.handleDownloadSuccess(localPath, filename);
                    }
                    this.timeoutLoopRetryCounts.delete(filename); // cleanup
                    return;
                }
            } catch (retryErr: any) {
                // console.log(`Retry download attempt failed for ${filename}:`, retryErr.message || retryErr);
            }
    
            // Schedule next retry only if not settled
            if (this.pendingResolves.has(filename) || this.pendingRejects.has(filename)) {
                const timerId = setTimeout(() => {
                    this._startTimeoutLoop(filename, channelName, position, startTime);
                }, delay);
    
                this.overallTimeoutTimers.set(filename, timerId);
            } else {
                this.timeoutLoopRetryCounts.delete(filename); // cleanup
            }
        })();
    }    


    // --- Subscription Logic ---

    /**
     * Subscribes to a Realtime channel for TTS updates for a specific file.
     * Sets up a Realtime listener and an overall timeout.
     */
    public subscribeToTTSChannel(channelName: string, associatedFilename: string): void {
        // Basic validation
        if (!this.pendingResolves.has(associatedFilename) && !this.pendingRejects.has(associatedFilename)) {
            console.error(`subscribeToTTSChannel called for ${associatedFilename}, but no pending promise found.`);
            this.handleDownloadFailure(
                new Error(`subscribeToTTSChannel called for ${associatedFilename}, but no pending promise found.`),
                associatedFilename,
                'tts.no_internet_connection'
            );
            // Cannot proceed without the promise context.
            // This might happen if generateTTS logic changes.
            return;
        } else {
            if (this.channels.has(channelName)) {
                // console.log(`Already subscribed and pending for ${channelName} (${associatedFilename}). Ignoring duplicate subscribe call.`);
                return;
            }
        }

        // console.warn(`Pending promise exists for ${associatedFilename}, but no active channel found for ${channelName}. State might be inconsistent.`);

        // Get position data
        const position = this.pendingPositions.get(associatedFilename);
        if (!position) {
            console.error(`Cannot subscribe: Position data missing for ${associatedFilename}.`);
            this.handleDownloadFailure(new Error("Position data missing during subscribe"), associatedFilename);
            return;
        }
        // console.log(`Subscribing to channel ${channelName} for updates on ${associatedFilename}`);
        // console.log("STTC (Position Data): ", position);

        // Create channel
        const channel = this.supabase.channel(channelName);
        this.channels.set(channelName, channel);

        // Setup Realtime Event Listener
        channel.on(
            'broadcast',
            { event: 'tts-generated' },
            async (event) => {
                // Check if the promise is still pending before processing
                if (!this.pendingResolves.has(associatedFilename) && !this.pendingRejects.has(associatedFilename)) {
                    //  console.log(`Realtime event for ${associatedFilename} received, but promise already settled. Ignoring.`);
                    return;
                }

                if (!event.payload || (!event.payload.path && !event.payload.error)) {
                    console.warn(`Received TTS update broadcast for ${channelName} with invalid payload:`, event);
                    return; // Let timeout handle this
                }
                
                if (event.payload.error) {
                    console.warn(`Received TTS update broadcast for ${channelName} with error:`, event.payload.error);
                    this.handleDownloadFailure(new Error(event.payload.error), associatedFilename, "Server error, failed to generate TTS. Please contact support with code: 213");
                    return;
                }

                const receivedPath = event.payload.path;
                const receivedFilename = this.extractFilenameFromPath(receivedPath);
                // console.log(`Received TTS update via Realtime for ${channelName}: ${receivedPath}`);

                // Validate if the event is for the file we are actually waiting for
                if (receivedFilename !== associatedFilename) {
                    // console.warn(`Realtime update path ${receivedPath} doesn't match expected ${associatedFilename}. Ignoring.`);
                    return;
                }

                // Attempt to download the file
                try {
                    // downloadTTS handles concurrency itself now
                    if (this.ongoingDownloads.has(receivedPath)) return;
                    // console.log("Calling downloader from realtime");
                    const localPath = await this.downloadTTS(receivedPath);
                    if (localPath) {
                        // Success! Handle completion and cleanup.
                        this.handleDownloadSuccess(localPath, associatedFilename);
                    } else {
                        // Download function returned undefined without erroring (should be rare)
                        console.warn(`Realtime download attempt for ${associatedFilename} returned no path. Waiting for overall timeout.`);
                        // Don't reject yet, let the overall timeout handle final failure.
                    }
                } catch (err) {
                    console.error(`Realtime download attempt failed for ${associatedFilename}:`, err);
                    // Don't reject yet, let the overall timeout handle final failure.
                }
            }
        );

        // 5. Setup Subscription Lifecycle Callbacks and Overall Timeout
        channel.subscribe((status, err) => {
             // Check if the promise is still pending before processing status changes
            if (!this.pendingResolves.has(associatedFilename) && !this.pendingRejects.has(associatedFilename)) {
                // console.log(`Subscription status change for ${channelName} (${status}), but promise already settled. Ignoring.`);
                // Unsubscribe if channel still exists but promise is settled (optional cleanup)
                if (status !== 'CLOSED') this.unsubscribe(channelName);
                return;
            }

            // Clear any potentially existing timer for this filename first
            const existingTimerId = this.overallTimeoutTimers.get(associatedFilename);
            if (existingTimerId) clearTimeout(existingTimerId);

            if (status === 'CLOSED') {
                // Just clean up the channel reference
                this.channels.delete(channelName);
            }

            // All other statuses are ignored - let _startTimeoutLoop handle failures
            // Start the timeout loop - this will handle all failures
            const startTime = Date.now();
            this._startTimeoutLoop(associatedFilename, channelName, position, startTime);
            
        });
    }

    /** Unsubscribes from a specific channel and removes internal references. */
    public async unsubscribe(channelName: string): Promise<void> {
        const channel = this.channels.get(channelName);
        if (channel) {
            try {
                // console.log(`Attempting to unsubscribe from channel ${channelName}`);
                await this.supabase.removeChannel(channel);
                // console.log(`Successfully unsubscribed from channel ${channelName}`);
            } catch (error) {
                console.error(`Error unsubscribing from channel ${channelName}:`, error);
            } finally {
                // Always remove from map after attempting unsubscribe
                this.channels.delete(channelName);
            }
        }
        // Note: Corresponding overallTimeoutTimer and pending state
        // should be cleared by handleDownloadSuccess/Failure.
    }


    // --- Downloading and TTS Generation ---
    // (Keep downloadTTS and generateTTS largely as they were from the previous good version,
    // ensuring generateTTS sets up pendingResolves/Rejects before calling subscribeToTTSChannel)

    /**
     * Downloads generated audio and timings, with cache and in-flight de-duplication.
     */
    public async downloadTTS(remoteFilepath: string): Promise<string | undefined> {
        console.log(`Download already in progress for: ${remoteFilepath}. Waiting...`);
        // --- Improved Concurrency Check ---
        if (this.ongoingDownloads.has(remoteFilepath)) {
            // console.log(`Download already in progress for: ${remoteFilepath}. Waiting...`);
            // Return the existing promise to avoid duplicate downloads
            return this.ongoingDownloads.get(remoteFilepath);
        }

        // Create the promise wrapper for the download logic
        const downloadPromise = new Promise<string | undefined>(async (resolve, reject) => {
            const filename = this.extractFilenameFromPath(remoteFilepath);
            if (!filename) {
                return reject(new Error(`Invalid remote path: ${remoteFilepath}`));
            }

            const position = this.pendingPositions.get(filename); // Get position data if available
            // console.log(`Attempting download for GIVEN PATH: ${remoteFilepath} (Filename: ${filename})`);
            // if (!position) {
            //     console.warn(`Position data not found for ${filename} during download attempt. Cannot check cache effectively or save path.`);
            // }

            try {
                // --- Cache Check ---
                let localAudioPath: string | undefined | null = undefined;
                let localJsonPath: string | undefined | null = undefined;
                let filesExist = false;

                if (position) {
                    if (StorageService.getInstance().isSentenceAudioSaved(position.bookId, position.voiceModel, position.marker.pageIndex, position.marker.sentenceIndex)) {
                        localAudioPath = StorageService.getInstance().getSentenceAudioFilePath(position.bookId, position.voiceModel, position.marker.pageIndex, position.marker.sentenceIndex);
                        // localAudioPath = ""; // For testing only: To always download even if cached
                        if (localAudioPath) {
                            localJsonPath = localAudioPath.replace(/\.(ogg|m4a|caf)$/, ".json");;
                            // Check if both audio and JSON exist (adjust if JSON isn't critical)
                            filesExist = await FileService.exists(localAudioPath) && await FileService.exists(localJsonPath);
                        }
                    }
                }

                if (position && filesExist && localAudioPath) {
                    // console.log(`Cache hit for ${filename}. Using local path: ${localAudioPath}`);
                    position.marker.audioPath = localAudioPath; // Ensure marker has path if needed later
                    position.marker.jsonPath = localJsonPath // Update marker immediately
                    return resolve(localAudioPath); // << RETURN EARLY on cache hit
                } else if (position && localAudioPath) {
                    // console.log(`Cache record exists for ${filename}, but files missing or incomplete. Proceeding with download.`);
                }
                // --- End Cache Check ---

                // Define download tasks
                const downloadAudioTask = downloadTtsFromSupabase({
                    remoteFilepath: remoteFilepath,
                    isJson: false,
                    options: {
                        onProgress: (p) => { /* console.log(`Downloading Audio (${filename}): ${Math.round(p * 100)}%`) */ },
                        retries: 3
                    }
                });

                const jsonRemotePath = remoteFilepath.replace('audio/', 'timings/').replace('.ogg', '.json');
                const downloadJsonTask = downloadTtsFromSupabase({
                    remoteFilepath: jsonRemotePath,
                    isJson: true,
                    options: {
                        onProgress: (p) => { /* console.log(`Downloading Json (${filename}): ${Math.round(p * 100)}%`) */ },
                        retries: 3,
                    }
                });

                // Await both downloads
                const [audioResult, jsonResult] = await Promise.all([downloadAudioTask, downloadJsonTask]);

                // console.log("AUIDO RESULTS: ", audioResult);
                // console.log("JSON RESULTS: ", jsonResult);

                if (!audioResult || !audioResult.path || !jsonResult || !jsonResult.path) {
                    throw new Error(`Download incomplete. Audio or JSON path missing for ${filename}`);
                }

                // Save path if position data was available
                if (position) {
                    StorageService.getInstance().saveSentenceAudioFilePath(position.bookId, position.voiceModel, position.marker.pageIndex, position.marker.sentenceIndex, audioResult.path);
                    position.marker.audioPath = audioResult.path; // Update marker immediately
                    position.marker.jsonPath = jsonResult.path; // Update marker immediately
                    // console.log(`Saved local path for ${filename}`);
                } else {
                    console.warn(`Cannot save local path for ${filename} - position data was missing.`);
                }

                resolve(audioResult.path);

            } catch (error) {
                console.error(`Download failed for ${remoteFilepath}:`, error);
                reject(error); // Reject the promise on error
            }
        }); // End downloadPromise definition

        // Store the promise in the map immediately
        this.ongoingDownloads.set(remoteFilepath, downloadPromise);

        // Add finally block to remove from map once settled (succeeded or failed)
        downloadPromise.finally(() => {
            this.ongoingDownloads.delete(remoteFilepath);
        });

        return downloadPromise; // Return the promise
    } // End downloadTTS

    /**
     * Applies exponential backoff before retrying TTS generation.
     */
    private async retry(body: TGenerateCloudTTSOptions, position: TGenerateCloudTTSPosition, retryCount: number) {
        const delay = BASE_DELAY * Math.pow(2, retryCount);
        console.log(`Retrying TTS generation in ${delay}ms (attempt ${retryCount + 1}/${MAX_RETRIES})`);
        await new Promise(resolve => setTimeout(resolve, delay));
        return this.generateTTSWithRetry(body, position, retryCount + 1);
    }

    /**
     * Calls cloud TTS generation with retry/error classification handling.
     */
    private async generateTTSWithRetry(body: TGenerateCloudTTSOptions, position: TGenerateCloudTTSPosition, retryCount: number = 0): Promise<{ result: TGenerateCloudTTSResult, errorDisplayKey?: string }> {
        try {
            // Use axios with timeout for better control over network requests
            
            const response = await supabaseApi.post(
                `/functions/v1/generate-tts`,
                body,
                {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    timeout: 20000, // 10 second timeout
                }
            );

            const functionData = response.data;

            if (!functionData || !functionData.detail) {
                // For invalid response, retry if possible
                if (retryCount < MAX_RETRIES) {
                    return this.retry(body, position, retryCount);
                }
                        const ttsError: TTTSError = {
                    error: new Error("No detail received from TTS generation function."),
                    errorDisplayKey: "tts.no_internet_connection"
                        };
                        throw ttsError;
            }

            return { result: functionData };
        } catch (error: any) {
            // if (isAxiosError(error)){
            //     console.log(error.toJSON());
            // }
            // Handle axios timeout errors
            if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
                console.warn(`TTS generation timed out for sentence ${position.marker.sentenceIndex}:`, error.message);
                        if (retryCount < MAX_RETRIES) {
                    console.log(`Retrying TTS generation after timeout`);
                            return this.retry(body, position, retryCount);
                } else {
                    const ttsError: TTTSError = {
                        error: new Error(`TTS generation failed after ${MAX_RETRIES} retries due to network timeout`),
                        errorDisplayKey: "tts.no_internet_connection"
                    };
                    throw ttsError;
                }
            }

            // Handle network errors (no internet, connection refused, etc.)
            if (error.code === 'ENOTFOUND' || error.code === 'ECONNREFUSED' || error.code === 'NETWORK_ERROR') {
                console.warn(`Network error for sentence ${position.marker.sentenceIndex}:`, error.message);
                if (retryCount < MAX_RETRIES) {
                    console.log(`Retrying TTS generation after network error`);
                    return this.retry(body, position, retryCount);
                } else {
                        const ttsError: TTTSError = {
                        error: new Error(`TTS generation failed after ${MAX_RETRIES} retries - network error`),
                        errorDisplayKey: "tts.no_internet_connection"
                        };
                        throw ttsError;
                }
            }

            // Handle HTTP errors (4xx, 5xx)
            if (error.response) {
                const status = error.response.status;
                const errorData = error.response.data;
                
                // console.log(`HTTP Error ${status}:`, errorData);
                
                // Check if this is a known error that shouldn't be retried
                const errorDisplayKey = this.handleTtsError(errorData?.details || errorData?.message || "");
                if (errorDisplayKey) {
                    const ttsError: TTTSError = {
                        error: new Error(`HTTP ${status}: ${JSON.stringify(errorData)}`),
                        errorDisplayKey
                    };
                    throw ttsError;
                } else {
                    // If we get here, it's an unknown HTTP error and we should retry if possible
                    if (retryCount < MAX_RETRIES) {
                        return this.retry(body, position, retryCount);
                    }
                    const ttsError: TTTSError = {
                        error: new Error(`HTTP ${status}: ${JSON.stringify(errorData)}`),
                        errorDisplayKey: "tts.unknown_error"
                    };
                    throw ttsError;
                }
            }

            // For any other unexpected errors, retry if possible
            console.error("Unexpected error during TTS generation:", error);
                if (retryCount < MAX_RETRIES) {
                    return this.retry(body, position, retryCount);
                }
            
                const ttsError: TTTSError = {
                error: new Error(`Unexpected error: ${error.message || error}`),
                    errorDisplayKey: "tts.no_internet_connection"
                };
                throw ttsError;
        }
    }

    /**
     * Generates TTS for a sentence and resolves with a local audio file path.
     */
    public async generateTTS(body: TGenerateCloudTTSOptions, position: TGenerateCloudTTSPosition): Promise<string> {
        // console.log("Adding..................") // Keep if useful
        // const filename = `${body.text.substring(0, 10)}_${position.marker.sentenceIndex}.ogg`; // Or generate a more robust temporary filename/ID if needed before getting real one

        return new Promise(async (resolve, reject) => {
            try {
                // --- Early Cache Check ---
                if (StorageService.getInstance().isSentenceAudioSaved(position.bookId, body.voiceModel, position.marker.pageIndex, position.marker.sentenceIndex)) {
                    const audioFilePath = StorageService.getInstance().getSentenceAudioFilePath(position.bookId, body.voiceModel, position.marker.pageIndex, position.marker.sentenceIndex);
                    const jsonFilePath = audioFilePath?.replace(/\.(ogg|m4a|caf)$/, ".json");;
                    if (audioFilePath && jsonFilePath && await FileService.exists(audioFilePath) && await FileService.exists(jsonFilePath)) {
                        // console.log(`Cache hit before generation for sentence ${position.marker.sentenceIndex}. Using local path.`);
                        position.marker.audioPath = audioFilePath;
                        position.marker.jsonPath = jsonFilePath;
                        return resolve(audioFilePath);
                    }
                }
            } catch(cacheError) {
                console.error("Error during pre-generation cache check:", cacheError);
                // Continue to generation attempt
            }
            // --- ---

            try {
                const result = {detail: ""};
                const key = this._getTTSStateKey(body, position);
                const ttsState = this.ttsStateMap.get(key);
                let shouldGenerate = true;
                if (ttsState && ttsState.status === TTSSentenceStatus.Ready) {
                    // console.log(`Cloud TTS already pregenerated: ${ttsState.expectedFilename}`);
                    result.detail = ttsState.type === TTSSentenceType.Sync ? ttsState.expectedFilename : ttsState.channelName;
                    shouldGenerate = false;
                } 
                else if (ttsState && ttsState.status === TTSSentenceStatus.Generating){
                    // I need best practice and performant logic here
                    // Wait for the state to become ready (polling)
                    // console.log("Generating...");
                    const poll = (retries = 20): Promise<void> => {
                        return new Promise((resolve, reject) => {
                            // Add timeout to prevent infinite polling
                            const pollTimeout = setTimeout(() => {
                                reject(new Error('Polling timeout - TTS generation taking too long'));
                            }, 20000); // 20 second timeout for polling

                            const check = async (remaining: number) => {
                                // console.log("Polling......", remaining);
                                if (remaining <= 0) {
                                    clearTimeout(pollTimeout);
                                    return resolve();
                                }
                                const current = this.ttsStateMap.get(key);
                                if (current && current.status === TTSSentenceStatus.Ready) {
                                    // console.log(`Cloud TTS generated: ${current.expectedFilename}, ${current.channelName}`);
                                    clearTimeout(pollTimeout);
                                    result.detail = current.type === TTSSentenceType.Sync ? current.expectedFilename : current.channelName;
                                    shouldGenerate = false;
                                    return resolve();
                                } else if (current && current.status === TTSSentenceStatus.Failed) {
                                    console.log(`Cloud TTS generation failed: ${current}`);
                                    clearTimeout(pollTimeout);
                                    return reject(new Error('TTS generation failed'));
                                }
                                setTimeout(() => check(remaining - 1), 400);
                            };
                            check(retries);
                        });
                    };
                    try {
                        await poll();
                    } catch (error) {
                        console.error("Error during polling:", error);
                        // If polling times out, we should retry the generation
                        if (error instanceof Error && error.message.includes('timeout')) {
                            console.warn(`Polling timeout for sentence ${position.marker.sentenceIndex}, will retry generation`);
                            shouldGenerate = true;
                        } else {
                            // For other polling errors, also retry
                            shouldGenerate = true;
                        }
                    }
                    // console.log("Done Generating...");
                    if (!result.detail) shouldGenerate = true;
                } 
                if (shouldGenerate || !result.detail) {
                    // console.log("Now generating from supabase...");           
                    const { result: supabaseResult, errorDisplayKey } = await this.generateTTSWithRetry(body, position);
                    if (errorDisplayKey) {
                        throw new Error(errorDisplayKey);
                    }
                    // console.log(`Cloud TTS generated: ${supabaseResult.detail}`);
                    result.detail = supabaseResult.detail;
                    this.ttsStateMap.delete(key);
                }

                console.log(`TTS generated: ${result.detail}`);
                // --- Sync Case ---
                if (result.detail.endsWith(".ogg")) {
                    const remotePath = result.detail;
                    const actualFilename = this.extractFilenameFromPath(remotePath);
                    if (!actualFilename) return reject(new Error("Failed to extract filename from sync result detail."));

                    // console.log(`TTS generated immediately: ${remotePath}`);
                    // Store position data before calling download
                    this.pendingPositions.set(actualFilename, position);
                    // Must store resolver/rejecter *before* calling download which might resolve/reject quickly (cache)
                    this.pendingResolves.set(actualFilename, resolve);
                    this.pendingRejects.set(actualFilename, reject);

                    // Use centralized handlers indirectly via downloadTTS resolving/rejecting
                    this.downloadTTS(remotePath).then(localPath => {
                        if (!localPath) { // Should not happen if downloadTTS rejects properly
                            this.handleDownloadFailure(new Error("Immediate download failed, no path."), actualFilename);
                        } else {
                            // Success is handled when downloadTTS resolves the promise we set above
                            // console.log(localPath)
                            this.handleDownloadSuccess(localPath, actualFilename);
                            // console.log(`Immediate download promise resolved for ${actualFilename}`);
                        }
                    }).catch(err => {
                        // Failure is handled when downloadTTS rejects the promise we set above
                        console.error(`Immediate download failed for ${actualFilename}: ${err}`);
                        this.handleDownloadFailure(new Error("Immediate download failed, downloadTTS rejected."), actualFilename);
                    });

                // --- Async Case ---
                } else {
                    const channelName = result.detail; // The ID is the channel name
                    const expectedFilename = `${channelName}.ogg`;

                    // console.log(`[Info] TTS generation is asynchronous (${channelName}). Storing state for ${expectedFilename} and subscribing.`);
                    // Store state needed for subscription and final download/resolution
                    this.pendingPositions.set(expectedFilename, position);
                    this.pendingResolves.set(expectedFilename, resolve); // Store the resolve function for this promise
                    this.pendingRejects.set(expectedFilename, reject);   // Store the reject function for this promise

                    // Start the subscription process
                    this.subscribeToTTSChannel(channelName, expectedFilename);
                    // The promise will resolve/reject later via handleDownloadSuccess/Failure called from subscription logic
                }

            } catch (error: any) {
                console.error("Exception during generateTTS function call/processing:", error);
                // Pass the error with display key back to the caller
                const ttsError: TTTSError = {
                    error: error.error || error,
                    errorDisplayKey: error.errorDisplayKey || "tts.no_internet_connection"
                };
                reject(ttsError);
            }
        }); // End of outer Promise
    } // End generateTTS

    /**
     * Maps backend error codes to localized UI display keys.
     */
    private handleTtsError(errorDetails?: string): string | null {
        const code = errorDetails?.split(":")[0].toUpperCase(); // Extract error code (e.g., SGAC00)
        switch (code) {
            case "SGAC00":
                return "tts.subscription_premium_required"; // "You need a premium subscription to access this voice."
            case "GAC01":
                return "tts.coins_insufficient"; // "You're out of TTS coins. Please subscribe or wait for renewal."
            case "GRC01":
                return "tts.characters_insufficient"; // "Not enough character quota left. Consider upgrading your plan."
            case "RIF01":
                return "tts.invalid_voice_model"; // "Unknown voice model provided."
            case "RIF02":
                return "tts.text_empty"; // "Text input cannot be empty."
            case "GTTS00":
            case "GAC00":
            case "GRC00":
                return "tts.generation_failed"; // "There was a problem generating the speech. Please try again later."
            case "RAT00":
                return "tts.generation_failed"; // "Token reduction failed. Please contact support."
            default:
                return null; // Fallback for unknown issues
        }
    }  

    /**
     * Enqueue multiple sentences for TTS generation. Returns an array of promises for each sentence.
     */
    public enqueueTTSGeneration(sentences: { options: TGenerateCloudTTSOptions, position: TGenerateCloudTTSPosition }[]): Promise<{ channelName: string, expectedFilename: string }>[] {
        return sentences.map(({ options, position }) => {
            return new Promise((resolve, reject) => {
                this.ttsGenerationQueue.push({ options, position, resolve, reject });
                this.processTTSQueue();
            });
        });
    }

    /**
     * Process the TTS generation queue in batches.
     */
    private async processTTSQueue() {
        if (this.isProcessingTTSQueue) return;
        this.isProcessingTTSQueue = true;

        while (this.ttsGenerationQueue.length > 0) {
            const batch = this.ttsGenerationQueue.splice(0, this.TTS_BATCH_SIZE);
            await Promise.all(batch.map(async (item) => {
                try {
                    const key = this._getTTSStateKey(item.options, item.position);
                    // console.log("Pregenerating audio............:", key)
                    if (this.ttsStateMap.has(key) && this.ttsStateMap.get(key)?.status === TTSSentenceStatus.Ready) {
                        const state = this.ttsStateMap.get(key)!;
                        item.resolve({ channelName: state.channelName, expectedFilename: state.expectedFilename });
                        return;
                    }
                    if (StorageService.getInstance().isSentenceAudioSaved(item.position.bookId, item.options.voiceModel, item.position.marker.pageIndex, item.position.marker.sentenceIndex)) {
                        const audioFilePath = StorageService.getInstance().getSentenceAudioFilePath(item.position.bookId, item.options.voiceModel, item.position.marker.pageIndex, item.position.marker.sentenceIndex);
                        const jsonFilePath = audioFilePath?.replace(/\.(ogg|m4a|caf)$/, ".json");;
                        if (audioFilePath && jsonFilePath && await FileService.exists(audioFilePath) && await FileService.exists(jsonFilePath)) {
                            // console.log(`Cache hit before generation for sentence ${position.marker.sentenceIndex}. Using local path.`);
                            item.resolve({ channelName: '', expectedFilename: '' });
                            return;
                        }
                    }
                    this.ttsStateMap.set(key, { channelName: '', expectedFilename: '', status: TTSSentenceStatus.Generating, type: TTSSentenceType.Async });

                    const { result } = await this.generateTTSWithRetry(item.options, item.position);
                    let type: TTSSentenceType;
                    let channelName: string;
                    let expectedFilename: string;
                    if (result.detail.endsWith('.ogg')) {
                        // Synchronous: result.detail is the full storage path; We dont need channel name if path is provided;
                        channelName = result.detail.substring(result.detail.lastIndexOf('/') + 1, result.detail.lastIndexOf('.'));
                        expectedFilename = result.detail; // full path
                        type = TTSSentenceType.Sync;
                    } else {
                        // Async: result.detail is the hash
                        channelName = result.detail;
                        expectedFilename = `public/${item.options.voiceModel}/audio/${channelName}.ogg`;
                        type = TTSSentenceType.Async;
                    }
                    this.ttsStateMap.set(key, { channelName, expectedFilename, status: TTSSentenceStatus.Ready, type });
                    this.channelNameToTTSStateKey.set(channelName, key);
                    item.resolve({ channelName, expectedFilename });
                } catch (err) {
                    // console.error("Error during TTS generation:", err);
                    const key = this._getTTSStateKey(item.options, item.position);
                    this.ttsStateMap.set(key, { channelName: '', expectedFilename: '', status: TTSSentenceStatus.Failed, type: TTSSentenceType.Async });
                    item.reject(err);
                }
            }));
        }
        this.isProcessingTTSQueue = false;
    }

    /**
     * Helper to generate a unique key for a sentence's TTS state (by bookId, voiceModel, pageIndex, sentenceIndex).
     */
    private _getTTSStateKey(options: TGenerateCloudTTSOptions, position: TGenerateCloudTTSPosition): string {
        return `${position.bookId}_${options.voiceModel}_${position.marker.pageIndex}_${position.marker.sentenceIndex}`;
    }

    /**
     * Get the TTS state for a sentence, if available.
     */
    public getTTSState(options: TGenerateCloudTTSOptions, position: TGenerateCloudTTSPosition) {
        const key = this._getTTSStateKey(options, position);
        return this.ttsStateMap.get(key);
    }

    /**
     * Clear TTS state for a sentence (after playback, or if no longer needed).
     */
    public clearTTSState(options: TGenerateCloudTTSOptions, position: TGenerateCloudTTSPosition) {
        const key = this._getTTSStateKey(options, position);
        this.ttsStateMap.delete(key);
    }

    /**
     * Clears all cached queue and sentence state used for cloud TTS pre-generation.
     */
    public resetTTSState() {
        this.ttsStateMap.clear();
        this.ttsGenerationQueue = [];
        this.isProcessingTTSQueue = false;
    }

    /**
     * Enqueue a single sentence for TTS generation. Returns a promise for that sentence.
     * This function is non-blocking and can be used for background prefetching.
     */
    public enqueueSingleTTSGeneration(
        options: TGenerateCloudTTSOptions,
        position: TGenerateCloudTTSPosition
    ): Promise<{ channelName: string, expectedFilename: string }> {
        return this.enqueueTTSGeneration([{ options, position }])[0];
    }
} // End Class
