import PlaybackEngineBase from './base/PlaybackEngineBase';
import { TrackPlayerEngine } from './engines/TrackPlayerEngine';
import { TTSEngine } from './engines/TTSEngine';

type TEngineType= "tts" | "tp";

/**
 * Facade service that orchestrates and switches between playback engines.
 */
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

  /**
   * Returns the singleton playback service, initializing with a default engine when needed.
   */
  public static getInstance(engineType: TEngineType = "tts"): PlaybackService{
    if (PlaybackService.instance === null){
      PlaybackService.instance = new PlaybackService(engineType)
    }

    return PlaybackService.instance

  }

  /**
   * Switches the active playback engine and migrates current book context.
   */
  async setEngine(engineType: TEngineType){
    // Stop and cleanup current engine if it exists
    if (this.engine) {
      await this.engine.cleanup();
      // this.engine = null;
    }
    // this.engine = null;
    if (engineType === "tp"){
      this.engine = new TrackPlayerEngine();
      // console.log("TPPPPPPPPPPPPPTPPPP")
    } else {

      this.engine = new TTSEngine();
    }
    // console.log("BookId: ", this.bookId)
    await this.engine.setBookId(this.bookId);
  }

  /**
   * Sets the current book id for the active engine.
   */
  async setBookId(bookId: string){
    this.bookId = bookId;
    // console.log("SETTING BOOK ID: ", bookId)
    await this.engine?.setBookId(bookId);
  }

  getPlaybackState() {
    
  }

  /**
   * Returns the active book id associated with playback.
   */
  getBookId(): string {
    return this.bookId;
  }

  /**
   * Starts playback on the active engine.
   */
  async play() {
    // if (this.engine instanceof TTSEngine) {
    //   // console.log("PLAYING TTS ENGINE")
    // } 
    await this.engine?.play();
  }

  /**
   * Pauses playback on the active engine.
   */
  async pause() {
    await this.engine?.pause();
  }

  /**
   * Stops playback on the active engine.
   */
  async stop() {
    await this.engine?.stop();
  }

  /**
   * Seeks playback to a specific position for supported engines.
   */
  async seek(position: number) {
    await this.engine?.seek(position);
  }

  /**
   * Moves playback forward to the next sentence chunk.
   */
  async seekForward() {
    await this.engine?.seekForward();
    // await this.engine.;
  }

  /**
   * Moves playback backward to the previous sentence chunk.
   */
  async seekPrevious() {
    await this.engine?.seekPrevious();
    // await this.engine.;
  }

  /**
   * Returns the engine's current utterance marker.
   */
  getCurrentUtteranceMarker() {
    return this.engine?.getCurrentUtteranceMarker();
  }

  /**
   * Returns transport status from the active engine.
   */
  getStatus() {
    return this.engine?.getStatus();
  }

  // Expose TTS-specific methods
  async setVoice(voiceId: string): Promise<void> {
    try {
      const voiceIdInt = parseInt(voiceId);
      if (isNaN(voiceIdInt)) {
        // If voiceId is not a number, use TTS engine
        if (!(this.engine instanceof TTSEngine)) {
          // await this.stop();
          await this.setEngine("tts");
        }
      } else {
        // If voiceId is a number, use TrackPlayer engine
        if (!(this.engine instanceof TrackPlayerEngine)) {
          // await this.stop();
          await this.setEngine("tp");
        }
      }
      await this.engine?.setVoice(voiceId);
    } catch (error) {
      console.error("PSSV Error in setVoice:", error);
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
  getCurrentVoice(): string | null {
    // if (this.engine instanceof TTSEngine) {
      return this.engine?.getVoice() || null;
    // } else {
    //   throw new Error('setTTSVoice is only available for TTS playback');
    // }
  }

  /**
   * Returns available TTS voices when the TTS engine is active.
   */
  async getAvailableVoices(): Promise<any[]> {
    if (this.engine instanceof TTSEngine) {
      return await this.engine.getAvailableVoices();
    } else {
      throw new Error('getAvailableVoices is only available for TTS playback');
    }
  }

  /**
   * Updates speech rate on the active engine.
   */
  async setRate(rate: number): Promise<void> {
    await this.engine?.setSpeechRate(rate);
  }

  /**
   * Updates speech pitch on the active engine.
   */
  async setPitch(pitch: number): Promise<void> {
    await this.engine?.setPitch(pitch);
  }

  /**
   * Highlights the last-read sentence in the active text surface.
   */
  highlightLastReadSentence() {
    this.engine?.highlightLastReadSentence();
  }

  // async updateBookProgress(pageIndex: number, sentenceIndex: number){
  //   await BookService.updateBook(this.bookId, { lastReadPage: pageIndex, lastReadSentence: sentenceIndex });
  // }

}
