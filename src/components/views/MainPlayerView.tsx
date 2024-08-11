import React from "react";
import { Pressable, StyleSheet, View } from "react-native";
import Colors from "../ui/colors";
import MaterialCommunityIcon from "../icons/DefMaterialCommunityIcon";
import BoxProgressBar from "../utils/BoxProgressBar";
import { Margins } from "../ui/styles/styles";
import PressableIcon from "../buttons/IconPressable";
import CurrentVoicePressable from "../buttons/CurrentVoicePressable";
import ReadingSpeedPressable from "../buttons/ReadingSpeedPressable";

export default function MainPlayerView() : React.JSX.Element {
    return (
        <View style={styles.mainView}>
            <BoxProgressBar />
            <View style={styles.contentView}>
                <View style={styles.leftView}>
                        <ReadingSpeedPressable/>
                </View>

                <View style={styles.centerView}>
                    
                    <PressableIcon
                        iconName="replay-5"
                        iconSize={35}
                        iconColor={Colors.light.primaryColor}
                    />
                    <PressableIcon 
                        pressableStyle={styles.playPressable} 
                        iconName="play-circle"
                        iconColor={Colors.light.primaryColor}
                        iconSize={60}
                    />
                    <PressableIcon
                        iconName="forward-5"
                        iconSize={35}
                        iconColor={Colors.light.primaryColor}
                    />
                    
                </View>
                <View style={styles.rightView}>
                    <CurrentVoicePressable/>
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    mainView: {
        width: "100%",
        height: 100,
        backgroundColor: Colors.general.white,
        position: "absolute",
        bottom: 0,
        marginTop: 200,
        padding: 10
    },
    playPressable: {
        marginHorizontal: 20
    },
    centerView: {
        flexDirection: "row",
        alignItems: "center",
        marginHorizontal: "auto",
    },
    rotateLeft: {
        transform: [{rotate: "270deg"}]
    },
    notePressable: {
        marginLeft: "auto"
    },
    rightView: {
        flex: 1,
        marginRight: "auto",
        alignItems: "flex-end"
    },
    leftView: {
        flex: 1,
        marginLeft: "auto",
        alignItems: "flex-start"
    },
    contentView: {
        width: "100%", 
        flexDirection: "row", 
        flex: 1, 
        justifyContent: "center", 
        alignItems: "center", 
        marginTop: Margins.l
    }
})