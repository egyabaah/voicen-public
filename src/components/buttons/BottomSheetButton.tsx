import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import Colors from "../ui/colors";
import { FontStyles, Margins } from "../ui/styles/styles";
import { TBottomSheetButtonProps} from "../../types/props";
import MaterialCommunityIcon from "../icons/DefMaterialCommunityIcon";
import MaterialIcon from "../icons/DefMaterialIcon";
import { Pressable } from "react-native-gesture-handler";
import { usePressableOpacity } from "@/src/hooks/usePressableOpacity";
import Animated from "react-native-reanimated";

export default function BottomSheetButton(props: TBottomSheetButtonProps) : React.JSX.Element {
    const { onPressInAnimation, onPressOutAnimation, pressableAnimatedStyle } = usePressableOpacity();
    const [isPressedIn, setIsPressedIn] = useState(false);
    function handlePressIn(){
        onPressInAnimation();
        // setIsPressedIn(true);
    }
    function handlePressOut(){
        onPressOutAnimation();
        // setIsPressedIn(false);
    }
    return (
        <Animated.View
            style={[
                styles.container,
                {
                    width: props.width??100,
                    marginTop: props.marginTop ?? Margins.xl,
                    marginBottom: props.marginBottom ?? Margins.xl,
                    borderColor: props.isActive? props.activeBorderColor ?? Colors.light.accentColor : (props.borderColor ?? Colors.light.primaryBackground),
                    backgroundColor: props.isActive ? Colors.light.accentColor : Colors.general.white,
                    marginLeft: props.marginLeft ?? 0,
                    marginRight: props.marginRight ?? 0,

                },
                pressableAnimatedStyle
            ]}
        >

            <Pressable 
                onPressIn={handlePressIn}  
                onPressOut={handlePressOut}
                style={[
                    styles.pressableView,
                ]}
                onPress={props.onPress}
                android_ripple={{
                    color: Colors.general.rippleColor
                }}
            >
                <View style={[
                    styles.textView,
                ]}>
                    <Text style={[
                        styles.buttonText,
                        {
                            color: props.isActive? Colors.general.white : Colors.light.subtitleText
                        },
                    ]}>{props.labelText}</Text>
                    {props.iconName?
                        (
                            props.materialCommunity ? 
                            <MaterialCommunityIcon name={props.iconName!!} iconColor={props.iconColor} size={props.iconSize} style={[styles.icon, props.iconStyle]}/>
                            :
                            <MaterialIcon name={props.iconName!!} iconColor={props.iconColor} size={props.iconSize} style={[styles.icon, props.iconStyle]}/>
                        )
                        : null
                    }
                </View>
            </Pressable>
        </Animated.View>
    )
}

const styles = StyleSheet.create({
    container: {
        // width: 150,
        height: 40,
        borderRadius: 20,
        // backgroundColor: Colors.light.primaryColor,
        marginVertical: Margins.xl,
        // borderColor: Colors.light.primaryColor,
        borderWidth: 1,
        backgroundColor: Colors.general.white,
        // elevation: 1,
        overflow: "hidden",
        alignItems: "center",
    },
    pressableView: {
        width: "100%",
        height: "100%",
        justifyContent: "center",
        alignItems: "center",
    },
    buttonText: {
        // color: Colors.general.black,
        textAlign: "center",
        textAlignVertical: "center",
        fontSize: FontStyles.body.fontSize,
        fontFamily: FontStyles.body.fontName
    },
    textView: {
        paddingHorizontal: 10,
        flexDirection: "row"
        // backgroundColor: "red",
        // width: 20
    },
    icon: {
        marginTop: "auto",
        marginBottom: "auto",
    }
})