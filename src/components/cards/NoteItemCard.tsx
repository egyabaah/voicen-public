import React, { useState } from "react";
import Colors, { TColorObject } from "../ui/colors";
import { View, Text,  StyleSheet, Pressable } from "react-native";
import {TNoteItemCardProps} from "../../types/props";
import { useGeneralStyles } from "../ui/styles/generalStyles";
import { DEFAULT_NOTE_BACKGROUND_COLOR } from "../others/constants";
import { Margins } from "../ui/styles/styles";
import Animated, { SlideInRight } from "react-native-reanimated";
import { router } from "expo-router";
import { Routes } from "@/src/types/Enums";
import { usePressableOpacity } from "@/src/hooks/usePressableOpacity";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from "@/src/contexts/ThemeContext";
// import pText from "../pdf/helpers/text_processor/textProcessor";

export default function NoteItemCard(props : TNoteItemCardProps): React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    const GeneralStyles = useGeneralStyles();
    const { onPressInAnimation, onPressOutAnimation, pressableAnimatedStyle } = usePressableOpacity();
    // const [isPressedIn, setIsPressedIn] = useState(false);
    function handlePressIn(){
        onPressInAnimation();
        // setIsPressedIn(true);
    }
    function handlePressOut(){
        onPressOutAnimation();
        // setIsPressedIn(false);
    }
    function handlePress(){
        router.push(`${Routes.NOTE_VIEWER_PREFIX}${props.noteId}`);
    }
    return (
        <Animated.View
            style={[
                styles.container,
                pressableAnimatedStyle
            ]}
            entering={SlideInRight.delay((props.position)*50)}
        >

            <Pressable 
                style={[
                    styles.listItemPressable, 
                    {
                        // transform: translateXYAnim.getTranslateTransform(), 
                        backgroundColor: props.color ? props.color : DEFAULT_NOTE_BACKGROUND_COLOR
                    }
                ]} 
                onPressIn={handlePressIn} 
                onPressOut={handlePressOut}
                onPress={handlePress}
                android_ripple={{
                    color: colors.rippleColor
                }}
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
            </Pressable>
        </Animated.View>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    container: {
        height: 100,
        marginVertical: Margins.m,
        borderRadius: 12,
        marginHorizontal: Margins.l,
        overflow: "hidden",
    },
    listItemPressable: {
        width: "100%",
        height: "100%",
        justifyContent: "center",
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