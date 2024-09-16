import React, { forwardRef, useEffect, useImperativeHandle, useMemo, useRef, useState } from "react";
import { StyleSheet, View } from "react-native";
import Colors from "../ui/colors";
import BoxProgressBar from "../utils/BoxProgressBar";
import { Margins } from "../ui/styles/styles";
import PressableIcon from "../buttons/IconPressable";
import CurrentVoicePressable from "../buttons/CurrentVoicePressable";
import ReadingSpeedPressable from "../buttons/ReadingSpeedPressable";
import AddNoteFAB from "../buttons/AddNoteFAB";
import SpeedPitchBS from "../screens/SpeedPitchBS";
import { TMainPlayerProps, TMainPlayerRef } from "../../types/props";
import LanguagesBottomSheetView from "../screens/LanguagesBS";
import { TrueSheet } from "@lodev09/react-native-true-sheet";
import TrackPlayer, { useIsPlaying } from "react-native-track-player";
import { CustomPlayBackState } from "../../types/Enums";
import BufferingSpinner from "../utils/BufferingSpinner";


let track1 = {
    url: 'http://example.com/avaritia.mp3', // Load media from the network
    title: 'Avaritia',
    artist: 'deadmau5',
    album: 'while(1<2)',
    genre: 'Progressive House, Electro House',
    date: '2014-05-20T07:00:00+00:00', // RFC 3339
    artwork: 'http://example.com/cover.png', // Load artwork from the network
    duration: 402 // Duration in seconds
};

const MainPlayerView = forwardRef<TMainPlayerRef, TMainPlayerProps>((props, ref) => {
    const { setModalVisible } = props;
    const isPlaying = useIsPlaying();
    const [playbackState, setPlaybackState] = useState<CustomPlayBackState>(CustomPlayBackState.PAUSED);
    // cons

    useEffect(()=>{
        if (isPlaying.bufferingDuringPlay) {
            setPlaybackState(CustomPlayBackState.BUFFERING)
        } else if (isPlaying.playing === true) {
            setPlaybackState(CustomPlayBackState.PLAYING)
        } else {
            setPlaybackState(CustomPlayBackState.PAUSED)
        }
    }, [isPlaying])
    // const speedPitchSheetRef = useRef<BottomSheetModal>(null);
    const speedPitchSheetRef = useRef<TrueSheet>(null);
    // const languageSheetRef = useRef<BottomSheetModal>(null);
    const languageSheetRef = useRef<TrueSheet>(null);
    // const speedSheetRef = useRef<TrueSheet>(null)

    function dismissBottomSheetModal(){
        speedPitchSheetRef.current?.dismiss();
        languageSheetRef.current?.dismiss();
    }

    function showSpeedPitchBS(){
        speedPitchSheetRef.current?.present();
        // speedSheetRef.current?.present()
        // speedPitchSheetRef.current?.snapToIndex(0)
        // speedPitchSheetRef.current?.snapToPosition(300)
        setModalVisible(true);
    }

    function showLanguageBS(){
        languageSheetRef.current?.present();
        // languageSheetRef.current?.snapToIndex(0)
        setModalVisible(true);
    }

    useImperativeHandle(ref, ()=>({
        dismissBottomSheetModal
    }))

    const isBuffering = playbackState === CustomPlayBackState.BUFFERING;

    const MemoizedBufferingSpinner = useMemo(()=>{
        return <BufferingSpinner/>
    }, [])

    async function startPlayer(){
        await TrackPlayer.setupPlayer()
        await TrackPlayer.add(track1);
        TrackPlayer.play()
    }
    
    
    useEffect(()=>{
        // speedPitchSheetRef.current?.present()
        // languageSheetRef.current?.present()
    }, [])
    return (
        <View style={styles.topView}>
            <AddNoteFAB/>
            <View style={styles.mainView}>
                <BoxProgressBar />
                <View style={styles.contentView}>
                    <View style={styles.leftView}>
                            <ReadingSpeedPressable onPress={showSpeedPitchBS}/>
                    </View>

                    <View style={styles.centerView}>
                    

                        <PressableIcon
                            iconName="replay-5"
                            iconSize={35}
                            iconColor={Colors.light.primaryColor}
                        />
                        <View style={styles.container}>
                            {isBuffering && (
                                MemoizedBufferingSpinner
                            )}
                            
                            <PressableIcon 
                                pressableStyle={styles.playPressable} 
                                iconName={playbackState == CustomPlayBackState.PAUSED ? "play-circle" : "pause-circle"}
                                iconColor={Colors.light.primaryColor}
                                iconSize={60}
                                onPress={startPlayer}
                            />
                        </View>
                        <PressableIcon
                            iconName="forward-5"
                            iconSize={35}
                            iconColor={Colors.light.primaryColor}
                        />
                        
                    </View>
                    <View style={styles.rightView}>
                        <CurrentVoicePressable onPress={showLanguageBS}/>
                    </View>
                </View>
            </View>
            <SpeedPitchBS sheetRef={speedPitchSheetRef}/>
            <LanguagesBottomSheetView sheetRef={languageSheetRef}/>
        </View>
    )
})

const styles = StyleSheet.create({
    topView: {
        width: "100%",
        position: "absolute",
        bottom: 0,        
        // marginTop: "auto"
    },
    mainView: {
        width: "100%",
        height: 100,
        backgroundColor: Colors.general.white,
        
        // marginTop: 200,
        padding: 10,
        borderTopColor: Colors.general.listBottomDivider,
        borderTopWidth: 1,
        elevation: 2
    },
    playPressable: {
        marginHorizontal: 20,
        zIndex: 2
    },
    centerView: {
        flexDirection: "row",
        alignItems: "center",
        marginHorizontal: "auto",
    },
    rotateLeft: {
        transform: [{rotate: "270deg"}]
    },
    notePressable: {
        marginLeft: "auto"
    },
    rightView: {
        flex: 1,
        marginRight: "auto",
        alignItems: "flex-end"
    },
    leftView: {
        flex: 1,
        marginLeft: "auto",
        alignItems: "flex-start"
    },
    contentView: {
        width: "100%", 
        flexDirection: "row", 
        flex: 1, 
        justifyContent: "center", 
        alignItems: "center", 
        marginTop: Margins.l
    },
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
    },
    spinner: {
        position: 'absolute',
        zIndex: 1,  // Ensure spinner is behind the icon
        // width: "100%"
      },
    // playPressable: {
    // zIndex: 2, // Ensure the icon is in front of the spinner
    // }
    
})

export default MainPlayerView;