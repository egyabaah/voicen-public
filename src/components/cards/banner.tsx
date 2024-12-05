import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Image } from 'expo-image';
import { TBannerDetail } from "../../types/bannerDetail";
import { FontStyles, Margins } from "../ui/styles/styles";

export default function HomeBanner(props: TBannerDetail) : React.JSX.Element {
    return (
        <View style={[styles.mainView, props.color? {backgroundColor: props.color}: null]}>
            {props.imageLink ? <View style={styles.imageView}>
                <Image source={props.imageLink} style={styles.image} contentFit="fill" />
            </View> : null}
            <View style={styles.textView}>

                <Text style={styles.title}>{props.title}</Text>
                <Text style={styles.subtitle}>{props.subtitle}</Text>
            </View>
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
        marginVertical: Margins.m,
        // alignItems: "center",
        // justifyContent: "center",
        flexDirection: "row"
        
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
        fontSize: FontStyles.header.fontSize,
        color: "#FFFFFF",
        fontFamily: FontStyles.header.fontName,
        marginBottom: Margins.l
    },
    subtitle: {
        fontSize: FontStyles.bannerSubtitle.fontSize,
        color: "#FFFFFF",
        // flexWrap: "wrap",
        fontFamily: FontStyles.bannerSubtitle.fontName
    },
    image: {
        width: 130,
        height: "100%",
        borderRadius: 12,
        position: "absolute",
        left: 0,
        borderTopRightRadius: 0,
        borderBottomRightRadius: 0,
    },
    textView: {
        justifyContent: "center",
        paddingHorizontal: 10,
        flex: 1,
        // flex: 1
    },
    imageView: {
        width: 130,
        borderRadius: 20
    }
})