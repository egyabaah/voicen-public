import Tts, { TtsEvent } from 'react-native-tts';
import { IPlaybackEngine, PlaybackStatus } from '../interface/IPlaybackEngine';
import { TProgressEvent, TSentenceDetail, TUtteranceMarker } from '../../../types/types';
import TrackPlayer, { RepeatMode } from 'react-native-track-player';
import { silentTrack } from '../../../components/others/constants';
import { TextService } from '../../text/textService';
import ServiceManager from '../../ServiceManager';
import { Alert } from 'react-native';
import WebViewService from '../../webview/webviewService';
import Queue from '../../../data-structures/Queue';




export class TTSEngine implements IPlaybackEngine {
    private isPlaying: boolean = false;
    private position: number = 0;
    private voiceId: string | null = null;
    private isReady: boolean = false;
    // private utteranceMarkers: TUtteranceMarker[] = [];
    private utteranceMarkers: Queue<TUtteranceMarker> = new Queue();
    private currentUtteranceMarker: TUtteranceMarker = {utteranceId: -1, sentenceIndex: -1, pageIndex: -1};
    private textService: TextService;
    private webViewService: WebViewService;
    private uid = 0;

    constructor() {
        // this.init();
        Tts.getInitStatus().then(()=>{
            this.isReady = true;
        })
        this.textService = ServiceManager.getService("TextService");
        this.webViewService = ServiceManager.getService("WebViewService");
        Tts.addEventListener("tts-start", this.handleTtsStart.bind(this));
        Tts.addEventListener("tts-progress", this.handleTtsProgress.bind(this));
        Tts.addEventListener("tts-finish", this.handleTtsFinish);
        Tts.addEventListener("tts-finish", this.handleTtsError);
    }
    
    

    reset(){
        this.utteranceMarkers = new Queue();
        this.currentUtteranceMarker = {utteranceId: -1, sentenceIndex: -1, pageIndex: -1};
        this.uid = 0;
    }

    // Set a custom voice by ID
    async setVoice(voiceId: string): Promise<void> {
        this.voiceId = voiceId;
        await Tts.setDefaultVoice(this.voiceId);
    }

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

    async handleTtsProgress(event: TProgressEvent) {
        // const wordBoundary
        // console.log(event)
        // console.log(this.currentUtteranceMarker)
        this.webViewService.highlightCurrentWord(event, this.currentUtteranceMarker)
        // event.

    }
    // TODO: Find a better way to handle seeking;
    // For instance we can be converting tts to audio for each sentence and keeping array of it so we pass to track player to play
    async seekForward(): Promise<void> {
        this.stop();
        let sentences = this.textService.fetchNextSentenceBatch(this.currentUtteranceMarker);
        this.addSentenceBatchToUtteranceMarkers(sentences);
        // throw new Error('Method not implemented.');
    }
    async seekPrevious(): Promise<void> {
        this.stop();
        let sentences = this.textService.fetchPreviousSentenceBatch(this.currentUtteranceMarker);
        this.addSentenceBatchToUtteranceMarkers(sentences);
        // throw new Error('Method not implemented.');
    }
    async setSpeechRate(rate: number): Promise<void> {
        throw new Error('Method not implemented.');
    }
    async setPitch(value: number): Promise<void> {
        throw new Error('Method not implemented.');
    }

    async handleTtsStart(event: TtsEvent) {
        console.log("START: "+ event)
        if(this.utteranceMarkers.isEmpty()){
            return;
        }
        this.currentUtteranceMarker = this.utteranceMarkers.dequeue()!;
        this.position++;
        this.webViewService.highlightCurrentSentence(this.currentUtteranceMarker);
        console.log(this.currentUtteranceMarker)
        let nextSentence = this.textService.getNextSentence();
        console.log(`Next batch: ${nextSentence}`)
        if (nextSentence){
            this.addSentenceToUtteranceMarkers(nextSentence);
        }
    }
    async addSentenceBatchToUtteranceMarkers(sentenceDetailBatch: TSentenceDetail[]) {
        try{
            for (let sentenceDetail of sentenceDetailBatch) {
                // let utteranceId = Tts.speak(sentenceDetail.sentence);
                // let utteranceMarker: TUtteranceMarker = {
                //     utteranceId,
                //     pageIndex: sentenceDetail.pageIndex,
                //     sentenceIndex: sentenceDetail.sentenceIndex
                // }
                // this.utteranceMarkers.push(utteranceMarker);
                this.addSentenceToUtteranceMarkers(sentenceDetail);
            }
        } catch{
            // TODO: Handle error
        }
    }
    async handleTtsFinish(event: TtsEvent) {
        
    }
    async handleTtsError(event: TtsEvent) {
        
    }


    async play(title: string = ""): Promise<void> {
        this.isPlaying = true;
        if (this.voiceId) {
            await Tts.setDefaultVoice(this.voiceId);
        }
        let initialSentences = this.textService.fetchSentenceBatch(0, 0);
        console.log("SENTENCES: ", initialSentences)
        if (!initialSentences){
            Alert.alert("Error found");
            return;
        }
        Tts.stop();  // Stop any existing TTS
        this.reset();
        await TrackPlayer.stop();
        await TrackPlayer.add(silentTrack);
        await TrackPlayer.setRepeatMode(RepeatMode.Track);
        this.addSentenceBatchToUtteranceMarkers(initialSentences);
        // Tts.speak(this.text);
        // Tts.pause();
        await TrackPlayer.play();
    }

    async addSentenceToUtteranceMarkers(sentenceDetail: TSentenceDetail){
        try{
            this.utteranceMarkers.enqueue({
                utteranceId: this.uid++,
                pageIndex: sentenceDetail.pageIndex,
                sentenceIndex: sentenceDetail.sentenceIndex
            })
            let utteranceId = await Tts.speak(sentenceDetail.sentence);
            // Optionally, update the utteranceId in the marker if you want it to be exact
            // this.utteranceMarkers[this.utteranceMarkers.length - 1].utteranceId = utteranceId;
            // console.log(`UTTERANCE ID: ${utteranceId}`)
            console.log(utteranceId)
        } catch(e){
            ;
        }
    }

    async pause(): Promise<void> {
        this.isPlaying = false;
        TrackPlayer.pause();
        Tts.pause();  // Note: Pausing might need custom handling
    }

    async stop(): Promise<void> {
        this.isPlaying = false;
        // this.utteranceMarkers = [];
        this.utteranceMarkers.clear();
        this.position = 0;
        await TrackPlayer.stop();
        Tts.stop();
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
