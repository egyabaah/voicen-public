import React from 'react';
import { WebView } from 'react-native-webview';
import { TProgressEvent, TUtteranceMarker } from '../../types/types';
import DocumentProcessor from '../processors/document/DocumentProcessor';
import PdfPageManager from '../processors/document/helpers/PdfPageManager';
import { TWordMarker } from '../processors/document/helpers/types';
import { requestResponseManager } from "./RequestResponseManager";
import { eventEmitter } from '@/src/components/utils/EventEmitter';
import { EventEmitterEvents } from '@/src/types/EventEmitterEvents';
import { DocumentReadingMode } from '../processors/document/helpers/Enums';

const batchEndText = "vcnact¬:p§§Text§§End§=";


/**
 * Service layer for WebView bridge operations, navigation, and text highlighting.
 */
class WebViewService {
    private static instance: WebViewService | null = null;
    private webViewRef: React.RefObject<WebView | null> | null = null;
    private documentProcessor: DocumentProcessor;
    private currentPage: number = 0;

    private constructor(webViewRef: React.RefObject<WebView | null> | null) {
        this.webViewRef = webViewRef;
        this.documentProcessor = DocumentProcessor.getInstance();
    }

    public static getInstance(webViewRef?: React.RefObject<WebView | null> | null): WebViewService {
        if (WebViewService.instance === null) {
            WebViewService.instance = new WebViewService(webViewRef || null);
        }
        return WebViewService.instance;
    }

    /**
     * Sets the active WebView ref and resets tracked current page.
     */
    public setWebViewRef(webviewRef: React.RefObject<WebView>){
        this.webViewRef = webviewRef;
        this.currentPage = 0;
    }

    /**
     * Sets current visible page number maintained by the service.
     */
    public setPageNumber(pageNumber: number) {
        this.currentPage = pageNumber;
    }

    /**
     * Navigates the embedded WebView to a new URL.
     */
    public loadUrl(url: string): void {
        if (this.webViewRef && this.webViewRef.current) {
            this.webViewRef.current.injectJavaScript(`window.location.href = '${url}';`);
        }
    }

    /**
     * Appends HTML fragment content into the viewer document.
     */
    appendHtmlContent(newContent: string, insertAbove: boolean = false) {
        /** window.addContent */
        this.injectJavaScript(`MPF.ac(\`${newContent}\`, ${insertAbove});`)
    }

    /**
     * Clears current HTML content in the viewer.
     */
    resetHtmlContent() {
        /** window.resetContent */
        this.injectJavaScript(`MPF.rhc();`)
    }

    /**
     * Fetches and processes a page batch from the WebView bridge.
     */
    async getBatchPages(start: number, end: number, requester: string = "") {
        // console.log("ID: ", start, end)
        const { id, promise } = requestResponseManager.createRequest(`${start}_${end}_${requester}`);
        this.getBatchPageText(start, end, requester);
        // Wait for the promise to resolve or catch errors
        try {
            const batchResult = await promise;
            const pagesTexts = batchResult.split(batchEndText);

            await Promise.all(
                pagesTexts.map((text) => this.documentProcessor.processPage(text, -2, false))
            );
            // console.log(`Batch ${start}-${end} result:`, "DONE");

            // Process the batch result
            // documentProcessor.processBatch(batchResult);
        } catch (error) {
            console.error(`Batch ${start}-${end} failed:`, error);
        }
    }

    /**
     * Injects arbitrary JavaScript into the WebView context.
     */
    injectJavaScript(script: string) {
        // console.log(script)
        this.webViewRef?.current?.injectJavaScript(script);
    }

    /**
     * Injects initial PDF byte data used to bootstrap viewer rendering.
     */
    injectInitialPdfData(fileLength: number, pdfData: Uint8Array) {
        /** showPdf */
        const script = `
            async function sp(){
                try{
                    await MPF.open({
                        initialData: new Uint8Array([${pdfData}]),
                        fileLength: '${fileLength}',
                        shouldUseRange: 'true'
                    }); 
                    // alert("Here")
                }
                catch(e){
                    console.log(e)
                }
                return true;
            }
            sp();
        `
        this.webViewRef?.current?.injectJavaScript(script);
    }

    /**
     * Responds to range chunk requests from the PDF viewer bridge.
     */
    injectRangeRequestResponse(rangeId: string, chunk?: Uint8Array, type = "resolve") {
        if (type === "resolve") {

            /** MPF.rangeRequestResponseHandler */
            this.injectJavaScript(`
                MPF.rrrh('${rangeId}',  new Uint8Array([${chunk}]),"resolve")
            `);
        } else {
            
        }
    }

    /**
     * Creates sentence highlights for a processed page.
     */
    createPageHighlights(pageIndex: number){
        if (!this.documentProcessor.isPageProcessed(pageIndex)){
            this.documentProcessor.addPageToPagesToBeHighlighted(pageIndex)
            this.documentProcessor.getPageText(pageIndex, true)
            return;
        }
        const pageManager = this.documentProcessor.getPageManager(pageIndex);
        if (!pageManager || pageManager instanceof PdfPageManager == false) {
            return;
        }
        const sentenceRects = JSON.stringify(pageManager.getSentenceRects()!);
        /** MPF.highlightPageSentences */
        this.injectJavaScript(`MPF.hps('${sentenceRects}', '${pageIndex}')`);
    }

    /**
     * Enables or disables text selection in the viewer.
     */
    enableTextSelection(value: boolean){
        /** MPF.toggleTextSelection */
        this.injectJavaScript(`MPF.tts(${value})`)
    }

    /**
     * Highlights the currently selected sentence and navigates to its page.
     */
    highlightCurrentSentence(marker: TUtteranceMarker) {

        // console.log("PAGE NUMBER: ", marker)
        const pageNumber = marker.pageIndex+1;
        if (this.currentPage !== pageNumber) {
            this.goToPage(pageNumber);
        }
        /** MPF.selectSentence */
        this.injectJavaScript(`MPF.ss('vcnsen${marker.pageIndex}_${marker.sentenceIndex}')`);
    }

    /**
     * Highlights the current spoken word based on boundary offsets.
     */
    highlightCurrentWord(wordBoundary: TProgressEvent, utteranceMarker: TUtteranceMarker){
        try{
            const {pageIndex} = utteranceMarker;
            const pageManager = this.documentProcessor.getPageManager(pageIndex);
            let wordMarker: TWordMarker;
            // console.log("HIGHLIGHT WORD: ", this.documentProcessor.getReadingMode())
            if (pageManager && pageManager instanceof PdfPageManager && this.documentProcessor.getReadingMode() !== DocumentReadingMode.REFLOWED) {
                wordMarker = pageManager.getWordMarker(utteranceMarker.sentenceIndex, wordBoundary.start, wordBoundary.end);
                // return;
            } else {
                // wordMarker = pageManager.getWordMarker(utteranceMarker.sentenceIndex, wordBoundary.start, wordBoundary.end);
                wordMarker = {startSpanId: utteranceMarker.sentenceIndex, startSpanOffset: wordBoundary.start, endSpanId: utteranceMarker.sentenceIndex, endSpanOffset: wordBoundary.end};

            }
            /** MPF.highlightWord */
            this.injectJavaScript(`MPF.hw('${wordMarker.startSpanId}', '${wordMarker.startSpanOffset}', '${wordMarker.endSpanId}', '${wordMarker.endSpanOffset}', ${pageIndex})`)
            // this.injectJavaScript(`MPF.highlightWordBridge('${JSON.stringify(wordMarker)}', '${pageIndex}')`)
            // console.log("wordMarker: ", wordMarker)
        } catch (e) {
            // console.log(e);
        }
    }

    /**
     * Requests and processes text for a single page.
     */
    async getPageText(pageNumber: number, isPriority: boolean = false){
        // this.injectJavaScript(`MPF.addPageToQueue(${pageNumber}, ${isPriority})`)
        await this.getBatchPages(pageNumber, pageNumber)
    }

    /**
     * Requests a raw page-text batch from the viewer runtime.
     */
    getBatchPageText(start: number, end: number, requester: string) {
        /** MPF.getBatchPagesText */
        this.injectJavaScript(`MPF.gbpt('${start}', '${end}', '${requester}')`);
    }

    /**
     * Navigates viewer to a page and emits navigation events.
     */
    goToPage(pageNumber: number){
        // console.log(pageNumber)
        /** MPF.currentPage */
        /** MPF.setCurrentPage */
        this.injectJavaScript(`MPF.scp(${pageNumber})`);
        // For txt viewer
        eventEmitter.emit(EventEmitterEvents.GO_TO_PAGE, pageNumber);
        this.currentPage = pageNumber;
    }

    /**
     * Scrolls a page into view in continuous layout mode.
     */
    scrollPageIntoView(pageIndex: number){
        /** MPF.scrollPageIntoView */
        this.injectJavaScript(`MPF.sptv(${pageIndex})`);
    }

    /**
     * Placeholder for in-view text search integration.
     */
    searchForText(text: string){
        // Add logic to search for text
        // this.injectJavaScript(`MPF`)
    }

    /**
     * Placeholder for viewer color mode changes.
     */
    changeViewerColorMode(mode: number){
        // TODO: Add logic
    }

    /**
     * Placeholder for viewer zoom-in action.
     */
    zoomIn(){
        // TODO: Add logic
    }

    /**
     * Placeholder for viewer zoom-out action.
     */
    zoomOut(){
        // TODO: Add logic
    }

    /**
     * Reloads the underlying WebView.
     */
    public reload(): void {
        if (this.webViewRef && this.webViewRef.current) {
            this.webViewRef.current.reload();
        }
    }

    /**
     * Enables viewer auto-scroll behavior.
     */
    enableAutoScroll(){
        /** MPF.eas */
        // console.log("Enable Auto Scroll")
        this.injectJavaScript(`MPF.eas();`)
    }
}

export default WebViewService;
