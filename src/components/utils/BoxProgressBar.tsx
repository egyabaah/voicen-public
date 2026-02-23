import React, { useEffect, useRef, useState } from "react";
import { BookFields } from "@/src/data/wmdb/enums/ModelFields";
import { TableNames } from "@/src/data/wmdb/enums/TableNames";
import Book from "@/src/data/wmdb/models/Book";
import useDatabaseItem from "@/src/hooks/useDatabaseItem";
import useSecondsCounter from "@/src/hooks/useSecondsCounter";
import ServiceManager from "@/src/services/ServiceManager";
import WordCountManager from "@/src/services/duration/WordCountManager";
import { computeReadingDuration, formatTimestamp } from "@/src/services/duration/utils";
import { EventEmitterEvents } from "@/src/types/EventEmitterEvents";
import { TProgressBarProps } from "@/src/types/props";
import { StyleSheet, View, Text } from "react-native";
import { useMMKVNumber } from "react-native-mmkv";
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import { State, usePlaybackState } from "react-native-track-player";
import AnimatedTextInput from "../animated/AnimatedTextInput";
import { INITIAL_SPEED_STORAGE_KEY } from "../others/constants";
import { TColorObject } from "../ui/colors";
import { useGeneralStyles } from "../ui/styles/generalStyles";
import { eventEmitter } from "./EventEmitter";
import BookService from "@/src/data/wmdb/services/BookService";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from "@/src/contexts/ThemeContext";
import { EngagementOrchestrator } from "@/src/services/engagement/EngagementOrchestrator";
// import  { Easing, useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
// import AnimatedTextInput from "../animated/AnimatedTextInput";

export default function BoxProgressBar({ bookId, shouldShowTimer }: TProgressBarProps) : React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    const GeneralStyles = useGeneralStyles();
    // const progressValueAnim = useRef(new Animated.Value(0)).current;
    const progressValue = useSharedValue(0);
    const currentTimeStampValueAnim = useSharedValue("00:00");
    const totalTimeStampValueAnim = useSharedValue("00:00");
    const currentProgress = useRef(0);
    const fetchedBookId = useRef("");
    const currentPage = useRef(-1);
    const currentSentence = useRef(-1);
    const totalDuration = useRef(0); // In seconds
    const currentTimestamp = useRef(0);
    const currentTotalWordCount = useRef(0);
    const dbLastUpdatedAt = useRef(0);
    const [currentSpeed, setCurrentSpeed] = useMMKVNumber(INITIAL_SPEED_STORAGE_KEY);
    const [timestamp, setTimestamp] = useState(0);
    const playbackState = usePlaybackState();
    const isPlaying = playbackState.state === State.Playing;
    const isBuffering = playbackState.state === State.Buffering;
    const isRunning = isPlaying || isBuffering;
    // const seconds = useSecondsCounter(isRunning);

    
    const orchestratorRef = useRef(EngagementOrchestrator.getInstance());
    const wordCountManagerRef = useRef(WordCountManager.getInstance());
    const documentProcessorRef = useRef(ServiceManager.getService("DocumentProcessor"));
    // const documentProcessor = ServiceManager.getService("DocumentProcessor");
    // const wordCountManager = WordCountManager.getInstance();
    // const animatedWidth = progressValueAnim.interpolate({
    //     inputRange: [0, 100],
    //     outputRange: ["0%", "100%"]
    // })

    // function updateProgress(value: number) {
    //     // console.log("PROGRESS VAL: ", value)

    //     // progressValueAnim.setValue(0);
    //     Animated.timing(progressValueAnim, {
    //         toValue: value,
    //         duration: 50,
    //         useNativeDriver: false,
    //     }).start() 
    // }

    const animatedProgressStyle = useAnimatedStyle(() => {
        // console.log("MANS: ", progressValue.value)
        if (Math.abs(progressValue.value) === Infinity || isNaN(progressValue.value)) {
            progressValue.value = 1;
        }
        return ({
            width: withTiming(`${progressValue.value}%`, { duration: 50 }),
        })
    }, [progressValue]);

    const book = useDatabaseItem<Book>(TableNames.BOOKS, bookId);

    const duration = useRef(0)

    async function getTotalDuration(){
        const wordCount = book?.[BookFields.WORD_COUNT] || 0;
        const duration = computeReadingDuration(wordCount)
        // console.log("DURATION: ", duration);
        totalDuration.current = duration;
        totalTimeStampValueAnim.value = formatTimestamp(totalDuration.current)
        currentTotalWordCount.current = wordCount;
        fetchedBookId.current = bookId;
        await computeCurrentTimeStamp()

    }
    async function computeCurrentTimeStamp() {
        try {
            const lastReadPage = book?.[BookFields.LAST_READ_PAGE] || 0;
            const lastReadSentence = book?.[BookFields.LAST_READ_SENTENCE] || 0;
            let result = await computeReadTime(lastReadPage, lastReadSentence);
            currentTimestamp.current = result;
            return result;
        } catch (error) {
            currentTimestamp.current = 1;
            return 0;
        } finally {
            currentPage.current = book?.[BookFields.LAST_READ_PAGE] ?? -1;
            currentSentence.current = book?.[BookFields.LAST_READ_SENTENCE] ?? -1;
            setTimestamp(currentTimestamp.current);
        }
    }

    async function computeReadTime(lastReadPage: number, lastReadSentence: number) {
        const readWordsCount = wordCountManagerRef.current.getCumulativeCount(lastReadPage);
        const readWordsInSeconds = computeReadingDuration(readWordsCount);
        const currentPageOffset = await computeSentenceDuration(lastReadPage, lastReadSentence);
        return readWordsInSeconds + currentPageOffset;
    }
    
    async function computeSentenceDuration(lastReadPage: number, lastReadSentence: number) {
        let pageManager = documentProcessorRef.current.getPageManager(lastReadPage);
        if (!pageManager) {
            await documentProcessorRef.current.getPageText(lastReadPage);
        }
        pageManager = documentProcessorRef.current.getPageManager(lastReadPage);
        if (pageManager) {
            const sentences = pageManager.getSentences();
            const wordsInPage = wordCountManagerRef.current.getPageWordCount(lastReadPage);
            return computeReadingDuration((lastReadSentence / sentences.length) * wordsInPage);
        }
        return 0;
    }

    async function callGetTotalDuration(){
        // console.log("CURRENT SPEED: ", currentSpeed)
        await getTotalDuration();
    }

    async function updateReadProgress(value: number){
        if (Math.abs(dbLastUpdatedAt.current - currentTimestamp.current) > 5 ){
            await BookService.updateBook(bookId, {[BookFields.READ_PROGRESS]: value})
            dbLastUpdatedAt.current = currentTimestamp.current;
        }
    }
    async function handleBookCompleted(bookId: string) {
        if (book && bookId === book.id){
            currentTimeStampValueAnim.value = totalTimeStampValueAnim.value;
            progressValue.value = 100;
            orchestratorRef.current.onBookCompleted(bookId);
        }
    }
    useEffect(()=>{
        eventEmitter.on(EventEmitterEvents.SPEED_CHANGED, callGetTotalDuration);
        eventEmitter.on(EventEmitterEvents.BOOK_COMPLETED, handleBookCompleted);
        // getTotalDuration();
        // callGetTotalDuration();
        return ()=> {
            eventEmitter.removeAllListeners(EventEmitterEvents.SPEED_CHANGED);
            eventEmitter.removeListener(EventEmitterEvents.BOOK_COMPLETED, handleBookCompleted);
        }
    }, [currentSpeed])

    useEffect(()=>{
        // console.log("WORD COUNT: ", book)
        if (book && book?.id !== fetchedBookId.current){
            // console.log("New book")
            // console.log("WORD COUNT 23: ", book?.[BookFields.WORD_COUNT])
            if (book?.[BookFields.WORD_COUNT]) {
                // getTotalDuration();
                callGetTotalDuration();
            } else {
                // currentTimestamp.current = 1;
                // totalDuration.current = 100;
            }
        } else if((book && book[BookFields.WORD_COUNT] && book[BookFields.WORD_COUNT] !== currentTotalWordCount.current)){
            // console.log("WORD COUNT 23: ", book?.[BookFields.WORD_COUNT])
            if (book?.[BookFields.WORD_COUNT]) {
                // getTotalDuration();
                callGetTotalDuration();
            }
        } else if (book && book[BookFields.LAST_READ_PAGE] !== currentPage.current && ((book[BookFields.LAST_READ_PAGE] || 0) - currentPage.current !== 1)){
        // } else {
            // console.log("HERE IS CALLED")
            computeCurrentTimeStamp()
        } else if (book && (book[BookFields.LAST_READ_SENTENCE] || 0) !== currentSentence.current && (book[BookFields.LAST_READ_SENTENCE] || 0) - currentSentence.current !== 1) {
            // console.log("THIRD CALLED", (book[BookFields.LAST_READ_SENTENCE] || 0) - currentSentence.current)
            computeCurrentTimeStamp();

        } else if (book && book[BookFields.LAST_READ_SENTENCE]  !== currentSentence.current) {
            if (book[BookFields.LAST_READ_SENTENCE] !== null && book[BookFields.LAST_READ_SENTENCE] !== undefined) {
                currentSentence.current = book[BookFields.LAST_READ_SENTENCE];
                orchestratorRef.current.recordSentence();
            }
        }
    }, [book])

    // useEffect(()=>{
    //     // if (currentTimestamp.current < totalDuration.current) {
    //     //     currentTimestamp.current += 1;
    //     // }
    //     console.log("Effect ran, seconds:", seconds.seconds);
    //     const percentage = (currentTimestamp.current ?? 1)/(totalDuration.current ?? 100) * 100;
    //     // updateProgress(percentage);
    //     progressValue.value = percentage;
    //     const displayTimestamp = formatTimestamp(currentTimestamp.current);
    //     // console.log(displayTimestamp);
    //     currentTimeStampValueAnim.value = displayTimestamp;
    // }, [seconds])
    useEffect(() => {
        if (isRunning) {
            orchestratorRef.current.startSession(bookId);
            const interval = setInterval(async () => {
                if (currentTimestamp.current < totalDuration.current) {
                    currentTimestamp.current += 1;
                }
    
                // console.log("Effect ran, seconds:", currentTimestamp.current);
                const percentage = (currentTimestamp.current / (totalDuration.current || 100)) * 100;
    
                progressValue.value = percentage;
                const displayTimestamp = formatTimestamp(currentTimestamp.current);
                currentTimeStampValueAnim.value = displayTimestamp;
                await updateReadProgress(percentage);
            }, 1000);
    
            return () => clearInterval(interval); // Cleanup on unmount or when `isRunning` changes
        } else {
            orchestratorRef.current.pauseSession();
        }
    }, [isRunning]);

    return (
        <Animated.View style={[styles.mainContainer, { height: shouldShowTimer ? 23 : 3}]}>
            <View style={styles.progressBackground}>
                <Animated.View style={[styles.progressView, animatedProgressStyle]}></Animated.View>
            </View>
            {shouldShowTimer && (
                <View style={styles.timerContainer}>
                    <View style={styles.leftView}>
                        <AnimatedTextInput
                            text={currentTimeStampValueAnim}
                            numberOfLines={1}
                            style={[GeneralStyles.titleText, styles.textInput]}
                            // textAlign="right"
                            textAlignVertical="bottom"
                            
                        />
                    </View>
                    <View
                        style={styles.rightView}
                    >
                        <AnimatedTextInput
                            text={totalTimeStampValueAnim}
                            numberOfLines={1}
                            style={[GeneralStyles.titleText, styles.textInput]}
                            // textAlign="right"
                            textAlignVertical="bottom"
                            
                        />
                    </View>
                </View>
            )}
        </Animated.View>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    mainContainer: {
        height: 23,
        // height: 3,
        minWidth: "70%",
        // borderRadius: 12,
        overflow: "hidden",
        marginTop: 0,
        marginBottom: 0,
        // flex:1
        // marginRight: 10,
        // alignSelf: "center"
    },
    progressBackground: {
        backgroundColor: colors.activeTabIconBackground
    },
    progressView: {
        // width: "0%",
        // borderRadius: 12,sssss
        backgroundColor: colors.primaryColor,
        // backgroundColor: "honeydew",
        // position: "absolute",
        // top: 0,
        // left: 0,
        height: 3,
    },
    timerContainer: {
        flexDirection: "row",
        // backgroundColor: "green",
        paddingTop: 2,
        justifyContent: "center"
        // marginTop: 2
    },
    textInput: {
        fontSize: 13,
        textAlignVertical: "center",
        paddingVertical: 0,
        flexGrow: 1,
        color: colors.titleText
        // marginTop: "auto",
        // lineHeight: 15
    },
    leftView: {
        marginRight: "auto"
    },
    rightView: {
        marginLeft: "auto"
    }
    // textInput: {
    //     // margin: "auto", 
    //     flexGrow: 1, 
    //     // height: "100%", 
    //     color: "black",
    //     textAlign: "center",
    //     fontSize: 20,
    //     textAlignVertical: "center",
    //     paddingVertical: 0
    // },
})