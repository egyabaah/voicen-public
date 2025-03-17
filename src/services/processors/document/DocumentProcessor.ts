import { SupportedMimeTypes } from "@/src/types/mimeTypes";
import StorageService from "../../storage/StorageService";
import WebViewService from "../../webview/webviewService";
import PdfPageManager from "./helpers/PdfPageManager";
import { DocumentReadingMode } from "./helpers/Enums";
import TxtPageManager from "./helpers/TxtPageManager";
import PageManager from "./commons/PageManager";
import { loadFileChunk } from "@/src/components/utils/txtUtils";
import WordCountManager from "../../duration/WordCountManager";
import BookService from "@/src/data/wmdb/services/BookService";
import { BookFields } from "@/src/data/wmdb/enums/ModelFields";
import FileService from "../../io/FileService";
import { MAX_PAGES } from "@/src/components/others/constants";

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
    totalPageCount: number = -2;
    
    private webViewService: WebViewService | null = null;

    private storageService: StorageService;

    // Type of current document
    private fileType: SupportedMimeTypes;

    // Current document local url
    private documentUrl: string = "";

    // Must add to book table columns : local only
    private readingMode: DocumentReadingMode = DocumentReadingMode.ORIGINAL;

    // Fill with font ascent values
    public static ascentCache = new Map<string, number>();

    // Active page(s) being read
    private activePages: Set<number> = new Set();
    
    // Active pages being displayed
    private renderedPages: Set<number> = new Set();

    // Flag to indicate if the initial rendering is done
    isInitialRenderingDone: boolean = false;


    private wordCountManager : WordCountManager;

    public static instance : DocumentProcessor | null = null;
/**
 * Returns an instance of DocumentProcessor, ensuring only one instance is created.
 * 
 * @param totalPageCount The total number of pages in the document
 */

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
        this.wordCountManager = WordCountManager.getInstance();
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
        // this.documentUrl = "";
        // this.bookId = "";
        // Reset ascentCache
        PdfPageManager.ascentCache = new Map<string, number>()
        this.renderedPages = new Set();
        this.activePages = new Set();
        this.isInitialRenderingDone = false;
    }

    async setBookId(bookId: string) {
        this.bookId = bookId;
        PdfPageManager.bookId = bookId;
        const savedAscentCache = this.storageService.getAscentCache(PdfPageManager.bookId);
        // console.log("savedAscentCache", savedAscentCache);
        if (savedAscentCache !== null) PdfPageManager.ascentCache = savedAscentCache;
        await this.wordCountManager.setBookId(bookId);
    }
    getBookId() : string {
        return this.bookId;
    }

    setFileType(fileType: SupportedMimeTypes) {
        this.fileType = fileType;
    }

    getFileType(): SupportedMimeTypes{
        return this.fileType;
    }

    setDocumentUrl(uri: string) {
        this.documentUrl = uri;
    }

    getDocumentUrl(): string {
        return this.documentUrl;
    }

    setReadingMode(readingMode: DocumentReadingMode){
        this.readingMode = readingMode;
    }

    getReadingMode() : DocumentReadingMode {
        return this.readingMode;
    }

    setWebViewService(webViewService: WebViewService){
        this.webViewService = webViewService;
    }

    getWebViewService(): WebViewService | null {
        return this.webViewService
    }

    setTotalPageCount(totalPageCount: number, shouldUpdateDb: boolean = false){
        // this.totalPageCount = totalPageCount;
        // shouldUpdateDb will only be true if pageCount is received from PDFViewer
        // In such cases we only update book table if the book's total_pages column 
        // is not already set else we return;
        if (this.totalPageCount < 0 && shouldUpdateDb) {
            // console.log("TOTAL PAGES", totalPageCount, shouldUpdateDb);
            // throw new Error('pagesCount is required to initialize DocumentProcessor');
            BookService.updateBook(this.bookId, { [BookFields.TOTAL_PAGES]: totalPageCount });
        }
        else if (this.totalPageCount > 0 && shouldUpdateDb) {
            return;
        }
        this.init(totalPageCount);
    }
    setRenderedPages(renderedPages: number[]){
        const newRenderedPages = new Set(renderedPages);
        // const destroyedPages = this.renderedPages.difference(newRenderedPages);
        this.renderedPages = newRenderedPages;
    }

    reset(totalPageCount?: number){
        this.init(totalPageCount)
    }


    private ensurePageLimitUsingFIFO() {
        if (this.pagesData.size < MAX_PAGES + 5) return;

        for (const pageIndex of this.pagesData.keys()) {
            if (!this.activePages.has(pageIndex) && !this.renderedPages.has(pageIndex)) {
                this.pagesData.delete(pageIndex);
                break; // Remove only one page
            }
        }
    }

    public markPageActive(pageIndex: number) {
        this.activePages.add(pageIndex);
    }

    public markPageInactive(pageIndex: number) {
        this.activePages.delete(pageIndex);
    }

    saveRawPage(text: string){
        try{
            const pageNumber = parseInt(text.split("=vxmt$%!§§pageNumber")[0]);
            const pageIndex = pageNumber - 1;
            // Save page text in mmkv storage
            this.storageService.savePage(this.getBookId(), pageIndex, text);
        }catch (e) {
            console.log(`DPSRP01: Failed to process pdf page ${e}`)
        }
    }

    async fetchPdfChunk(start: number, end: number){
        return FileService.loadPDFFileChunk(this.documentUrl, start, end);
    }

    /**
     * Processes text of a page into sentences and spans
     * @param text 
     * @param pageNumber Page number of page (1 indexed)
     * @returns 
     */
    async processPdfPage(text: string, addToPagesData: boolean = true){
        try {
            const pageNumber = parseInt(text.split("=vxmt$%!§§pageNumber")[0]);
            const pageIndex = pageNumber - 1;
            // console.log(pageIndex)
            // Check if the page has already been processed TODO: Also check if page has already been fetched or not;
            if (this.isPageProcessed(pageIndex)) {
                // console.log(`Page ${pageNumber} already processed.`);
                return;
            }
            // if(pageNumber === this.totalPageCount){
            //     console.log("PAGE NUMBER: ", pageNumber)
            // }
            // Save page text in mmkv storage
            this.storageService.savePage(this.getBookId(), pageIndex, text);
    
            const rawText = text.split("=vxmt$%!§§pageNumber")[1];
    
            // console.log(rawText);
            
            // console.log(decompressedString)
            const pageManager = new PdfPageManager(pageIndex);
            pageManager.processText(rawText, pageIndex);
            await this.wordCountManager.saveWordCount(pageIndex, pageManager.getWordCount());
            if (!addToPagesData){
                return;
            }
    
            // console.log("RAWTEXT: ", rawText)
            
            // console.log(pageManager.getSentences()!)
    
            // console.log(this.pagesData.size);
            this.ensurePageLimitUsingFIFO();
            this.pagesData.set(pageIndex, pageManager);
            
            this.processedPageNumbers.push(pageIndex);
            this.addProcessedPage(pageIndex);
    
            if (this.shouldAddHighlightsToPage(pageIndex)){
                // console.log("Should Highlight")
                // eventEmitter.emit("applyHighlights", pageIndex);
                this.webViewService?.createPageHighlights(pageIndex);
                this.removePageFromPagesToBeHighlighted(pageIndex);
                
            }
        } catch(e){
            console.log(`DPPPP01: Failed to process pdf page ${e}`)
        }
    }

    async processTxtPage(text: string, pageIndex: number) {
        try {
            if (this.isPageProcessed(pageIndex)) {
                // console.log(`Page ${pageIndex} already processed.`);
                return;
            }
            this.storageService.savePage(this.getBookId(), pageIndex, text);
    
            const pageManager = new TxtPageManager(pageIndex);
    
            pageManager.processText(text);
            await this.wordCountManager.saveWordCount(pageIndex, pageManager.getWordCount());

            // console.log(this.pagesData.size);
            this.ensurePageLimitUsingFIFO();
            this.pagesData.set(pageIndex, pageManager);
            
            this.processedPageNumbers.push(pageIndex);
            
            this.addProcessedPage(pageIndex);

            if (this.shouldAddHighlightsToPage(pageIndex)){
                this.removePageFromPagesToBeHighlighted(pageIndex);
            }
        } catch (e) {
            console.log(`DPTPP01: Failed to process txt page ${e}`)
        }
    }

    public async processPage(text:string, pageIndex: number=-2, addToPagesData: boolean = true){
        // if (pageIndex < 0) {
        //     this.processPdfPage(text);
        // }
        // else {
        //     this.processTxtPage(text, pageIndex);
        // }
        switch(this.fileType) {
            case SupportedMimeTypes.PDF:
                await this.processPdfPage(text, addToPagesData);
                break;
            case SupportedMimeTypes.TXT:
                await this.processTxtPage(text, pageIndex);
                break;
            default:
                break;
        }
    }

    public addProcessedPage(pageIndex: number): void {
        this.processedPages.add(pageIndex);
    }

    public isPageProcessed(pageIndex: number): boolean {
        // return this.processedPages.has(pageIndex);
        return this.pagesData.has(pageIndex);
    }

    /**
     * 
     * @param pageIndex 1-indexed
     * @returns 
     */
    public isPageSavedInStorage(pageIndex: number): boolean {
        return this.storageService.isPageSaved(this.getBookId(), pageIndex);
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


    public getPdfPageManager(pageIndex: number): PdfPageManager | null {
        // console.log("GETTING PAGE MANAGER")
        return this.pagesData.get(pageIndex) as PdfPageManager || null;
    }

    public getPageManager(pageIndex: number): PageManager | null {
        return this.pagesData.get(pageIndex) || null;
    }

    async getPageText(pageIndex: number, isPriority: boolean = false){
        // console.log("DAE: ", this.getBookId())
        const isPageSaved = this.isPageSavedInStorage(pageIndex);
        if (!isPageSaved){
            // console.log("PAGE NOT FETCHED")
            switch(this.fileType) {
                case SupportedMimeTypes.PDF:
                    await this.webViewService?.getPageText(pageIndex+1, isPriority);
                    return;
                case SupportedMimeTypes.TXT:
                    let chunk = await loadFileChunk(this.documentUrl, pageIndex);
                    if (chunk){
                        await this.processPage(chunk, pageIndex);
                    }
                    return;
                default:
                    break;
            }
            // this.webViewService?.getPageText(pageIndex+1, isPriority);
            return;
        }
        // console.log("RETRIEVING FROM MMKV......................")
        const pageText = this.storageService.getPage(this.getBookId(), pageIndex);
        // console.log(pageText)
        switch(this.fileType) {
            case SupportedMimeTypes.PDF:
                await this.processPdfPage(pageText!);
                return;
            case SupportedMimeTypes.TXT:
                await this.processTxtPage(pageText!, pageIndex);
                return;
            default:
                break;
        }

    }

    


}


