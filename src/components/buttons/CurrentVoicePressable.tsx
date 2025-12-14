import React from "react";
import { Pressable, StyleSheet, View, Text } from "react-native";
import Colors, { TColorObject } from "../ui/colors";
import { useGeneralStyles } from "../ui/styles/generalStyles";
import { TMainPlayerCustomPressableProps } from "../../types/props";
import FlagSvg from "../utils/FlagSvg";
import { useTranslation } from "react-i18next";
import storage from "@/src/data/rnmmkv/storage";
import { useMMKVString } from "react-native-mmkv";
import { SELECTED_VOICE_STORAGE_KEY } from "../others/constants";
import { TCurrentlySelectedVoiceObject } from "@/src/types/types";
import { usePressableOpacity } from "@/src/hooks/usePressableOpacity";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from "@/src/contexts/ThemeContext";
import Animated from "react-native-reanimated";

export default function CurrentVoicePressable(props: TMainPlayerCustomPressableProps) : React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    const GeneralStyles = useGeneralStyles();
    const { t } = useTranslation();
    const { onPressInAnimation, onPressOutAnimation, pressableAnimatedStyle } = usePressableOpacity();
    // const [isPressedIn, setIsPressedIn] = useState(false);

    const [storedVoice, setStoredVoice] = useMMKVString(SELECTED_VOICE_STORAGE_KEY, storage);
    // Parse the stored voice from MMKV
    const selectedVoice: TCurrentlySelectedVoiceObject | null = storedVoice ? JSON.parse(storedVoice) : null;

    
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
                pressableAnimatedStyle
            ]}
        >
            <Pressable 
                onPressIn={handlePressIn} 
                onPressOut={handlePressOut} 
                style={styles.pressable} 
                onPress={props.onPress}
                android_ripple={{
                    color: colors.rippleColor
                }}
            >
                <View style={styles.contentContainer}>
                    <FlagSvg cc={selectedVoice?.cc || "us"} width={"100%"} height={"100%"}/>
                </View>
                <View style={styles.textView}>
                    <Text 
                        style={[GeneralStyles.subtitleText, styles.labelText]} 
                        numberOfLines={1}
                    >{t("player.voice_label_text")}</Text>
                </View>
            </Pressable>
        </Animated.View>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    container: {
        height: 60,
        width: 60,
        borderRadius: 12,
        overflow: "hidden",
        padding: 0,
    },
    pressable: {
        height: "100%",
        width: "100%",
        justifyContent: "flex-end",
        alignItems: "center"
    },
    contentContainer: {
        height: 35,
        width: 35,
        borderRadius: 40,
        overflow: "hidden",
        borderColor: colors.primaryColor,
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