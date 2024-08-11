import React, { useEffect, useRef, useState } from "react";
import { StyleSheet, View, Animated } from "react-native";
import Colors from "../ui/colors";
import { FontStyles, Margins } from "../ui/styles/styles";
// import  { Easing, useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
// import AnimatedTextInput from "../animated/AnimatedTextInput";
import { useIsFocused } from "@react-navigation/native";

export default function BoxProgressBar() : React.JSX.Element {
    const progressValueAnim = useRef(new Animated.Value(0)).current
    const animatedWidth = progressValueAnim.interpolate({
        inputRange: [0, 100],
        outputRange: ["0%", "100%"]
    })

    function updateProgress(value: number) {
        // progressValueAnim.setValue(0);
        Animated.timing(progressValueAnim, {
            toValue: value,
            duration: 1000,
            useNativeDriver: false,
        }).start() 
        
        // useEffect(()=>{
        //     animatedWidth.addListener((value)=> setProgressText(value))
        // }, [])
    }
    useEffect(()=>{
        updateProgress(10)
    }, [])
    return (
        <View style={styles.progressBackground}>
            <Animated.View style={[styles.progressView, {
                width: animatedWidth
            }]}></Animated.View>
        </View>
    )
}

const styles = StyleSheet.create({
    progressBackground: {
        height: 3,
        backgroundColor: Colors.light.activeTabIconBackground,
        minWidth: "70%",
        // borderRadius: 12,
        overflow: "hidden",
        marginTop: "auto",
        // marginBottom: "auto",
        // flex:1
        // marginRight: 10,
        // alignSelf: "center"
    },
    progressView: {
        // width: "0%",
        // borderRadius: 12,sssss
        backgroundColor: Colors.light.primaryColor,
        // backgroundColor: "honeydew",
        // position: "absolute",
        // top: 0,
        // left: 0,
        height: 3,
    },
})