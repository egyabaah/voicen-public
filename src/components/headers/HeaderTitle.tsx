import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { THeaderTitleProps } from "../../types/props";
import { Margins } from "../ui/styles/styles";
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
        justifyContent: 'center',
    },
    titleText: {
        fontSize: 24,
        fontFamily: 'Poppins-Bold',
        color: colors.primaryColor,
    }
})