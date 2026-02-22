import { BookFields } from "@/src/data/wmdb/enums/ModelFields";
import BookService from "@/src/data/wmdb/services/BookService";
import storage from "../../data/rnmmkv/storage";


type WordCounts = Record<number, number>;

/**
 * Manages per-page and aggregate word counts for a book with persisted caching.
 */
export default class WordCountManager {
    private static instance: WordCountManager; // Singleton instance
    private wordCounts: WordCounts;
    private static readonly STORAGE_KEY = 'wordCounts';
    private bookId: string = "";
    private totalPageCount: number = 0;
    private updateTimeout: ReturnType<typeof setTimeout> | null = null;
    private debounceAlreadyCalled = false;

    private constructor() {
        this.wordCounts = this.loadWordCounts(); // Initialize word counts
    }


    /**
     * Reloads in-memory word counts from storage for the current book context.
     */
    async loadWordCount(){
        this.wordCounts = this.loadWordCounts();
    }

    /**
     * Sets the active book identifier and flushes any pending aggregate update.
     */
    async setBookId(bookId: string){
        if(this.updateTimeout) {
            await this.updateBookWordCount();
            clearTimeout(this.updateTimeout);
        }
        this.bookId = bookId;
        this.wordCounts = this.loadWordCounts(); 
    }
    // setTotalPageCount(totalPageCount: number) {
    //     this.totalPageCount = totalPageCount;
    // }

    /**
     * Get the singleton instance of the WordCountManager.
     */
    public static getInstance(): WordCountManager {
        if (!WordCountManager.instance) {
            WordCountManager.instance = new WordCountManager();
        }
        return WordCountManager.instance;
    }

    /**
     * Load word counts from MMKV storage.
     * @returns {WordCounts} The word counts or an empty object if not found.
     */
    private loadWordCounts(): WordCounts {
        const key = this.createKey();
        // console.log("KEY: ", key)
        const savedWordCounts = storage.getString(key);
        return savedWordCounts ? JSON.parse(savedWordCounts) as WordCounts : {};
    }

    /**
     * Creates a storage key namespaced by the active book id.
     */
    private createKey(): string {
        return `${this.bookId}_${WordCountManager.STORAGE_KEY}`;
    }

    /**
     * Save the current word counts to MMKV storage.
     */
    private async saveWordCounts(): Promise<void> {
        const key = this.createKey();
        // storage.delete(key);
        storage.set(key, JSON.stringify(this.wordCounts));
    }

    /**
     * Save the word count for a specific page.
     * @param pageIndex - The index of the page.
     * @param wordCount - The word count of the page.
     */
    public async saveWordCount(pageIndex: number, wordCount: number): Promise<void> {
        this.wordCounts[pageIndex] = wordCount;
        // console.log(this.wordCounts);
        await this.saveWordCounts(); // Persist the changes
        if (!this.debounceAlreadyCalled) {
            this.debounceAlreadyCalled = true;
            this.scheduleUpdate();
        }
    }

    /**
     * Debounces total word-count syncs to avoid frequent database updates.
     */
    private scheduleUpdate() {
        if (this.updateTimeout) clearTimeout(this.updateTimeout);
        
        // console.log("ABOUT TO WAIT")
        this.updateTimeout = setTimeout(async () => {
            await this.updateBookWordCount();
            this.updateTimeout = null;
        }, 1000); // 1s delay
    }

    /**
     * Computes and persists the aggregate word count for the current book.
     */
    private async updateBookWordCount() {
        // this.debouncedUpdateBook.cancel();
        const totalPageCount = this.getTotalWordCount();
        this.debounceAlreadyCalled = false;
        // console.log("UPDATE BOOK WORD COUNT");
        await BookService.updateBook(this.bookId, { [BookFields.WORD_COUNT]: totalPageCount });
    }

    /**
     * Get the word count for a specific page.
     * @param pageIndex - The index of the page.
     * @returns {number} The word count or 0 if not available.
     */
    public getPageWordCount(pageIndex: number): number {
        return this.wordCounts[pageIndex] || 0;
    }

    /**
     * Calculate the total progress of word count parsing.
     * @param totalPages - The total number of pages.
     * @returns {number} The progress as a percentage.
     */
    public getProgress(totalPages: number): number {
        const processedPages = Object.keys(this.wordCounts).length;
        return (processedPages / totalPages) * 100;
    }

    /**
     * Returns the sum of all tracked page word counts.
     */
    public getTotalWordCount() {
        // console.log("WORD COUNTS: ", this.wordCounts);
        return Object.values(this.wordCounts).reduce((sum, count) => sum + count, 0);
    }

    /**
     * Returns the cumulative word count up to (but excluding) a page index.
     */
    public getCumulativeCount(pageIndex: number): number {
        let sum = 0;
        for (let i = 0; i < pageIndex; i++) {
            sum += this.wordCounts[i] || 0; // Add word count for page `i`, or 0 if undefined
        }
        return sum;
    }
}
