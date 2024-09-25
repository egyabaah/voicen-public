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

export interface PlaybackStatus {
    isPlaying: boolean;
    position: number;
}
