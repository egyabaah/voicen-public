import React, { useEffect, useRef, useState } from "react";
import Colors from "../ui/colors";
import { View, Text, StyleSheet, useWindowDimensions, Animated } from "react-native";
import RippleEffectView from "../utils/RippleEffectView";
import MaterialCommunityIcon, { FA6Icon } from "../icons/DefMaterialCommunityIcon";
import { Margins } from "../ui/styles/styles";
import GeneralStyles from "../ui/styles/generalStyles";
import Divider from "../utils/Divider";
import { TVoiceListItemProps } from "../../types/props";
import { AnimatedPressable } from "../animated/AnimatedPressable";
import { SlideInRight, useSharedValue } from "react-native-reanimated";
import { useIsFocused } from "@react-navigation/native";
import { useUser } from "../contexts/UserContext";
// import pText from "../pdf/helpers/text_processor/textProcessor";


export default function VoiceListItem(props : TVoiceListItemProps): React.JSX.Element {
    const { isPremium, isStandard, presentPaywall, totalCoins } = useUser();
    const [isPressedIn, setIsPressedIn] = useState(false);
    const {width} = useWindowDimensions()
    const transformValue = useSharedValue(width)

    const translateXAnim = useRef(new Animated.Value(width)).current;

    async function handlePress(){
        if (isStandard && totalCoins < 100) {
            await presentPaywall();
            // Check premium status again if for example user subscribed
            if (isStandard && totalCoins < 100){
                // Present an ad viewing option;
                return;
            }
        }
        // setIsPressedIn(true);
        // pText
        props.onPress?.({...props.voiceInfo, name: props.voiceInfo.name ?? props.name})
    }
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
            duration: 200 + Math.min(6, props.position) * 50,
            useNativeDriver: true,
        }).start(({finished})=>{})
    }
    // const
    // const animatedStyle = useAnimatedStyle(()=>{
    //     return {
    //         transform: [{translateX: transformValue.value}]
    //     }
    // })


    const isFocused = useIsFocused()
    useEffect(()=>{
        // bringViewToScreen();
        // swipeIn();
    }, [])
    return (
        <AnimatedPressable style={[
            styles.listItemPressable,  
            {
                // transform: [{translateX: translateXAnim}]
            }
        ]} 
            onPressIn={handlePressIn} 
            onPressOut={handlePressOut}
            entering={SlideInRight}
            onPress={handlePress}
        >
            <RippleEffectView isPressedIn={isPressedIn} />

            <View style={styles.listItemView}>
                <View style={[
                        styles.imageView,
                        {
                            borderColor: isPressedIn || props.isSelected ? Colors.light.primaryColor : Colors.light.primaryBackground,
                            borderWidth: 2
                        }
                    ]}
                >
                    {props.SvgFlag}
                </View>
                <View style={styles.textView}>
                    <Text style={[GeneralStyles.titleText, styles.titleText]} numberOfLines={1}>{props.voiceInfo.name ?? props.name}</Text>
                    <Text style={[GeneralStyles.subtitleText, {lineHeight: 16}]}>{props.voiceInfo.local?.split("-")[1] || props.cc}{props.voiceInfo.gender ? ` • ${props.voiceInfo.gender}`: ""}{props.voiceInfo.offline ? ` • Offline` : ""}{props.voiceInfo.premium ? ` • Premium` : ""} </Text>
                </View>

                {props.isSelected &&
                    (<View style={styles.checkBoxView}>
                        <MaterialCommunityIcon name="checkbox-marked" iconColor={Colors.light.primaryColor}/>
                    </View> )
                    // :
                    // <></>
                }
                {!props.isSelected && props.voiceInfo.premium && !isPremium  && (
                    <View style={styles.checkBoxView}>
                        <MaterialCommunityIcon name="crown-circle" iconColor={Colors.light.primaryColor}/>
                    </View>) 
                }

            </View>
            {props.isLastItem ? null : <Divider/>}
        </AnimatedPressable>
    )
}

const styles = StyleSheet.create({
    listItemPressable: {
        width: "100%",
        height: 70,
        justifyContent: "center",
        // backgroundColor: "green",
        backgroundColor: Colors.general.white,
        alignItems: "center",
        borderBottomColor: Colors.general.listBottomDivider,
        // borderBottomWidth: 0.7
    },
    listItemView: {
        flexDirection: "row",
        // margin: Margins.l,
        // marginVertical: 10,
        // marginTop: 1,
        // marginRight: 10,
        // marginLeft: 20,
        justifyContent: "center",
        // marginTop: "auto",
        // marginBottom: "auto",
        // backgroundColor: "red",
        height: "99%",
        paddingHorizontal: 10
        // flex: 1
    },
    imageView: {
        width: 42,
        height: 42,
        // marginTop: "auto",
        // marginBottom: "auto",
        marginRight: Margins.l,
        // alignContent: "center",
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
        // backgroundColor: "red"
    },
    textView: {
        justifyContent: "center",
        flex: 1,
    },
    text: {
        // marginBottom: Margins.l
    },
    checkBoxView: {
        marginLeft: "auto",
        justifyContent: "center",
        paddingHorizontal: 16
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