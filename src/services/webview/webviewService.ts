import React from 'react';
import { WebView } from 'react-native-webview';
import { TProgressEvent, TUtteranceMarker } from '../../types/types';
import DocumentProcessor from '../processors/document/DocumentProcessor';
import PdfPageManager from '../processors/document/helpers/PdfPageManager';
import { TWordMarker } from '../processors/document/helpers/types';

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

    injectJavaScript(script: string) {
        // console.log(script)
        this.webViewRef?.current?.injectJavaScript(script);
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

    getPageText(pageNumber: number, isPriority: boolean = false){
        this.injectJavaScript(`MPF.addPageToQueue(${pageNumber}, ${isPriority})`)
    }

    getBatchPageText(start: number, end: number) {
        this.injectJavaScript(`MPF.getBatchPagesText('${start}', '${end}')`);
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
