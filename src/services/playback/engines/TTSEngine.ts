import { eventEmitter } from '@/src/components/utils/EventEmitter';
import { EventEmitterEvents } from '@/src/types/EventEmitterEvents';
import TrackPlayer, { RepeatMode } from 'react-native-track-player';
import Tts, { TtsEvent } from 'react-native-tts';
import { INITIAL_SPEED_STORAGE_KEY, INITIAL_PITCH_STORAGE_KEY, silentTrack } from '../../../components/others/constants';
import { TProgressEvent, TSentenceDetail, TSentenceLocation } from '../../../types/types';
import PlaybackEngineBase from '../base/PlaybackEngineBase';
import { PlaybackStatus } from '../interface/IPlaybackEngine';
import normalizeTtsRate from '@/src/components/utils/normalizeTtsRate';
import storage from '@/src/data/rnmmkv/storage';
import { CustomPlayBackState } from '@/src/types/Enums';




// export class TTSEngine implements IPlaybackEngine {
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
        // this.init();
        Tts.getInitStatus().then(()=>{
            this.isReady = true;
        })
        
        Tts.addEventListener("tts-start", this.handleTtsStart.bind(this));
        Tts.addEventListener("tts-progress", this.handleTtsProgress.bind(this));
        Tts.addEventListener("tts-finish", this.handleTtsFinish.bind(this));
        // Tts.addEventListener("tts-error", this.handleTtsError);
    //     eventEmitter.on(`${EventEmitterEvents.TXT_SENTENCE_CLICKED}`, async (event: TSentenceLocation)=>{
    //         // console.log("HERE")
    //         this.handleSentenceClicked(event)
    //     })
    }
    
    

    
    // Set a custom voice by ID
    async setVoice(voiceId: string): Promise<void> {
        this.voiceId = voiceId;
        await Tts.setDefaultVoice(this.voiceId);
    }
    // getVoice(): string | null {
    //     return this.voiceId
    // }

    // Get a list of available voices
    async getAvailableVoices(): Promise<any[]> {
        const voices = await Tts.voices();
        return voices;
    }

    // New methods
    async setLanguage(language: string) {
        await Tts.setDefaultLanguage(language)
    }

    async setDefaultEngine(engine: string) {
        await Tts.setDefaultEngine(engine)
    }

    
    protected async addSentenceToUtteranceMarkers(sentenceDetail: TSentenceDetail){
        try{
            // console.log(sentenceDetail)
            if(sentenceDetail.sentence || sentenceDetail.pageIndex === Infinity){
                super.enqueueUtteranceMarker(sentenceDetail);
                let utteranceId = Tts.speak(sentenceDetail.sentence);
            }
            
        } catch(e){
            throw e;
        }
    }

    async handleTtsProgress(event: TProgressEvent) {
        // const wordBoundary
        // console.log(event)
        // console.log(this.currentUtteranceMarker)
        // if (this.dispatch) {
        //     this.dispatch(setCurrentHighlightMarker({ currentPageIndex: this.currentUtteranceMarker.pageIndex, currentSentenceIndex: this.currentUtteranceMarker.sentenceIndex, currentWordStartIndex: event.start, currentWordEndIndex: event.end }));
        // }

        // console.log(`UTTERANCE ID: ${this.currentUtteranceId}, ${this.currentUtteranceMarker.utteranceId}`)
        // console.log(`START: ${this.currentWordStart}, ${event.start}`)
        // console.log(`END: ${this.currentWordEnd}, ${event.end}`)
        // console.log(`UTTERANCE ID: ${this.currentUtteranceId}, ${this.currentUtteranceMarker.utteranceId}`)
        if (this.currentUtteranceMarker.utteranceId !== this.currentUtteranceId || (event.start !== this.currentWordStart && event.end !== this.currentWordEnd) ) {
            this.currentWordStart = event.start;
            this.currentWordEnd = event.end;
            // eventEmitter.emit("highlightWordTxt", {...event, ...this.currentUtteranceMarker});
            // eventEmitter.emit(`highlightWordTxt${this.currentUtteranceMarker.pageIndex}${this.currentUtteranceMarker.sentenceIndex}`, {...event, ...this.currentUtteranceMarker});
            // console.log("EVENT Triggered")
            // eventEmitter.emit(`${EventEmitterEvents.HIGHLIGHT_TXT_WORD_PREFIX}${this.currentUtteranceMarker.pageIndex}${this.currentUtteranceMarker.sentenceIndex}`, event);
            this.webViewService?.highlightCurrentWord(event, this.currentUtteranceMarker)
            super.handleHighlightWord(this.currentUtteranceMarker, event)
        }
        // event.

    }
    // TODO: Find a better way to handle seeking;
    // For instance we can be converting tts to audio for each sentence and keeping array of it so we pass to track player to play
    async seekForward(): Promise<void> {
        await this.stop();
        // Tts.speak("Hello World. How are you doing.")
        // let sentences = this.textService.fetchNextSentenceBatch(this.currentUtteranceMarker);
        // this.addSentenceBatchToUtteranceMarkers(sentences);
        const newSentences = await this.fetchSeekForwardSentences();
        // this.reset();
        // this.addSentenceBatchToUtteranceMarkers(newSentences);
        await this.play("", newSentences)
        // throw new Error('Method not implemented.');
    }
    async seekPrevious(): Promise<void> {
        this.stop();
        const newSentences = await this.fetchSeekPreviousSentences();
        // this.reset();
        // this.addSentenceBatchToUtteranceMarkers(newSentences);
        await this.play("", newSentences)
        // let sentences = this.textService.fetchPreviousSentenceBatch(this.currentUtteranceMarker);
        // this.addSentenceBatchToUtteranceMarkers(sentences);
        // throw new Error('Method not implemented.');
    }
    async setSpeechRate(rate: number): Promise<void> {
        const normalizedRate = normalizeTtsRate(rate);
        const clampedRate = Math.min(Math.max(normalizedRate, 0), 0.99);
        await Tts.setDefaultRate(clampedRate);
        if (this.isPlaying){
            await this.stop();
            await this.play();
        }
        // console.log("CLAMPED RATE: ", clampedRate);
        // throw new Error('Method not implemented.');
    }
    async setPitch(value: number): Promise<void> {
        await Tts.setDefaultPitch(value);
        // console.log("ISPLAYING PITCH: ", this.isPlaying)
        if (this.isPlaying){
            await this.stop();
            await this.play();
        }
        // throw new Error('Method not implemented.');
    }

    async handleTtsStart(event: TtsEvent) {
        // console.log("START: "+ event)
        if(this.utteranceMarkers.isEmpty()){
            return;
        }
        // eventEmitter.emit(`highlightWordTxt${this.currentUtteranceMarker.pageIndex}${this.currentUtteranceMarker.sentenceIndex}`, {start: -1, end: -1, ...this.currentUtteranceMarker});
        // eventEmitter.emit(`highlightWordTxt${this.currentUtteranceMarker.pageIndex}${this.currentUtteranceMarker.sentenceIndex}`, {start: -1, end: -1, utteranceId: this.currentUtteranceMarker.utteranceId});
        // eventEmitter.emit(`selectSentence${this.currentUtteranceMarker.pageIndex}${this.currentUtteranceMarker.sentenceIndex}`, false);
        this.currentUtteranceMarker = this.utteranceMarkers.dequeue()!;
        await super.handleSelectSentence(this.currentUtteranceMarker, true);
        this.position++;
        this.webViewService.highlightCurrentSentence(this.currentUtteranceMarker);
        this.currentUtteranceId = this.currentUtteranceMarker.utteranceId;
        this.currentWordStart = -1;
        this.currentWordEnd = -1;
        // eventEmitter.emit(`${EventEmitterEvents.SELECT_TXT_SENTENCE_PREFIX}${this.currentUtteranceMarker.pageIndex}${this.currentUtteranceMarker.sentenceIndex}`, true);
        // eventEmitter.emit(`selectSentence${this.currentUtteranceMarker.pageIndex}${this.currentUtteranceMarker.sentenceIndex}`, {...this.currentUtteranceMarker});
        // console.log(this.currentUtteranceMarker)
        // let nextSentence = this.textService.getNextSentence();
        // console.log(`Next batch: ${nextSentence}`)
        // if (nextSentence){
        //     this.addSentenceToUtteranceMarkers(nextSentence);
        // }
        this.fetchNextSentence();
    }
    
    async handleTtsFinish(event: TtsEvent) {
        // eventEmitter.emit(`${EventEmitterEvents.HIGHLIGHT_TXT_WORD_PREFIX}${this.currentUtteranceMarker.pageIndex}${this.currentUtteranceMarker.sentenceIndex}`, {start: -1, end: -1, utteranceId: this.currentUtteranceMarker.utteranceId});
        // eventEmitter.emit(`${EventEmitterEvents.SELECT_TXT_SENTENCE_PREFIX}${this.currentUtteranceMarker.pageIndex}${this.currentUtteranceMarker.sentenceIndex}`, false);
        await super.handleSentenceFinished();
        
        const nextUtterance = this.utteranceMarkers.peek();
        if (nextUtterance?.pageIndex === Infinity){
            await super.handleOnCompleteBook();
            await this.stop()
        }
    }
    async handleTtsError(event: TtsEvent) {
        
    }

    // async _handleSentenceClicked(event: TSentenceLocation): Promise<void> {
    //     // console.log("HERE");
    //     // console.log(event);
    //     await this.stop();
    //     await super._handleSentenceClicked(event);
    //     await this.play();
    // }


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
        // console.log(`RATE: ${ttsRate}, PITCH: ${ttsPitch}`)
        // let initialSentences = this.textService.fetchSentenceBatch(0, 0);
        // console.log("SENTENCES: ", initialSentences)
        // if (!initialSentences){
            //     Alert.alert("Error found");
            //     return;
            // }
        // console.log("SENTENCES 2: ", await this.fetchInitialSentenceBatch(this.currentUtteranceMarker.pageIndex, this.currentUtteranceMarker.sentenceIndex))
        // console.log("SID: ", this.bookId)
        // console.log("CURR PAGE: ", this.currentUtteranceMarker.pageIndex, this.currentUtteranceMarker.sentenceIndex)
        const sentencesToRead = sentences || await this.fetchInitialSentenceBatch(this.currentUtteranceMarker.pageIndex, this.currentUtteranceMarker.sentenceIndex);
        // console.log("SENTENCES: ", sentencesToRead)
        // await Tts.stop();  // Stop any existing TTS
        await this.stop(); // Stop any existing TTS
        this.reset();
        await TrackPlayer.stop();
        await TrackPlayer.add({...silentTrack, artist: this.bookTitle || 'Voicen AI App', album: this.bookTitle || 'Voicen AI App'});
        await TrackPlayer.setRepeatMode(RepeatMode.Track);
        this.addSentenceBatchToUtteranceMarkers(sentencesToRead);
        this.isPlaying = true;

        // Tts.speak(this.text);
        // Tts.pause();
        await TrackPlayer.play();
        this.setAppPlaybackState(CustomPlayBackState.PLAYING);
    }

    

    async pause(): Promise<void> {
        this.isPlaying = false;
        await TrackPlayer.pause();
        await Tts.stop();  // Note: Pausing might need custom handling
        // await this.stop();
        await super.handleSentenceFinished();
        this.utteranceMarkers.clear();
        this.position = 0;
        this.setAppPlaybackState(CustomPlayBackState.PAUSED);
    }

    async stop(): Promise<void> {
        this.isPlaying = false;
        // this.utteranceMarkers = [];
        await super.handleSentenceFinished();
        await Tts.stop();
        await TrackPlayer.reset();
        await TrackPlayer.stop();
        this.utteranceMarkers.clear();
        this.position = 0;
        this.setAppPlaybackState(CustomPlayBackState.STOPPED);
        // Tts.s
    }

    async seek(position: number): Promise<void> {
        // Seeking is not supported in TTS
    }

    getStatus(): PlaybackStatus {
        return {
            isPlaying: this.isPlaying,
            position: this.position
        };
    }
}
