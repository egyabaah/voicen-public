import TrackPlayer, { RepeatMode } from 'react-native-track-player';
import Tts, { TtsEvent } from 'react-native-tts';
import { INITIAL_SPEED_STORAGE_KEY, INITIAL_PITCH_STORAGE_KEY, silentTrack } from '../../../components/others/constants';
import { TProgressEvent, TSentenceDetail, TSentenceLocation } from '../../../types/types';
import PlaybackEngineBase from '../base/PlaybackEngineBase';
import { PlaybackStatus } from '../interface/IPlaybackEngine';
import normalizeTtsRate from '@/src/components/utils/normalizeTtsRate';
import storage from '@/src/data/rnmmkv/storage';
import { CustomPlayBackState } from '@/src/types/Enums';

/**
 * Native TTS playback engine with sentence queueing and word-boundary highlighting.
 */
export class TTSEngine extends PlaybackEngineBase {
    private isPlaying: boolean = false;
    private position: number = 0;
    private isReady: boolean = false;
    // private utteranceMarkers: TUtteranceMarker[] = [];
    
    // private textService: TextService;
    // private webViewService: WebViewService;
    private currentWordStart: number = -1;
    private currentWordEnd:number = -1; 
    private currentUtteranceId: number | string = -1;

    constructor() {
        super()
        Tts.getInitStatus().then(()=>{
            this.isReady = true;
        })
        
        Tts.addEventListener("tts-start", this.handleTtsStart.bind(this));
        Tts.addEventListener("tts-progress", this.handleTtsProgress.bind(this));
        Tts.addEventListener("tts-finish", this.handleTtsFinish.bind(this));
    }
    
    // Set a custom voice by ID
    /**
     * Sets the default TTS voice id for this engine.
     */
    async setVoice(voiceId: string): Promise<void> {
        this.voiceId = voiceId;
        await Tts.setDefaultVoice(this.voiceId);
    }

    // Get a list of available voices
    /**
     * Retrieves all voices available from the device TTS engine.
     */
    async getAvailableVoices(): Promise<any[]> {
        const voices = await Tts.voices();
        return voices;
    }

    // New methods
    /**
     * Sets the default spoken language for TTS output.
     */
    async setLanguage(language: string) {
        await Tts.setDefaultLanguage(language)
    }

    /**
     * Sets the default TTS engine implementation.
     */
    async setDefaultEngine(engine: string) {
        await Tts.setDefaultEngine(engine)
    }

    /**
     * Queues a sentence and triggers native TTS speak for the marker.
     */
    protected async addSentenceToUtteranceMarkers(sentenceDetail: TSentenceDetail){
        try{
            if(sentenceDetail.sentence || sentenceDetail.pageIndex === Infinity){
                super.enqueueUtteranceMarker(sentenceDetail);
                let utteranceId = Tts.speak(sentenceDetail.sentence);
            }
            
        } catch(e){
            throw e;
        }
    }

    /**
     * Handles word-boundary progress updates and emits highlight state.
     */
    async handleTtsProgress(event: TProgressEvent) {
        if (this.currentUtteranceMarker.utteranceId !== this.currentUtteranceId || (event.start !== this.currentWordStart && event.end !== this.currentWordEnd) ) {
            this.currentWordStart = event.start;
            this.currentWordEnd = event.end;
            this.webViewService?.highlightCurrentWord(event, this.currentUtteranceMarker)
            super.handleHighlightWord(this.currentUtteranceMarker, event)
        }

    }
    // TODO: Find a better way to handle seeking;
    // For instance we can be converting tts to audio for each sentence and keeping array of it so we pass to track player to play
    /**
     * Seeks forward by fetching the next sentence batch and replaying.
     */
    async seekForward(): Promise<void> {
        await this.stop();
        const newSentences = await this.fetchSeekForwardSentences();
        await this.play("", newSentences)
    }

    /**
     * Seeks backward by fetching the previous sentence batch and replaying.
     */
    async seekPrevious(): Promise<void> {
        this.stop();
        const newSentences = await this.fetchSeekPreviousSentences();
        await this.play("", newSentences)
    }

    /**
     * Updates speech rate and restarts playback if currently active.
     */
    async setSpeechRate(rate: number): Promise<void> {
        const normalizedRate = normalizeTtsRate(rate);
        const clampedRate = Math.min(Math.max(normalizedRate, 0), 0.99);
        await Tts.setDefaultRate(clampedRate);
        if (this.isPlaying){
            await this.stop();
            await this.play();
        }
    }

    /**
     * Updates TTS pitch and restarts playback if currently active.
     */
    async setPitch(value: number): Promise<void> {
        await Tts.setDefaultPitch(value);
        if (this.isPlaying){
            await this.stop();
            await this.play();
        }
    }

    /**
     * Handles TTS utterance start events and advances marker state.
     */
    async handleTtsStart(event: TtsEvent) {
        if(this.utteranceMarkers.isEmpty()){
            return;
        }
        this.currentUtteranceMarker = this.utteranceMarkers.dequeue()!;
        await super.handleSelectSentence(this.currentUtteranceMarker, true);
        this.position++;
        this.webViewService.highlightCurrentSentence(this.currentUtteranceMarker);
        this.currentUtteranceId = this.currentUtteranceMarker.utteranceId;
        this.currentWordStart = -1;
        this.currentWordEnd = -1;
        this.fetchNextSentence();
    }
    
    /**
     * Handles TTS utterance completion and checks end-of-book transitions.
     */
    async handleTtsFinish(event: TtsEvent) {
        await super.handleSentenceFinished();
        
        const nextUtterance = this.utteranceMarkers.peek();
        if (nextUtterance?.pageIndex === Infinity){
            await super.handleOnCompleteBook();
            await this.stop()
        }
    }

    /**
     * Placeholder for TTS error event handling.
     */
    async handleTtsError(event: TtsEvent) {
        
    }

    /**
     * Starts TTS playback from the current marker or provided sentence batch.
     */
    async play(title: string = "", sentences?: TSentenceDetail[]): Promise<void> {
        const ttsRate = storage.getNumber(INITIAL_SPEED_STORAGE_KEY);
        const ttsPitch = storage.getNumber(INITIAL_PITCH_STORAGE_KEY);
        if (this.voiceId) {
            await Tts.setDefaultVoice(this.voiceId);
        }

        const normalizedRate = normalizeTtsRate(!ttsRate ||isNaN(ttsRate) ? 1.0 : ttsRate!);
        const clampedRate = Math.min(Math.max(normalizedRate, 0), 0.99);
        await Tts.setDefaultRate(clampedRate);
        await Tts.setDefaultPitch(!ttsPitch || isNaN(ttsPitch) ? 1.0 : ttsPitch!);
        const sentencesToRead = sentences || await this.fetchInitialSentenceBatch(this.currentUtteranceMarker.pageIndex, this.currentUtteranceMarker.sentenceIndex);
        await this.stop(); // Stop any existing TTS
        this.reset();
        await TrackPlayer.stop();
        await TrackPlayer.add({...silentTrack, artist: this.bookTitle || 'Voicen AI App', album: this.bookTitle || 'Voicen AI App'});
        await TrackPlayer.setRepeatMode(RepeatMode.Track);
        this.addSentenceBatchToUtteranceMarkers(sentencesToRead);
        this.isPlaying = true;

        await TrackPlayer.play();
        this.setAppPlaybackState(CustomPlayBackState.PLAYING);
    }

    /**
     * Pauses playback and clears pending utterance queue state.
     */
    async pause(): Promise<void> {
        this.isPlaying = false;
        await TrackPlayer.pause();
        await Tts.stop();  // Note: Pausing might need custom handling
        await super.handleSentenceFinished();
        this.utteranceMarkers.clear();
        this.position = 0;
        this.setAppPlaybackState(CustomPlayBackState.PAUSED);
    }

    /**
     * Stops playback and resets TTS/TrackPlayer sentence state.
     */
    async stop(): Promise<void> {
        this.isPlaying = false;
        await super.handleSentenceFinished();
        await Tts.stop();
        await TrackPlayer.reset();
        await TrackPlayer.stop();
        this.utteranceMarkers.clear();
        this.position = 0;
        this.setAppPlaybackState(CustomPlayBackState.STOPPED);
        // Tts.s
    }

    /**
     * No-op seek implementation for sentence-based TTS playback.
     */
    async seek(position: number): Promise<void> {
        // Seeking is not supported in TTS
    }

    /**
     * Returns current playback status for UI/state consumers.
     */
    getStatus(): PlaybackStatus {
        return {
            isPlaying: this.isPlaying,
            position: this.position
        };
    }
}
