import React, { useState } from "react";
import Colors, { TColorObject } from "../ui/colors";
import { View, Text, StyleSheet, Pressable } from "react-native";
import MaterialCommunityIcon, { FA6Icon } from "../icons/DefMaterialCommunityIcon";
import { Margins } from "../ui/styles/styles";
import { useGeneralStyles } from "../ui/styles/generalStyles";
import Divider from "../utils/Divider";
import { TVoiceListItemProps } from "../../types/props";
import Animated, { SlideInRight } from "react-native-reanimated";
import { useUser } from "../contexts/UserContext";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import { usePressableOpacity } from "@/src/hooks/usePressableOpacity";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from "@/src/contexts/ThemeContext";


export default function VoiceListItem(props : TVoiceListItemProps): React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    const GeneralStyles = useGeneralStyles();
    const { isPremium, isStandard, presentPaywall, totalCoins } = useUser();
    const [isPressedIn, setIsPressedIn] = useState(false);
    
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

    async function handlePress(){

        // console.log("Here is pressed")
        if (isStandard && props.voiceInfo.premium) {
            await presentPaywall();
            // Check premium status again if for example user subscribed
            if (isStandard){
                // Present an ad viewing option;
                return;
            }
        }
        props.onPress?.({...props.voiceInfo, name: props.voiceInfo.name ?? props.name})
    }

    const tapGesture = Gesture.Tap()
    .numberOfTaps(1)
    .maxDuration(500)
    .runOnJS(true)
    .onStart(() => {
        // console.log("Tapped
        handlePress();
        
    })

    return (
        <Animated.View
        entering={SlideInRight.delay((props.position)*50)}
        style={[
            styles.outerContainer,  
            {
                // transform: [{translateX: translateXAnim}]
            },
            pressableAnimatedStyle
        ]} 
        >
            <Pressable
                style={styles.pressable}
                // onPress={handlePress}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                android_ripple={{
                    color: colors.rippleColor
                }}
            >
                <GestureDetector gesture={tapGesture}>
                    <View
                        style={styles.gestureView}
                    >
                        <View style={styles.listItemView}>
                            <View style={[
                                    styles.imageView,
                                    {
                                        borderColor: isPressedIn || props.isSelected ? colors.primaryColor : colors.primaryBackground,
                                        borderWidth: 2
                                    }
                                ]}
                            >
                                {props.SvgFlag}
                            </View>
                            <View style={styles.textView}>
                                <Text style={[GeneralStyles.titleText, styles.titleText]} numberOfLines={1}>{props.voiceInfo.name ?? props.name}</Text>
                                <Text style={[GeneralStyles.subtitleText, {lineHeight: 16}]}>{props.voiceInfo.defaultLocale?.split("-")[1] || props.cc}{props.voiceInfo.gender ? ` • ${props.voiceInfo.gender}`: ""}{props.voiceInfo.offline ? ` • Offline` : ""}{props.voiceInfo.premium ? ` • Premium` : ""} </Text>
                            </View>

                            {props.isSelected &&
                                (<View style={styles.checkBoxView}>
                                    <MaterialCommunityIcon name="checkbox-marked" iconColor={colors.primaryColor}/>
                                </View> )
                            }
                            {!props.isSelected && props.voiceInfo.premium && !isPremium  && (
                                <View style={styles.checkBoxView}>
                                    <MaterialCommunityIcon name="crown-circle" iconColor={colors.primaryColor}/>
                                </View>) 
                            }

                        </View>
                        {props.isLastItem ? null : <Divider/>}
                    </View>
                </GestureDetector>
            </Pressable>

            {/* </GestureDetector> */}
        </Animated.View>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    outerContainer: {
        width: "100%",
        height: 70,
        backgroundColor: colors.cardBackground,
        borderBottomColor: colors.listBottomDivider
    },
    pressable: {
        height: "100%",
        width: "100%",
        justifyContent: "center",
        alignItems: "center",

    },
    gestureView: {
        width: "100%",
        height: "100%"
    },
    listItemView: {
        flexDirection: "row",
        justifyContent: "center",
        height: "99%",
        paddingHorizontal: 10
    },
    imageView: {
        width: 42,
        height: 42,
        marginRight: Margins.l,
        justifyContent: "center",
        borderRadius: 40,
        overflow: "hidden",
        alignSelf: "center",

    },
    image: {
        width: 65,
        height: 65,
        borderRadius: 10
    },
    iconView: {
        alignItems: "center",
    },
    textView: {
        justifyContent: "center",
        flex: 1,
    },
    text: {
    },
    checkBoxView: {
        marginLeft: "auto",
        justifyContent: "center",
        paddingHorizontal: 16
    },
    moreTouchableHighlight: {
        borderRadius: 50,
        padding: 5
    },
    documentIcon: {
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