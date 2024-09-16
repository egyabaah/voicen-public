import React from "react";
import { StyleSheet, Text, View } from "react-native";
import BottomSheetButton from "../buttons/BottomSheetButton";
import Colors from "../ui/colors";
import { SvgXml } from "react-native-svg";
import { Flags } from "../others/flags";
import { Margins } from "../ui/styles/styles";
import GeneralStyles from "../ui/styles/generalStyles";
import PressableIcon from "../buttons/IconPressable";
import FlagSvg from "../utils/FlagSvg";

export default function BSCurrentlySelectedVoice() : React.JSX.Element {
    return (
        <View style={styles.currentlyPlayingVoice}>
            <View style={{flexDirection: 'row'}}>
                <PressableIcon 
                    // pressableStyle={styles.playPressable} 
                    iconName="play-circle"
                    iconColor={Colors.light.primaryColor}
                    iconSize={30}
                />
                <View style={styles.imageView} >
                    <FlagSvg cc="gh" width={"100%"} height={"100%"} />
                </View>
                <View style={styles.textView}>
                    <Text style={[GeneralStyles.titleText]} numberOfLines={1}>Emman</Text>
                    <Text style={[GeneralStyles.subtitleText]} numberOfLines={1}> • English • US • Offline </Text>
                </View>
            
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    currentlyPlayingVoice: {
        flexDirection: "row", 
        alignItems: "center",
        backgroundColor: Colors.light.secondaryBackground,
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