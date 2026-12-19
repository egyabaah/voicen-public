import React, { useEffect, useMemo, useState } from "react";
import { TReadAlongTextProps } from "../../types/props";
import { StyleSheet, Text, TextProps, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";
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
    
    const [isActive, setActive] = useState(false);

    const isActiveRef = useSharedValue<number>(0);

    function setActiveEvent(){
        runOnUI(()=>{

            isActiveRef.value = withTiming(90, {
                duration: 10,
            })
        })()
    }

    function handleSelectSentence(event: boolean){
        setActive(event)
    }
    function handleHighlightWord(event: TProgressEvent){
        updateProgress({start: event.start, end: event.end});
    }
    useEffect(()=>{
        eventEmitter.on(`${EventEmitterEvents.SELECT_TXT_SENTENCE_PREFIX}${props.pageIndex}${props.sentenceIndex}`, handleSelectSentence);
        eventEmitter.on(`${EventEmitterEvents.HIGHLIGHT_TXT_WORD_PREFIX}${props.pageIndex}${props.sentenceIndex}`, handleHighlightWord);
        return () => {
            eventEmitter.off(`${EventEmitterEvents.SELECT_TXT_SENTENCE_PREFIX}${props.pageIndex}${props.sentenceIndex}`, handleSelectSentence);
            eventEmitter.off(`${EventEmitterEvents.HIGHLIGHT_TXT_WORD_PREFIX}${props.pageIndex}${props.sentenceIndex}`, handleHighlightWord);
        }
    }, [])
    
    const [th, setTh] = useState(false);

    const setActiveSentence = React.useCallback(() => {
        eventEmitter.emit(`${EventEmitterEvents.TXT_SENTENCE_CLICKED}`, {pageIndex: props.pageIndex, sentenceIndex: props.sentenceIndex})
    }, []);

    function updateProgress(event: {start: number, end: number}) {
        if (event.start === - 1){
            const firstSpaceIndex = props.text.indexOf(" ");
            setHighlightState({
                beforeHighlight: textString,
                highlight: "",
                afterHighlight: ""
            })
        } else{
            // Text before highlight
            setHighlightState({
                beforeHighlight: textString.slice(0, event.start),
                highlight: textString.slice(event.start, event.end+1),
                afterHighlight: textString.slice(event.end+1)
            })
        }
    }
    useEffect(()=>{
        updateProgress({start: -1, end: -1})
    }, [])

    const animatedTextProps = useAnimatedProps<TextProps>(()=>({
            children: `${isActiveRef.value}`
    }), [])

    return(

        <Animated.Text style={[styles.mainText, {backgroundColor: isActive? "purple": "transparent"}]} onPress={setActiveSentence} selectable={true}>
                    <Text style={{ }} >
                        {highlightState.beforeHighlight} 
                    </Text>
                    <Text style={styles.highlight}>
                        {highlightState.highlight}
                    </Text>
                    <Text>
                        {highlightState.afterHighlight}
                    </Text>
        </Animated.Text>
        // <Text style={{backgroundColor: "red"}}>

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