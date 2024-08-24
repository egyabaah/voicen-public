import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { THeaderTitleProps } from "../../types/props";
import { FontStyles, Margins } from "../ui/styles/styles";
import Colors from "../ui/colors";

export default function HeaderTitle(props: THeaderTitleProps) : React.JSX.Element {
    return (
        <View style={styles.titleView}>
            <Text style={styles.titleText}>{props.title}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    titleView: {
        marginLeft: Margins.xl,
        marginTop: "auto",
        marginBottom: "auto"
    },
    titleText: {
        fontSize: 22,
        fontFamily: FontStyles.title.fontName,
        color: Colors.light.primaryColor,
        textAlignVertical: "center",
        marginTop: "auto",
        marginBottom: "auto"
    }
})