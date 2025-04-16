import PlaybackEngineBase from './base/PlaybackEngineBase';
import { TrackPlayerEngine } from './engines/TrackPlayerEngine';
import { TTSEngine } from './engines/TTSEngine';

type TEngineType= "tts" | "tp";

export class PlaybackService {
  // private engine: IPlaybackEngine;
  private engine: PlaybackEngineBase;
  private bookId: string = "";

  static instance: PlaybackService | null = null;

  private constructor(engineType?: TEngineType) {
      if (engineType){
        this.setEngine(engineType)
      }
  }

  public static getInstance(engineType: TEngineType = "tts"): PlaybackService{
    if (PlaybackService.instance === null){
      PlaybackService.instance = new PlaybackService(engineType)
    }

    return PlaybackService.instance

  }

  async setEngine(engineType: TEngineType){
    if (engineType === "tp"){
      this.engine = new TrackPlayerEngine();
    } else {

      this.engine = new TTSEngine();
    }
    await this.engine.setBookId(this.bookId);
  }

  async setBookId(bookId: string){
    this.bookId = bookId;
    // console.log("SETTING BOOK ID: ", bookId)
    await this.engine.setBookId(bookId);
  }

  getPlaybackState() {
    
  }
  getBookId(): string {
    return this.bookId;
  }

  async play() {
    await this.engine.play();
  }

  async pause() {
    await this.engine.pause();
  }

  async stop() {
    await this.engine.stop();
  }

  async seek(position: number) {
    await this.engine.seek(position);
  }
  async seekForward() {
    await this.engine.seekForward();
    // await this.engine.;
  }
  async seekPrevious() {
    await this.engine.seekPrevious();
    // await this.engine.;
  }
  getCurrentUtteranceMarker() {
    return this.engine.getCurrentUtteranceMarker();
  }

  getStatus() {
    return this.engine.getStatus();
  }

  // Expose TTS-specific methods
  async setVoice(voiceId: string): Promise<void> {
    if (this.engine instanceof TTSEngine) {
      await this.engine.setVoice(voiceId);
    } else {
      throw new Error('setTTSVoice is only available for TTS playback');
    }
  }

  // // Expose TTS-specific methods
  // async setTTSVoice(voiceId: string): Promise<void> {
  //   if (this.engine instanceof TTSEngine) {
  //     await this.engine.setVoice(voiceId);
  //   } else {
  //     throw new Error('setTTSVoice is only available for TTS playback');
  //   }
  // }
  getTTSVoice(): string | null {
    if (this.engine instanceof TTSEngine) {
      return this.engine.getVoice();
    } else {
      throw new Error('setTTSVoice is only available for TTS playback');
    }
  }

  async getAvailableVoices(): Promise<any[]> {
    if (this.engine instanceof TTSEngine) {
      return await this.engine.getAvailableVoices();
    } else {
      throw new Error('getAvailableVoices is only available for TTS playback');
    }
  }

  async setRate(rate: number): Promise<void> {
    await this.engine.setSpeechRate(rate);
  }
  async setPitch(pitch: number): Promise<void> {
    await this.engine.setPitch(pitch);
  }
  highlightLastReadSentence() {
    this.engine.highlightLastReadSentence();
  }

  // async updateBookProgress(pageIndex: number, sentenceIndex: number){
  //   await BookService.updateBook(this.bookId, { lastReadPage: pageIndex, lastReadSentence: sentenceIndex });
  // }

}
