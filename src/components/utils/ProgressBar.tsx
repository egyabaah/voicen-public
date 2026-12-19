import React, { useEffect, useRef, useState } from "react";
import { StyleSheet, View, Animated } from "react-native";
import Colors, { TColorObject } from "../ui/colors";
import { FontStyles, Margins } from "../ui/styles/styles";
import { useIsFocused } from "@react-navigation/native";
import { TProgressBarProps } from "@/src/types/props";
import useDatabaseItem from "@/src/hooks/useDatabaseItem";
import Book from "@/src/data/wmdb/models/Book";
import { TableNames } from "@/src/data/wmdb/enums/TableNames";
import { BookFields } from "@/src/data/wmdb/enums/ModelFields";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";

export default function ProgressBar({bookId}: TProgressBarProps) : React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const progressValueAnim = useRef(new Animated.Value(0)).current;
    const [progressText, setProgressText] = useState("0%");
    const currentProgress = useRef(0);

    const isFocused = useIsFocused()

    const book = useDatabaseItem<Book>(TableNames.BOOKS, bookId)

    function updateProgress(value: number) {
        Animated.timing(progressValueAnim, {
            toValue: value,
            duration: 300,
            useNativeDriver: false,
        }).start() 
        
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

            {/* </View> */}
        </View>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    progressBackground: {
        height: 4,
        backgroundColor: colors.activeTabIconBackground,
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
        backgroundColor: colors.primaryColor,
        // backgroundColor: "honeydew",
        // position: "absolute",
        // top: 0,
        // left: 0,
        height: 4,
    },
    progressText: {
        marginLeft: Margins.m,
        fontFamily: FontStyles.subheader.fontName,
        color: colors.primaryColor,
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