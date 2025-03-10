import React, { useEffect, useRef, useState } from "react";
import Colors from "../ui/colors";
import { Pressable, View, Text, TouchableHighlight, StyleSheet, ImageBackground, useWindowDimensions, Animated } from "react-native";
import RippleEffectView from "../utils/RippleEffectView";
import MaterialCommunityIcon, { FA6Icon } from "../icons/DefMaterialCommunityIcon";
import { FontStyles, Margins } from "../ui/styles/styles";
import GeneralStyles from "../ui/styles/generalStyles";
import { TFileListItemProps } from "../../types/props";
import ProgressBar from "../utils/ProgressBar";
import { AnimatedPressable } from "../animated/AnimatedPressable";
import { runOnJS, SlideInRight, useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import { formatDate, formatFileSize } from "../utils/displayUtils";
import { MimeTypeLabels, MimeTypes, SupportedMimeTypes } from "@/src/types/mimeTypes";
import { read_progress_label } from "../others/strings";
import { router } from "expo-router";
import { Routes } from "@/src/types/Enums";
import PressableIcon from "../buttons/PressableIcon";
import MemoizedFileIcon from "../utils/MemoizedFileIcon";
import { FileIconNames } from "../others/constants";
import delay from "../utils/delay";
import { useSheet } from "../contexts/DefBottomSheetContext";
import { useTranslation } from "react-i18next";
// import pText from "../pdf/helpers/text_processor/textProcessor";


export default function FileListItem(props : TFileListItemProps): React.JSX.Element {
    const [isPressedIn, setIsPressedIn] = useState(false);
    const {width} = useWindowDimensions()
    const transformValue = useSharedValue(width)
    const [showProgressBar, setShowProgressBar] = useState(false);
    const { fileMenuSheetRef } = useSheet();
    const { t } = useTranslation();

    const translateXAnim = useRef(new Animated.Value(width)).current;

    function handlePressIn(){
        setIsPressedIn(true);
        // pText
    }
    function handlePressOut(){
        setIsPressedIn(false);
    }
    function handlePress(){
        router.push(`${Routes.DOCUMENT_VIEWER_PREFIX}${props.bookId}`);
    }
    function handleEllipsisPress(){
        fileMenuSheetRef.current?.present();
    }

    // function swipeIn() {
    //     // console.log(props.position)
    //     // Animated.timing(translateXAnim, {
    //     //     toValue: 0,
    //     //     duration: 100 + props.position * 100,
    //     //     useNativeDriver: true,
    //     // }).start(({finished})=>{swipeInCallback(finished)})
    //     delayDisplayProgressBar()
        
    // }
    function displayProgressBarCaller() {
        // console.log(props.position)
        // Animated.timing(translateXAnim, {
        //     toValue: 0,
        //     duration: 100 + props.position * 100,
        //     useNativeDriver: true,
        // }).start(({finished})=>{swipeInCallback(finished)})
        delayDisplayProgressBar()
        
    }
    // const
    const animatedStyle = useAnimatedStyle(()=>{
        return {
            transform: [{translateX: transformValue.value}]
        }
    })

    function swipeInCallback(isFinished: boolean){
        if(isFinished){
            // runOnJS(displayProgressBar)();
            displayProgressBar()
        }
    }
    async function delayDisplayProgressBar(){
        await delay(500);
        displayProgressBar();
    }

    function displayProgressBar(){
        setShowProgressBar(true)
        // console.log("here")
    }

    function bringViewToScreen(){
        transformValue.value = width
        transformValue.value = withTiming(0,{
            duration: 300
        }, ((isFinished)=>{
            if(isFinished){
                runOnJS(displayProgressBar)();
            }
        }))
        
    }
    

    useEffect(()=>{
        // bringViewToScreen();
        // swipeIn();
        displayProgressBarCaller();
    }, [])
    return (
        <AnimatedPressable 
            style={[styles.listItemPressable,  
                // {transform: [{translateX: translateXAnim}]}
            ]} 
            onPressIn={handlePressIn} 
            onPressOut={handlePressOut}
            onPress={handlePress}
            // entering={props.position > 2 ? SlideInRight: undefined}
            entering={props.position > 2 ? SlideInRight : undefined}
        >
            {/* {props.isFirstItem ? null : <Divider/>} */}
            <RippleEffectView isPressedIn={isPressedIn} />
            <View style={styles.listItemView}>
                <MemoizedFileIcon 
                    iconName={FileIconNames[props.fileType]} 
                    iconType={props.fileType === SupportedMimeTypes.PDF? "FA6" : "MaterialCommunityIcons"}
                />
                {/* <View style={styles.imageView}></View> */}
                <View style={styles.textView}>
                    <Text style={[GeneralStyles.titleText, styles.titleText]} numberOfLines={1}>{props.filename}</Text>
                    <Text style={[GeneralStyles.subtitleText, {lineHeight: 16}]}>{formatFileSize(props.fileSize)} • {MimeTypeLabels[props.fileType]} • {formatDate(props.dateAdded)}</Text>
                    <Text style={[GeneralStyles.subtitleText, {  }]}>{t("reading.progress_label")}</Text>
                    {showProgressBar ? <ProgressBar bookId={props.bookId}/> : null}
                </View>

                {/* <PressableIcon
                    pressableStyle={styles.morePressable}
                    iconName="dots-vertical"
                    iconColor={Colors.general.black}
                    iconSize={24}
                    materialCommunity={true}
                    hitSlop={10}
                    onPress={handleEllipsisPress}
                    rippleDuration={1}
                /> */}
                {/* <Pressable style={styles.morePressable}>
                    <TouchableHighlight 
                        onPress={()=>{}}
                        underlayColor={Colors.general.rippleColor}
                        style={styles.moreTouchableHighlight}

                    >
                        <MaterialCommunityIcon name="dots-vertical" iconColor={Colors.general.black}/>
                    </TouchableHighlight>
                </Pressable> */}
            </View>
            {/* {props.isLastItem ? null : <Divider/>} */}
        </AnimatedPressable>
    )
}

const styles = StyleSheet.create({
    listItemPressable: {
        width: "100%",
        height: 85,
        backgroundColor: Colors.general.white,
        // borderBottomColor: Colors.general.listBottomDivider,
        // borderBottomWidth: 0.5
    },
    listItemView: {
        flexDirection: "row",
        marginHorizontal: Margins.l,
        marginVertical: "auto",
        // marginTop: 1,
        // marginRight: 10,
        // marginLeft: 20,
        justifyContent: "center",
        // backgroundColor: "red"
    },
    imageView: {
        width: 65,
        height: 65,
        marginTop: "auto",
        marginBottom: "auto",
        marginRight: Margins.l,
        borderRadius: 10,
        // alignContent: "center",
        justifyContent: "center",

    },
    image: {
        width: 65,
        height: 65,
        borderRadius: 10
    },
    iconView: {
        alignItems: "center",
        // backgroundColor: "red"
    },
    textView: {
        justifyContent: "center",
        flex: 1,
    },
    text: {
        // marginBottom: Margins.l
    },
    morePressable: {
        marginLeft: "auto",
        justifyContent: "center",
        marginVertical: "auto",
        width: 30,
        height:30
    },
    moreTouchableHighlight: {
        borderRadius: 50,
        // width: "100%",
        // height: "100%",
        padding: 5
    },
    documentIcon: {
        // backgroundColor: "green",
        // alignSelf: "center",
        // marginLeft: "auto"
        padding: 0,
        margin: Margins.zero
    },
    titleText: {
        // marginBottom: Margins.m
    },
    roundedCorners: {
        borderRadius: 12
    }
})