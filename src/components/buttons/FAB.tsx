import React from "react";
import { AnimatedPressable } from "../animated/AnimatedPressable";
import { StyleSheet, Text } from "react-native";
import Colors from "../ui/colors";
import { TDefaultFABProps } from "../types/props";
import { FontStyles, Margins } from "../ui/styles/styles";

export default function DefaultFAB(props: TDefaultFABProps) : React.JSX.Element {
    return (
        <AnimatedPressable style={[styles.pressable, props.style]}>
            <Text style={styles.titleText}>{props.title}</Text>
        </AnimatedPressable>
    )
}

const styles = StyleSheet.create({
    pressable: {
        width: 180,
        height: 50,
        marginLeft: "auto",
        marginRight: "auto",
        backgroundColor: Colors.light.primaryColor,
        // padding: 16,
        borderRadius: 120,
        margin: Margins.l,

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