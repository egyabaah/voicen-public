import React from "react"
import { View, StyleSheet } from "react-native"
import Colors from "../ui/colors"

export default function Divider() : React.JSX.Element {
    return (
        <View style={styles.divider}></View>
    )
}

const styles = StyleSheet.create({
    divider: {
        borderBottomColor: Colors.general.listBottomDivider,
        borderBottomWidth: 0.33333333333,
        width: "90%",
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