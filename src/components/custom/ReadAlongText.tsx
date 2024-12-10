import React, { useEffect, useMemo, useState } from "react";
import { TReadAlongTextProps } from "../../types/props";
import { StyleSheet, Text, TextProps, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { setCurrentHighlightMarker } from "@/src/state/redux/highlightMarker/highlightMarkerSlice";
import { RootState } from "@/src/state/redux/store";
import useDatabaseItem from "@/src/hooks/useDatabaseItem";
import Book from "@/src/data/wmdb/models/Book";
import { TableNames } from "@/src/data/wmdb/enums/TableNames";
import BookService from "@/src/data/wmdb/services/BookService";
import { eventEmitter } from "../utils/EventEmitter";
import { TProgressEvent } from "@/src/types/types";
import Animated, { interpolateColor, runOnUI, useAnimatedProps, useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import { EventEmitterEvents } from "@/src/types/EventEmitterEvents";

// export default function ReadAlongText(props: TReadAlongTextProps): React.JSX.Element {
const ReadAlongText = React.memo(function (props: TReadAlongTextProps): React.JSX.Element {
    const [beforeHighlight, setBeforeHighlight] = useState("");
    const [highlight, setHighlight] = useState("");
    const [afterHighlight, setAfterHighlight] = useState("");
    const [highlightState, setHighlightState] = useState<{beforeHighlight: string, highlight: string, afterHighlight: string}>({
        beforeHighlight: "",
        highlight: "",
        afterHighlight: ""
    })
    const textString = props.text;
    

    // const isActive = isCurrentPage && isCurrentSentence;
    const [isActive, setActive] = useState(false);

    const isActiveRef = useSharedValue<number>(0);

    // const activeAnimatedStyle = useAnimatedStyle(()=>{
    //     return {
    //         // backgroundColor: isActiveRef ? "purple" : "transparent"
    //         backgroundColor: interpolateColor(
    //             isActiveRef.value,
    //             [0, 100],
    //             ['transparent', 'purple'] // Colors for inactive and active states
    //         ),
    //         };
    // }, [])

    function setActiveEvent(){
        runOnUI(()=>{

            console.log("HERE: MAKW WORKING WELL")
            isActiveRef.value = withTiming(90, {
                duration: 10,
            })
            console.log(isActiveRef.value)
        })()
    }

    // const derivedText = useMemo(() => {
    //     // Calculate `beforeHighlight`, `highlight`, and `afterHighlight` here
    //     return { beforeHighlight, highlight, afterHighlight };
    //   }, [beforeHighlight, highlight, afterHighlight]);

    function handleSelectSentence(event: boolean){
        setActive(event)
    }
    function handleHighlightWord(event: TProgressEvent){
        updateProgress({start: event.start, end: event.end});
    }
    // const currentBook = useDatabaseItem<Book>(TableNames.BOOKS, props.bookId);
    useEffect(()=>{
        // eventEmitter.on(`selectSentence${props.pageIndex}${props.sentenceIndex}`, (event: boolean)=>{
        //     // console.log("NEW EVENT SELET SEN:", event)
        //     // if (event.pageIndex === props.pageIndex && event.sentenceIndex === props.sentenceIndex){
        //     //     // setActiveEvent()
        //     //     setActive(true)
        //     //     // console.log("EVENT: ", event);
        //     // }
        //     setActive(event)
        // })
        eventEmitter.on(`${EventEmitterEvents.SELECT_TXT_SENTENCE_PREFIX}${props.pageIndex}${props.sentenceIndex}`, handleSelectSentence);
        eventEmitter.on(`${EventEmitterEvents.HIGHLIGHT_TXT_WORD_PREFIX}${props.pageIndex}${props.sentenceIndex}`, handleHighlightWord);
        // eventEmitter.on(`highlightWordTxt${props.pageIndex}${props.sentenceIndex}`, (event: TProgressEvent) => {
        // // eventEmitter.on(`highlightWordTxt`, (event: TProgressEvent&{pageIndex: number, sentenceIndex: number}) => {
        //     // if (event.pageIndex === props.pageIndex && event.sentenceIndex === props.sentenceIndex){
        //     //     console.log(event)
        //     //     // console.log("EVENT: ", event);
        //     //     updateProgress({start: event.start, end: event.end});
        //     // }
        //     // else{
        //     //     updateProgress({start: -1, end: -1})
        //     // }
        //     updateProgress({start: event.start, end: event.end});
        // })
        // return (eventEmitter.removeListener("highlightWordTxt", (event: TProgressEvent&{pageIndex: number, sentenceIndex: number}) => {
        //     if (event.pageIndex === props.pageIndex && event.sentenceIndex === props.sentenceIndex){
        //         console.log(event)
        //         // console.log("EVENT: ", event);
        //         updateProgress({start: event.start, end: event.end});
        //     }
        //     else{
        //         updateProgress({start: -1, end: -1})
        //     }
        // }))
        return () => {
            eventEmitter.off(`${EventEmitterEvents.SELECT_TXT_SENTENCE_PREFIX}${props.pageIndex}${props.sentenceIndex}`, handleSelectSentence);
            eventEmitter.off(`${EventEmitterEvents.HIGHLIGHT_TXT_WORD_PREFIX}${props.pageIndex}${props.sentenceIndex}`, handleHighlightWord);
        }
    }, [])
    // const [isActive, setActive] = useState(false);
    
    const [th, setTh] = useState(false);
    // const flashli
    // useEffect(() => {
    //     // const isCurrentPage = currentBook && props.pageIndex === currentBook.lastReadPage;
    //     // const isCurrentSentence = currentBook && props.sentenceIndex === currentBook.lastReadSentence;
    //     // if (isCurrentPage && isCurrentSentence) {
    //     //     setActive(true);
    //     // } else {
    //     //     setActive(false)
    //     // }

    //     // const isActive = isCurrentPage && isCurrentSentence;
    //     console.log("Changes")
    //     console.log("Highlight marker changed:", currentBook?.lastReadSentence);
    // }, [th, currentBook, currentBook?.lastReadSentence])

    // useEffect(()=>{
    //     console.log("ACTIVE CHANGED")
    // }, [props.isActive])

    // const setActiveSentence = React.useCallback(() => {
    //     // console.log("OLD ACTIVE SENTENCE: ", currentHighlightMarker.currentPageIndex, currentHighlightMarker.currentSentenceIndex,);
    //     // dispatch(setCurrentHighlightMarker({ currentPageIndex: props.pageIndex, currentSentenceIndex: props.sentenceIndex, currentWordStartIndex: -1, currentWordEndIndex: -1 }));
    //     // console.log("SET ACTIVE SENTENCE: ", props.pageIndex, props.sentenceIndex);
        
    //     BookService.updateBook(props.bookId, { lastReadPage: props.pageIndex, lastReadSentence: props.sentenceIndex });
    //     // props.onPress && props.onPress()
    //     // setTh(prev=> !prev);

    //     // console.log("TH: ", th);
    // }, [currentBook]);
    const setActiveSentence = React.useCallback(() => {
        // console.log("OLD ACTIVE SENTENCE: ", currentHighlightMarker.currentPageIndex, currentHighlightMarker.currentSentenceIndex,);
        // dispatch(setCurrentHighlightMarker({ currentPageIndex: props.pageIndex, currentSentenceIndex: props.sentenceIndex, currentWordStartIndex: -1, currentWordEndIndex: -1 }));
        // console.log("SET ACTIVE SENTENCE: ", props.pageIndex, props.sentenceIndex);
        
        // BookService.updateBook(props.bookId, { lastReadPage: props.pageIndex, lastReadSentence: props.sentenceIndex });
        // props.onPress && props.onPress()
        // setTh(prev=> !prev);

        // console.log("TH: ", th);
        eventEmitter.emit(`${EventEmitterEvents.TXT_SENTENCE_CLICKED}`, {pageIndex: props.pageIndex, sentenceIndex: props.sentenceIndex})
    }, []);


    // useEffect(() => {
    //     console.log("Highlight marker changed:", currentHighlightMarker);
    //     // console.log("TH Effecyt: ", th);
    //     // This will run whenever currentHighlightMarker updates, triggering a re-render
    // }, [currentHighlightMarker]);

    function updateProgress(event: {start: number, end: number}) {
        if (event.start === - 1){
            const firstSpaceIndex = props.text.indexOf(" ");
            // setBeforeHighlight(props.text);
            // setHighlight("");
            // setAfterHighlight("");
            setHighlightState({
                beforeHighlight: textString,
                highlight: "",
                afterHighlight: ""
            })
        } else{
            // Text before highlight
            // setBeforeHighlight(props.text.slice(0, event.start));
            // setHighlight(props.text.slice(event.start, event.end));
            // setAfterHighlight(props.text.slice(event.end));
            // console.log(props.text.slice(0, event.start));
            // console.log(props.text.slice(event.start, event.end));
            // console.log(props.text.slice(event.end));
            setHighlightState({
                beforeHighlight: textString.slice(0, event.start),
                highlight: textString.slice(event.start, event.end+1),
                afterHighlight: textString.slice(event.end+1)
            })
        }
    }
    useEffect(()=>{
        // console.log("PROPS: ", props.isActive)
        updateProgress({start: -1, end: -1})
    }, [])

    const animatedTextProps = useAnimatedProps<TextProps>(()=>({
            children: `${isActiveRef.value}`
    }), [])

    return(

        
        <Animated.Text style={[styles.mainText, {backgroundColor: isActive? "purple": "transparent"}]} onPress={setActiveSentence} selectable={true}>
        {/* //             // <Text style={{backgroundColor: "red"}}>{props.text}</Text> */}
        {/* <View style={{position: "relative", width: "100%"}}>
        //             //     <Text style={{width: "100%", backgroundColor: "red"}} >
        //             //         {beforeHighlight} 
        //             //     </Text>
        //             //     <Text style={{backgroundColor: "transparent", position: "absolute", top: 0, left: 0}} >{beforeHighlight}</Text>
        //             // </View> */}
                    <Text style={{ }} >
                        {highlightState.beforeHighlight} 
                        {/* {beforeHighlight}  */}
                    </Text>
                    <Text style={styles.highlight}>
                        {/* {highlight} */}
                        {highlightState.highlight}
                    </Text>
                    <Text>
                        {/* {afterHighlight} */}
                        {highlightState.afterHighlight}
                    </Text>
                    {/* <Animated.Text animatedProps={animatedTextProps}/> */}
        </Animated.Text>
        // <Text style={{backgroundColor: "red"}}>

        //     {
        //         SpannableBuilder.getInstance({fontSize: 16, fontWeight: "bold"})
        //         .append(beforeHighlight)
        //         .appendCustom(highlight, {backgroundColor: "yellow"})
        //         .append(afterHighlight)
        //         .build()
        //     }
        // </Text>
    )
})


const styles = StyleSheet.create({
    highlight: {
        backgroundColor: "#f528914a",
        // opacity: 0.1
        
    },
    mainText: {
        // backgroundColuj6or: "green",
        // width: "100%"
    },
    active: {
        opacity: 1,
        backgroundColor: "purple"
    }
})

export default ReadAlongText;