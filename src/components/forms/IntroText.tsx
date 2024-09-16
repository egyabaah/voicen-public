import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { FontStyles } from "../ui/styles/styles";
import Colors from "../ui/colors";
import { TIntroTextProps } from "../../types/props";

export default function IntroText(props: TIntroTextProps) : React.JSX.Element {
    return (
        <View style={styles.mainView}>
            <Text style={styles.title}>{props.title}</Text>
            <Text style={styles.subtitle}>{props.subtitle}</Text>
        </View>
        
    )
}

const styles = StyleSheet.create({
    mainView: {
        marginBottom: 30
    },
    title: {
        fontSize: FontStyles.onboardingHeader.fontSize,
        color: Colors.light.primaryColor,
        fontFamily: FontStyles.header.fontName,
        textAlign: "center",
        // marginBottom: Margins.l
    },
    subtitle: {
        fontFamily: FontStyles.subtitle.fontName,
        fontSize: FontStyles.body.fontSize,
        textAlign: "center",
        color: Colors.general.black
    }
})