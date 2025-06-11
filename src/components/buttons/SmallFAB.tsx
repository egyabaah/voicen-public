import React, { useState } from "react";
import { Pressable, StyleSheet} from "react-native";
import Colors from "../ui/colors";
import {TPressableIconProps } from "../../types/props";
import MaterialIcon from "../icons/DefMaterialIcon";
import MaterialCommunityIcon from "../icons/DefMaterialCommunityIcon";
import { Margins } from "../ui/styles/styles";
import Animated from "react-native-reanimated";
import { usePressableOpacity } from "@/src/hooks/usePressableOpacity";

export default function SmallFAB(props: (TPressableIconProps)): React.JSX.Element {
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
    return (
        <Animated.View 
            style={[
                styles.container,
                props.pressableStyle,
                !props.disabled && pressableAnimatedStyle
            ]}
        >
            <Pressable 
                onPressIn={handlePressIn} 
                onPressOut={handlePressOut} 
                style={[styles.pressable]}
                onPress={props.onPress}
                android_ripple={{
                    color: Colors.general.rippleColor
                }}
            >
                <MaterialCommunityIcon name={props.iconName} iconColor={props.iconColor} size={props.iconSize} style={props.iconStyle}/>
            </Pressable>
        </Animated.View>
    )
}
    
    const styles = StyleSheet.create({
        container: {
            width: 40,
            height: 40,
            marginLeft: "auto",
            backgroundColor: Colors.light.primaryColor,
            margin: Margins.l,
            borderRadius: 12,
            overflow: "hidden",
        },
        pressable: {
            alignItems: "center",
            justifyContent: "center",
            width: "100%",
            height: "100%"
        },
    })