import { eventEmitter } from "@/src/components/utils/EventEmitter";
import Queue from "@/src/data-structures/Queue";
import BookService from "@/src/data/wmdb/services/BookService";
import { EventEmitterEvents } from "@/src/types/EventEmitterEvents";
import { TProgressEvent, TSentenceDetail, TSentenceLocation, TUtteranceMarker } from "@/src/types/types";
import { TextService } from "../../text/textService";
import WebViewService from "../../webview/webviewService";
import { BookFields } from "@/src/data/wmdb/enums/ModelFields";
import NetInfo, { NetInfoState, NetInfoSubscription } from '@react-native-community/netinfo';
import { store } from '@/src/state/redux/store';
import { setAppPlaybackState } from '@/src/state/redux/player/playerSlice';
import { CustomPlayBackState } from '@/src/types/Enums';


/**
 * Base abstraction for playback engines handling sentence queues and reading progress.
 */
export default abstract class PlaybackEngineBase {
    protected bookId: string;
    protected utteranceMarkers: Queue<TUtteranceMarker> = new Queue();
    protected currentUtteranceMarker: TUtteranceMarker = {utteranceId: -1, sentenceIndex: 0, pageIndex: 0, sentence: ""};
    protected markerPositionMap: Map<string, number> = new Map();
    protected textService: TextService;
    protected webViewService: WebViewService;
    protected uid = 0;
    protected voiceId: string | null = null;
    protected isInternetAvailable = true;
    protected netInfoSubscription: NetInfoSubscription;
    protected bookTitle: string = "";

    constructor(bookId: string = "") {
        this.bookId = bookId;
        this.textService = TextService.getInstance();
        this.webViewService = WebViewService.getInstance();
        this.netInfoSubscription = NetInfo.addEventListener(this.handleConnectionChange.bind(this));
        eventEmitter.on(`${EventEmitterEvents.TXT_SENTENCE_CLICKED}`, async (event: TSentenceLocation)=>{
            // console.log("HERE")
            this.handleSentenceClicked(event);
        })

    }

    /**
     * Updates internet availability state from NetInfo subscription events.
     */
    private async handleConnectionChange(state: NetInfoState){
        if (state.isConnected === true && state.isInternetReachable === true){
            this.isInternetAvailable = true;
        } else {
            this.isInternetAvailable = false;
        }

    }

    /**
     * Returns the current utterance marker used by playback/highlighting.
     */
    getCurrentUtteranceMarker() {
        return this.currentUtteranceMarker;
    }

    /**
     * Re-highlights the last read sentence in the reading surface.
     */
    highlightLastReadSentence() {
        this.webViewService.highlightCurrentSentence(this.currentUtteranceMarker);
    }

    /**
     * Sets playback context for a book and restores persisted reading position.
     */
    async setBookId(bookId: string) {
        this.bookId = bookId;
        const book = await BookService.getBookById(bookId);
        if (book) {
            this.currentUtteranceMarker.pageIndex = book.lastReadPage!;
            this.currentUtteranceMarker.sentenceIndex = book.lastReadSentence!;
            this.bookTitle = book.title!;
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

    /**
     * Clears queued utterances and resets internal id counters.
     */
    protected reset(){
        this.utteranceMarkers.clear();
        // this.currentUtteranceMarker = {utteranceId: -1, sentenceIndex: -1, pageIndex: -1};
        this.uid = 0;
    }

    /**
     * Stops playback and unregisters sentence-click listeners.
     */
    public async cleanup(){
        eventEmitter.removeAllListeners(`${EventEmitterEvents.TXT_SENTENCE_CLICKED}`);
        await this.stop();
        // return this.netInfoSubscription;
    }

    /**
     * Appends a batch of sentence details to the utterance marker queue.
     */
    protected async addSentenceBatchToUtteranceMarkers(sentenceDetailBatch: TSentenceDetail[]) {
        try{
            for (let sentenceDetail of sentenceDetailBatch) {
                await this.addSentenceToUtteranceMarkers(sentenceDetail);
            }
        } catch(e){
            // TODO: Handle error
            console.log(e);
        }
    }

    /**
     * Fetches and enqueues the next sentence marker (or completion sentinel).
     */
    protected async fetchNextSentence(){
        let nextSentence = await this.textService.getNextSentence();
        // console.log(`Next batch: ${nextSentence}`)
        if (nextSentence){
            await this.addSentenceToUtteranceMarkers(nextSentence);
        }
        else if (nextSentence === null) {
            await this.addSentenceToUtteranceMarkers({
                sentenceIndex: Infinity,
                pageIndex: Infinity,
                sentence: ""
            })
        }
    }

    /**
     * Fetches and enqueues the previous sentence marker when available.
     */
    protected async fetchPreviousSentence(){
        let previousSentence = await this.textService.getPreviousSentence();
        // console.log(`Next batch: ${previousSentence}`)
        if (previousSentence){
            // this.utteranceMarkers.enqueueFront(previousSentence)
            await this.addSentenceToUtteranceMarkers(previousSentence);
        }
    }

    /**
     * Fetches sentence batch used for forward seek operations.
     */
    protected async fetchSeekForwardSentences(){
        const newSentences = await this.textService.fetchNextSentenceBatch(this.currentUtteranceMarker)
        return newSentences;
    }

    /**
     * Fetches sentence batch used for backward seek operations.
     */
    protected async fetchSeekPreviousSentences(){
        const newSentences = await this.textService.fetchPreviousSentenceBatch(this.currentUtteranceMarker)
        return newSentences;
    }

    /**
     * Wraps a sentence detail as an utterance marker and enqueues it.
     */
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
        return utteranceMarker;
    }

    /**
     * Handles sentence selection updates and persists reading progress when required.
     */
    async handleSelectSentence(utteranceMarker: TUtteranceMarker, shouldSelect: boolean){
        // eventEmitter.emit(`${EventEmitterEvents.SELECT_TXT_SENTENCE_PREFIX}${utteranceMarker.pageIndex}${utteranceMarker.sentenceIndex}`, shouldSelect);
        // async handleSentenceClicked(event: TSentenceLocation): Promise<void> {
            // await this.stop();
            // await this.handleSentenceClicked({pageIndex: utteranceMarker.pageIndex, sentenceIndex: utteranceMarker.sentenceIndex});
        // }
        // console.log("HSS SELECTING: ", utteranceMarker)
        if (shouldSelect){
            await this.updateBookProgress(utteranceMarker.pageIndex, utteranceMarker.sentenceIndex);
        }
    }

    /**
     * Handles user sentence-click events by restarting playback at the selected marker.
     */
    async handleSentenceClicked(event: TSentenceLocation): Promise<void> {
        // console.log("HERE");
        // console.log(event);
        await this.stop();
        await this._handleSentenceClicked(event);
        await this.play();
    }

    /**
     * Internal sentence-click handler that repositions current utterance state.
     */
    async _handleSentenceClicked(event: TSentenceLocation){
        // console.log(this.utteranceMarkers.getValues());
        // console.log("HSC CLICKED: ", event)
        this.currentUtteranceMarker = {utteranceId: 0, pageIndex: event.pageIndex, sentenceIndex: event.sentenceIndex, sentence: ""};
        await this.handleSentenceFinished();
        await this.handleSelectSentence({pageIndex: event.pageIndex, sentenceIndex: event.sentenceIndex, utteranceId: 10, sentence: ""}, true)
    }

    /**
     * Emits current-word highlight information for UI synchronization.
     */
    handleHighlightWord(utteranceMarker: TUtteranceMarker, event: TProgressEvent){
        // console.log("HHW HIGHLIGHTING: ", utteranceMarker)
        eventEmitter.emit(`${EventEmitterEvents.HIGHLIGHT_TXT_WORD_PREFIX}${utteranceMarker.pageIndex}${utteranceMarker.sentenceIndex}`, event);
    }

    /**
     * Persists the latest reading position for the current book.
     */
    async updateBookProgress(pageIndex: number, sentenceIndex: number){
        // console.log("UPDATING: ", this.bookId)
        await BookService.updateBook(this.bookId, { lastReadPage: pageIndex, lastReadSentence: sentenceIndex, lastReadAt: new Date(Date.now()) });
    }

    /**
     * Fetches the initial sentence batch for playback bootstrap.
     */
    async fetchInitialSentenceBatch(pageIndex: number = 0, startSentenceIndex: number = 0, batchSize?: number) {
        // console.log("PAGE INDEX: ", pageIndex)
        let initialSentences = await this.textService.fetchSentenceBatch(pageIndex, startSentenceIndex, batchSize);
        // console.log("SENTENCES: ", initialSentences)
        return initialSentences;
    }

    /**
     * Finalizes sentence playback state and clears transient highlights.
     */
    async handleSentenceFinished() {
        if (!this.currentUtteranceMarker || this.currentUtteranceMarker.pageIndex === Infinity) {
            this.currentUtteranceMarker = {utteranceId: -1, sentenceIndex: 0, pageIndex: 0, sentence: ""};
        }
        // console.log(".......................jkkjh", this.currentUtteranceMarker)
        this.handleHighlightWord(this.currentUtteranceMarker, {start: -1, end: -1, utteranceId: this.currentUtteranceMarker.utteranceId})
        await this.handleSelectSentence(this.currentUtteranceMarker, false)
    }

    /**
     * Marks the current book as complete and emits completion events.
     */
    async handleOnCompleteBook() {
        await BookService.updateBook(this.bookId, {[BookFields.READ_PROGRESS]: 100})
        eventEmitter.emit(EventEmitterEvents.BOOK_COMPLETED, this.bookId)
    }

    /**
     * Returns the currently selected voice id.
     */
    getVoice(): string | null {
        return this.voiceId
    }
    protected abstract addSentenceToUtteranceMarkers(sentenceDetail: TSentenceDetail): Promise<void>;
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
    abstract setVoice(voiceId: string): Promise<void>;
    // abstract getVoice(voiceId: string): string | null;

    /**
     * Updates global Redux playback state for UI consumers.
     */
    protected setAppPlaybackState(state: CustomPlayBackState) {
        store.dispatch(setAppPlaybackState(state));
    }
}

/**
 * Engine playback status payload containing activity and position.
 */
export interface PlaybackStatus {
    isPlaying: boolean;
    position: number;
}