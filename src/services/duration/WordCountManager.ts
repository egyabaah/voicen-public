import BookService from "@/src/data/wmdb/services/BookService";
import storage from "../../data/rnmmkv/storage";
import { BookFields } from "@/src/data/wmdb/enums/ModelFields";


type WordCounts = Record<number, number>;

export default class WordCountManager {
    private static instance: WordCountManager; // Singleton instance
    private wordCounts: WordCounts;
    private static readonly STORAGE_KEY = 'wordCounts';
    private bookId: string = "";
    private totalPageCount: number = 0;

    private constructor() {
        this.wordCounts = this.loadWordCounts(); // Initialize word counts
    }

    setBookId(bookId: string){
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

    private createKey(): string {
        return `${this.bookId}_${WordCountManager.STORAGE_KEY}`;
    }

    /**
     * Save the current word counts to MMKV storage.
     */
    private async saveWordCounts(): Promise<void> {
        const key = this.createKey();
        storage.delete(key);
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
        const totalPageCount = this.getTotalWordCount();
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
    public getTotalWordCount() {
        // console.log("WORD COUNTS: ", this.wordCounts);
        return Object.values(this.wordCounts).reduce((sum, count) => sum + count, 0);
    }
    public getCumulativeCount(pageIndex: number): number {
        let sum = 0;
        for (let i = 0; i < pageIndex; i++) {
            sum += this.wordCounts[i] || 0; // Add word count for page `i`, or 0 if undefined
        }
        return sum;
    }
}
