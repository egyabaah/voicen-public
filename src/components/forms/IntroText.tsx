import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { FontStyles } from "../ui/styles/styles";
import Colors, { TColorObject } from "../ui/colors";
import { TIntroTextProps } from "../../types/props";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";

export default function IntroText(props: TIntroTextProps) : React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    return (
        <View style={styles.mainView}>
            <Text style={styles.title}>{props.title}</Text>
            <Text style={styles.subtitle}>{props.subtitle}</Text>
        </View>
        
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    mainView: {
        marginBottom: 30
    },
    title: {
        fontSize: FontStyles.onboardingHeader.fontSize,
        color: colors.primaryColor,
        fontFamily: FontStyles.header.fontName,
        textAlign: "center",
        // marginBottom: Margins.l
    },
    subtitle: {
        fontFamily: FontStyles.subtitle.fontName,
        fontSize: FontStyles.body.fontSize,
        textAlign: "center",
        color: colors.titleText
    }
})