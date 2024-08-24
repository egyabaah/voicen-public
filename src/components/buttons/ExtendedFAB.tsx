import React, { useState } from "react";
import { StyleSheet, Text, Pressable } from "react-native";
import Colors from "../ui/colors";
import { TDefaultFABProps as TExtendedFABProps } from "../../types/props";
import { FontStyles, Margins } from "../ui/styles/styles";
import RippleEffectView from "../utils/RippleEffectView";

export default function ExtendedFAB(props: TExtendedFABProps) : React.JSX.Element {
    const [isPressedIn, setIsPressedIn] = useState(false);

    function handlePressIn(){
        setIsPressedIn(true);
    }
    function handlePressOut(){
        setIsPressedIn(false);
    }
    return (
        <Pressable onPressIn={handlePressIn} onPressOut={handlePressOut} style={[styles.pressable, props.style]}>
            <Text style={styles.titleText}>{props.title}</Text>
            <RippleEffectView isPressedIn={isPressedIn}/>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    pressable: {
        width: 180,
        height: 56,
        marginLeft: "auto",
        marginRight: "auto",
        backgroundColor: Colors.light.primaryColor,
        // padding: 16,
        borderRadius: 16,
        margin: Margins.l,
        overflow: "hidden",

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