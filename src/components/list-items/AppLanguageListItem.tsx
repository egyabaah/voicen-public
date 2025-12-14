import React, { useState } from "react";
import { StyleSheet, Text, View, Pressable } from "react-native";
import { TAppLanguageListItemProps } from "../../types/props";
import { AnimatedPressable } from "../animated/AnimatedPressable";
import MaterialCommunityIcon from "../icons/DefMaterialCommunityIcon";
import { TColorObject } from "../ui/colors";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from '@/src/contexts/ThemeContext';
import { useGeneralStyles } from "../ui/styles/generalStyles";
import { Margins } from "../ui/styles/styles";
import { usePressableOpacity } from "@/src/hooks/usePressableOpacity";
import Animated from "react-native-reanimated";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
// import pText from "../pdf/helpers/text_processor/textProcessor";


export default function AppLanguageListItem(props: TAppLanguageListItemProps) : React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    const GeneralStyles = useGeneralStyles();
    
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
        // router.push(`${Routes.DOCUMENT_VIEWER_PREFIX}${props.bookId}`);
        // console.log("Pressed")
    }
    
    function handleLongPress() {

    }
    const tapGesture = Gesture.Tap()
    .numberOfTaps(1)
    .maxDuration(500)
    .runOnJS(true)
    .onStart(() => {
        // console.log("Tapped
        props.onPress && props.onPress();
        
    })
    return (
        <Animated.View
            style={[
                styles.container,
                pressableAnimatedStyle
            ]}
        >
            <Pressable 
                style={[
                    styles.pressable,
                ]} 
                // onPressIn={handlePressIn} 
                onPressOut={handlePressOut}
                onPress={props.onPress}
                android_ripple={{
                    color: colors.rippleColor
                }}
            >
                <GestureDetector gesture={tapGesture}>
                    <View style={styles.listItemView}>
                        {/* <MemoizedFileIcon 
                            iconName={props.iconName || "account"} 
                            iconType={props.iconType || "FA6"}
                        /> */}
                        <View style={styles.imageView}>
                            <MaterialCommunityIcon name={props.isChecked ? "radiobox-marked" : "radiobox-blank"} size={25} style={styles.documentIcon} iconColor={props.isChecked ? colors.titleText : colors.iconInactiveTint}/>
                        </View>
                        <View style={styles.textView}>
                            <Text style={[GeneralStyles.titleText, styles.titleText, {color: props.isChecked ? colors.titleText : colors.subtitleText}]} numberOfLines={1}>{props.name}</Text>
                        </View>

                    </View>
                </GestureDetector>
            </Pressable>
        </Animated.View>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    container: {
        width: "100%",
        height: 56,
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
        width: "100%",
        height: "100%",
        // backgroundColor: "red"
    },
    imageView: {
        width: 25,
        // height: "100%",
        marginTop: "auto",
        marginBottom: "auto",
        marginRight: Margins.l,
        // borderRadius: 10,
        // alignContent: "center",
        justifyContent: "center",
        // backgroundColor: "red",
        // flex: 1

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
    arrowView: {
        marginLeft: "auto",
        justifyContent: "center",
        marginVertical: "auto",
        // width: 30,
        // height:30,
        flexDirection: "row",
        textAlignVertical: "center",
        maxWidth: 100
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
        margin: Margins.zero,
        marginVertical: "auto"
    },
    titleText: {
        // marginBottom: Margins.m
    },
    roundedCorners: {
        borderRadius: 12
    }
})