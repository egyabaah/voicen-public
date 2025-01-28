import React, { useState } from "react";
import { Pressable, StyleSheet} from "react-native";
import RippleEffectView from "../utils/RippleEffectView";
import Colors from "../ui/colors";
import {TPressableIconProps } from "../../types/props";
import MaterialIcon from "../icons/DefMaterialIcon";
import MaterialCommunityIcon from "../icons/DefMaterialCommunityIcon";
import { Margins } from "../ui/styles/styles";

export default function SmallFAB(props: (TPressableIconProps)): React.JSX.Element {
    const [isPressedIn, setIsPressedIn] = useState(false);

    function handlePressIn(){
        setIsPressedIn(true);
    }
    function handlePressOut(){
        setIsPressedIn(false);
    }
    return (
        <Pressable 
            onPressIn={handlePressIn} 
            onPressOut={handlePressOut} 
            style={[styles.pressable, props.pressableStyle]}
            onPress={props.onPress}
            // onLongPress={}
        >
            <MaterialCommunityIcon name={props.iconName} iconColor={props.iconColor} size={props.iconSize} style={props.iconStyle}/>
            {/* <RippleEffectView isPressedIn={isPressedIn}/> */}
            {props.rippleDuration === 0 ? null :
                <RippleEffectView isPressedIn={isPressedIn} color={props.rippleColor} duration={!Number.isNaN(props.rippleDuration) ? props.rippleDuration : 100}/>
            }
        </Pressable>
    )
}
    
    const styles = StyleSheet.create({
        pressable: {
            width: 40,
            height: 40,
            marginLeft: "auto",
            backgroundColor: Colors.light.primaryColor,
            borderRadius: 12,
            margin: Margins.l,
            overflow: "hidden",
            alignItems: "center",
            justifyContent: "center"
        },
    })