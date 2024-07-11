import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { TBannerDetail } from "../types/bannerDetail";

export default function HomeBanner(props: TBannerDetail) : React.JSX.Element {
    return (
        <View style={[styles.mainView, props.color? {backgroundColor: props.color}: null]}>
            <Text style={styles.title}>{props.title}</Text>
            <Text style={styles.subtitle}>{props.subtitle}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    mainView: {
        // width: "100%",
        flex: 1,
        height: 120,
        // borderWidth: 1,
        borderRadius: 12,
        // elevation: 2,
        // borderColor: "white"
        backgroundColor: "tomato",
        margin: 5,
        alignItems: "center",
        justifyContent: "center"
        
    },
    topView: {
        flex: 1,
        borderTopStartRadius: 11,
        borderTopEndRadius: 11,
        alignContent: "center",
        justifyContent: "center",
        alignItems: "center"
        // height: 70,
    },
    bottomView: {
        flex: 1,
        // backgroundColor: Colors.light.primaryBackground,
        // backgroundColor: "white",
        borderBottomStartRadius: 11,
        borderBottomEndRadius: 11,
        alignContent: "center",
        alignItems: "center",

        // height: 50
    },
    title: {
        fontSize: 25,
        color: "white"
    },
    subtitle: {
        fontSize: 20,
        color: "gray"
    }
})