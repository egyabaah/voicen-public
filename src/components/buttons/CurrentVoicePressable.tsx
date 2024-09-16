import React, { useState } from "react";
import { Pressable, StyleSheet, View, Text } from "react-native";
import RippleEffectView from "../utils/RippleEffectView";
import { SvgXml } from "react-native-svg";
import Flags from "../assets/country_flags/flags.json";
import Colors from "../ui/colors";
import GeneralStyles from "../ui/styles/generalStyles";
import { reading_voice_label_text } from "../others/strings";
import { TMainPlayerCustomPressableProps } from "../../types/props";
import FlagSvg from "../utils/FlagSvg";

export default function CurrentVoicePressable(props: TMainPlayerCustomPressableProps) : React.JSX.Element {
    const [isPressedIn, setIsPressedIn] = useState(false);

    function handlePressIn(){
        setIsPressedIn(true);
        // pText
    }
    function handlePressOut(){
        setIsPressedIn(false);
    }
    return (
        <Pressable onPressIn={handlePressIn} onPressOut={handlePressOut} style={styles.pressable} onPress={props.onPress}>
            <View style={styles.mainView}>
                <FlagSvg cc={props.cc || "gh"} width={"100%"} height={"100%"}/>
            </View>
            <Text style={[GeneralStyles.subtitleText, styles.labelText]}>{reading_voice_label_text}</Text>
            <RippleEffectView isPressedIn={isPressedIn}/>
        </Pressable>
    )
}

const styles = StyleSheet.create({
    pressable: {
        height: 60,
        width: 60,
        borderRadius: 12,
        overflow: "hidden",
        padding: 0,
        justifyContent: "flex-start",
        alignItems: "center"
    },
    mainView: {
        height: 40,
        width: 40,
        borderRadius: 40,
        overflow: "hidden",
        borderColor: Colors.light.primaryColor,
        borderWidth: 2,
        marginTop: 1
        // padding: 0
    },
    labelText: {
        marginTop: -3
    }
})