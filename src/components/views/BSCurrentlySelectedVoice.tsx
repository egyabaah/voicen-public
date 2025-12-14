import React, { useMemo } from "react";
import { StyleSheet, Text, View } from "react-native";
import { TColorObject } from "../ui/colors";
import { Margins } from "../ui/styles/styles";
import { useGeneralStyles } from "../ui/styles/generalStyles";
import PressableIcon from "../buttons/PressableIcon";
import FlagSvg from "../utils/FlagSvg";
import { SELECTED_VOICE_STORAGE_KEY } from "../others/constants";
import storage from "@/src/data/rnmmkv/storage";
import { TCurrentlySelectedVoiceObject, TVoiceObject } from "@/src/types/types";
import { useMMKVString } from "react-native-mmkv";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from "@/src/contexts/ThemeContext";

export default function BSCurrentlySelectedVoice() : React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    const GeneralStyles = useGeneralStyles();
    // Use MMKV to store the selected voice as a string
    const [storedVoice, setStoredVoice] = useMMKVString(SELECTED_VOICE_STORAGE_KEY, storage);
    // Parse the stored voice from MMKV
    // const selectedVoice: TCurrentlySelectedVoiceObject | null = storedVoice ? JSON.parse(storedVoice) : null;
    
    const selectedVoice = useMemo(() => {
        return storedVoice ? JSON.parse(storedVoice) as TCurrentlySelectedVoiceObject : null;
    }, [storedVoice]);
    return (
        <>
            {selectedVoice && (
                <View style={styles.currentlyPlayingVoice}>
                    <View style={{flexDirection: 'row'}}>
                        <PressableIcon 
                            // pressableStyle={styles.playPressable}
                            iconName="play-circle"
                            iconColor={colors.primaryColor}
                            iconSize={30}
                        />
                        <View style={styles.imageView} >
                            <FlagSvg cc={selectedVoice?.cc! || ""} width={"100%"} height={"100%"} />
                        </View>
                        <View style={styles.textView}>
                            <Text style={[GeneralStyles.titleText]} numberOfLines={1}>{selectedVoice?.name}</Text>
                            <Text style={[GeneralStyles.subtitleText]} numberOfLines={1}> • {selectedVoice?.language} • {(selectedVoice?.defaultLocale?.split("-")[1] || selectedVoice?.cc)?.toUpperCase()} • {selectedVoice?.premium? "Premium": "Offline"} </Text>
                        </View>
                    
                    </View>
                </View>)}
        </>
        
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    currentlyPlayingVoice: {
        flexDirection: "row", 
        alignItems: "center",
        backgroundColor: colors.secondaryBackground,
        marginTop: "auto",
        paddingHorizontal: 20,
        height: 50,
        width: "100%"
        // marginBottom: "auto",
    },
    imageView: {
        width: 20,
        height: 20,
        // marginTop: "auto",
        // marginBottom: "auto",
        marginHorizontal: Margins.l,
        // alignContent: "center",
        justifyContent: "center",
        borderRadius: 4,
        overflow: "hidden",
        alignSelf: "center",

    },
    textView: {
        flexDirection: "row",
        // justifyContent: "center",
        alignItems: "center"
    },
})