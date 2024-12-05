import React, { useEffect, useRef, useState } from "react";
import Colors from "../ui/colors";
import { View, Text,  StyleSheet, Animated, useWindowDimensions } from "react-native";
import RippleEffectView from "../utils/RippleEffectView";
import {TNoteItemCardProps} from "../../types/props";
import GeneralStyles from "../ui/styles/generalStyles";
import { AnimatedPressable } from "../animated/AnimatedPressable";
import { useIsFocused } from "@react-navigation/native";
import { DEFAULT_NOTE_BACKGROUND_COLOR } from "../others/constants";
import { Margins } from "../ui/styles/styles";
import { SlideInRight } from "react-native-reanimated";
// import pText from "../pdf/helpers/text_processor/textProcessor";

export default function NoteItemCard(props : TNoteItemCardProps): React.JSX.Element {
    const [isPressedIn, setIsPressedIn] = useState(false);

    function handlePressIn(){
        setIsPressedIn(true);
        // pText
    }
    function handlePressOut(){
        setIsPressedIn(false);
    }

    const {width, height} = useWindowDimensions()
    const initialValues = {x: width, y: height}

    const translateXYAnim = useRef(new Animated.ValueXY(initialValues)).current

    function slideIn() {
        translateXYAnim.setValue(initialValues)
        Animated.timing(translateXYAnim,{
            toValue: {x: 0, y: 0},
            duration: 300 + 100 * props.position,
            useNativeDriver: true
        }).start()
        
    }
    // useEffect(()=>{
    //     slideIn()
    //     return() => {
    //         translateXYAnim.setValue(initialValues)
    //     }
    // }, [])
    return (
        <AnimatedPressable 
            style={[
                styles.listItemPressable, 
                {
                    // transform: translateXYAnim.getTranslateTransform(), 
                    backgroundColor: props.color ? props.color : DEFAULT_NOTE_BACKGROUND_COLOR
                }
            ]} 
            onPressIn={handlePressIn} 
            onPressOut={handlePressOut}
            entering={SlideInRight}
        >
            <View style={styles.listItemView}>
                {/* <View style={styles.imageView}></View> */}
                <View style={styles.textView}>
                    <Text style={[GeneralStyles.titleText, styles.titleText]}>{props.title}</Text>
                    <Text style={[GeneralStyles.subtitleText, styles.subtitle]}>{props.bookTitle}</Text>
                </View>
                
            </View>
            <RippleEffectView isPressedIn={isPressedIn}/>
        </AnimatedPressable>
    )
}

const styles = StyleSheet.create({
    listItemPressable: {
        height: 80,
        marginVertical: Margins.m,
        borderRadius: 12,
        justifyContent: "center",
        marginHorizontal: Margins.l,
        overflow: "hidden",
    },
    listItemView: {
        flexDirection: "row",
        marginVertical: Margins.l,
        paddingHorizontal: 10,
        // paddingLeft: 14,
        width: "100%"
    },
    textView: {
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        flexWrap: "wrap",
        overflow: "hidden",
        flex: 1,
        alignContent: "center",
        
    },
    text: {
        marginBottom: Margins.l
    },
    subtitle: {
        marginTop: Margins.xs,
        lineHeight: 16
    },
    titleText: {
        textAlign: "left"
    }
})