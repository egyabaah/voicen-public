import TrackPlayer, { Capability, Event } from "react-native-track-player";

export const TrackPlayerPlaybackService = async function (){
    // Event handlers
    function handleRemotePlay(){

    }
    function handleRemotePause(){

    }
    function handleRemoteSkipToNext(){

    }
    function handleRemoteSkipToPrevious(){

    }
    function handleRemoteStop(){

    }
    console.log("Herer////,a,mkdnanjdkdnjkjdfkhjhdkjhdhj")
    
    // try {
        
    //     await TrackPlayer.setupPlayer();
    // } catch (error) {
    //     console.log(error)
    // }
    // const nm = await TrackPlayer.getPlaybackState()
    // console.log(`######################################\n${nm}\n##############################################################`)
    // await TrackPlayer.updateOptions({
    //     // Media controls capabilities
    //     capabilities: [
    //         Capability.Play,
    //         Capability.Pause,
    //         Capability.SkipToNext,
    //         Capability.SkipToPrevious,
    //         Capability.Stop,
    //     ],
    
    //     // Capabilities that will show up when the notification is in the compact form on Android
    //     compactCapabilities: [Capability.Play, Capability.Pause, Capability.SkipToNext, Capability.SkipToPrevious],
    
    //     // Icons for the notification on Android (if you don't like the default ones)
    //     // playIcon: require('./play-icon.png'),
    //     // pauseIcon: require('./pause-icon.png'),
    //     // stopIcon: require('./stop-icon.png'),
    //     // previousIcon: require('./previous-icon.png'),
    //     // nextIcon: require('./next-icon.png'),
    //     // icon: require('./notification-icon.png')
    // });

    TrackPlayer.addEventListener(Event.RemotePlay, handleRemotePlay);
    TrackPlayer.addEventListener(Event.RemotePause, handleRemotePause);
    TrackPlayer.addEventListener(Event.RemoteNext, handleRemoteSkipToNext);
    TrackPlayer.addEventListener(Event.RemotePrevious, handleRemoteSkipToPrevious);
    TrackPlayer.addEventListener(Event.RemoteStop, handleRemoteStop);
    // TrackPlayer.addEventListener(Event.PlaybackState, (event: PlaybackEvent)=>{})
}