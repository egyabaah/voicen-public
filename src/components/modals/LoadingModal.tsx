import React, { useState } from "react";
import { ActivityIndicator, BackHandler, Modal, StyleSheet, View } from "react-native";
import PressableIcon from "../buttons/PressableIcon";
import Colors from "../ui/colors";
import { TLoadingModalProps } from "@/src/types/props";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function LoadingModal({visible, changeVisibility, onDismissModal}: TLoadingModalProps): React.JSX.Element {
    // const [visible, setVisible] = useState<boolean>(true)
    function dismissModal(){
        onDismissModal?.();
        changeVisibility(false);
    }

    const insets = useSafeAreaInsets()
    return(
        <Modal
            visible={visible}
            // visible={false}
            onRequestClose={dismissModal}
        >
            <View style={[styles.mainView]}>
                <View style={[styles.closeView, {paddingTop: insets.top, paddingBottom: insets.bottom}]}>
                    <PressableIcon 
                        iconName={"close"} 
                        iconSize={30} 
                        iconColor={"black"} 
                        onPress={dismissModal}
                        hitSlop={20}
                    />
                </View>
                <ActivityIndicator size={"large"} color={"black"}/>
            </View>
        </Modal>
    )
}

const styles = StyleSheet.create({
    mainView:{
        flex:1, 
        justifyContent: "center", 
        backgroundColor: Colors.general.white,
        // borderColor: "red",
        // borderWidth: 2
    },
    closeView:{
        position: "absolute", 
        right: 20, 
        top: 0,
    }
})