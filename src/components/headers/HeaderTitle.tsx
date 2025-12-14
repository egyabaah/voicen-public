import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { THeaderTitleProps } from "../../types/props";
import { FontStyles, Margins } from "../ui/styles/styles";
import { TColorObject } from "../ui/colors";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";

export default function HeaderTitle(props: THeaderTitleProps) : React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    return (
        <View style={styles.titleView}>
            <Text style={styles.titleText}>{props.title}</Text>
        </View>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    titleView: {
        marginLeft: Margins.xl,
        marginTop: "auto",
        marginBottom: "auto"
    },
    titleText: {
        fontSize: 22,
        fontFamily: FontStyles.title.fontName,
        color: colors.primaryColor,
        textAlignVertical: "center",
        marginTop: "auto",
        marginBottom: "auto"
    }
})