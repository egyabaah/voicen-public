import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Colors, { TColorObject } from "../ui/colors";
import { FontStyles, Margins } from "../ui/styles/styles";
import { TButtonProps } from "../../types/props";
import { usePressableOpacity } from "@/src/hooks/usePressableOpacity";
import Animated from "react-native-reanimated";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from "@/src/contexts/ThemeContext";

export default function SecondaryButton(props: TButtonProps) : React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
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
        <Animated.View style={[
            styles.container,
            {
                width: props.width??150,
                marginTop: props.marginTop ?? Margins.xl,
                marginBottom: props.marginBottom ?? Margins.xl,
                opacity: props.disabled ? 0.5 : 1
            },
            props.pressableStyle,
            !props.disabled && pressableAnimatedStyle
        ]}>
            <Pressable 
                onPressIn={handlePressIn}  
                onPressOut={handlePressOut}
                style={[
                    styles.pressable,
                ]}
                onPress={props.onPress}
                disabled={props.disabled}
                hitSlop={props.hitSlop}
                android_ripple={{
                    color: colors.rippleColor
                }}
            >
                <View style={[
                    styles.textView, 
                ]}>
                    <Text style={[
                        styles.buttonText,
                    ]}>{props.labelText}</Text>
                </View>
            </Pressable>
        </Animated.View>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    container: {
        width: 150,
        height: 40,
        borderRadius: 20,
        elevation: 1,
        overflow: "hidden",
        borderWidth: 1,
        borderColor: colors.primaryColor,
        backgroundColor: colors.cardBackground
    },
    pressable: {
        width: "100%",
        height: "100%",
        // backgroundColor: colors.primaryColor,
        justifyContent: "center",
    },
    buttonText: {
        color: colors.titleText,
        textAlign: "center",
        textAlignVertical: "center",
        fontSize: FontStyles.button.fontSize,
        fontFamily: FontStyles.button.fontName
    },
    textView: {
        paddingHorizontal: 24,
    }
})