import React, { useEffect, useRef, useState } from "react";
import Colors from "../ui/colors";
import { Pressable, View, Text, TouchableHighlight, StyleSheet, ImageBackground, useWindowDimensions, Animated } from "react-native";
import RippleEffectView from "../utils/RippleEffectView";
import MaterialCommunityIcon, { FA6Icon } from "../icons/DefMaterialCommunityIcon";
import { FontStyles, Margins } from "../ui/styles/styles";
import GeneralStyles from "../ui/styles/generalStyles";
import Divider from "../utils/Divider";
import { TFileListItemProps } from "../../types/props";
import ProgressBar from "../utils/ProgressBar";
import { AnimatedPressable } from "../animated/AnimatedPressable";
import { runOnJS, useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import { useIsFocused } from "@react-navigation/native";
import PressableIcon from "../buttons/PressableIcon";
// import pText from "../pdf/helpers/text_processor/textProcessor";


export default function FileListItem(props : TFileListItemProps): React.JSX.Element {
    const [isPressedIn, setIsPressedIn] = useState(false);
    const {width} = useWindowDimensions()
    const transformValue = useSharedValue(width)
    const [showProgressBar, setShowProgressBar] = useState(false);

    const translateXAnim = useRef(new Animated.Value(width)).current;

    function handlePressIn(){
        setIsPressedIn(true);
        // pText
    }
    function handlePressOut(){
        setIsPressedIn(false);
    }

    function swipeIn() {
        // console.log(props.position)
        Animated.timing(translateXAnim, {
            toValue: 0,
            duration: 300 + props.position * 100,
            useNativeDriver: true,
        }).start(({finished})=>{swipeInCallback(finished)})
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
        
        // console.log("Hello")

    }

    const isFocused = useIsFocused()
    useEffect(()=>{
        // bringViewToScreen();
        swipeIn();
    }, [])
    return (
        <AnimatedPressable style={[styles.listItemPressable,  {transform: [{translateX: translateXAnim}]}]} onPressIn={handlePressIn} onPressOut={handlePressOut}>
            {props.isFirstItem ? null : <Divider/>}
            <RippleEffectView isPressedIn={isPressedIn}/>
            <View style={styles.listItemView}>
                <ImageBackground resizeMode="stretch" source={require("../../assets/images/pdf_background.png")} style={styles.imageView} imageStyle={styles.image}>
                    <View style={styles.iconView}>
                        <FA6Icon name={props.iconName? props.iconName : "file-pdf"} size={30} style={styles.documentIcon} iconColor={Colors.light.primaryColor}/>
                    </View>
                </ImageBackground>
                {/* <View style={styles.imageView}></View> */}
                <View style={styles.textView}>
                    <Text style={[GeneralStyles.titleText, styles.titleText]} numberOfLines={1}>Hello kldal; kaladlka lkadklm jkzlklk World.pdf</Text>
                    <Text style={[GeneralStyles.subtitleText, {lineHeight: 16}]}>2MB • PDF • 10 Apr 24</Text>
                    <Text style={[GeneralStyles.subtitleText, {marginTop: 4, marginBottom: 0, lineHeight: 16}]}>Reading Progress:</Text>
                    {showProgressBar ? <ProgressBar /> : null}
                </View>

                <Pressable style={styles.morePressable}>
                    <TouchableHighlight 
                        onPress={()=>{}}
                        underlayColor={Colors.general.rippleColor}
                        style={styles.moreTouchableHighlight}

                    >
                        <MaterialCommunityIcon name="dots-vertical" iconColor={Colors.general.black}/>
                    </TouchableHighlight>
                </Pressable>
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
        margin: Margins.l,
        // marginVertical: 10,
        // marginTop: 1,
        // marginRight: 10,
        // marginLeft: 20,
        justifyContent: "center",
        // backgroundColor: "red"
    },
    imageView: {
        width: 65,
        height: 65,
        // marginTop: "auto",
        // marginBottom: "auto",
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
        marginBottom: Margins.l
    },
    morePressable: {
        marginLeft: "auto",
        justifyContent: "center",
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
        marginBottom: Margins.m
    },
    roundedCorners: {
        borderRadius: 12
    }
})