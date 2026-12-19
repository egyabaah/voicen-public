import TrackPlayer, { AndroidAudioContentType, AppKilledPlaybackBehavior, Capability, Event, IOSCategory, IOSCategoryMode, IOSCategoryOptions } from "react-native-track-player";
import { PlaybackService } from "./PlaybackService";

/**
 * Registers remote transport control handlers for TrackPlayer media events.
 */
export const TrackPlayerPlaybackService = async function (){
    const playbackService = PlaybackService.getInstance();
    // Event handlers
    // Handles remote play requests from OS-level media controls.
    async function handleRemotePlay(){
        await playbackService.play()
    }

    // Handles remote pause requests from OS-level media controls.
    async function handleRemotePause(){
        await playbackService.pause();
    }

    // Handles remote next action by seeking forward.
    async function handleRemoteSkipToNext(){
        await playbackService.seekForward();
    }

    // Handles remote previous action by seeking backward.
    async function handleRemoteSkipToPrevious(){
        await playbackService.seekPrevious();
    }

    // Handles remote stop action.
    async function handleRemoteStop(){
        await playbackService.stop();
    }

    // Handles remote jump backward action.
    async function handleRemoteJumpBackward(){
        await playbackService.seekPrevious();
    }

    // Handles remote jump forward action.
    async function handleRemoteJumpForward(){
        await playbackService.seekForward();
    }
    
    TrackPlayer.addEventListener(Event.RemotePlay, handleRemotePlay);
    TrackPlayer.addEventListener(Event.RemotePause, handleRemotePause);
    TrackPlayer.addEventListener(Event.RemoteNext, handleRemoteSkipToNext);
    TrackPlayer.addEventListener(Event.RemotePrevious, handleRemoteSkipToPrevious);
    TrackPlayer.addEventListener(Event.RemoteStop, handleRemoteStop);
    TrackPlayer.addEventListener(Event.RemoteJumpBackward, handleRemoteJumpBackward);
    TrackPlayer.addEventListener(Event.RemoteJumpForward, handleRemoteJumpForward);
}

let isPlayerSetup = false;

/**
 * Configures and initializes TrackPlayer once for app-wide media playback.
 */
export async function setupTrackPlayer(){
    try {
        if (isPlayerSetup) return;
        await TrackPlayer.setupPlayer({
            autoHandleInterruptions: true,
            androidAudioContentType: AndroidAudioContentType.Speech,
            iosCategory: IOSCategory.Playback,
            iosCategoryOptions: [
                // IOSCategoryOptions.DuckOthers, 
                IOSCategoryOptions.AllowAirPlay, 
                IOSCategoryOptions.AllowBluetoothA2DP, 
                IOSCategoryOptions.AllowBluetoothA2DP
            ],
            autoUpdateMetadata: true
        });
        await TrackPlayer.updateOptions({
            android: {
                appKilledPlaybackBehavior: AppKilledPlaybackBehavior.StopPlaybackAndRemoveNotification,
            },
            // Media controls capabilities
            capabilities: [
                Capability.SkipToPrevious,
                Capability.Play,
                Capability.Pause,
                Capability.SkipToNext,
                Capability.Stop,
                Capability.JumpBackward, 
                Capability.JumpForward
                // Capability.Skip,
                // Capability.Like
            ],
        
            // Capabilities that will show up when the notification is in the compact form on Android
            compactCapabilities: [Capability.Play, Capability.Pause, Capability.JumpBackward, Capability.JumpForward],
            notificationCapabilities: [
                // Capability.SkipToPrevious,
                Capability.JumpBackward,
                Capability.Play, 
                Capability.Pause, 
                Capability.JumpForward,
                // Capability.SkipToNext, 
                Capability.Stop, 
                Capability.SkipToNext,
                Capability.SkipToPrevious
            ],
            icon: require("../../assets/images/icon.png"),
            color:  0xFFFFFFFF, // ARGB6,
            progressUpdateEventInterval: 0.01,
            
        });
        isPlayerSetup = true;
    } catch (error) {
        console.error(error)
    }
}