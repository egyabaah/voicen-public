import React, { useEffect, useState } from "react";
import { TColorObject } from "../ui/colors";
import { Pressable, View, Text, StyleSheet } from "react-native";
import MaterialCommunityIcon, { FA6Icon } from "../icons/DefMaterialCommunityIcon";
import { TThemeItemCardProps } from "../../types/props";
import { useGeneralStyles } from "../ui/styles/generalStyles";
import { Margins } from "../ui/styles/styles";
import { ImageBackground } from 'expo-image';
import Animated, { FadeInDown, FadeInUp} from "react-native-reanimated";
import { usePressableOpacity } from "@/src/hooks/usePressableOpacity";
import { useIsFocused } from "@react-navigation/native";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from "@/src/contexts/ThemeContext";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
// import pText from "../pdf/helpers/text_processor/textProcessor";

export default function ThemeItemCard(props : TThemeItemCardProps): React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    const GeneralStyles = useGeneralStyles();
    const { onPressInAnimation, onPressOutAnimation, pressableAnimatedStyle } = usePressableOpacity();
    // const [isPressedIn, setIsPressedIn] = useState(false);
    const isFocused = useIsFocused();
    const [animationKey, setAnimationKey] = useState(0);

    // Retrigger entering animation only when screen becomes focused.
    // useEffect(() => {
    //     if (isFocused) {
    //         setAnimationKey(prev => prev + 1);
    //     }
    // }, [isFocused]);
    function handlePressIn(){
        onPressInAnimation();
        // setIsPressedIn(true);
    }
    function handlePressOut(){
        onPressOutAnimation();
        // setIsPressedIn(false);
    }
    const tapGesture = Gesture.Tap()
        .numberOfTaps(1)
        .maxDuration(500)
        .runOnJS(true)
        .onStart(props.onPress ?? (() => {}));
    return (
        <Animated.View
            style={[
                styles.container,
                pressableAnimatedStyle,
                {borderColor: props.active
                         ? colors.primaryColor : "transparent", borderWidth: props.active ? 2 : 0}
            ]}
            entering={FadeInUp.delay(props.position * 70)}
            key={animationKey}
        >

            <Pressable 
                style={[
                    styles.pressable, 
                    

                    // {transform: translateXYAnim.getTranslateTransform()}
                ]} 
                onPressIn={handlePressIn} 
                onPressOut={handlePressOut}
                // onPress={props.onPress}
                android_ripple={{
                    color: colors.rippleColor
                }}
            >
                <GestureDetector gesture={tapGesture}>
                    <View style={styles.listItemView}>
                        {props.noImageBackground ? 
                            <View style={[styles.imageView, {backgroundColor: props.backgroundColor, borderRadius: 12, borderColor: colors.accentColor, borderWidth: 1}]}>
                                <View style={styles.iconView}>
                                    {/* <FA6Icon name={props.iconName??="file-pdf"} size={30} style={styles.documentIcon} iconColor={Colors.light.primaryColor}/> */}
                                    <MaterialCommunityIcon name={props.iconName??="text-box-outline"} size={30} style={styles.documentIcon} iconColor={colors.primaryColor}/>
                                </View>
                            </View> 
                            :
                            <ImageBackground contentFit="fill" source={require("../../assets/images/pdf_background.png")} style={styles.imageView} imageStyle={styles.image}>
                                <View style={styles.iconView}>
                                    {/* <FA6Icon name={props.iconName??="file-pdf"} size={30} style={styles.documentIcon} iconColor={Colors.light.primaryColor}/> */}
                                    <MaterialCommunityIcon name={props.iconName??="text-box-outline"} size={30} style={styles.documentIcon} iconColor={colors.primaryColor}/>
                                </View>
                            </ImageBackground>
                        }
                        {/* <View style={styles.imageView}></View> */}
                        <View style={styles.textView}>
                            <Text style={[GeneralStyles.titleText, ]}>{props.title}</Text>
                            {props.subtitle ? <Text style={[GeneralStyles.subtitleText, styles.subtitle]}>{props.subtitle}</Text> : null}


                        </View>
                        {props.active && (
                            <View style={styles.checkBoxView}>
                                <MaterialCommunityIcon name="checkbox-marked" iconColor={colors.primaryColor}/>
                            </View>) 
                        }
                        
                    </View>
                </GestureDetector>
            </Pressable>
        </Animated.View>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    container: {
        height: 80,
        backgroundColor: colors.cardBackground,
        marginVertical: Margins.m,
        borderRadius: 12,
        marginHorizontal: Margins.l,
        width: "95%",
        overflow: "hidden"
    },
    pressable: {
        alignSelf: "center",
        justifyContent: "center",
    },
    listItemView: {
        flexDirection: "row",
        paddingVertical: 10,
        paddingHorizontal: 10,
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
        // alignItems: "flex-start",
        justifyContent: "center",
        width: "100%",
        // flexWrap: "wrap",
        overflow: "hidden",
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
        lineHeight: 16,
    },
    checkBoxView: {
        marginLeft: "auto",
        justifyContent: "center",
        paddingHorizontal: 16
    },
})