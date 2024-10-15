import StorageService from "../../storage/StorageService";
import WebViewService from "../../webview/webviewService";
import PageManager from "./helpers/PageManager";

// const BOOK_ID = "ES512AB23C"

export default class DocumentProcessor {
    /** Stores the data for each page, where the page index is the key. */
    private pagesData: Map<number, PageManager> = new Map();
    /** Set of page indexes that have been processed. */
    private processedPages: Set<number> = new Set();
    /** Id for book in db */
    private bookId: string;
    // List of page numbers whose highlighters have been calculated
    processedPageNumbers : number[] = [];
    // List of page numbers whose highlighters have been calculated
    pagesToBeHighlighted : Set<number>= new Set();
    // Number of pages
    totalPageCount: number = 0;
    
    private webViewService: WebViewService | null = null;

    private storageService: StorageService;

    // Fill with font ascent values
    public static ascentCache = new Map<string, number>();

    public static instance : DocumentProcessor | null = null;

    public static getInstance(totalPageCount?: number): DocumentProcessor {
        // Fix: Correct check to handle the uninitialized instance
        if (!DocumentProcessor.instance) {
            // if (totalPageCount === undefined) {
            //     throw new Error('pagesCount is required to initialize DocumentProcessor');
            // }
            DocumentProcessor.instance = new DocumentProcessor(totalPageCount);
        }
        return DocumentProcessor.instance;
    }

    private constructor(totalPageCount?: number) {
        this.init(totalPageCount);
    }

    init(totalPageCount?: number){
        if (totalPageCount){
            this.totalPageCount = totalPageCount;
        }
        // Reset all fields
        this.processedPageNumbers = [];
        this.pagesToBeHighlighted = new Set();
        this.pagesData = new Map();
        this.storageService = StorageService.getInstance();
        this.processedPages = new Set();
        // this.bookId = "";
        // Reset ascentCache
        PageManager.ascentCache = new Map<string, number>()
    }

    setBookId(bookId: string) {
        this.bookId = bookId;
    }
    getBookId() : string {
        return this.bookId;
    }

    setWebViewService(webViewService: WebViewService){
        this.webViewService = webViewService;
    }

    getWebViewService(): WebViewService | null {
        return this.webViewService
    }

    setTotalPageCount(totalPageCount: number){
        // this.totalPageCount = totalPageCount;
        this.init(totalPageCount);
    }

    reset(totalPageCount?: number){
        this.init(totalPageCount)
    }

    /**
     * Processes text of a page into sentences and spans
     * @param text 
     * @param pageNumber Page number of page (1 indexed)
     * @returns 
     */
    processPage(text: string){
        try {
            const pageNumber = parseInt(text.split("=vxmt$%!§§pageNumber")[0]);
            const pageIndex = pageNumber - 1;
            // Check if the page has already been processed TODO: Also check if page has already been fetched or not;
            if (this.isPageProcessed(pageIndex)) {
                console.log(`Page ${pageNumber} already processed.`);
                return;
            }
            // Save page text in mmkv storage
            this.storageService.savePage(this.getBookId(), pageIndex, text);
    
            const rawText = text.split("=vxmt$%!§§pageNumber")[1];
    
            // console.log(rawText.length);
            
            // console.log(decompressedString)
            const pageManager = new PageManager();
    
            pageManager.processText(rawText, pageIndex);
            // console.log("RAWTEXT: ", rawText)
            
            // console.log(pageManager.getSentences()!)
    
            this.pagesData.set(pageIndex, pageManager);
            
            this.processedPageNumbers.push(pageIndex);
            this.addProcessedPage(pageIndex);
    
            if (this.shouldAddHighlightsToPage(pageIndex)){
                console.log("Should Highlight")
                // eventEmitter.emit("applyHighlights", pageIndex);
                this.webViewService?.createPageHighlights(pageIndex);
                this.removePageFromPagesToBeHighlighted(pageIndex);
                
            }
        } catch(e){
            console.log(`DPPP01: Failed to process page ${e}`)
        }
    }

    public addProcessedPage(pageIndex: number): void {
        this.processedPages.add(pageIndex);
    }

    public isPageProcessed(pageIndex: number): boolean {
        return this.processedPages.has(pageIndex);
    }

    public shouldAddHighlightsToPage(pageIndex: number): boolean{
        return this.pagesToBeHighlighted.has(pageIndex);
    }
    public addPageToPagesToBeHighlighted(pageIndex: number){
        this.pagesToBeHighlighted.add(pageIndex)
    }
    public removePageFromPagesToBeHighlighted(pageIndex: number){
        this.pagesToBeHighlighted.delete(pageIndex);
    }


    public getPageManager(pageIndex: number): PageManager | null {
        console.log("GETTING PAGE MANAGER")
        return this.pagesData.get(pageIndex) || null;
    }

    getPageText(pageIndex: number, isPriority: boolean = false){
        console.log("DAE: ", this.getBookId())
        const pageText = this.storageService.getPage(this.getBookId(), pageIndex);
        if (pageText === null){
            console.log("PAGE NOT PROCESSED")
            this.webViewService?.getPageText(pageIndex+1, isPriority);
            return;
        }
        console.log("RETRIEVING FROM MMKV......................")
        // console.log(pageText)
        this.processPage(pageText);

    }

    


}


