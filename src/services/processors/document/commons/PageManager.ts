/**
 * Base page model holding sentence data and aggregate page metadata.
 */
export default class PageManager {
    protected sentences: string[];
    protected pageIndex: number;
    protected wordCount: number;

    constructor(sentence: string[], pageIndex: number) {
        this.sentences = sentence;
        this.pageIndex = pageIndex;
        this.wordCount = 0;
    }

    /**
     * Returns parsed sentences for the page.
     */
    getSentences() : string[] {
        return this.sentences
    }

    /**
     * Replaces stored sentence list for the page.
     */
    setSentences(sentences: string[]) {
        this.sentences = sentences;
    }

    /**
     * Returns zero-based page index.
     */
    getPageIndex() : number {
        return this.pageIndex
    }

    /**
     * Sets zero-based page index.
     */
    setPageIndex(pageIndex: number) {
        this.pageIndex = pageIndex;
    }

    /**
     * Returns aggregated page word count.
     */
    getWordCount() : number {
        return this.wordCount;
    }

    /**
     * Updates aggregated page word count.
     */
    setWordCount(wordCount: number) {
        this.wordCount = wordCount;
    }
}