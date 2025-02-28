import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Colors from "../ui/colors";
import { FontStyles, Margins } from "../ui/styles/styles";
import RippleEffectView from "../utils/RippleEffectView";
import { text } from "@nozbe/watermelondb/decorators";
import { TButtonProps } from "../../types/props";

export default function SecondaryButton(props: TButtonProps) : React.JSX.Element {
    const [isPressedIn, setIsPressedIn] = useState(false);
    function handlePressIn(){
        setIsPressedIn(true);
    }
    function handlePressOut(){
        setIsPressedIn(false);
    }
    return (
        <Pressable 
            onPressIn={handlePressIn}  
            onPressOut={handlePressOut}
            style={[
                styles.mainView,
                {
                    width: props.width??150,
                    marginTop: props.marginTop ?? Margins.xl,
                    marginBottom: props.marginBottom ?? Margins.xl,
                    opacity: props.disabled ? 0.5 : 1
                },
                props.pressableStyle
            ]}
            onPress={props.onPress}
            disabled={props.disabled}
            hitSlop={props.hitSlop}
        >
            <RippleEffectView isPressedIn={isPressedIn} />
            <View style={[
                styles.textView, 
            ]}>
                <Text style={[
                    styles.buttonText,
                    // {color: isPressedIn ? Colors.general.white : Colors.general.black }

                    ]}>{props.labelText}</Text>
            </View>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    mainView: {
        width: 150,
        height: 40,
        borderRadius: 20,
        // backgroundColor: Colors.light.primaryColor,
        justifyContent: "center",
        borderColor: Colors.light.primaryColor,
        borderWidth: 1,
        backgroundColor: Colors.general.white,
        elevation: 1,
        overflow: "hidden",
    },
    buttonText: {
        color: Colors.general.black,
        textAlign: "center",
        textAlignVertical: "center",
        fontSize: FontStyles.button.fontSize,
        fontFamily: FontStyles.button.fontName
    },
    textView: {
        paddingHorizontal: 24,
    }
})