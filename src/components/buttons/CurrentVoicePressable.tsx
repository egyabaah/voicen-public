import React, { useState } from "react";
import { Pressable, StyleSheet, View, Text } from "react-native";
import RippleEffectView from "../utils/RippleEffectView";
import Colors from "../ui/colors";
import GeneralStyles from "../ui/styles/generalStyles";
import { reading_voice_label_text } from "../others/strings";
import { TMainPlayerCustomPressableProps } from "../../types/props";
import FlagSvg from "../utils/FlagSvg";
import { useTranslation } from "react-i18next";
import storage from "@/src/data/rnmmkv/storage";
import { useMMKVString } from "react-native-mmkv";
import { SELECTED_VOICE_STORAGE_KEY } from "../others/constants";
import { TCurrentlySelectedVoiceObject } from "@/src/types/types";

export default function CurrentVoicePressable(props: TMainPlayerCustomPressableProps) : React.JSX.Element {
    const { t } = useTranslation();
    const [isPressedIn, setIsPressedIn] = useState(false);
    const [storedVoice, setStoredVoice] = useMMKVString(SELECTED_VOICE_STORAGE_KEY, storage);
    // Parse the stored voice from MMKV
    const selectedVoice: TCurrentlySelectedVoiceObject | null = storedVoice ? JSON.parse(storedVoice) : null;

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
                <FlagSvg cc={selectedVoice?.cc || "us"} width={"100%"} height={"100%"}/>
            </View>
            <View style={styles.textView}>
                <Text style={[GeneralStyles.subtitleText, styles.labelText]} numberOfLines={1}>{t("player.voice_label_text")}</Text>
            </View>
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
        justifyContent: "flex-end",
        alignItems: "center"
    },
    mainView: {
        height: 35,
        width: 35,
        borderRadius: 40,
        overflow: "hidden",
        borderColor: Colors.light.primaryColor,
        borderWidth: 3,
        // marginTop: 1
        // padding: 0
    },
    labelText: {
        marginTop: -3,
        // flexWrap: "wrap"
    },
    textView: {
        justifyContent: "center",
        // flex: 1,
    },
})