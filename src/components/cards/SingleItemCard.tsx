import React, { useEffect, useRef, useState } from "react";
import Colors from "../ui/colors";
import { Pressable, View, Text, TouchableHighlight, StyleSheet, Animated, useWindowDimensions } from "react-native";
import RippleEffectView from "../utils/RippleEffectView";
import MaterialCommunityIcon, { FA6Icon } from "../icons/DefMaterialCommunityIcon";
import { TAddOptionItemCardProps } from "../../types/props";
import GeneralStyles from "../ui/styles/generalStyles";
import { AnimatedPressable } from "../animated/AnimatedPressable";
import { useIsFocused } from "@react-navigation/native";
import { Margins } from "../ui/styles/styles";
import { ImageBackground } from 'expo-image';
import { SlideInRight } from "react-native-reanimated";
// import pText from "../pdf/helpers/text_processor/textProcessor";

export default function SingleItemCard(props : TAddOptionItemCardProps): React.JSX.Element {
    const [isPressedIn, setIsPressedIn] = useState(false);

    function handlePressIn(){
        setIsPressedIn(true);
        // pText
    }
    function handlePressOut(){
        setIsPressedIn(false);
    }

    const {width, height} = useWindowDimensions()
    const initialValues = {x: width, y: height}

    // const translateXYAnim = useRef(new Animated.ValueXY(initialValues)).current

    // function slideIn() {
    //     translateXYAnim.setValue(initialValues)
    //     Animated.timing(translateXYAnim,{
    //         toValue: {x: 0, y: 0},
    //         duration: 300 + 100 * props.position,
    //         useNativeDriver: true
    //     }).start()
        
    // }
    // const isFocused = useIsFocused()
    // useEffect(()=>{
    //     slideIn()
    //     return() => {
    //         translateXYAnim.setValue(initialValues)
    //     }
    // }, [])
    return (
        <AnimatedPressable 
            style={[
                styles.listItemPressable, 
                // {transform: translateXYAnim.getTranslateTransform()}
            ]} 
            onPressIn={handlePressIn} 
            onPressOut={handlePressOut}
            onPress={props.onPress}
            entering={SlideInRight}
        >
            <View style={styles.listItemView}>
                {props.noImageBackground ? 
                    <View style={styles.imageView}>
                        <View style={styles.iconView}>
                            {/* <FA6Icon name={props.iconName??="file-pdf"} size={30} style={styles.documentIcon} iconColor={Colors.light.primaryColor}/> */}
                            <MaterialCommunityIcon name={props.iconName??="text-box-outline"} size={30} style={styles.documentIcon} iconColor={Colors.light.primaryColor}/>
                        </View>
                    </View> 
                    :
                    <ImageBackground contentFit="fill" source={require("../../assets/images/pdf_background.png")} style={styles.imageView} imageStyle={styles.image}>
                        <View style={styles.iconView}>
                            {/* <FA6Icon name={props.iconName??="file-pdf"} size={30} style={styles.documentIcon} iconColor={Colors.light.primaryColor}/> */}
                            <MaterialCommunityIcon name={props.iconName??="text-box-outline"} size={30} style={styles.documentIcon} iconColor={Colors.light.primaryColor}/>
                        </View>
                    </ImageBackground>
                }
                {/* <View style={styles.imageView}></View> */}
                <View style={styles.textView}>
                    <Text style={[GeneralStyles.titleText, ]}>{props.title}</Text>
                    {props.subtitle ? <Text style={[GeneralStyles.subtitleText, styles.subtitle]}>{props.subtitle}</Text> : null}


                </View>
                
            </View>
            <RippleEffectView isPressedIn={isPressedIn}/>
        </AnimatedPressable>
    )
}

const styles = StyleSheet.create({
    listItemPressable: {
        height: 80,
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
        flexWrap: "wrap",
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
        lineHeight: 16
    }
})