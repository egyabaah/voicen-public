import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import { Pressable as RNGHPressable } from 'react-native-gesture-handler'
import { TPressableIconProps } from "../../types/props";
import MaterialIcon from "../icons/DefMaterialIcon";
import MaterialCommunityIcon from "../icons/DefMaterialCommunityIcon";
import Colors from "../ui/colors";
import { usePressableOpacity } from "@/src/hooks/usePressableOpacity";
import Animated from "react-native-reanimated";

export default function PressableIcon(props: TPressableIconProps) : React.JSX.Element {
    const { onPressInAnimation, onPressOutAnimation, pressableAnimatedStyle } = usePressableOpacity();

    function handlePressIn(){
        onPressInAnimation();
    }
    function handlePressOut(){
        onPressOutAnimation();
    }

    return (
        <Animated.View style={[styles.container, props.pressableStyle, pressableAnimatedStyle]}>
            {props.shouldUseRNGestureHandler ? 
                <RNGHPressable 
                    onPressIn={handlePressIn} 
                    onPressOut={handlePressOut} 
                    style={[styles.defaultPressable]}
                    onPress={props.onPress}
                    hitSlop={props.hitSlop}
                    disabled={props.disabled}
                    android_ripple={{
                        color: props.rippleColor || Colors.general.rippleColor
                    }}
                >
                    {props.iconComponent??
                        (
                            props.materialCommunity ? 
                            <MaterialCommunityIcon name={props.iconName} iconColor={props.iconColor} size={props.iconSize} style={props.iconStyle}/>
                            :
                            <MaterialIcon name={props.iconName} iconColor={props.iconColor} size={props.iconSize} style={props.iconStyle}/>
                        )
                    }
                    {props.label? <Text>{props.label}</Text> : null}
                </RNGHPressable>
                :
                <Pressable 
                    onPressIn={handlePressIn} 
                    onPressOut={handlePressOut} 
                    style={[styles.defaultPressable]}
                    onPress={props.onPress}
                    disabled={props.disabled}
                    hitSlop={props.hitSlop}
                    android_ripple={{
                        color: props.rippleColor || Colors.general.rippleColor
                    }}
                >
                    {props.iconComponent??
                        (
                            props.materialCommunity ? 
                            <MaterialCommunityIcon name={props.iconName} iconColor={props.iconColor} size={props.iconSize} style={props.iconStyle}/>
                            :
                            <MaterialIcon name={props.iconName} iconColor={props.iconColor} size={props.iconSize} style={props.iconStyle}/>
                        )
                    }
                    {props.label? <Text>{props.label}</Text> : null}
                </Pressable>
            }
        </Animated.View>
    )
}

const styles = StyleSheet.create({
    defaultPressable: {
        height: "100%",
        width: "100%",
        padding: 0,
        justifyContent: "center",
        alignItems: "center",
    },
    container: {
        borderRadius: 12, 
        overflow: "hidden",
    }
})