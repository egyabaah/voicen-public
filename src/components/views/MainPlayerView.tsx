import { TrueSheet } from "@lodev09/react-native-true-sheet";
import React, { forwardRef, useEffect, useImperativeHandle, useMemo, useRef, useState } from "react";
import { StyleSheet, View } from "react-native";
import { State, usePlaybackState } from "@weights-ai/react-native-track-player";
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
import storage from "@/src/data/rnmmkv/storage";
import { BookFields, NoteFields } from "@/src/data/wmdb/enums/ModelFields";
import Note from "@/src/data/wmdb/models/Note";
import BookService from "@/src/data/wmdb/services/BookService";
import NoteService from "@/src/data/wmdb/services/NoteService";
import { EventEmitterEvents } from "@/src/types/EventEmitterEvents";
import { TVoiceObject } from "@/src/types/types";
import IdentifyLanguages from '@react-native-ml-kit/identify-languages';
import { router } from "expo-router";
import { useTranslation } from "react-i18next";
import Snackbar from 'react-native-snackbar';
import ServiceManager from "../../services/ServiceManager";
import { useAd } from "../contexts/AdContext";
import AddNoteModal from "../modals/AddNoteModal";
import { ALL_VOICES_STORAGE_KEY, DEFAULT_NOTE_BACKGROUND_COLOR, DEFAULT_VOICE_LANGUAGE_CODE, DEFAULT_VOICE_LOCAL, SELECTED_VOICE_STORAGE_KEY } from "../others/constants";
import { langToLoc } from "../others/langToLoc";
import { SupportedLanguages } from "../others/languages";
import delay from "../utils/delay";
import { eventEmitter } from "../utils/EventEmitter";
import { useModal } from "../contexts/ModalContext";
import { use } from "i18next";
import VoicePreferenceService from "@/src/data/wmdb/services/VoicePreferenceService";
import { useUser } from "../contexts/UserContext";
import VoiceStore from "@/src/services/VoiceStore";
import VoicePreference from "@/src/data/wmdb/models/VoicePreference";


const MainPlayerView = forwardRef<TMainPlayerRef, TMainPlayerProps>((props, ref) => {
    const {t} = useTranslation();
    const { isStandard, presentPaywall } = useUser();
    const { showLoading, hideLoading } = useModal();
    const [noteModalVisible, setNoteModalVisible] = useState(false);
    const [loadingModalVisible, setLoadingModalVisible] = useState(true);
    const { setModalVisible } = props;
    const playbackState = usePlaybackState();
    const isPlaying = playbackState.state === State.Playing;
    const isBuffering = playbackState.state === State.Buffering;
    const playbackServiceRef = useRef(ServiceManager.getService("PlaybackService"));
    const textServiceRef = useRef(ServiceManager.getService("TextService"));
    const [note, setNote] = useState<Note>();
    const [ttsPlaying, setTtsPlaying] = useState(false);
    const [shouldShowLoadingModal, setShouldShowloadingModal] = useState(true);
    const { showInterstitialAd } = useAd();

    function showLoadingModal() {
        showLoading({
            loadingText: t("player.loading_modal_text"),
            disableClosePressable: false,
            onDismissModal: handleLoadingModalOnDismiss
        });
    }
    function hideLoadingModal() {
        hideLoading();
    }

    
    async function handlePageCountReady(){
        const sortedFinalVoices = VoiceStore.getInstance().loadVoices();
        if (!props.language || props.language.length > 2){
            const sentences = await textServiceRef.current.fetchSentenceBatch(0, 0, 10);
            let sentence: string;
            let lang: string;
            // console.log("SENTENCES: ", sentences)
            if (!sentences){
                // console.log("SENTENCES EMPTY")
                lang = "en";
            } else {
                // console.log(sentences.length)
                // sentence = sentences.reduce((acc, current)=>{
                //     acc += " " + current.sentence;
                //     return acc;
                // }, "");
                sentence = sentences.map(s => s.sentence).join(" ");
                // console.log(sentence);
                lang = await IdentifyLanguages.identify(sentence);
                if (lang === "und"){
                    lang = "en"
                }
                try {
                    

                    const langLocCode = langToLoc[lang]?.loc;
                    if (langLocCode && langLocCode in sortedFinalVoices) {
                        // console.log("langLocCode exists in sortedFinalVoices!", langLocCode);
                        // lang = langLocCode;
                    } else {
                        lang = "en"

                    }
                } catch (error) {
                    lang = "en"
                }
                await BookService.updateBook(props.bookId, {
                    [BookFields.LANGUAGE]: lang
                })
                // TODO: Display alert that language is unsupported hence user should manually select a voice else select the default voice for the supported language
            }

            // console.log("LANGUAGE: ", lang);
        }
        try {
            const book = await BookService.getBookById(props.bookId);
        
            // Get language code (e.g., "en", "fr") or default
            let lang = book?.[BookFields.LANGUAGE] || DEFAULT_VOICE_LANGUAGE_CODE;
        
            // Get locale code (e.g., "en-US", "fr-FR") or fallback to default
            let langLocCode = langToLoc[lang]?.loc;
            if (!langLocCode || !(langLocCode in sortedFinalVoices)) {
                lang = DEFAULT_VOICE_LANGUAGE_CODE;
                langLocCode = langToLoc[lang]?.loc || DEFAULT_VOICE_LOCAL;
            }
        
            // Get display title
            let title = SupportedLanguages[langLocCode]?.language_name;
            if (!title) {
                lang = DEFAULT_VOICE_LANGUAGE_CODE;
                langLocCode = DEFAULT_VOICE_LOCAL;
                title = SupportedLanguages[langLocCode]?.language_name || "English";
            }
        
            const voiceId = langToLoc[lang]?.rawId;
            let voicePreference: VoicePreference | null = null;
            try {
                voicePreference = await VoicePreferenceService.getVoicePreferenceById(voiceId);
            } catch (error) {
                // console.log("HPC: ", error)
            }
            
            let cc = SupportedLanguages[langLocCode]?.country_code || "US";
            let voiceWasSet = false;
        
            if (voicePreference?.locale) {
                langLocCode = voicePreference.locale;
                cc = SupportedLanguages[langLocCode]?.country_code || cc;
        
                const preferredVoice = sortedFinalVoices[langLocCode]?.find(v => v.id === voicePreference.voice);
                if (preferredVoice) {
                    if (isStandard && preferredVoice.premium) {
                        await presentPaywall();
                    }
                    
                    storage.set(SELECTED_VOICE_STORAGE_KEY, JSON.stringify({ 
                        ...preferredVoice, language: title, cc, locale: langLocCode 
                    }));
                    // console.log("Stored preferred voice:", storage.getString(SELECTED_VOICE_STORAGE_KEY));
                    await playbackServiceRef.current.setVoice(preferredVoice.id);
                    if (!isStandard || !preferredVoice.premium) {
                        voiceWasSet = true;
                    }
                }
            }
        
            // Only run fallback if preferred voice was not set
            if (!voiceWasSet) {
                let fallbackVoice = sortedFinalVoices[langLocCode]?.[0];
                if (isStandard) {
                    fallbackVoice = sortedFinalVoices[langLocCode]?.at(-1)!;
                }
        
                if (fallbackVoice) {
                    storage.set(SELECTED_VOICE_STORAGE_KEY, JSON.stringify({ 
                        ...fallbackVoice, language: title, cc 
                    }));
                    await playbackServiceRef.current.setVoice(fallbackVoice.id);
                } else {
                    console.warn(`No voice found for language: ${lang}`);
                }
            }
        
        } catch (error) {
            console.error("Error handling book and voice selection:", error);
        } finally {
            playbackServiceRef.current.highlightLastReadSentence();
            changeLoadingModalVisible(false);
        }
        
        // const book = await BookService.getBookById(props.bookId);
        // let lang = book?.[BookFields.LANGUAGE] || DEFAULT_VOICE_LANGUAGE;
        // let title = SupportedLanguages[lang].language_name;
        // if (!title){
        //     lang = DEFAULT_VOICE_LANGUAGE;
        //     title = SupportedLanguages[lang].language_name;
        // } 
        // const cc = SupportedLanguages[lang].country_code;
        // const voiceInfo = sortedFinalVoices[lang][0];
        // storage.delete(SELECTED_VOICE_STORAGE_KEY);
        // storage.set(SELECTED_VOICE_STORAGE_KEY, JSON.stringify({...voiceInfo, language: title, cc: cc}));
        // await playbackServiceRef.current.setTTSVoice(voiceInfo.id);
        // changeLoadingModalVisible(false); 
    }
    async function displayAd() {
        await delay(500);
        await showInterstitialAd();
        await delay(500);
        // console.log("FUNCTION DONE");
        setShouldShowloadingModal(false);
    }

    function changeNoteModalVisible(value: boolean) {
        // console.log("NOTE MODAL PRESSED", value);
        setNoteModalVisible(value)
    }
    function changeLoadingModalVisible(value: boolean) {
        setLoadingModalVisible(value)
    }

    async function setPlaybackBookId() {
        await playbackServiceRef.current.setBookId(props.bookId);
    }

    useEffect(() => {
        eventEmitter.on(EventEmitterEvents.PAGE_COUNT_READY, handlePageCountReady);
        showLoadingModal();
        // console.log(playbackService)
        // playbackServiceRef.current.setBookId(props.bookId)
        setPlaybackBookId();
        return  ()=>{
            eventEmitter.removeAllListeners(EventEmitterEvents.PAGE_COUNT_READY);
        }
    }, [props.bookId])

    useEffect(()=>{
        const loadAd = async () => {
            await displayAd();
        };
        
        loadAd(); // Call the function
    }, [])

    useEffect(()=>{
        if (!loadingModalVisible && !shouldShowLoadingModal){
            hideLoadingModal();
        }
    }, [loadingModalVisible, shouldShowLoadingModal])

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
        const currentUtteranceMarker = playbackServiceRef.current.getCurrentUtteranceMarker();
        const book = await BookService.getBookById(props.bookId);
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
        // console.log(playbackServiceRef.current.getCurrentUtteranceMarker())
        const note = await createNote();
        if (!note){
            // TODO: Dispay no sentence current read toast error;
            return;
        }
        setNote(note);
        // console.log(note);
        Snackbar.show({
            text: t("snackbar.note_added_text"),
            duration: Snackbar.LENGTH_LONG,
            action: {
                text: t("snackbar.note_added_action_text"),
                textColor: Colors.light.primaryColor as string,
                onPress: () => { 
                    // console.log("sNACKBAR PRESSED................")
                    changeNoteModalVisible(true) 
                },
            },
        });
    }
    function handleNoteModalOnDismiss(){
        setNote(undefined);
    }

    function handleLoadingModalOnDismiss(){
        if (router.canGoBack()){
            router.back();
        }
    }

    useImperativeHandle(ref, () => ({
        dismissBottomSheetModal
    }))



    async function startPlayer() {
        if (isBuffering || isPlaying) {
            await playbackServiceRef.current.pause();
            return;
        }

        await playbackServiceRef.current.play();

    }
    async function seekForward() {
        await playbackServiceRef.current.seekForward();
    }
    async function seekPrevious() {
        await playbackServiceRef.current.seekPrevious();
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
                <BoxProgressBar bookId={props.bookId} shouldShowTimer={true}/>
                <View style={styles.contentView}>
                    {/* <View style={styles.leftView}>
                        <ReadingSpeedPressable onPress={showSpeedPitchBS} />
                    </View> */}

                    <View style={styles.centerView}>

                        <ReadingSpeedPressable onPress={showSpeedPitchBS} />
                        <View style={styles.playerSmallButton}>
                            <PressableIcon
                                iconName="replay-5"
                                iconSize={35}
                                iconColor={Colors.light.primaryColor}
                                onPress={seekPrevious}
                            />
                        </View>
                        {/* <View style={styles.container}> */}
                        <View>
                            {/* {isBuffering && (
                                MemoizedBufferingSpinner
                            )} */}

                            <PressableIcon
                                // pressableStyle={styles.playPressable}
                                iconName={isPlaying || isBuffering ? "pause-circle" : "play-circle"}
                                // iconName={true ? "pause-circle" : "play-circle"}
                                iconColor={Colors.light.primaryColor}
                                iconSize={60}
                                onPress={startPlayer}
                            />
                        </View>
                        <View style={styles.playerSmallButton}>
                            <PressableIcon
                                iconName="forward-5"
                                iconSize={35}
                                iconColor={Colors.light.primaryColor}
                                onPress={seekForward}
                            />
                        </View>
                        <CurrentVoicePressable onPress={showLanguageBS} />

                    </View>
                    {/* <View style={styles.rightView}>
                        <CurrentVoicePressable onPress={showLanguageBS} />
                    </View> */}
                </View>
            </View>
            <SpeedPitchBS sheetRef={speedPitchSheetRef} />
            <LanguagesBottomSheetView sheetRef={languageSheetRef} />
            <AddNoteModal
                visible={noteModalVisible}
                // visible={true}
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
        marginTop: 110,
        // backgroundColor: "green"
    },
    mainView: {
        width: "100%",
        height: 110,
        backgroundColor: Colors.general.white,
        // backgroundColor: "green",

        // marginTop: 200,
        padding: 10,
        paddingVertical: 5,
        borderColor: Colors.general.inactiveBorder,
        borderTopWidth: 1,
        borderTopEndRadius: 12,
        borderTopStartRadius: 12,
        borderStartWidth: 1,
        borderEndWidth: 1
        // borderEndWidth: 1,
        // elevation: 8
    },
    playPressable: {
        marginHorizontal: 20,
        zIndex: 2
    },
    playerSmallButton: {
        height: 35,
        justifyContent: "center",
        marginVertical: "auto"
    },
    centerView: {
        flexDirection: "row",
        // alignItems: "center",
        // marginHorizontal: "auto",
        justifyContent: "space-between",
        alignContent: "space-evenly",
        // alignItems: "flex-end"
        // gap: 10,
        // flexWrap: "wrap",
        flex: 1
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
        alignItems: "center",
        justifyContent: "flex-end",
        marginTop: Margins.m,
        // marginVertical: "auto",
        // backgroundColor: "red",
        marginBottom: "auto",
        height: 60
    },
    container: {
        // justifyContent: 'center',
        // alignItems: 'center',
        // position: 'relative',
    },
    spinner: {
        position: 'absolute',
        zIndex: 1,  // Ensure spinner is behind the icon
    },

})

export default MainPlayerView;