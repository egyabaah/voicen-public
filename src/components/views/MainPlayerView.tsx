import { TrueSheet } from "@lodev09/react-native-true-sheet";
import React, { forwardRef, useEffect, useImperativeHandle, useMemo, useRef, useState } from "react";
import { StyleSheet, View } from "react-native";
import { State, usePlaybackState } from "react-native-track-player";
import { TMainPlayerProps, TMainPlayerRef } from "../../types/props";
import AddNoteFAB from "../buttons/AddNoteFAB";
import CurrentVoicePressable from "../buttons/CurrentVoicePressable";
import PressableIcon from "../buttons/PressableIcon";
import ReadingSpeedPressable from "../buttons/ReadingSpeedPressable";
import LanguagesBottomSheetView from "../screens/LanguagesBS";
import SpeedPitchBS from "../screens/SpeedPitchBS";
import Colors from "../ui/colors";
import { Margins } from "../ui/styles/styles";
import BoxProgressBar from "../utils/BoxProgressBar";
import BufferingSpinner from "../utils/BufferingSpinner";
// import Tts from "react-native-tts";
import { NoteFields } from "@/src/data/wmdb/enums/ModelFields";
import Note from "@/src/data/wmdb/models/Note";
import BookService from "@/src/data/wmdb/services/BookService";
import NoteService from "@/src/data/wmdb/services/NoteService";
import Snackbar from 'react-native-snackbar';
import ServiceManager from "../../services/ServiceManager";
import AddNoteModal from "../modals/AddNoteModal";
import { DEFAULT_NOTE_BACKGROUND_COLOR } from "../others/constants";


const MainPlayerView = forwardRef<TMainPlayerRef, TMainPlayerProps>((props, ref) => {
    const [noteModalVisible, setNoteModalVisible] = useState(false);
    const { setModalVisible } = props;
    const playbackState = usePlaybackState();
    const isPlaying = playbackState.state === State.Playing;
    const isBuffering = playbackState.state === State.Buffering;
    const playbackService = ServiceManager.getService("PlaybackService");
    const [note, setNote] = useState<Note>();

    function changeNoteModalVisible(value: boolean) {
        // console.log("NOTE MODAL PRESSED")
        setNoteModalVisible(value)
    }

    async function setPlaybackBookId() {
        await playbackService.setBookId(props.bookId);
    }

    useEffect(() => {
        // console.log(playbackService)
        // playbackService.setBookId(props.bookId)
        setPlaybackBookId();
    }, [props.bookId])

    const speedPitchSheetRef = useRef<TrueSheet>(null);
    const languageSheetRef = useRef<TrueSheet>(null);

    function dismissBottomSheetModal() {
        speedPitchSheetRef.current?.dismiss();
        languageSheetRef.current?.dismiss();
    }

    function showSpeedPitchBS() {
        speedPitchSheetRef.current?.present();
        setModalVisible(true);
    }

    function showLanguageBS() {
        languageSheetRef.current?.present();
        setModalVisible(true);
    }

    async function createNote(){
        const currentUtteranceMarker = playbackService.getCurrentUtteranceMarker();
        const book = await BookService.getBookById(props.bookId)
        if (currentUtteranceMarker.sentence === "" || !book){
            return null;
        }
        return await NoteService.createNote({
            [NoteFields.BOOK]: book,
            [NoteFields.TITLE]: NoteService.generateNoteNumber(),
            [NoteFields.BOOK_TITLE]: "",
            [NoteFields.PAGE]: currentUtteranceMarker.pageIndex,
            [NoteFields.SENTENCE_INDEX]: currentUtteranceMarker.sentenceIndex,
            [NoteFields.INITIAL_TEXT]: currentUtteranceMarker.sentence,
            [NoteFields.CREATED_AT]: new Date(Date.now()),
            [NoteFields.COLOR]: DEFAULT_NOTE_BACKGROUND_COLOR as string,

        })
    }

    async function handleAddNoteFABPress() {
        // console.log(playbackService.getCurrentUtteranceMarker())
        const note = await createNote();
        if (!note){
            // TODO: Dispay no sentence current read toast error;
            return;
        }
        setNote(note);
        // console.log(note);
        Snackbar.show({
            text: 'New note added',
            duration: Snackbar.LENGTH_LONG,
            action: {
                text: 'EDIT',
                textColor: Colors.light.primaryColor as string,
                onPress: () => { changeNoteModalVisible(true) },
            },
        });
    }
    function handleNoteModalOnDismiss(){
        setNote(undefined);
    }

    useImperativeHandle(ref, () => ({
        dismissBottomSheetModal
    }))



    async function startPlayer() {
        if (isBuffering || isPlaying) {
            await playbackService.pause();
            return;
        }

        await playbackService.play();

    }
    async function seekForward() {
        await playbackService.seekForward();
    }
    async function seekPrevious() {
        await playbackService.seekPrevious();
    }
    const MemoizedBufferingSpinner = useMemo(() => {
        return (<BufferingSpinner />)
    }, [])
    return (
        <View style={styles.topView}>
            <AddNoteFAB
                onPress={handleAddNoteFABPress}
            />
            <View style={styles.mainView}>
                <BoxProgressBar />
                <View style={styles.contentView}>
                    <View style={styles.leftView}>
                        <ReadingSpeedPressable onPress={showSpeedPitchBS} />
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
                        <CurrentVoicePressable onPress={showLanguageBS} />
                    </View>
                </View>
            </View>
            <SpeedPitchBS sheetRef={speedPitchSheetRef} />
            <LanguagesBottomSheetView sheetRef={languageSheetRef} />
            <AddNoteModal
                visible={noteModalVisible}
                changeVisibility={changeNoteModalVisible}
                note={note}
                onDismissModal={handleNoteModalOnDismiss}
            />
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
        transform: [{ rotate: "270deg" }]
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