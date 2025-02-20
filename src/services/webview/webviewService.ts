import React from 'react';
import { WebView } from 'react-native-webview';
import { TProgressEvent, TUtteranceMarker } from '../../types/types';
import DocumentProcessor from '../processors/document/DocumentProcessor';
import PdfPageManager from '../processors/document/helpers/PdfPageManager';
import { TWordMarker } from '../processors/document/helpers/types';
import { requestResponseManager } from "./RequestResponseManager";

const batchEndText = "vcnact¬:p§§Text§§End§=";


class WebViewService {
    private static instance: WebViewService | null = null;
    private webViewRef: React.RefObject<WebView | null> | null = null;
    private documentProcessor: DocumentProcessor;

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

    public setWebViewRef(webviewRef: React.RefObject<WebView>){
        this.webViewRef = webviewRef;
    }

    public loadUrl(url: string): void {
        if (this.webViewRef && this.webViewRef.current) {
            this.webViewRef.current.injectJavaScript(`window.location.href = '${url}';`);
        }
    }

    async getBatchPages(start: number, end: number, requester: string = "") {
        console.log("ID: ", start, end)
        const { id, promise } = requestResponseManager.createRequest(`${start}_${end}_${requester}`);
        this.getBatchPageText(start, end, requester);
        // Wait for the promise to resolve or catch errors
        try {
            const batchResult = await promise;
            const pagesTexts = batchResult.split(batchEndText);
            // await Promise.all(pagesTexts.map(async (text) => {
            //     await documentProcessor.processPage(text); // Make processPage async if it's not
            // }));
            pagesTexts.forEach(async (text, index) => {
                await this.documentProcessor.processPage(text, -2, false);
                // documentProcessor.saveRawPage(text);
            });
            console.log(`Batch ${start}-${end} result:`, "DONE");

            // Process the batch result
            // documentProcessor.processBatch(batchResult);
        } catch (error) {
            console.error(`Batch ${start}-${end} failed:`, error);
        }
    }

    injectJavaScript(script: string) {
        // console.log(script)
        this.webViewRef?.current?.injectJavaScript(script);
    }

    injectInitialPdfData(fileLength: number, pdfData: Uint8Array) {
        const script = `
            async function showPdf(){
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
            showPdf()
        `
        this.webViewRef?.current?.injectJavaScript(script);
    }

    injectRangeRequestResponse(rangeId: string, chunk?: Uint8Array, type = "resolve") {
        if (type === "resolve") {

            this.injectJavaScript(`
                MPF.rangeRequestResponseHandler('${rangeId}',  new Uint8Array([${chunk}]),"resolve")
            `);
        } else {
            
        }
    }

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
        this.injectJavaScript(`MPF.highlightPageSentences('${sentenceRects}', '${pageIndex}')`);
    }

    enableTextSelection(value: boolean){
        this.injectJavaScript(`MPF.toggleTextSelection(${value})`)
    }

    highlightCurrentSentence(marker: TUtteranceMarker) {
        this.injectJavaScript(`MPF.selectSentence('vcnsen${marker.pageIndex}_${marker.sentenceIndex}')`);
    }

    highlightCurrentWord(wordBoundary: TProgressEvent, utteranceMarker: TUtteranceMarker){
        try{
            const {pageIndex} = utteranceMarker;
            const pageManager = this.documentProcessor.getPageManager(pageIndex);
            let wordMarker: TWordMarker;
            if (pageManager && pageManager instanceof PdfPageManager) {
                wordMarker = pageManager.getWordMarker(utteranceMarker.sentenceIndex, wordBoundary.start, wordBoundary.end);
                // return;
            } else {
                // wordMarker = pageManager.getWordMarker(utteranceMarker.sentenceIndex, wordBoundary.start, wordBoundary.end);
                wordMarker = {startSpanId: utteranceMarker.sentenceIndex, startSpanOffset: wordBoundary.start, endSpanId: utteranceMarker.sentenceIndex, endSpanOffset: wordBoundary.end};

            }
            this.injectJavaScript(`MPF.highlightWord('${wordMarker.startSpanId}', '${wordMarker.startSpanOffset}', '${wordMarker.endSpanId}', '${wordMarker.endSpanOffset}', ${pageIndex})`)
            // this.injectJavaScript(`MPF.highlightWordBridge('${JSON.stringify(wordMarker)}', '${pageIndex}')`)
            // console.log("wordMarker: ", wordMarker)
        } catch (e) {
            console.log(e);
        }
    }

    async getPageText(pageNumber: number, isPriority: boolean = false){
        // this.injectJavaScript(`MPF.addPageToQueue(${pageNumber}, ${isPriority})`)
        await this.getBatchPages(pageNumber, pageNumber)
    }

    getBatchPageText(start: number, end: number, requester: string) {
        this.injectJavaScript(`MPF.getBatchPagesText('${start}', '${end}', '${requester}')`);
    }

    goToPage(pageNumber: number){
        this.injectJavaScript(`MPF.currentPage = ${pageNumber}`)
    }

    searchForText(text: string){
        // Add logic to search for text
        // this.injectJavaScript(`MPF`)
    }

    changeViewerColorMode(mode: number){
        // TODO: Add logic
    }

    zoomIn(){
        // TODO: Add logic
    }

    zoomOut(){
        // TODO: Add logic
    }

    public reload(): void {
        if (this.webViewRef && this.webViewRef.current) {
            this.webViewRef.current.reload();
        }
    }
}

export default WebViewService;
