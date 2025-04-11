import React, { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Colors from "../ui/colors";
import { FontStyles, Margins } from "../ui/styles/styles";
import RippleEffectView from "../utils/RippleEffectView";
import { TButtonProps } from "../../types/props";

export default function TextButton(props: TButtonProps) : React.JSX.Element {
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
                    // width: props.width??"100%",
                    marginTop: props.marginTop ?? Margins.xl,
                    marginBottom: props.marginBottom ?? Margins.xl,
                    marginLeft: props.marginLeft ?? undefined,
                    marginRight: props.marginRight ?? undefined,
                    alignSelf: props.alignSelf ?? undefined,
                    opacity: props.disabled ? 0.5 : 1,
                    borderColor: props.borderColor ?? undefined,
                    borderWidth: props.borderColor ? 1 : 0,
                    borderRadius: props.roundedCorners == false ? 8: 20,
                    width: props.width ?? undefined
                    // backgroundColor: "red"
                }
            ]}
            onPress={props.onPress}
            disabled={props.disabled}
            hitSlop={props.hitSlop ?? 5}
        >
            {/* <RippleEffectView isPressedIn={isPressedIn} color={Colors.light.primaryColor}/> */}
            {/* <View style={[
                styles.textView, 
            ]}> */}
                <Text style={[
                    styles.buttonText,
                    {color: isPressedIn ? props.textColor??Colors.light.primaryColor : props.textColor??Colors.general.black  }

                    ]}>{props.labelText}</Text>
            {/* </View> */}
        </Pressable>
    )
}

const styles = StyleSheet.create({
    mainView: {
        // width: "100%",
        height: 40,
        borderRadius: 20,
        // backgroundColor: Colors.light.primaryColor,
        justifyContent: "center",
        marginVertical: Margins.xl,
        // borderColor: Colors.light.primaryColor,
        // borderWidth: 1,
        // backgroundColor: Colors.general.white,
        // elevation: 1,
        overflow: "hidden",
        alignSelf: "center"
    },
    buttonText: {
        color: Colors.general.black,
        textAlign: "center",
        textAlignVertical: "center",
        fontSize: FontStyles.textButton.fontSize,
        fontFamily: FontStyles.textButton.fontName
    },
    textView: {
        paddingHorizontal: 24,
    }
})