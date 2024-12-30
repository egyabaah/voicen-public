import React, { forwardRef, useEffect, useImperativeHandle, useMemo, useRef, useState } from "react";
import { StyleSheet, View } from "react-native";
import Colors from "../ui/colors";
import BoxProgressBar from "../utils/BoxProgressBar";
import { Margins } from "../ui/styles/styles";
import PressableIcon from "../buttons/PressableIcon";
import CurrentVoicePressable from "../buttons/CurrentVoicePressable";
import ReadingSpeedPressable from "../buttons/ReadingSpeedPressable";
import AddNoteFAB from "../buttons/AddNoteFAB";
import SpeedPitchBS from "../screens/SpeedPitchBS";
import { TMainPlayerProps, TMainPlayerRef } from "../../types/props";
import LanguagesBottomSheetView from "../screens/LanguagesBS";
import { TrueSheet } from "@lodev09/react-native-true-sheet";
import TrackPlayer, { RepeatMode, State, usePlaybackState } from "react-native-track-player";
import { CustomPlayBackState } from "../../types/Enums";
import BufferingSpinner from "../utils/BufferingSpinner";
// import Tts from "react-native-tts";
import ServiceManager from "../../services/ServiceManager";


const MainPlayerView = forwardRef<TMainPlayerRef, TMainPlayerProps>((props, ref) => {
    const { setModalVisible } = props;
    const playbackState = usePlaybackState();
    const isPlaying = playbackState.state === State.Playing;
    const isBuffering = playbackState.state === State.Buffering;
    const playbackService = ServiceManager.getService("PlaybackService");

    async function setPlaybackBookId(){
        await playbackService.setBookId(props.bookId);
    }

    useEffect(()=>{
        // console.log(playbackService)
        // playbackService.setBookId(props.bookId)
        setPlaybackBookId();
    }, [props.bookId])

    const speedPitchSheetRef = useRef<TrueSheet>(null);
    const languageSheetRef = useRef<TrueSheet>(null);

    function dismissBottomSheetModal(){
        speedPitchSheetRef.current?.dismiss();
        languageSheetRef.current?.dismiss();
    }

    function showSpeedPitchBS(){
        speedPitchSheetRef.current?.present();
        setModalVisible(true);
    }

    function showLanguageBS(){
        languageSheetRef.current?.present();
        setModalVisible(true);
    }

    useImperativeHandle(ref, ()=>({
        dismissBottomSheetModal
    }))

    

    async function startPlayer(){
        if (isBuffering || isPlaying){
            await playbackService.pause();
            return;
        }

        await playbackService.play();
        
    }
    async function seekForward(){
        await playbackService.seekForward();
    }
    async function seekPrevious(){
        await playbackService.seekPrevious();
    }
    const MemoizedBufferingSpinner = useMemo(()=>{
        return (<BufferingSpinner/>)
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
                            onPress={seekPrevious}
                        />
                        <View style={styles.container}>
                            {isBuffering && (
                                MemoizedBufferingSpinner
                            )}
                            
                            <PressableIcon 
                                pressableStyle={styles.playPressable} 
                                iconName={isPlaying ? "pause-circle" : "play-circle"}
                                iconColor={Colors.light.primaryColor}
                                iconSize={60}
                                onPress={startPlayer}
                            />
                        </View>
                        <PressableIcon
                            iconName="forward-5"
                            iconSize={35}
                            iconColor={Colors.light.primaryColor}
                            onPress={seekForward}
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
        marginTop: 100,
        // backgroundColor: "green"
    },
    mainView: {
        width: "100%",
        height: 100,
        backgroundColor: Colors.general.white,
        // backgroundColor: "transparent",
        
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
    },
    
})

export default MainPlayerView;