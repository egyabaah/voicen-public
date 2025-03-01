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
import { router } from "expo-router";
import { Routes } from "@/src/types/Enums";
// import pText from "../pdf/helpers/text_processor/textProcessor";

export default function NoteItemCard(props : TNoteItemCardProps): React.JSX.Element {
    const [isPressedIn, setIsPressedIn] = useState(false);
    // console.log(props.color)

    function handlePressIn(){
        setIsPressedIn(true);
        // pText
    }
    function handlePressOut(){
        setIsPressedIn(false);
    }
    function handlePress(){
        router.push(`${Routes.NOTE_VIEWER_PREFIX}${props.noteId}`);
    }

    const {width, height} = useWindowDimensions();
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
            onPress={handlePress}
        >
            <View style={styles.listItemView}>
                {/* <View style={styles.imageView}></View> */}
                <View style={styles.textView}>
                    <Text style={[GeneralStyles.titleText, styles.titleText]} numberOfLines={1}>{props.title}</Text>
                    <Text style={[GeneralStyles.subtitleText, styles.subtitle]} numberOfLines={2}>{props.note}</Text>
                </View>
                <View style={styles.dateTextView}>
                    <Text style={[GeneralStyles.subtitleText, styles.dateText]}>{props.date}</Text>
                    
                </View>
                
            </View>
            <RippleEffectView isPressedIn={isPressedIn}/>
        </AnimatedPressable>
    )
}

const styles = StyleSheet.create({
    listItemPressable: {
        height: 100,
        marginVertical: Margins.m,
        borderRadius: 12,
        justifyContent: "center",
        marginHorizontal: Margins.l,
        overflow: "hidden",
    },
    listItemView: {
        // flexDirection: "row",
        // marginVertical: Margins.l,
        paddingHorizontal: 20,
        // paddingLeft: 14,
        width: "100%"
    },
    textView: {
        // alignItems: "center",
        justifyContent: "center",
        width: "100%",
        // flexWrap: "wrap",
        // overflow: "hidden",
        // flex: 1,
        // alignContent: "center",
        
    },
    text: {
        marginBottom: Margins.l,
        color: "black"
    },
    subtitle: {
        // marginTop: Margins.xs,
        lineHeight: 16,
        color: Colors.light.titleText
    },
    titleText: {
        // textAlign: "ce"
        color: Colors.general.black
    },
    dateTextView: {
        marginLeft: "auto"
    },
    dateText: {
        // marginLeft: "auto"
    }
})