import React, { useState } from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import RippleEffectView from "../utils/RippleEffectView";
import GeneralStyles from "../ui/styles/generalStyles";
import { reading_speed_label_text } from "../others/strings";

export default function ReadingSpeedPressable() : React.JSX.Element {
    const [isPressedIn, setIsPressedIn] = useState(false);

    function handlePressIn(){
        setIsPressedIn(true);
    }
    function handlePressOut(){
        setIsPressedIn(false);
    }
    return (
        <Pressable onPressIn={handlePressIn} onPressOut={handlePressOut} style={styles.pressable}>
            <Text style={[GeneralStyles.subtitleText, styles.speedText]}>1x</Text>
            <Text style={[GeneralStyles.subtitleText, styles.labelText]}>{reading_speed_label_text}</Text>
            <RippleEffectView isPressedIn={isPressedIn}/>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    pressable: {
        height: 60,
        width: 60,
        borderRadius: 12,
        overflow: "hidden",
        padding: 0,
        justifyContent: "flex-end",
        alignItems: "center"
    },
    speedText: {
        textAlign: "center",
        textAlignVertical: "center",
        fontSize: 20,
    },
    labelText: {
        marginTop: -5
    }
})