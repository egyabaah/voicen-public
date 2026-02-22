import lzStringCompressor from "../utils/LZString";
import storage from "../../data/rnmmkv/storage";
import { ASCENT_CACHE_STORAGE_KEY_PREFIX } from "@/src/components/others/constants";

/**
 * MMKV-backed storage service for compressed page data and reader caches.
 */
export default class StorageService {
    // Stored pages keys
    private savedKeys: string[];

    public static instance : StorageService | null = null;

    public static getInstance(): StorageService {
        // Fix: Correct check to handle the uninitialized instance
        if (StorageService.instance === null) {
            StorageService.instance = new StorageService();
        }
        return StorageService.instance;
    }

    private constructor() {
        this.savedKeys = storage.getAllKeys();
    }

    /**
     * Persists local audio file path for a sentence key.
     */
    public saveSentenceAudioFilePath(bookId: string, voiceModel: string, pageIndex: number, sentenceIndex: number, path: string) {
        const key = this.createKey(`${bookId}_${voiceModel}_${pageIndex}`, sentenceIndex);
        // if (this.keyExists(key)){
        //     return;
        // }
        // console.log("SAVING AUDIO PATH:", path)
        storage.set(key, path);
    }

    /**
     * Retrieves saved local audio file path for a sentence key.
     */
    public getSentenceAudioFilePath(bookId: string, voiceModel: string, pageIndex: number, sentenceIndex: number): string | null {
        const key = this.createKey(`${bookId}_${voiceModel}_${pageIndex}`, sentenceIndex);
        if (!this.keyExists(key)){
            return null;
        }
        return storage.getString(key)!;
    }

    /**
     * Returns whether a sentence audio mapping exists in storage.
     */
    public isSentenceAudioSaved(bookId: string, voiceModel: string, pageIndex: number, sentenceIndex: number): boolean {
        const key = this.createKey(`${bookId}_${voiceModel}_${pageIndex}`, sentenceIndex);
        return this.keyExists(key)
    }

    /**
     * Compresses and stores page text when it has not been cached yet.
     */
    public savePage(bookId: string, pageIndex: number, pageText: string){
        const key = this.createKey(bookId, pageIndex);
        if (this.keyExists(key)){
            return;
        } 
        const compressedBuffer = this.compressText(pageText);
        // const arrayBuffer: ArrayBuffer = compressedBuffer.buffer.slice(0);
        // console.log(compressedBuffer, typeof compressedBuffer)
        storage.set(key, compressedBuffer);
        // this.savedKeys.push(key);
    }

    /**
     * Persists PDF font ascent cache for a given book id.
     */
    public saveAscentCache(bookId: string, ascentCache: Map<string, number>){
        const ascentCacheString = JSON.stringify(Array.from(ascentCache.entries())); // Convert map to array of [key, value] pairs
        storage.set(`${ASCENT_CACHE_STORAGE_KEY_PREFIX}${bookId}`, ascentCacheString);
    }

    /**
     * Retrieves and parses ascent cache map for a given book id.
     */
    public getAscentCache(bookId: string) {
        const key = `${ASCENT_CACHE_STORAGE_KEY_PREFIX}${bookId}`;
        if (!this.keyExists(key)) {
            return null;
        }
        
        const ascentCacheString = storage.getString(key);
        if (!ascentCacheString) {
            return null;
        }
    
        try {
            const ascentCache = new Map<string, number>(JSON.parse(ascentCacheString) || []);
            return ascentCache;
        } catch (error) {
            console.error("Failed to parse ascent cache:", error);
            return null;
        }
    }

    /**
     * Loads and decompresses a stored page text.
     */
    public getPage(bookId: string, pageIndex: number): string | null {
        const key = this.createKey(bookId, pageIndex);
        if (!this.keyExists(key)){
            return null;
        }
        const compressedText = storage.getBuffer(key)!;
        const decompressedText = this.decompressText(compressedText)
        return decompressedText;
    }

    /**
     * Returns whether page text for a page index is stored locally.
     */
    public isPageSaved(bookId: string, pageIndex: number): boolean {
        const key = this.createKey(bookId, pageIndex);
        return this.keyExists(key);
    }

    /**
     * Builds a storage key from book id and page/sentence index.
     */
    private createKey(bookId: string, pageIndex: number) : string {
        return `${bookId}_${pageIndex}`
    }

    /**
     * Checks whether a storage key currently exists.
     */
    private keyExists(key: string) : boolean {
        // console.log("SIZZE: ", storage.size)
        return storage.contains(key);
        // return this.savedKeys.includes(key)
    }

    // private compressText(text: string) : Uint8Array {
    /**
     * Compresses plain text into an ArrayBuffer for MMKV storage.
     */
    private compressText(text: string) : ArrayBuffer {
        // let compressedData = lzStringCompressor.compressToUint8Array(text);
        // return lzStringCompressor.compressToUint8Array(text);
        return lzStringCompressor.compressToArrayBuffer(text);
    }

    // private decompressText(buffer: Uint8Array) : string {
    /**
     * Decompresses an ArrayBuffer payload back into page text.
     */
    private decompressText(buffer: ArrayBuffer) : string {
        // const decompressedData = lzStringCompressor.decompressFromUint8Array(buffer);
        return lzStringCompressor.decompressFromArrayBuffer(buffer) || "";
    }


}