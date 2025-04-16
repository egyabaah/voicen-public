import { eventEmitter } from "@/src/components/utils/EventEmitter";
import Queue from "@/src/data-structures/Queue";
import BookService from "@/src/data/wmdb/services/BookService";
import { EventEmitterEvents } from "@/src/types/EventEmitterEvents";
import { TProgressEvent, TSentenceDetail, TSentenceLocation, TUtteranceMarker } from "@/src/types/types";
import { TextService } from "../../text/textService";
import WebViewService from "../../webview/webviewService";
import { BookFields } from "@/src/data/wmdb/enums/ModelFields";

export default abstract class PlaybackEngineBase {
    protected bookId: string;
    protected utteranceMarkers: Queue<TUtteranceMarker> = new Queue();
    protected currentUtteranceMarker: TUtteranceMarker = {utteranceId: -1, sentenceIndex: 0, pageIndex: 0, sentence: ""};
    protected markerPositionMap: Map<string, number> = new Map();
    protected textService: TextService;
    protected webViewService: WebViewService;
    protected uid = 0;

    constructor(bookId: string = "") {
        this.bookId = bookId;
        this.textService = TextService.getInstance();
        this.webViewService = WebViewService.getInstance();
    }
    getCurrentUtteranceMarker() {
        return this.currentUtteranceMarker;
    }

    highlightLastReadSentence() {
        this.webViewService.highlightCurrentSentence(this.currentUtteranceMarker);
    }
    async setBookId(bookId: string) {
        this.bookId = bookId;
        const book = await BookService.getBookById(bookId);
        if (book) {
            this.currentUtteranceMarker.pageIndex = book.lastReadPage!;
            this.currentUtteranceMarker.sentenceIndex = book.lastReadSentence!;
            // this.highlightLastReadSentence();
            if (this.currentUtteranceMarker.pageIndex === 0 && this.currentUtteranceMarker.sentenceIndex === 0){
                this.reset();
                return;
            }
            const currentSentence = await this.textService.fetchSentenceBatch(
                this.currentUtteranceMarker.pageIndex, 
                this.currentUtteranceMarker.sentenceIndex, 
                1
            )
            if (currentSentence[0]){
                this.currentUtteranceMarker = {
                    utteranceId: 0,
                    ...currentSentence[0]
                }
            }
        }
        this.reset();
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
            console.log(e);
        }
    }
    protected async fetchNextSentence(){
        let nextSentence = await this.textService.getNextSentence();
        // console.log(`Next batch: ${nextSentence}`)
        if (nextSentence){
            this.addSentenceToUtteranceMarkers(nextSentence);
        }
        else if (nextSentence === null) {
            this.utteranceMarkers.enqueue({
                utteranceId: "",
                sentenceIndex: Infinity,
                pageIndex: Infinity,
                sentence: ""
            })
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
            ...sentenceDetail
            // pageIndex: sentenceDetail.pageIndex,
            // sentenceIndex: sentenceDetail.sentenceIndex,
            // sentence: sentenceDetail.sentence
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
        this.currentUtteranceMarker = {utteranceId: 0, pageIndex: event.pageIndex, sentenceIndex: event.sentenceIndex, sentence: ""};
        await this.handleSelectSentence({pageIndex: event.pageIndex, sentenceIndex: event.sentenceIndex, utteranceId: 10, sentence: ""}, true)
    }
    handleHighlightWord(utteranceMarker: TUtteranceMarker, event: TProgressEvent){
        eventEmitter.emit(`${EventEmitterEvents.HIGHLIGHT_TXT_WORD_PREFIX}${utteranceMarker.pageIndex}${utteranceMarker.sentenceIndex}`, event);
    }
    async updateBookProgress(pageIndex: number, sentenceIndex: number){
        // console.log("UPDATING: ", this.bookId)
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

    async handleOnCompleteBook() {
        await BookService.updateBook(this.bookId, {[BookFields.READ_PROGRESS]: 100})
        eventEmitter.emit(EventEmitterEvents.BOOK_COMPLETED, this.bookId)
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