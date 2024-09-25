import DocumentProcessor from "../../components/pdf/DocumentProcessor";
import { TSentenceDetail as TSentenceDetail, TUtteranceMarker } from "../../types/types";
import ServiceManager from "../ServiceManager";
import WebViewService from "../webview/webviewService";

const SENTENCE_BATCH_SIZE = 5;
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
        this.lastAddedPageSentences = this.documentProcessor.getPageManager(this.lastAddedSentencePageIndex)?.getSentences() || [];
    }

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
     * @returns An array of sentence details.
     */
    fetchSentenceBatch(startingIndex: number, pageIndex?: number): TSentenceDetail[] {
        // if (!startingIndex) return [];

        const lastPage = pageIndex ?? this.lastAddedSentencePageIndex;
        let currentSentenceIndex = startingIndex;
        let currentPageIndex = lastPage;
        let remainingSentences = SENTENCE_BATCH_SIZE;
        let newSentences: TSentenceDetail[] = [];

        while (currentPageIndex < this.documentProcessor.totalPageCount && remainingSentences > 0) {
            // Exit if the page hasn't been processed yet
            if (!this.isPageProcessed(currentPageIndex)) {
                break;
            }

            const pageSentences = this.documentProcessor.getPageManager(currentPageIndex)?.getSentences();
            if (pageSentences === undefined) {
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

                currentSentenceIndex += sentenceDetails.length;
            }

            // Update sentence batch
            newSentences = newSentences.concat(sentenceDetails);
            remainingSentences -= sentenceDetails.length;
        }

        // Update last added sentence/page info
        this.lastAddedSentenceIndex = currentSentenceIndex;
        this.lastAddedSentencePageIndex = currentPageIndex;
        this.lastAddedPageSentences = currentPageIndex < this.documentProcessor.totalPageCount ? this.documentProcessor.getPageManager(currentPageIndex)?.getSentences() || [] : [];

        // Fetch next page text if it's not processed
        if (!this.isPageProcessed(currentPageIndex)) {
            this.documentProcessor.getPageText(currentPageIndex, true);
        }

        return newSentences;
    }

    // /**
    //  * Fetches a batch of sentence details starting from the given index and page.
    //  * The batch size is determined by `SENTENCE_BATCH_SIZE`.
    //  * 
    //  * @param startingIndex - The sentence index from which to start fetching.
    //  * @param pageIndex - The page index from which to start fetching. Defaults to the last added sentence page index.
    //  * @returns An array of sentence details.
    //  */
    // fetchSentenceBatch(startingIndex: number, pageIndex?: number): TSentenceDetail[]{
    //     if (startingIndex) {
    //         startingIndex = 0;
    //     }
    //     const lastPage = pageIndex !== undefined ? pageIndex : this.lastAddedSentencePageIndex;
    //     let currentSentenceIndex = startingIndex;
    //     let currentPageIndex = lastPage;
    //     let remainingSentences = SENTENCE_BATCH_SIZE;
    //     let newSentences: TSentenceDetail[] = []

    //     while (currentPageIndex < this.documentProcessor.pagesCount && remainingSentences > 0){
    //         if (!this.documentProcessor.processedPageNumbers.includes(currentPageIndex+1)){
    //             break;
    //         } 
    //         let sentenceDetails: TSentenceDetail[] = [];
    //         if (this.documentProcessor.pagesSentences[currentPageIndex].length - (currentSentenceIndex + 1) <= remainingSentences){
    //             sentenceDetails = this.documentProcessor.pagesSentences[currentPageIndex].slice(currentSentenceIndex).map((sentence, index)=>{
    //                 let sentenceDetail: TSentenceDetail = {
    //                     sentence: sentence,
    //                     pageIndex: currentPageIndex,
    //                     sentenceIndex: index + currentSentenceIndex
    //                 };
    //                 return sentenceDetail;
    //             })
    //             currentPageIndex++;
    //             currentSentenceIndex = 0
                
    //         }
    //         else if (this.documentProcessor.pagesSentences[currentPageIndex].length - (currentSentenceIndex + 1) > remainingSentences){

    //             sentenceDetails = this.documentProcessor.pagesSentences[currentPageIndex].slice(currentSentenceIndex, currentSentenceIndex + remainingSentences).map((sentence, index)=>{
    //                 let sentenceDetail: TSentenceDetail = {
    //                     sentence: sentence,
    //                     pageIndex: currentPageIndex,
    //                     sentenceIndex: index + currentSentenceIndex
    //                 };
    //                 return sentenceDetail;
    //             })
    //             currentSentenceIndex = sentenceDetails.length + currentSentenceIndex;

    //         }
    //         newSentences = newSentences.concat(sentenceDetails);
    //         remainingSentences -= sentenceDetails.length;
    //     }
    //     this.lastAddedSentenceIndex = currentSentenceIndex;
    //     this.lastAddedSentencePageIndex = currentPageIndex;
    //     if (!this.documentProcessor.processedPageNumbers.includes(currentPageIndex+1)){
    //         WebViewService.getInstance().getPageText(currentPageIndex+1, true)
    //     }
    //     this.lastAddedPageSentences = currentPageIndex < this.documentProcessor.pagesCount ? this.documentProcessor.pagesSentences[currentPageIndex] : [];
    //     return newSentences;
    // }

    /**
     * Fetches the previous batch of sentences relative to the current utterance.
     * 
     * @param currentUtterance - The current utterance marker, which indicates the sentence and page location.
     * @returns An array of sentence details from the previous batch.
     * Must fix when page is not processed
     */
    fetchPreviousSentenceBatch(currentUtterance: TUtteranceMarker): TSentenceDetail[]{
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
                        this.processPage(pageIndex);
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
        return this.fetchSentenceBatch(startingIndex, pageIndex)
    }
    /**
     * Fetches the next batch of sentences relative to the current utterance.
     * 
     * @param currentUtterance - The current utterance marker, which indicates the sentence and page location.
     * @returns An array of sentence details from the next batch.
     * Must fix when page is not processed.
     * 
     */
    fetchNextSentenceBatch(currentUtterance: TUtteranceMarker): TSentenceDetail[]{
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
        return this.fetchSentenceBatch(startingIndex, pageIndex);

    }

    getNextSentence(): TSentenceDetail | null {
        // Check if we are at the last sentence of the last page
        if (this.isAtLastSentenceOfLastPage()) {
            return null;
        }

        
        // Move to the next sentence/page
        if (this.isAtLastSentenceOfCurrentPage() && this.lastAddedSentencePageIndex < this.documentProcessor.totalPageCount - 1) {
            console.log("SHOULD MOVE TO NEXT")
            // Move to the next page and process if it's not processed
            try {
                this.moveToNextPage();
            } catch (e) {
                console.log(e);
                return null;
            }
    
            // Process the page if it's not processed
            if (!this.isPageProcessed(this.lastAddedSentencePageIndex)) {
                this.processPage(this.lastAddedSentencePageIndex);
                return null;
            }
    
            // Skip if the page has no sentences after processing
            if (this.lastAddedPageSentences.length === 0) {
                return this.getNextSentence();
            }
        } else {
            // Move to the next sentence on the current page
            this.lastAddedSentenceIndex++;
        }
    
        return this.getCurrentSentence();
    }
    
    getPreviousSentence(): TSentenceDetail | null {
        // Check if we are at the first sentence of the first page
        if (this.isAtFirstSentenceOfFirstPage()) {
            return null;
        }
    
        // Move to the previous sentence/page
        if (this.isAtFirstSentenceOfCurrentPage() && this.lastAddedSentencePageIndex > 0) {
            // Move to the previous page and process if it's not processed
            try {
                this.moveToPreviousPage();
            } catch (e) {
                console.log(e);
                return null;
            }
    
            // Process the page if it's not processed
            if (!this.isPageProcessed(this.lastAddedSentencePageIndex)) {
                this.processPage(this.lastAddedSentencePageIndex);
                return null;
            }
    
            // Skip if the page has no sentences after processing
            if (this.lastAddedPageSentences.length === 0) {
                return this.getPreviousSentence();
            }
        } else {
            // Move to the previous sentence on the current page
            this.lastAddedSentenceIndex--;
        }
    
        return this.getCurrentSentence();
    }
    
    // Helper Functions
    private isAtLastSentenceOfLastPage(): boolean {
        return this.lastAddedSentenceIndex === this.lastAddedPageSentences.length - 1 && this.lastAddedSentencePageIndex === this.documentProcessor.totalPageCount - 1;
    }
    
    private isAtLastSentenceOfCurrentPage(): boolean {
        return this.lastAddedSentenceIndex === this.lastAddedPageSentences.length - 1;
    }
    
    private isAtFirstSentenceOfFirstPage(): boolean {
        return this.lastAddedSentenceIndex === 0 && this.lastAddedSentencePageIndex === 0;
    }
    
    private isAtFirstSentenceOfCurrentPage(): boolean {
        return this.lastAddedSentenceIndex === 0;
    }
    
    private moveToNextPage(): void {
        const nextPageIndex = this.lastAddedSentencePageIndex + 1;
        const nextPageManager = this.documentProcessor.getPageManager(nextPageIndex);
        
        if (!this.documentProcessor.isPageProcessed(nextPageIndex) || !nextPageManager) {
            this.processPage(nextPageIndex)
            throw("TSMTNP01: Next page not processed");
        };
        this.lastAddedSentencePageIndex = nextPageIndex;
        this.lastAddedPageSentences = nextPageManager.getSentences();
        this.lastAddedSentenceIndex = 0;  // Reset to the first sentence of the next page
    }
    
    private moveToPreviousPage(): void {
        const prevPageIndex = this.lastAddedSentencePageIndex - 1;
        const prevPageManager = this.documentProcessor.getPageManager(prevPageIndex);

        if (prevPageIndex < 0 || !this.documentProcessor.isPageProcessed(prevPageIndex) || !prevPageManager) {
            this.processPage(prevPageIndex);
            throw("TSMTPP01: Previous page not processed");
            // return;
        }

        this.lastAddedSentencePageIndex = prevPageIndex;
        this.lastAddedPageSentences = prevPageManager.getSentences();
        this.lastAddedSentenceIndex = this.lastAddedPageSentences.length - 1;  // Move to the last sentence of the previous page
        // this.lastAddedSentencePageIndex--;
        // this.lastAddedPageSentences = this.documentProcessor.pagesSentences[this.lastAddedSentencePageIndex];
        // this.lastAddedSentenceIndex = this.lastAddedPageSentences.length - 1;  // Move to the last sentence of the previous page
    }
    
    private getCurrentSentence(): TSentenceDetail {
        return {
            sentence: this.lastAddedPageSentences[this.lastAddedSentenceIndex],
            pageIndex: this.lastAddedSentencePageIndex,
            sentenceIndex: this.lastAddedSentenceIndex
        };
    }
    
    private isPageProcessed(pageIndex: number): boolean {
        return this.documentProcessor.isPageProcessed(pageIndex);
    }
    
    private processPage(pageIndex: number): void {
        // Call the processing function for the page
        this.documentProcessor.getPageText(pageIndex, true);

    
        // Update the processedPageNumbers to include this page
        // this.documentProcessor.processedPageNumbers.push(pageIndex);
    
        // Update the sentences for the page after processing
        // this.lastAddedPageSentences = this.documentProcessor.pagesSentences[pageIndex];
    }
    
    
    // getNextSentence(): TSentenceDetail | null {
    //     // Needs to initialize first lastAddedPageSentences in initializer
    //     // if (!this.lastAddedPageSentences && this.lastAddedSentencePageIndex === )
    //     // const lastPageSentences = this.documentProcessor.pagesSentences[this.lastAddedSentencePageIndex];
    //     if (this.lastAddedSentenceIndex === this.lastAddedPageSentences.length && this.lastAddedSentencePageIndex === this.documentProcessor.pagesCount - 1) {
    //         return null;
    //     }
    //     if (this.lastAddedSentenceIndex === this.lastAddedPageSentences.length && this.lastAddedSentencePageIndex !== this.documentProcessor.pagesCount - 1) {
    //         this.lastAddedSentenceIndex = 0;
    //         this.lastAddedSentencePageIndex++;
    //         this.lastAddedPageSentences = this.documentProcessor.pagesSentences[this.lastAddedSentencePageIndex];
    //     }
    //     let result = {
    //         sentence: this.lastAddedPageSentences[this.lastAddedSentenceIndex],
    //         pageIndex: this.lastAddedSentencePageIndex,
    //         sentenceIndex: this.lastAddedSentenceIndex
    //     }
    //     this.lastAddedSentenceIndex++;
    //     return result;
    // }

    reset() {
        this.currentPage = 0;
        this.currentSentence = 0;
        this.lastAddedSentenceIndex = 0;
        this.lastAddedSentencePageIndex = 0;
        this.lastAddedPageSentences = []; 
    }

    // getNextPage
}