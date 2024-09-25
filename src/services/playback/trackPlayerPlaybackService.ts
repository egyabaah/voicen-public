import TrackPlayer, { AppKilledPlaybackBehavior, Capability, Event } from "react-native-track-player";
import Tts from "react-native-tts";

export const TrackPlayerPlaybackService = async function (){
    // Event handlers
    function handleRemotePlay(){

    }
    function handleRemotePause(){
        // Tts.getInitStatus().then(()=>{
        //     Tts.speak("Hello world, how are you doing. Hello world, how are you doing. Hello world, how are you doing. ");
        // })
    }
    function handleRemoteSkipToNext(){

    }
    function handleRemoteSkipToPrevious(){

    }
    function handleRemoteStop(){

    }
    function handleRemoteJumpBackward(){
        Tts.speak("Hello world, how are you doing. Hello world, how are you doing. Hello world, how are you doing. ");
    }
    // console.log("Herer////,a,mkdnanjdkdnjkjdfkhjhdkjhdhj")
    
    

    TrackPlayer.addEventListener(Event.RemotePlay, handleRemotePlay);
    TrackPlayer.addEventListener(Event.RemotePause, handleRemotePause);
    TrackPlayer.addEventListener(Event.RemoteNext, handleRemoteSkipToNext);
    TrackPlayer.addEventListener(Event.RemotePrevious, handleRemoteSkipToPrevious);
    TrackPlayer.addEventListener(Event.RemoteStop, handleRemoteStop);
    TrackPlayer.addEventListener(Event.RemoteJumpBackward, handleRemoteJumpBackward)
    // TrackPlayer.addEventListener(Event.PlaybackState, (event: PlaybackEvent)=>{})
}

export const DefaultAudioServiceBehaviour =
  AppKilledPlaybackBehavior.StopPlaybackAndRemoveNotification;
export async function setupTrackPlayer(){
    try {
        
        await TrackPlayer.setupPlayer();
        const nm = await TrackPlayer.getPlaybackState()
        // console.log(`######################################\n${nm}\n##############################################################`)
        await TrackPlayer.updateOptions({
            android: {
                appKilledPlaybackBehavior: DefaultAudioServiceBehaviour,
            },
            // Media controls capabilities
            capabilities: [
                Capability.SkipToPrevious,
                Capability.Play,
                Capability.Pause,
                Capability.SkipToNext,
                Capability.Stop,
                // Capability.Skip,
                // Capability.Like
            ],
        
            // Capabilities that will show up when the notification is in the compact form on Android
            compactCapabilities: [Capability.Play, Capability.Pause, Capability.JumpBackward, Capability.JumpForward],
            notificationCapabilities: [
                Capability.SkipToPrevious,
                Capability.JumpBackward,
                Capability.Play, 
                Capability.Pause, 
                Capability.Stop, 
                Capability.JumpForward,
                Capability.SkipToNext, 
            ],
            color: 2
        
            // Icons for the notification on Android (if you don't like the default ones)
            // playIcon: require('./play-icon.png'),
            // pauseIcon: require('./pause-icon.png'),
            // stopIcon: require('./stop-icon.png'),
            // previousIcon: require('./previous-icon.png'),
            // nextIcon: require('./next-icon.png'),
            // icon: require('./notification-icon.png')
        });
    } catch (error) {
        console.log(error)
    }
}