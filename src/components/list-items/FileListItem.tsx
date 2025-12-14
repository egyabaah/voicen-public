import React, { useEffect, useState } from "react";
import Colors, { TColorObject } from "../ui/colors";
import { Pressable, View, Text, StyleSheet} from "react-native";
import { FontStyles, Margins } from "../ui/styles/styles";
import { useGeneralStyles } from "../ui/styles/generalStyles";
import { TFileListItemProps } from "../../types/props";
import ProgressBar from "../utils/ProgressBar";
import Animated, { SlideInRight } from "react-native-reanimated";
import { formatDate, formatFileSize } from "../utils/displayUtils";
import { MimeTypeLabels, MimeTypes, SupportedMimeTypes } from "@/src/types/mimeTypes";
import { router } from "expo-router";
import { Routes } from "@/src/types/Enums";
import MemoizedFileIcon from "../utils/MemoizedFileIcon";
import { FileIconNames } from "../others/constants";
import delay from "../utils/delay";
import { useSheet } from "../contexts/DefBottomSheetContext";
import { useTranslation } from "react-i18next";
import { usePressableOpacity } from "@/src/hooks/usePressableOpacity";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
// import pText from "../pdf/helpers/text_processor/textProcessor";


export default function FileListItem(props : TFileListItemProps): React.JSX.Element {
    const [showProgressBar, setShowProgressBar] = useState(false);
    const { fileMenuSheetRef } = useSheet();
    const { t } = useTranslation();
    const { onPressInAnimation, onPressOutAnimation, pressableAnimatedStyle } = usePressableOpacity();
    // const [isPressedIn, setIsPressedIn] = useState(false);
    function handlePressIn(){
        onPressInAnimation();
        // setIsPressedIn(true);
    }
    function handlePressOut(){
        onPressOutAnimation();
        // setIsPressedIn(false);
    }
    function handlePress(){
        router.push(`${Routes.DOCUMENT_VIEWER_PREFIX}${props.bookId}`);
    }
    function handleEllipsisPress(){
        fileMenuSheetRef.current?.present();
    }

    function displayProgressBarCaller() {
        // console.log(props.position)
        delayDisplayProgressBar()
        
    }
    async function delayDisplayProgressBar(){
        await delay(500);
        displayProgressBar();
    }

    function displayProgressBar(){
        setShowProgressBar(true)
        // console.log("here")
    }
    const styles = useThemedStyles(makeStyles);
    const GeneralStyles = useGeneralStyles();

    useEffect(()=>{
        // bringViewToScreen();
        // swipeIn();
        displayProgressBarCaller();
    }, [])
    return (
        <Animated.View
            style={[
                styles.container,
                pressableAnimatedStyle
            ]}
            entering={
                props.position > 0 ? SlideInRight.delay((props.position - 1)*50) 
                : undefined
            }
        >

            <Pressable 
                style={[
                    styles.pressable,  
                ]} 
                onPressIn={handlePressIn} 
                onPressOut={handlePressOut}
                onPress={handlePress}
                android_ripple={{
                    color: Colors.general.rippleColor
                }}
            >
                <View style={styles.listItemView}>
                    <MemoizedFileIcon 
                        iconName={FileIconNames[props.fileType]} 
                        iconType={props.fileType === SupportedMimeTypes.PDF? "FA6" : "MaterialCommunityIcons"}
                    />
                    {/* <View style={styles.imageView}></View> */}
                    <View style={styles.textView}>
                        <Text style={[GeneralStyles.titleText, styles.titleText]} numberOfLines={1}>{props.filename}</Text>
                        <Text style={[GeneralStyles.subtitleText, {lineHeight: 16}]}>{formatFileSize(props.fileSize)} • {props.sourceType || MimeTypeLabels[props.fileType]} • {formatDate(props.dateAdded)}</Text>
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
            </Pressable>
        </Animated.View>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    container: {
        width: "100%",
        height: 85,
        backgroundColor: colors.cardBackground,
    },
    pressable: {
        width: "100%",
        height: "100%",
        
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