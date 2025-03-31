import TrackPlayer from '@weights-ai/react-native-track-player';
import { IPlaybackEngine, PlaybackStatus } from '../interface/IPlaybackEngine';
import { silentTrack } from '../../../components/others/constants';
import PlaybackEngineBase from '../base/PlaybackEngineBase';

export class TrackPlayerEngine extends PlaybackEngineBase {
    constructor() {
        super();
    }
    getStatus(): PlaybackStatus {
        throw new Error('Method not implemented.');
    }
    async seekForward(): Promise<void> {
        await TrackPlayer.skipToNext();
    }
    async seekPrevious(): Promise<void> {
        await TrackPlayer.getActiveTrackIndex();
        await TrackPlayer.skipToPrevious();
    }
    async setSpeechRate(rate: number): Promise<void> {
        await TrackPlayer.setRate(rate);
    }
    async setPitch(value: number): Promise<void> {
        // DO NOTHING
    }

    async play(): Promise<void> {
        await TrackPlayer.reset();
        // await TrackPlayer.add({
        //     id: 'trackId',
        //     url: this.trackUrl,
        //     title: 'Track Title',
        //     artist: 'Track Artist',
        // });
        await TrackPlayer.add(silentTrack);
        await TrackPlayer.play();
    }

    async pause(): Promise<void> {
        await TrackPlayer.pause();
    }

    async stop(): Promise<void> {
        await TrackPlayer.stop();
    }

    async seek(position: number): Promise<void> {
        await TrackPlayer.seekTo(position);
    }

    // async addToQueue(track){
    //     await TrackPlayer.add()
    // }
    // async getStatus(): Promise<PlaybackStatus> {
    //     const isPlaying = await TrackPlayer.getState() === TrackPlayer.STATE_PLAYING;
    //     const position = await TrackPlayer.getPosition();

    //     return {
    //         isPlaying,
    //         position
    //     };
    // }
}
