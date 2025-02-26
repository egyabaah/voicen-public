import React, { useEffect, useRef, useState } from "react";
import Colors from "../ui/colors";
import { Pressable, View, Text, TouchableHighlight, StyleSheet, Animated, useWindowDimensions } from "react-native";
import RippleEffectView from "../utils/RippleEffectView";
import MaterialCommunityIcon, { FA6Icon } from "../icons/DefMaterialCommunityIcon";
import { TAddOptionItemCardProps, TDownloadProgressItemCardProps } from "../../types/props";
import GeneralStyles from "../ui/styles/generalStyles";
import { AnimatedPressable } from "../animated/AnimatedPressable";
import { useIsFocused } from "@react-navigation/native";
import { Margins } from "../ui/styles/styles";
import { ImageBackground } from 'expo-image';
import { SlideInRight } from "react-native-reanimated";
import ProgressTracker from "../progress/ProgressTracker";
import { SupportedMimeTypes } from "@/src/types/mimeTypes";
import { FileIconNames } from "../others/constants";
import MemoizedFileIcon from "../utils/MemoizedFileIcon";
import BookService from "@/src/data/wmdb/services/BookService";
import useDatabaseItem from "@/src/hooks/useDatabaseItem";
import Book from "@/src/data/wmdb/models/Book";
import { TableNames } from "@/src/data/wmdb/enums/TableNames";
// import pText from "../pdf/helpers/text_processor/textProcessor";

export default function DownloadProgressItemCard(props : TDownloadProgressItemCardProps): React.JSX.Element {
    const [isPressedIn, setIsPressedIn] = useState(false);

    function handlePressIn(){
        setIsPressedIn(true);
        // pText
    }
    function handlePressOut(){
        setIsPressedIn(false);
    }

    const book = useDatabaseItem<Book>(TableNames.BOOKS, props.bookId)
    
    if (!book) {
        return (
            // <View style={[styles.listItemPressable]}>
            //     <View style={styles.listItemView}>
            //         {/* Show error state */}
            //         <Text>Loading...</Text>
            //     </View>
            // </View>
            <></>
        )
    } 

    
    return (
        <View 
            style={[
                styles.listItemPressable, 
                // {transform: translateXYAnim.getTranslateTransform()}
            ]} 
            // onPressIn={handlePressIn} 
            // onPressOut={handlePressOut}
            // onPress={props.onPress}
            // entering={SlideInRight}
        >
            <View style={styles.listItemView}>
                <View style={styles.imageView}>
                    <ImageBackground contentFit="fill" source={require("../../assets/images/pdf_background.png")} style={styles.imageView} imageStyle={styles.image}>
                        <View style={styles.iconView}>
                            {book.fileType === SupportedMimeTypes.PDF ? 
                                <FA6Icon name={FileIconNames[book.fileType as SupportedMimeTypes]} size={30} style={styles.documentIcon} iconColor={Colors.light.primaryColor}/> 
                                :
                                <MaterialCommunityIcon name={FileIconNames[book.fileType as SupportedMimeTypes]} size={30} style={styles.documentIcon} iconColor={Colors.light.primaryColor}/>
                            }
                        </View>
                    </ImageBackground>
                </View> 
                    
                {/* <View style={styles.imageView}></View> */}
                <View style={styles.textView}>
                    <Text style={[GeneralStyles.titleText, ]} numberOfLines={1}>{book.title}</Text>
                    {props.type && (<Text style={[GeneralStyles.subtitleText, styles.subtitle]} numberOfLines={1}>{props.isActive? (props.type=== "download"? "Downloading" : "Uploading") : `Waiting to ${props.type === "download"? "download": "upload"}...` }</Text>)}
                </View>
                <View style={styles.progressBarView}>
                    <ProgressTracker
                        progress={props.progress}
                        status={"loading"}
                        type="download"
                        showIcon={false}
                        showPercentage={true}
                    />
                </View>

                
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    listItemPressable: {
        height: 40,
        backgroundColor: Colors.general.white,
        alignSelf: "center",
        marginVertical: Margins.m,
        borderRadius: 12,
        justifyContent: "center",
        marginHorizontal: Margins.l,
        width: "95%",
        overflow: "hidden"
    },
    listItemView: {
        flexDirection: "row",
        marginVertical: Margins.l,
        paddingHorizontal: 10,
        paddingLeft: 14,
        width: "100%"
    },
    imageView: {
        width: 40,
        height: 40,
        marginTop: "auto",
        marginBottom: "auto",
        marginRight: Margins.l,
        borderRadius: 10,
        // alignContent: "center",
        justifyContent: "center"
    },
    image: {
        width: 40,
        height: 40,
        borderRadius: 12
    },
    iconView: {
        alignItems: "center",
        // overflow: "hidden"
        // backgroundColor: "red"
    },
    textView: {
        // alignItems: "flex-start",
        justifyContent: "center",
        // width: "100%",
        // flexWrap: "wrap",
        // overflow: "hidden",
        flex: 1,
        
    },
    text: {
        // marginBottom: Margins.l
    },
    morePressable: {
        marginLeft: "auto",
        justifyContent: "center",
    },
    moreTouchableHighlight: {
        borderRadius: 30,
        // width: "100%",
        // height: "100%",
        padding: 4
    },
    documentIcon: {
        // backgroundColor: "green",
        // alignSelf: "center",
        // marginLeft: "auto"
        padding: 0,
        margin: Margins.zero
    },
    subtitle: {
        marginTop: Margins.xs,
        lineHeight: 16
    },
    progressBarView: {
        flexDirection: "row",
        // width: "100%",
        alignItems: "center",
        justifyContent: "center",
        marginLeft: "auto",
        width: 70,
        height: 70,
    },
    // progressText: {
    //     marginLeft: Margins.xs,
})