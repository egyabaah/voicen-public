import React from "react"
import { View, StyleSheet } from "react-native"
import Colors, { TColorObject } from "../ui/colors"
import { useThemedStyles } from "@/src/hooks/useThemedStyles"

export default function Divider() : React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    return (
        <View style={styles.divider}></View>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    divider: {
        borderBottomColor: colors.primaryBackground,
        borderBottomWidth: 2,
        width: "100%",
        // marginHorizontal: 10,
        // backgroundColor: "red",
        // height: 20,
        // position: "absolute",
        // left: 0,
        // flex: 1,
        alignSelf: "center",
        marginTop: "auto",
        // marginRight: 10,
        // marginLeft: 20,
    }
})