import React, { useState } from "react";
import { ActivityIndicator, BackHandler, Modal, StyleSheet, View } from "react-native";
import PressableIcon from "../buttons/PressableIcon";
import Colors from "../ui/colors";
import { TLoadingModalProps } from "@/src/types/props";

export default function LoadingModal({visible, changeVisibility, onDismissModal}: TLoadingModalProps): React.JSX.Element {
    // const [visible, setVisible] = useState<boolean>(true)
    function dismissModal(){
        onDismissModal?.();
        changeVisibility(false);
    }
    return(
        <Modal
            visible={visible}
            onRequestClose={dismissModal}
        >
            <View style={styles.mainView}>
                <View style={styles.closeView}>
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
        backgroundColor: Colors.general.white
    },
    closeView:{
        position: "absolute", 
        right: 20, 
        top: 20,
    }
})