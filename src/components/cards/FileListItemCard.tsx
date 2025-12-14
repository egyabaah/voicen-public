import React, { useState } from "react";
import { TColorObject } from "../ui/colors";
import { Pressable, View, Text, TouchableHighlight, StyleSheet } from "react-native";
import RippleEffectView from "../utils/RippleEffectView";
import MaterialCommunityIcon, { FA6Icon } from "../icons/DefMaterialCommunityIcon";
import { useGeneralStyles } from "../ui/styles/generalStyles";
import { AnimatedPressable } from "../animated/AnimatedPressable";
import { Margins } from "../ui/styles/styles";
import { ImageBackground } from 'expo-image';
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from "@/src/contexts/ThemeContext";

// import pText from "../pdf/helpers/text_processor/textProcessor";


export default function FileListItemCard(): React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    const GeneralStyles = useGeneralStyles();
    const [isPressedIn, setIsPressedIn] = useState(false);

    function handlePressIn(){
        setIsPressedIn(true);
        // pText
    }
    function handlePressOut(){
        setIsPressedIn(false);
    }
    return (
        <AnimatedPressable style={styles.listItemPressable} onPressIn={handlePressIn} onPressOut={handlePressOut}>
            <View style={styles.listItemView}>
                <ImageBackground contentFit="fill" source={require("../../assets/images/pdf_background.png")} style={styles.imageView} imageStyle={styles.image}>
                    <View style={styles.iconView}>
                        <FA6Icon name={"file-pdf"}  size={30} style={styles.documentIcon} iconColor={colors.primaryColor}/>
                    </View>
                </ImageBackground>
                {/* <View style={styles.imageView}></View> */}
                <View style={styles.textView}>
                    <Text style={[GeneralStyles.titleText, styles.titleText]} numberOfLines={1}>Hello jkmdalkjm lkafjkdlk lkdajlkadj World.pdf</Text>
                    <Text style={GeneralStyles.subtitleText}>2MB • 20% Read • 10 Apr 24</Text>


                </View>
                <Pressable style={styles.morePressable}>
                    <TouchableHighlight 
                        onPress={()=>{}}
                        underlayColor={colors.rippleColor}
                        style={styles.moreTouchableHighlight}
                    >
                        <MaterialCommunityIcon name="dots-vertical" iconColor={colors.titleText}/>
                    </TouchableHighlight>
                </Pressable>
            </View>
            <RippleEffectView isPressedIn={isPressedIn}/>
        </AnimatedPressable>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    listItemPressable: {
        height: 80,
        backgroundColor: colors.cardBackground,
        alignSelf: "center",
        marginVertical: Margins.m,
        borderRadius: 12,
        justifyContent: "center",
        marginHorizontal: Margins.l
    },
    listItemView: {
        flexDirection: "row",
        marginVertical: Margins.l,
        paddingHorizontal: Margins.l,
        paddingLeft: 14,
        width: "100%"
    },
    imageView: {
        width: 60,
        height: 60,
        marginTop: "auto",
        marginBottom: "auto",
        marginRight: Margins.l,
        borderRadius: 10,
        // alignContent: "center",
        justifyContent: "center"
    },
    image: {
        width: 60,
        height: 60,
        borderRadius: 12
    },
    iconView: {
        alignItems: "center",
        // backgroundColor: "red"
    },
    textView: {
        justifyContent: "center",
        flex: 1
    },
    text: {
        marginBottom: Margins.l,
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
    titleText: {
        marginBottom: Margins.m
    },
})