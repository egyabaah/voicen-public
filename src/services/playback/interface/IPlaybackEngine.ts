/**
 * Contract implemented by playback engines used by the playback service.
 */
export interface IPlaybackEngine {
    play(): Promise<void>;
    pause(): Promise<void>;
    stop(): Promise<void>;
    seek(position: number): Promise<void>;
    getStatus(): PlaybackStatus;
    seekForward(): Promise<void>;
    seekPrevious(): Promise<void>;
    /** Speech speed */
    setSpeechRate(rate: number): Promise<void>;
    setPitch(value: number): Promise<void>;
}

/**
 * Basic playback state shape returned by engine implementations.
 */
export interface PlaybackStatus {
    isPlaying: boolean;
    position: number;
}
