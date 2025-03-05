import React, { useEffect, useRef, useState } from "react";
import { StyleSheet, View, Animated } from "react-native";
import Colors from "../ui/colors";
import { FontStyles, Margins } from "../ui/styles/styles";
// import  { Easing, useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
// import AnimatedTextInput from "../animated/AnimatedTextInput";
import { useIsFocused } from "@react-navigation/native";
import { TProgressBarProps } from "@/src/types/props";
import useDatabaseItem from "@/src/hooks/useDatabaseItem";
import Book from "@/src/data/wmdb/models/Book";
import { TableNames } from "@/src/data/wmdb/enums/TableNames";
import { BookFields } from "@/src/data/wmdb/enums/ModelFields";

export default function ProgressBar({bookId}: TProgressBarProps) : React.JSX.Element {
    // const progressValue = useSharedValue(0)
    const progressValueAnim = useRef(new Animated.Value(0)).current;
    // const progressText = useSharedValue("0%")
    const [progressText, setProgressText] = useState("0%");
    const currentProgress = useRef(0);
    // const animatedWidth = useAnimatedStyle(()=>({
    //     width: `${progressValue.value}%`
    // }))

    const isFocused = useIsFocused()

    const book = useDatabaseItem<Book>(TableNames.BOOKS, bookId)

    // function updateProgress1(value: number) {
    //     progressValue.value = 0
    //     // progressText.value = "0%"
    //     progressValue.value = withTiming(value, {
    //         duration: 1000
    //     })
    //     // progressText.value = withTiming(`${value.toFixed(2)}%`, {
    //     //     duration: 1000,
    //     //     easing: Easing.inOut(Easing.steps(28, true))
    //     // })
    // }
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

    const animatedWidth = progressValueAnim.interpolate({
        inputRange: [0, 100],
        outputRange: ["0%", "100%"]
    })



    useEffect(()=>{
        progressValueAnim.addListener(({value})=> {setProgressText(`${value.toFixed(2)}%`)})
        const newValue = book?.[BookFields.READ_PROGRESS] || 0;
        if (newValue !== currentProgress.current){
            currentProgress.current = newValue;
            updateProgress(newValue);
        }
        // updateProgress1(90.67)
        return ()=>{
            animatedWidth.removeAllListeners()
        }
    }, [book])
    return (
        <View style={styles.mainView}>
            <View style={styles.progressBackground}>
                <Animated.View style={[styles.progressView, {
                    width: animatedWidth
                }]}></Animated.View>
            </View>
            <Animated.Text style={styles.progressText}>{progressText}</Animated.Text>
            {/* <View style={{padding:0, marginTop: "auto", marginBottom: "auto", }}> */}

            {/* <AnimatedTextInput text={progressText} style={styles.progressText}/> */}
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
        marginLeft: Margins.m,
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
        marginTop: -Margins.s,
        overflow: "hidden",
        // marginBottom: 5
        // justifyContent: "flex-start",

        // flex: 1,
        // backgroundColor: "yellow",
        // alignContent: "flex-start",
        // alignItems: "center",
        // height: "100%"
    }
})