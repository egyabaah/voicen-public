import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Colors from "../ui/colors";
import { FontStyles, Margins } from "../ui/styles/styles";
import RippleEffectView from "../utils/RippleEffectView";
import { TButtonProps } from "../../types/props";

export default function PrimaryButton(props: TButtonProps) : React.JSX.Element {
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
                    borderRadius: props.roundedCorners == false ? 8: 20,
                    marginTop: props.marginTop ?? Margins.xl,
                    marginBottom: props.marginBottom ?? Margins.xl,
                    opacity: props.disabled ? 0.5 : 1
                },
                props.pressableStyle
            ]}
            onPress={props.onPress}
            hitSlop={props.hitSlop}
            disabled={props.disabled}
        >
            <RippleEffectView isPressedIn={isPressedIn} />
            <View style={[
                styles.textView, 
            ]}>
                <Text style={[styles.buttonText, ]}>{props.labelText}</Text>
            </View>
            
        </Pressable>
    )
}

const styles = StyleSheet.create({
    mainView: {
        width: 150,
        height: 40,
        borderRadius: 20,
        // paddingHorizontal: 24,
        backgroundColor: Colors.light.primaryColor,
        justifyContent: "center",
        elevation: 1,
        overflow: "hidden"
    },
    buttonText: {
        color: Colors.general.white,
        textAlign: "center",
        textAlignVertical: "center",
        fontSize: FontStyles.button.fontSize,
        fontFamily: FontStyles.button.fontName
    },
    textView: {
        paddingHorizontal: 24,
    }
})