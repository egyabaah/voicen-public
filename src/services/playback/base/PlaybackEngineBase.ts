import { eventEmitter } from "@/src/components/utils/EventEmitter";
import Queue from "@/src/data-structures/Queue";
import BookService from "@/src/data/wmdb/services/BookService";
import { EventEmitterEvents } from "@/src/types/EventEmitterEvents";
import { TProgressEvent, TSentenceDetail, TSentenceLocation, TUtteranceMarker } from "@/src/types/types";
import { TextService } from "../../text/textService";
import WebViewService from "../../webview/webviewService";

export default abstract class PlaybackEngineBase {
    private bookId: string;
    protected utteranceMarkers: Queue<TUtteranceMarker> = new Queue();
    protected currentUtteranceMarker: TUtteranceMarker = {utteranceId: -1, sentenceIndex: 0, pageIndex: 0};
    protected markerPositionMap: Map<string, number> = new Map();
    protected textService: TextService;
    protected webViewService: WebViewService;
    protected uid = 0;

    constructor(bookId: string = "") {
        this.bookId = bookId;
        this.textService = TextService.getInstance();
        this.webViewService = WebViewService.getInstance();
    }
    async setBookId(bookId: string) {
        this.bookId = bookId;
        const book = await BookService.getBookById(bookId);
        if (book) {
            this.currentUtteranceMarker.pageIndex = book.lastReadPage!;
            this.currentUtteranceMarker.sentenceIndex = book.lastReadSentence!;
        }
    }
    protected reset(){
        this.utteranceMarkers.clear();
        // this.currentUtteranceMarker = {utteranceId: -1, sentenceIndex: -1, pageIndex: -1};
        this.uid = 0;
    }

    protected addSentenceBatchToUtteranceMarkers(sentenceDetailBatch: TSentenceDetail[]) {
        try{
            for (let sentenceDetail of sentenceDetailBatch) {
                this.addSentenceToUtteranceMarkers(sentenceDetail);
            }
        } catch(e){
            // TODO: Handle error
            console.log(e)
        }
    }
    protected async fetchNextSentence(){
        let nextSentence = await this.textService.getNextSentence();
        // console.log(`Next batch: ${nextSentence}`)
        if (nextSentence){
            this.addSentenceToUtteranceMarkers(nextSentence);
        }
    }
    protected async fetchPreviousSentence(){
        let previousSentence = await this.textService.getPreviousSentence();
        // console.log(`Next batch: ${previousSentence}`)
        if (previousSentence){
            // this.utteranceMarkers.enqueueFront(previousSentence)
            this.addSentenceToUtteranceMarkers(previousSentence);
        }
    }
    protected async fetchSeekForwardSentences(){
        const newSentences = await this.textService.fetchNextSentenceBatch(this.currentUtteranceMarker)
        return newSentences;
    }
    protected async fetchSeekPreviousSentences(){
        const newSentences = await this.textService.fetchPreviousSentenceBatch(this.currentUtteranceMarker)
        return newSentences;
    }
    protected enqueueUtteranceMarker(sentenceDetail: TSentenceDetail){
        const utteranceMarker: TUtteranceMarker = {
            utteranceId: this.uid++,
            pageIndex: sentenceDetail.pageIndex,
            sentenceIndex: sentenceDetail.sentenceIndex
        };
        
        // Enqueue the marker
        this.utteranceMarkers.enqueue(utteranceMarker);
    }
    async handleSelectSentence(utteranceMarker: TUtteranceMarker, shouldSelect: boolean){
        eventEmitter.emit(`${EventEmitterEvents.SELECT_TXT_SENTENCE_PREFIX}${utteranceMarker.pageIndex}${utteranceMarker.sentenceIndex}`, shouldSelect);
        if (shouldSelect){
            await this.updateBookProgress(utteranceMarker.pageIndex, utteranceMarker.sentenceIndex);
        }
    }
    async handleSentenceClicked(event: TSentenceLocation){
        // console.log(this.utteranceMarkers.getValues());
        await this.handleSentenceFinished(); 
        this.currentUtteranceMarker = {utteranceId: 0, pageIndex: event.pageIndex, sentenceIndex: event.sentenceIndex};
        await this.handleSelectSentence({pageIndex: event.pageIndex, sentenceIndex: event.sentenceIndex, utteranceId: 10}, true)
    }
    handleHighlightWord(utteranceMarker: TUtteranceMarker, event: TProgressEvent){
        eventEmitter.emit(`${EventEmitterEvents.HIGHLIGHT_TXT_WORD_PREFIX}${utteranceMarker.pageIndex}${utteranceMarker.sentenceIndex}`, event);
    }
    async updateBookProgress(pageIndex: number, sentenceIndex: number){
        console.log("UPDATING: ", this.bookId)
        await BookService.updateBook(this.bookId, { lastReadPage: pageIndex, lastReadSentence: sentenceIndex, lastReadAt: new Date(Date.now()) });
    }
    async fetchInitialSentenceBatch(pageIndex: number = 0, startSentenceIndex: number = 0) {
        // console.log("PAGE INDEX: ", pageIndex)
        let initialSentences = await this.textService.fetchSentenceBatch(pageIndex, startSentenceIndex);
        // console.log("SENTENCES: ", initialSentences)
        return initialSentences;
    }
    async handleSentenceFinished() {
        this.handleHighlightWord(this.currentUtteranceMarker, {start: -1, end: -1, utteranceId: this.currentUtteranceMarker.utteranceId})
        await this.handleSelectSentence(this.currentUtteranceMarker, false)
    }
    protected abstract addSentenceToUtteranceMarkers(sentenceDetail: TSentenceDetail): void;
    abstract play(title?: string, sentences?: TSentenceDetail[]): Promise<void>;
    abstract pause(): Promise<void>;
    abstract stop(): Promise<void>;
    abstract seek(position: number): Promise<void>;
    abstract getStatus(): PlaybackStatus;
    abstract seekForward(): Promise<void>;
    abstract seekPrevious(): Promise<void>;
    /** Speech speed */
    abstract setSpeechRate(rate: number): Promise<void>;
    abstract setPitch(value: number): Promise<void>;
}

export interface PlaybackStatus {
    isPlaying: boolean;
    position: number;
}