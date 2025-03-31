import React, { useState } from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import { Pressable as RNGHPressable } from 'react-native-gesture-handler'
import { TPressableIconProps } from "../../types/props";
import MaterialIcon from "../icons/DefMaterialIcon";
import RippleEffectView from "../utils/RippleEffectView";
import MaterialCommunityIcon from "../icons/DefMaterialCommunityIcon";
export default function PressableIcon(props: TPressableIconProps) : React.JSX.Element {
    const [isPressedIn, setIsPressedIn] = useState(false);

    function handlePressIn(){
        setIsPressedIn(true);
    }
    function handlePressOut(){
        setIsPressedIn(false);
    }
    return (
        <>
            {props.shouldUseRNGestureHandler ? 
                <RNGHPressable 
                    onPressIn={handlePressIn} 
                    onPressOut={handlePressOut} 
                    style={[styles.defaultPressable, props.pressableStyle]}
                    onPress={props.onPress}
                    hitSlop={props.hitSlop}
                >
                    {props.rippleDuration === 0 ? null :
                        <RippleEffectView isPressedIn={isPressedIn} color={props.rippleColor} duration={!Number.isNaN(props.rippleDuration) ? props.rippleDuration : 100}/>
                    }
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
                    style={[styles.defaultPressable, props.pressableStyle]}
                    onPress={()=>{
                        console.log("THEM ")
                        props.onPress
                    }}
                    hitSlop={props.hitSlop}
                >
                    {props.rippleDuration === 0 ? null :
                        <RippleEffectView isPressedIn={isPressedIn} color={props.rippleColor} duration={!Number.isNaN(props.rippleDuration) ? props.rippleDuration : 100}/>
                    }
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
            
        </>
    )
}

const styles = StyleSheet.create({
    defaultPressable: {
        // height: 60,
        // width: 60,
        borderRadius: 12,
        overflow: "hidden",
        padding: 0,
        justifyContent: "center",
        alignItems: "center"
    }
})