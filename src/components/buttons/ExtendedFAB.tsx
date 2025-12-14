import React, { useState } from "react";
import { StyleSheet, Text, Pressable } from "react-native";
import Colors, { TColorObject } from "../ui/colors";
import { TDefaultFABProps as TExtendedFABProps } from "../../types/props";
import { FontStyles, Margins } from "../ui/styles/styles";
import { usePressableOpacity } from "@/src/hooks/usePressableOpacity";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import Animated from "react-native-reanimated";

export default function ExtendedFAB(props: TExtendedFABProps) : React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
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
    return (
        <Animated.View
            style={[
                styles.container,
                props.style,
                pressableAnimatedStyle

            ]}   
        >

            <Pressable 
                onPressIn={handlePressIn} 
                onPressOut={handlePressOut} 
                style={[styles.pressable]}
                android_ripple={{
                    color: Colors.general.rippleColor
                }}
            >
                <Text style={styles.titleText}>{props.title}</Text>
            </Pressable>
        </Animated.View>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    container: {
        width: 180,
        height: 56,
        marginLeft: "auto",
        marginRight: "auto",
        backgroundColor: colors.primaryColor,
        // padding: 16,
        borderRadius: 16,
        margin: Margins.l,
        overflow: "hidden",
    },
    pressable: {

        // marginTop: "auto",
        // marginBottom: "auto"
        // flex: 1
    },
    titleText: {
        fontFamily: FontStyles.title.fontName,
        color: Colors.general.white,
        textAlign: "center",
        textAlignVertical: "center",
        // flex: 1,
        marginBottom: "auto",
        marginTop: "auto"
    }
})