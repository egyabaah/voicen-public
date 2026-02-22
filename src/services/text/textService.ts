import { TSentenceDetail as TSentenceDetail, TUtteranceMarker } from "../../types/types";
import DocumentProcessor from "../processors/document/DocumentProcessor";
import ServiceManager from "../ServiceManager";

const SENTENCE_BATCH_SIZE = 20;

/**
 * Provides sentence-level navigation and batching across processed document pages.
 */
export class TextService {
    private static instance : TextService | null = null;
    private currentPage = 0;
    private currentSentence = 0;
    private lastAddedSentenceIndex = 0;
    private lastAddedSentencePageIndex = 0;
    private lastAddedPageSentences: string[] = [];
    private documentProcessor: DocumentProcessor;

    private constructor(){
        // Restore old values
        // gets lastAddedPageSentences
        this.documentProcessor = ServiceManager.getService("DocumentProcessor");
        // this.lastAddedPageSentences = this.documentProcessor.getPageManager(this.lastAddedSentencePageIndex)?.getSentences() || [];
        this.lastAddedPageSentences = [];
    }

    /**
     * Returns the singleton text service used for sentence navigation.
     */
    public static getInstance(): TextService {
        if (TextService.instance === null) {
            TextService.instance = new TextService();
        }
        return TextService.instance;
    }

    /**
     * Fetches a batch of sentence details starting from the given index and page.
     * The batch size is determined by `SENTENCE_BATCH_SIZE`.
     * 
     * @param startingIndex - The sentence index from which to start fetching.
     * @param pageIndex - The page index from which to start fetching. Defaults to the last added sentence page index.
     * @param batchSize - The number of sentences to fetch
     * @returns An array of sentence details.
     */
    async fetchSentenceBatch(pageIndex: number = -1, startingIndex: number, batchSize?: number): Promise<TSentenceDetail[]> {
        // if (!startingIndex) return [];
        if (pageIndex >= this.documentProcessor.totalPageCount){
            // Throw error:
            return [];
        }
        this.documentProcessor.markPageInactive(this.lastAddedSentencePageIndex);
        
        const lastPage = pageIndex < 0 ? this.lastAddedSentencePageIndex : pageIndex;
        let currentSentenceIndex = startingIndex;
        let currentPageIndex = lastPage;
        let remainingSentences = batchSize || SENTENCE_BATCH_SIZE;
        let newSentences: TSentenceDetail[] = [];
        // console.log("PaGE inDEX: ", pageIndex)
        // console.log("PaGE inDEX: ", this.documentProcessor.totalPageCount)
        if (!this.lastAddedPageSentences.length) {
            this.lastAddedPageSentences = this.documentProcessor.getPageManager(this.lastAddedSentencePageIndex)?.getSentences() || [];
        }

        while (remainingSentences > 0) {
            
            // Exit if the page hasn't been processed yet
            if (!this.isPageProcessed(currentPageIndex)) {
                // console.log("PAGE NOT PROCESSED: EXITING...");
                await this.processPage(currentPageIndex);
                // break;
            }

            const pageSentences = this.documentProcessor.getPageManager(currentPageIndex)?.getSentences();
            // console.log(pageSentences);
            if (pageSentences === undefined) {
                // console.log("BREAKING.........................")
                break;
            }
            let sentenceDetails: TSentenceDetail[] = [];

            // Case: Fetch the rest of the sentences on this page
            if (pageSentences.length - currentSentenceIndex <= remainingSentences) {
                sentenceDetails = pageSentences.slice(currentSentenceIndex).map((sentence, index) => ({
                    sentence,
                    pageIndex: currentPageIndex,
                    sentenceIndex: index + currentSentenceIndex
                }));
                currentPageIndex++;
                currentSentenceIndex = 0;
                
            }
            // Case: Fetch only part of the sentences on this page
            else {
                sentenceDetails = pageSentences.slice(currentSentenceIndex, currentSentenceIndex + remainingSentences).map((sentence, index) => ({
                    sentence,
                    pageIndex: currentPageIndex,
                    sentenceIndex: index + currentSentenceIndex
                }));
                // Fix to keep lastAddedPageIndex at 0-indexed 
                currentSentenceIndex += sentenceDetails.length - 1;
            }

            // Update sentence batch
            newSentences = newSentences.concat(sentenceDetails);
            remainingSentences -= sentenceDetails.length;
            // Fix to prevent updating lastAddedSentenceIndex && lastAddedPageIndex
            // from exceeding their max value, which will cause functions like
            // isAtLastSentenceOfCurrentPage && isAtLastSentenceOfLastPage to fail and crash app
            if (currentPageIndex >= this.documentProcessor.totalPageCount){
                currentPageIndex--;
                currentSentenceIndex = pageSentences.length - 1;
                break;
            }
        }

        // Fetch next page text if it's not processed
        if (!this.isPageProcessed(currentPageIndex)) {
            // this.documentProcessor.getPageText(currentPageIndex, true);
            await this.processPage(currentPageIndex);
        }

        // Update last added sentence/page info
        this.lastAddedSentenceIndex = currentSentenceIndex;
        this.lastAddedSentencePageIndex = currentPageIndex;
        this.lastAddedPageSentences = currentPageIndex < this.documentProcessor.totalPageCount ? this.documentProcessor.getPageManager(currentPageIndex)?.getSentences() || [] : [];
        // console.log(this.lastAddedSentenceIndex, "   ", this.lastAddedSentencePageIndex)
        this.documentProcessor.markPageActive(currentPageIndex);

        return newSentences;
    }

    /**
     * Fetches the previous batch of sentences relative to the current utterance.
     * 
     * @param currentUtterance - The current utterance marker, which indicates the sentence and page location.
     * @returns An array of sentence details from the previous batch.
     * Must fix when page is not processed
     */
    async fetchPreviousSentenceBatch(currentUtterance: TUtteranceMarker): Promise<TSentenceDetail[]>{
        let startingIndex: number, pageIndex: number;
        // If at the first sentence on the first page
        if (currentUtterance.pageIndex === 0) {
            // Set pageIndex to 0 since we can't move back any further
            pageIndex = currentUtterance.pageIndex;

            // If at first sentence, set sentenceIndex to 0 since we can't move back any further
            if (currentUtterance.sentenceIndex === 0){
                startingIndex = currentUtterance.sentenceIndex;
            }
            // Else move to the sentence before this sentence in same page
            else {
                startingIndex = currentUtterance.sentenceIndex - 1;
            }
        } 
        // Else, if not at the first page
        else {
            // If first sentence of current page
            if (currentUtterance.sentenceIndex === 0){
                // Set pageIndex to previous page and sentence index to previous page's last sentence
                // TODO: do while to go back if previous page is empty
                pageIndex = currentUtterance.pageIndex - 1;
                startingIndex = currentUtterance.sentenceIndex;
                 // Loop backwards to find a page that has been processed and contains sentences
                while (pageIndex >= 0) {
                    // Check if the page has been processed
                    if (this.isPageProcessed(pageIndex)) {
                        // Check if the page contains sentences
                        const pageSentences = this.documentProcessor.getPageManager(pageIndex)?.getSentences();
                        if (pageSentences && pageSentences.length > 0) {
                            // Set startingIndex to the last sentence of the found page
                            startingIndex = pageSentences.length - 1;
                            break;
                        }
                    } else {
                        await this.processPage(pageIndex);
                        break;
                    }
                    // Move to the previous page
                    pageIndex--;
                }

                // If no previous page with sentences was found, handle accordingly
                if (pageIndex < 0) {
                    // Handle edge case when no previous pages have sentences
                    startingIndex = 0;
                    pageIndex = 0;
                }
            }
            // If not first sentence
            else {
                // Set pageIndex to current pageIndex and move to preceeding sentence
                pageIndex = currentUtterance.pageIndex;
                startingIndex = currentUtterance.sentenceIndex - 1;
            }
        }
        return await this.fetchSentenceBatch(pageIndex, startingIndex)
    }
    /**
     * Fetches the next batch of sentences relative to the current utterance.
     * 
     * @param currentUtterance - The current utterance marker, which indicates the sentence and page location.
     * @returns An array of sentence details from the next batch.
     * Must fix when page is not processed.
     * 
     */
    async fetchNextSentenceBatch(currentUtterance: TUtteranceMarker): Promise<TSentenceDetail[]>{
        const currentPageManager = this.documentProcessor.getPageManager(currentUtterance.pageIndex);
        // TODO: Throw error
        if (!currentPageManager) return[];
        let startingIndex: number, pageIndex: number;
        // If last page
        if (currentUtterance.pageIndex + 1 === this.documentProcessor.totalPageCount) {
            pageIndex = currentUtterance.pageIndex;
            if (currentUtterance.sentenceIndex === currentPageManager?.getSentences().length - 1) {
                // TODo: return empty array, there is no next sentence
                return [];
            } else {
                startingIndex = currentUtterance.sentenceIndex + 1;
            }
        } else {
            // if (!this.isPageProcessed(pageIndex)) {}

            

            if (currentUtterance.sentenceIndex === currentPageManager.getSentences().length - 1) {
                pageIndex = currentUtterance.pageIndex + 1;
                startingIndex = 0;
            }
            else {
                pageIndex = currentUtterance.pageIndex;
                startingIndex = currentUtterance.sentenceIndex + 1;
            }
        }
        return await this.fetchSentenceBatch(pageIndex, startingIndex);

    }

    /**
     * Returns the next sentence detail relative to the internal cursor.
     */
    async getNextSentence(): Promise<TSentenceDetail | null> {
        // Check if we are at the last sentence of the last page
        if (this.isAtLastSentenceOfLastPage()) {
            return null;
        }

        
        // Move to the next sentence/page
        if (this.isAtLastSentenceOfCurrentPage() && this.lastAddedSentencePageIndex < this.documentProcessor.totalPageCount - 1) {
            // console.log("SHOULD MOVE TO NEXT")
            // Move to the next page and process if it's not processed
            try {
                await this.moveToNextPage();
            } catch (e) {
                console.log(e);
                return null;
            }
    
            // Process the page if it's not processed
            if (!this.isPageProcessed(this.lastAddedSentencePageIndex)) {
                await this.processPage(this.lastAddedSentencePageIndex);
                // return null;
            }
            // console.log(this.lastAddedPageSentences)
    
            // Skip if the page has no sentences after processing
            if (this.lastAddedPageSentences.length === 0) {
                // console.log("NO SENTENCES AVAILABLE")
                do {
                    await this.moveToNextPage();
                } while (this.lastAddedPageSentences.length === 0 && !this.isAtLastSentenceOfLastPage());
                // const nextSentence = await this.getNextSentence();
                // return nextSentence;
                // if (nextSentence) {
                // }
            }
        } else {
            // Move to the next sentence on the current page
            this.lastAddedSentenceIndex++;
        }
    
        return this.getCurrentSentence();
    }
    
    /**
     * Returns the previous sentence detail relative to the internal cursor.
     */
    async getPreviousSentence(): Promise<TSentenceDetail | null> {
        // Check if we are at the first sentence of the first page
        if (this.isAtFirstSentenceOfFirstPage()) {
            return null;
        }
    
        // Move to the previous sentence/page
        if (this.isAtFirstSentenceOfCurrentPage() && this.lastAddedSentencePageIndex > 0) {
            // Move to the previous page and process if it's not processed
            try {
                await this.moveToPreviousPage();
            } catch (e) {
                console.log(e);
                return null;
            }
    
            // Process the page if it's not processed
            if (!this.isPageProcessed(this.lastAddedSentencePageIndex)) {
                await this.processPage(this.lastAddedSentencePageIndex);
                return null;
            }
    
            // Skip if the page has no sentences after processing
            if (this.lastAddedPageSentences.length === 0) {
                return await this.getPreviousSentence();
            }
        } else {
            // Move to the previous sentence on the current page
            this.lastAddedSentenceIndex--;
        }
    
        return this.getCurrentSentence();
    }
    
    // Helper Functions
    /**
     * Checks whether cursor is on the final sentence of the final page.
     */
    public isAtLastSentenceOfLastPage(): boolean {
        // console.log(`LAST ADSI: ${this.lastAddedSentenceIndex}, ${this.lastAddedPageSentences.length - 1} \n LAST ADPI: ${this.lastAddedSentencePageIndex}, ${this.documentProcessor.totalPageCount - 1}`)
        return this.lastAddedSentenceIndex === this.lastAddedPageSentences.length - 1 && this.lastAddedSentencePageIndex === this.documentProcessor.totalPageCount - 1;
    }
    
    /**
     * Checks whether cursor is on the final sentence of the current page.
     */
    private isAtLastSentenceOfCurrentPage(): boolean {
        return this.lastAddedSentenceIndex === this.lastAddedPageSentences.length - 1;
    }
    
    /**
     * Checks whether cursor is at sentence 0 on page 0.
     */
    private isAtFirstSentenceOfFirstPage(): boolean {
        return this.lastAddedSentenceIndex === 0 && this.lastAddedSentencePageIndex === 0;
    }
    
    /**
     * Checks whether cursor is at the first sentence of current page.
     */
    private isAtFirstSentenceOfCurrentPage(): boolean {
        return this.lastAddedSentenceIndex === 0;
    }
    
    /**
     * Advances cursor to the next page and initializes sentence context.
     */
    private async moveToNextPage(): Promise<void> {
        const nextPageIndex = this.lastAddedSentencePageIndex + 1;
        
        if (!this.documentProcessor.isPageProcessed(nextPageIndex)) {
            await this.processPage(nextPageIndex)
            // throw("TSMTNP01: Next page not processed");
        };
        this.documentProcessor.markPageInactive(this.lastAddedSentencePageIndex);
        const nextPageManager = this.documentProcessor.getPageManager(nextPageIndex);
        this.lastAddedSentencePageIndex = nextPageIndex;
        this.lastAddedPageSentences = nextPageManager!.getSentences();
        this.lastAddedSentenceIndex = 0;  // Reset to the first sentence of the next page
        this.documentProcessor.markPageActive(this.lastAddedSentencePageIndex);
    }
    
    /**
     * Moves cursor to previous page and positions at its last sentence.
     */
    private async moveToPreviousPage(): Promise<void> {
        const prevPageIndex = this.lastAddedSentencePageIndex - 1;
        if (prevPageIndex < 0 || !this.documentProcessor.isPageProcessed(prevPageIndex)) {
            await this.processPage(prevPageIndex);
            // throw("TSMTPP01: Previous page not processed");
            // return;
        }
        const prevPageManager = this.documentProcessor.getPageManager(prevPageIndex);

        this.lastAddedSentencePageIndex = prevPageIndex;
        this.lastAddedPageSentences = prevPageManager!.getSentences();
        this.lastAddedSentenceIndex = this.lastAddedPageSentences.length - 1;  // Move to the last sentence of the previous page
        // this.lastAddedSentencePageIndex--;
        // this.lastAddedPageSentences = this.documentProcessor.pagesSentences[this.lastAddedSentencePageIndex];
        // this.lastAddedSentenceIndex = this.lastAddedPageSentences.length - 1;  // Move to the last sentence of the previous page
    }
    
    /**
     * Returns sentence detail at current cursor position.
     */
    private getCurrentSentence(): TSentenceDetail {
        // console.log(this.lastAddedPageSentences)
        return {
            sentence: this.lastAddedPageSentences[this.lastAddedSentenceIndex],
            pageIndex: this.lastAddedSentencePageIndex,
            sentenceIndex: this.lastAddedSentenceIndex
        };
    }
    
    /**
     * Returns whether the target page index has already been processed.
     */
    private isPageProcessed(pageIndex: number): boolean {
        return this.documentProcessor.isPageProcessed(pageIndex);
    }
    
    /**
     * Requests processor to load/process page text for a given page index.
     */
    private async processPage(pageIndex: number): Promise<void> {
        // Call the processing function for the page
        await this.documentProcessor.getPageText(pageIndex, true);

    
        // Update the processedPageNumbers to include this page
        // this.documentProcessor.processedPageNumbers.push(pageIndex);
    
        // Update the sentences for the page after processing
        // this.lastAddedPageSentences = this.documentProcessor.pagesSentences[pageIndex];
    }

    /**
     * Resets sentence navigation cursors to initial state.
     */
    reset() {
        this.currentPage = 0;
        this.currentSentence = 0;
        this.lastAddedSentenceIndex = 0;
        this.lastAddedSentencePageIndex = 0;
        this.lastAddedPageSentences = []; 
    }
}