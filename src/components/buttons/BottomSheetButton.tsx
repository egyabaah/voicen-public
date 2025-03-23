import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Colors from "../ui/colors";
import { FontStyles, Margins } from "../ui/styles/styles";
import RippleEffectView from "../utils/RippleEffectView";
import { TBottomSheetButtonProps} from "../../types/props";
import MaterialCommunityIcon from "../icons/DefMaterialCommunityIcon";
import MaterialIcon from "../icons/DefMaterialIcon";

export default function BottomSheetButton(props: TBottomSheetButtonProps) : React.JSX.Element {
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
            style={[
                styles.mainView,
                {
                    width: props.width??100,
                    marginTop: props.marginTop ?? Margins.xl,
                    marginBottom: props.marginBottom ?? Margins.xl,
                    borderColor: props.isActive? props.activeBorderColor ?? Colors.light.accentColor : (props.borderColor ?? Colors.light.primaryBackground),
                    backgroundColor: props.isActive ? Colors.light.accentColor : Colors.general.white,
                    marginLeft: props.marginLeft ?? 0,
                    marginRight: props.marginRight ?? 0,

                }
            ]}
            onPress={props.onPress}
        >
            
            {props.rippleDuration === 0 ? null :
                <RippleEffectView isPressedIn={isPressedIn} color={props.rippleColor} duration={!Number.isNaN(props.rippleDuration) ? props.rippleDuration : 100}/>
            }
            <View style={[
                styles.textView, 
            ]}>
                <Text style={[
                    styles.buttonText,
                    {
                        color: props.isActive? Colors.general.white : Colors.light.subtitleText
                    }
                    // {color: isPressedIn ? Colors.general.white : Colors.general.black }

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
    )
}

const styles = StyleSheet.create({
    mainView: {
        // width: 150,
        height: 40,
        borderRadius: 20,
        // backgroundColor: Colors.light.primaryColor,
        justifyContent: "center",
        marginVertical: Margins.xl,
        // borderColor: Colors.light.primaryColor,
        borderWidth: 1,
        backgroundColor: Colors.general.white,
        // elevation: 1,
        overflow: "hidden",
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