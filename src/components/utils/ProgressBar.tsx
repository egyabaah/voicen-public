import React, { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Colors from "../ui/colors";
import { FontStyles } from "../ui/styles/styles";
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import AnimatedTextInput from "../animated/AnimatedTextInput";
import { useIsFocused } from "@react-navigation/native";

export default function ProgressBar() : React.JSX.Element {
    const progressValue = useSharedValue(0)
    const progressText = useSharedValue("0%")
    const animatedWidth = useAnimatedStyle(()=>({
        width: `${progressValue.value}%`
    }))

    const isFocused = useIsFocused()

    function updateProgress(value: number) {
        progressValue.value = 0
        progressText.value = "0%"
        progressValue.value = withTiming(value, {
            duration: 1000
        })
        progressText.value = withTiming(`${value.toFixed(2)}%`, {
            duration: 1000,
            easing: Easing.inOut(Easing.steps(28, true))
        })
    }

    useEffect(()=>{
        updateProgress(90.67)
    }, [isFocused])
    return (
        <View style={styles.mainView}>
            <View style={styles.progressBackground}>
                <Animated.View style={[styles.progressView, animatedWidth]}></Animated.View>
            </View>
            {/* <Animated.Text style={styles.progressText}>{progressValue.value }</Animated.Text> */}
            {/* <View style={{padding:0, marginTop: "auto", marginBottom: "auto", }}> */}

            <AnimatedTextInput text={progressText} style={styles.progressText}/>
            {/* </View> */}
        </View>
    )
}

const styles = StyleSheet.create({
    progressBackground: {
        height: 4,
        backgroundColor: Colors.light.activeTabIconBackground,
        minWidth: "70%",
        borderRadius: 12,
        overflow: "hidden",
        marginTop: "auto",
        marginBottom: "auto",
        // flex:1
        // marginRight: 10,
        // alignSelf: "center"
    },
    progressView: {
        // width: "0%",
        borderRadius: 12,
        backgroundColor: Colors.light.primaryColor,
        // backgroundColor: "honeydew",
        // position: "absolute",
        // top: 0,
        // left: 0,
        height: 4,
    },
    progressText: {
        marginLeft: 5,
        fontFamily: FontStyles.subheader.fontName,
        color: Colors.light.primaryColor,
        fontSize: FontStyles.subtitle.fontSize,
        padding: 0,
        // backgroundColor: "red",
        lineHeight: 16,
        height: 16,
        textAlignVertical: "center",
        // alignSelf: "flex-start",
        // justifyContent: "flex-start",
        // alignItems: "flex-start",
        // marginBottom: "auto",
        // marginTop: "auto"
        // height: "100%"
    },
    mainView: {
        flexDirection: "row",
        // alignSelf: "flex-end",
        marginTop: 0,
        overflow: "hidden",
        marginBottom: 8
        // justifyContent: "flex-start",

        // flex: 1,
        // backgroundColor: "yellow",
        // alignContent: "flex-start",
        // alignItems: "center",
        // height: "100%"
    }
})