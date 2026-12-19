import TrackPlayer, { Event, PlaybackActiveTrackChangedEvent, PlaybackProgressUpdatedEvent, PlaybackState, RepeatMode, State, Track } from 'react-native-track-player';
import { eventEmitter } from '@/src/components/utils/EventEmitter';
import { EventEmitterEvents } from '@/src/types/EventEmitterEvents';
import { TProgressEvent, TSentenceDetail, TSentenceLocation, TTTSError, TUtteranceMarker, TWordBoundary } from '../../../types/types';
import { periodTrack, silentTrack, TTS_DEFAULT_ERROR_DISPLAY_KEY } from '../../../components/others/constants';
import PlaybackEngineBase from '../base/PlaybackEngineBase';
import { PlaybackStatus } from '../interface/IPlaybackEngine';
import storage from '@/src/data/rnmmkv/storage';
import { INITIAL_SPEED_STORAGE_KEY } from '../../../components/others/constants';
import FileService from '../../io/FileService';
import { CloudTTSDownloaderService } from '../helpers/CloudTTSDownloader';
import Queue from '@/src/data-structures/Queue';
import { CustomPlayBackState } from '@/src/types/Enums';


/**
 * TrackPlayer-backed engine that plays generated cloud TTS audio tracks.
 */
export class TrackPlayerEngine extends PlaybackEngineBase {
    private isPlaying: boolean = false;
    private position: number = 0;
    private currentWordStart: number = -1;
    private currentWordEnd: number = -1;
    private currentUtteranceId: number | string = -1;
    private currentWordBoundaries: TWordBoundary[] = [];
    private shouldFetchNextSentences: boolean = true;
    private currentWordBoundary: TWordBoundary | null = null;
    private lastHandledTrackUrl: null | string = null;
    private lastHandledIndex: null | number = null;
    private cloudTTSDownloader: CloudTTSDownloaderService = CloudTTSDownloaderService.getInstance();
    private stopped: boolean = false;

    // --- Queue State ---
    // Queue for sentence details waiting for TTS generation and adding to TrackPlayer
    private sentenceProcessingQueue = new Queue<TSentenceDetail>();
    // Queue for utterance markers corresponding to tracks successfully added to TrackPlayer
    // This replaces the direct usage of this.utteranceMarkers from PlaybackEngineBase for playback sequence logic
    // private readyUtteranceMarkers = new Queue<TUtteranceMarker>();
    private isProcessingSentenceQueue: boolean = false;
    private prefetchThreshold: number = 5; // How many tracks ahead to prepare
    private isEndOfBook: boolean = false; // Flag to stop fetching
    private trackPlayerSubscriptions: Array<{ remove: () => void }> = [];

    constructor() {
        super();
        this.setupEventListeners();
    }

    /**
     * Registers TrackPlayer listeners used to synchronize playback and UI state.
     */
    private setupEventListeners() {
        this.trackPlayerSubscriptions = [
            TrackPlayer.addEventListener(Event.PlaybackActiveTrackChanged, this.handleTrackChanged.bind(this)),
            TrackPlayer.addEventListener(Event.PlaybackState, this.handlePlaybackState.bind(this)),
            TrackPlayer.addEventListener(Event.PlaybackProgressUpdated, this.handlePlaybackProgress.bind(this)),
        ];
    }

    /**
     * Removes registered TrackPlayer listeners before running base cleanup.
     */
    public async cleanup(): Promise<void> {
        for (const subscription of this.trackPlayerSubscriptions) {
            subscription.remove();
        }
        this.trackPlayerSubscriptions = [];
        await super.cleanup();
    }

    

    /**
     * Handles active-track transitions and prepares utterance/highlight state.
     */
    private async handleTrackChanged(event: PlaybackActiveTrackChangedEvent) {
        if (this.lastHandledIndex === event.index && this.lastHandledTrackUrl === event.track?.url) {
            return;
        }

        // If we are done playing all sentences or if there is no current track or if the current track is a silent track
        if (event.index !== undefined && !this.utteranceMarkers.isEmpty() && (event.index % 2 !== 0 && event.index !== 0)) {
            await this.handleTtsFinish();
            this.lastHandledTrackUrl = event.track?.url || null;
            this.lastHandledIndex = event.index;
            // this.currentUtteranceId = -1;
            this.currentUtteranceMarker = this.utteranceMarkers.dequeue()!;
            if (!this.currentUtteranceMarker || this.currentUtteranceMarker.pageIndex === Infinity || this.currentUtteranceMarker.utteranceId === undefined || this.currentUtteranceMarker.utteranceId === "") {
                await this.stop();
                return;
            }
            await super.handleSelectSentence(this.currentUtteranceMarker, true);
            this.position++;
            this.webViewService.highlightCurrentSentence(this.currentUtteranceMarker);
            let wordBoundary;
            if (this.currentUtteranceMarker.jsonPath){
                wordBoundary = await FileService.readJsonFile(this.currentUtteranceMarker.jsonPath)
            } else {
                return;
            }
            this.currentWordBoundaries = wordBoundary || [];
            this.currentWordStart = -1;
            this.currentWordEnd = -1;
            this.currentWordBoundary = null;
            this.currentUtteranceId = this.currentUtteranceMarker.utteranceId;
            do { 
                try {
                    await this.fetchNextSentence();
                } catch (error) {
                    console.error("Error fetching next sentence:", error);
                    break;
                }
            } while (this.utteranceMarkers.getCount() + this.sentenceProcessingQueue.getCount() < this.prefetchThreshold)
            return;
        }
    }

    /**
     * Maps TrackPlayer state changes to internal and Redux playback states.
     */
    private async handlePlaybackState(state: PlaybackState) {
        if (state.state === State.Playing || state.state === State.Buffering || state.state === State.Loading || state.state === State.Ready){
            if (!this.isPlaying) {
                this.isPlaying = true;
                this.setAppPlaybackState(CustomPlayBackState.PLAYING);
            }
        }  else if (state.state === State.Ended) {
            this.isPlaying = false;
            this.setAppPlaybackState(CustomPlayBackState.BUFFERING);
        } else{
            this.isPlaying = false;
            // await super.handleSentenceFinished();
            // await TrackPlayer.skipToNext();
        }
    }

    // Set a custom voice by ID
    /**
     * Sets voice id used for cloud TTS generation.
     */
    async setVoice(voiceId: string): Promise<void> {
        this.voiceId = voiceId;
    }



    /**
     * Handles playback progress to synchronize per-word highlighting.
     */
    async handlePlaybackProgress(event: PlaybackProgressUpdatedEvent) {

        if (event.track % 2 === 0) {
            // await this.handleTtsFinish();
            return;
        }
        // Do something with event.position, event.duration, etc.
        // if ()
        const positionMs = event.position * 1000;

        if (this.currentWordBoundary && positionMs <= this.currentWordBoundary.audioOffset + this.currentWordBoundary.duration) {
            return;
        }

        const matchingWord = this.currentWordBoundaries.find(word => {
            const start = word.audioOffset;
            const end = word.audioOffset + word.duration; // convert to ms
            return positionMs >= start && positionMs <= end && word.boundaryType === "WordBoundary";
        });


        if (matchingWord) {
            if (this.currentUtteranceMarker.utteranceId !== this.currentUtteranceId || (matchingWord.wordStart !== this.currentWordStart && matchingWord.wordEnd !== this.currentWordEnd) ) {
                this.currentWordBoundary = matchingWord;
                this.currentWordStart = matchingWord.wordStart;
                this.currentWordEnd = matchingWord.wordEnd;
                // eventEmitter.emit("highlightWordTxt", {...event, ...this.currentUtteranceMarker});
                // eventEmitter.emit(`highlightWordTxt${this.currentUtteranceMarker.pageIndex}${this.currentUtteranceMarker.sentenceIndex}`, {...event, ...this.currentUtteranceMarker});
                
                // eventEmitter.emit(`${EventEmitterEvents.HIGHLIGHT_TXT_WORD_PREFIX}${this.currentUtteranceMarker.pageIndex}${this.currentUtteranceMarker.sentenceIndex}`, event);
                this.webViewService?.highlightCurrentWord(
                    {start: this.currentWordStart, end: this.currentWordEnd, utteranceId: this.currentUtteranceId}, 
                    this.currentUtteranceMarker
                )
                super.handleHighlightWord(
                    this.currentUtteranceMarker,
                    {start: this.currentWordStart, end: this.currentWordEnd, utteranceId: this.currentUtteranceId}
                )
            }
        }
    }

    /**
     * Handles sentence completion and checks for end-of-book transitions.
     */
    private async handleTtsFinish() {
        // eventEmitter.emit(`${EventEmitterEvents.HIGHLIGHT_TXT_WORD_PREFIX}${this.currentUtteranceMarker.pageIndex}${this.currentUtteranceMarker.sentenceIndex}`, {start: -1, end: -1, utteranceId: this.currentUtteranceMarker.utteranceId});
        // eventEmitter.emit(`${EventEmitterEvents.SELECT_TXT_SENTENCE_PREFIX}${this.currentUtteranceMarker.pageIndex}${this.currentUtteranceMarker.sentenceIndex}`, false);

        await super.handleSentenceFinished();
        
        const nextUtterance = this.utteranceMarkers.peek();
        if (nextUtterance?.pageIndex === Infinity){
            await this.stop()
            await super.handleOnCompleteBook();
        }
    }

    // --- Core Queue Processing Logic ---

    /** Starts the background process of handling sentences in the queue */
    private async startSentenceQueueProcessing(): Promise<void> {
        if (this.isProcessingSentenceQueue) {
            return; // Already running
        }
        this.isProcessingSentenceQueue = true;

        while (!this.sentenceProcessingQueue.isEmpty()) {
            // if (!this.isPlaying && !this.sentenceProcessingQueue.isEmpty()) {
            //     // Keep isProcessingSentenceQueue = true, will resume on next play()
            //     await TrackPlayer.play();
            //     // return;
            // }

            const sentenceDetail = this.sentenceProcessingQueue.peek();
            if (!sentenceDetail) continue; // Should not happen with isEmpty check, but safety first

            try {
                // This function now handles TTS generation and adding the track
                await this.processSentence(sentenceDetail);
                this.sentenceProcessingQueue.dequeue();
                // Check stop condition before processing next item
                if (!this.isPlaying && !this.stopped) {
                    // const playbackState = await TrackPlayer.getPlaybackState();
                    // // await this.stop();
                    // const queue = await TrackPlayer.getQueue();
                    await TrackPlayer.skipToNext()
                    // const currentIndex = await TrackPlayer.getActiveTrackIndex();
                }
            } catch (error: any) {
                // console.error(`Error processing sentence ${sentenceDetail.sentenceIndex}:`, error);
                // Only stop and emit error if at the last index and shouldStopOnError is true
                const queue = await TrackPlayer.getQueue();
                const currentIndex = await TrackPlayer.getActiveTrackIndex();
                const isLastAudio = !currentIndex || currentIndex >= queue.length - 2;
                if (isLastAudio || currentIndex === undefined) {
                    const errorDisplayKey = error.errorDisplayKey || TTS_DEFAULT_ERROR_DISPLAY_KEY
                    eventEmitter.emit(EventEmitterEvents.TTS_ERROR, errorDisplayKey);
                    await this.stop();
                    this.sentenceProcessingQueue.clear()
                    this.isProcessingSentenceQueue = false;
                    return;
                }
                // Break since playing of next sentence in track player will always add new sentence
                // Then restart the queue processing
                // break;
                this.isProcessingSentenceQueue = false;
                    return;
            }
        }

        this.isProcessingSentenceQueue = false;

        // Check if we hit the end and need to add a final marker
        if (this.isEndOfBook && this.isPlaying) {
            // Optional: Add a final silent track or marker to signal completion?
        }
    }

    /**
     * Generates TTS audio for a sentence and appends resulting tracks to TrackPlayer.
     */
    private async processSentence(sentenceDetail: TSentenceDetail) {
        try {
            const utteranceMarker = super.enqueueUtteranceMarker(sentenceDetail);
                // Enqueue the marker *before* await, using data from sentenceDetail
                // This marker is used for UI highlighting and tracking progress
                if (!utteranceMarker) {
                    console.error("Failed to enqueue base utterance marker for sentence:", sentenceDetail.sentenceIndex);
                    const ttsError: TTTSError = {
                        error: new Error("CGTSEFE01: " + "Utterance marker addition failed"),
                        errorDisplayKey: "tts.unknown_error"
                    };
                    throw ttsError;
                    // return; // Cannot proceed without the base marker
                }
                // if (utteranceMarker.pageIndex) {
                if (utteranceMarker.utteranceId === "" || utteranceMarker.pageIndex === Infinity || !utteranceMarker.sentence) {
                    await TrackPlayer.add([periodTrack, periodTrack]);
                    return;
                }
                // For TrackPlayer, we'll handle the actual playback in the play method
                const localAudioPath = await this.cloudTTSDownloader.generateTTS(
                    {voiceModel: this.voiceId || "0", text: sentenceDetail.sentence, language: 'en-US'}, 
                    {bookId: this.bookId, marker: utteranceMarker, voiceModel: this.voiceId || "0"}
                );
    
                const track: Track = {
                    url: `file://${localAudioPath}`, // Ensure correct format for local files
                    title: 'Voicen AI',
                    artist: this.bookTitle || 'Voicen AI App',
                    album: this.bookTitle || 'Voicen AI App',
                    artwork: require('../../../assets/images/icon.png'),
                };
    
                // Remove old queue if TrackPlayer is not playing
                // if (!this.isPlaying){
                //     await this.stop();
                // }
                // Add silent track first, then the actual track
                    // This maintains the pattern: index 0=silent, 1=real, 2=silent, 3=real...
                await TrackPlayer.add([{...periodTrack, artist: this.bookTitle || 'Voicen AI App', album: this.bookTitle || 'Voicen AI App'}, track]);
                // await TrackPlayer.add([track]);
                
        } catch (error: any) {
            throw error; // Re-throw to be caught by startSentenceQueueProcessing
        }
    }

    

    /** Handles TTS generation and adds the track to TrackPlayer */
    protected async addSentenceToUtteranceMarkers(sentenceDetail: TSentenceDetail) {
        try {
            if (sentenceDetail.sentence || sentenceDetail.pageIndex === Infinity) {
                this.sentenceProcessingQueue.enqueue(sentenceDetail);
                // Define utteranceMarker before using it
                const utteranceMarker: TUtteranceMarker = {
                    sentenceIndex: sentenceDetail.sentenceIndex,
                    pageIndex: sentenceDetail.pageIndex,
                    utteranceId: "",
                    sentence: sentenceDetail.sentence,
                };
                if (sentenceDetail.sentence) {
                    try {
                        // Prefetch TTS in the background (do not await)
                        this.cloudTTSDownloader.enqueueSingleTTSGeneration(
                            {voiceModel: this.voiceId || "0", text: sentenceDetail.sentence, language: 'en-US'},
                            {bookId: this.bookId, marker: utteranceMarker, voiceModel: this.voiceId || "0"}
                        );
                    } catch (err) {
                        console.error("Prefetching error:", err);
                    }
                }
                this.startSentenceQueueProcessing();
            }
        } catch (e) {
            throw e;
        }
    }

    /**
     * Seeks forward by rebuilding playback from the next sentence batch.
     */
    async seekForward(): Promise<void> {
        // TODO: Just skip forward
        await this.stop();
        const newSentences = await this.fetchSeekForwardSentences();
        await this.play("", newSentences);
    }

    /**
     * Seeks backward by rebuilding playback from the previous sentence batch.
     */
    async seekPrevious(): Promise<void> {
        await this.stop();
        const newSentences = await this.fetchSeekPreviousSentences();
        await this.play("", newSentences);
    }

    /**
     * Sets playback rate in TrackPlayer.
     */
    async setSpeechRate(rate: number): Promise<void> {
        await TrackPlayer.setRate(rate);
        // if (this.isPlaying) {
        //     // await this.stop();
        //     // await this.play();
        // }
    }

    /**
     * No-op pitch setter because TrackPlayer does not support pitch changes.
     */
    async setPitch(value: number): Promise<void> {
        // TrackPlayer doesn't support pitch changes
        // if (this.isPlaying) {
        //     await this.stop();
        //     await this.play();
        // }
    }

    // async _handleSentenceClicked(event: TSentenceLocation): Promise<void> {
    //     await this.stop();
    //     await super._handleSentenceClicked(event);
    //     await this.play();
    // }

    /**
     * Starts TrackPlayer playback and bootstraps queue prefetching state.
     */
    async play(title: string = "", sentences?: TSentenceDetail[]): Promise<void> {
        try {

            const rate = storage.getNumber(INITIAL_SPEED_STORAGE_KEY) || 1.0;
            await TrackPlayer.setRate(isNaN(rate) || !rate ? 1.0 : rate!);
            if (this.voiceId) {
            }
    
            const sentencesToRead = sentences || await this.fetchInitialSentenceBatch(
                this.currentUtteranceMarker.pageIndex,
                this.currentUtteranceMarker.sentenceIndex,
                this.prefetchThreshold
            );
    
            // await this.stop();
            this.reset();
            await TrackPlayer.reset();
            await TrackPlayer.stop();
            await TrackPlayer.setRepeatMode(RepeatMode.Off);
            this.cloudTTSDownloader.resetTTSState();
    
            this.stopped = false;
            // await TrackPlayer.add(silentTrack);
            // await TrackPlayer.setRepeatMode(RepeatMode.Track);
            // Reset TrackPlayer and add initial silent track
    
            // Add initial sentences to the processing queue
            if (sentencesToRead && sentencesToRead.length > 0) {
                sentencesToRead.forEach(s => this.addSentenceToUtteranceMarkers(s));
            } 
    
            // Start processing the queue in the background
            // this.startSentenceQueueProcessing();
    
            
            await TrackPlayer.play();
            this.setAppPlaybackState(CustomPlayBackState.PLAYING);
        } catch (e) {
            console.error("Player Error:", e);
        }
        
    }

    /**
     * Pauses playback and transitions engine to a stopped queue state.
     */
    async pause(): Promise<void> {
        this.isPlaying = false;
        this.stopped = true;
        await TrackPlayer.pause();
        await this.stop()
        this.setAppPlaybackState(CustomPlayBackState.PAUSED);
        // await super.handleSentenceFinished();
        // this.utteranceMarkers.clear();
        // this.position = 0;
    }

    /**
     * Stops playback and clears all queued markers, tracks, and downloader state.
     */
    async stop(): Promise<void> {
        this.isPlaying = false;
        this.stopped = true;
        await super.handleSentenceFinished();
        await TrackPlayer.stop();
        await TrackPlayer.reset();
        this.isProcessingSentenceQueue = false;
        this.sentenceProcessingQueue.clear();
        this.isProcessingSentenceQueue = false;
        this.utteranceMarkers.clear();
        this.cloudTTSDownloader.resetTTSState();
        this.currentWordBoundaries = [];
        this.currentWordBoundary = null;
        this.lastHandledIndex  = null;
        this.lastHandledTrackUrl = null;
        this.position = 0;
        this.setAppPlaybackState(CustomPlayBackState.STOPPED);
    }

    /**
     * Seeks within the current TrackPlayer track position.
     */
    async seek(position: number): Promise<void> {
        await TrackPlayer.seekTo(position);
    }

    /**
     * Returns current playback status for consumers.
     */
    getStatus(): PlaybackStatus {
        return {
            isPlaying: this.isPlaying,
            position: this.position
        };
    }
}
