import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Colors, { TColorObject } from "../ui/colors";
import { FontStyles, Margins } from "../ui/styles/styles";
import { TButtonProps } from "../../types/props";
import { usePressableOpacity } from "@/src/hooks/usePressableOpacity";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from "@/src/contexts/ThemeContext";

export default function TextButton(props: TButtonProps) : React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    const { onPressInAnimation, onPressOutAnimation, pressableAnimatedStyle } = usePressableOpacity();
    const [isPressedIn, setIsPressedIn] = useState(false);
    function handlePressIn(){
        // onPressInAnimation();
        setIsPressedIn(true);
    }
    function handlePressOut(){
        // onPressOutAnimation();
        setIsPressedIn(false);
    }
    return (
        <Pressable 
            onPressIn={handlePressIn}  
            onPressOut={handlePressOut}
            style={[
                styles.container,
                styles.pressable,
                {
                    // width: props.width??"100%",
                    marginTop: props.marginTop ?? Margins.xl,
                    marginBottom: props.marginBottom ?? Margins.xl,
                    marginLeft: props.marginLeft ?? undefined,
                    marginRight: props.marginRight ?? undefined,
                    alignSelf: props.alignSelf ?? undefined,
                    opacity: props.disabled ? 0.5 : 1,
                    borderColor: props.borderColor ?? undefined,
                    borderWidth: props.borderColor ? 1 : 0,
                    borderRadius: props.roundedCorners == false ? 8: 20,
                    width: props.width ?? undefined
                    // backgroundColor: "red"
                }
            ]}
            onPress={props.onPress}
            disabled={props.disabled}
            hitSlop={props.hitSlop ?? 5}
        >
                <Text style={[
                    styles.buttonText,
                    {color: isPressedIn ? props.textColor??colors.primaryColor : props.textColor??colors.titleText  }

                    ]}>{props.labelText}</Text>
            {/* </View> */}
        </Pressable>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    container: {
        height: 40,
        borderRadius: 20,
        marginVertical: Margins.xl,
        overflow: "hidden",

    },
    pressable: {
        // width: "100%",
        
        // backgroundColor: colors.primaryColor,
        justifyContent: "center",
        // borderColor: colors.primaryColor,
        // borderWidth: 1,
        // backgroundColor: colors.white,
        // elevation: 1,
        alignSelf: "center"
    },
    buttonText: {
        color: colors.titleText,
        textAlign: "center",
        textAlignVertical: "center",
        fontSize: FontStyles.textButton.fontSize,
        fontFamily: FontStyles.textButton.fontName
    },
    textView: {
        paddingHorizontal: 24,
    }
})