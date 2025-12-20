import React from "react";
import { TLoadingModalProps } from "@/src/types/props";
import { ActivityIndicator, Modal, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import PressableIcon from "../buttons/PressableIcon";
import Colors, { TColorObject } from "../ui/colors";
import Animated from "react-native-reanimated";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from "@/src/contexts/ThemeContext";

export default function LoadingModal({visible, changeVisibility, onDismissModal, disableClosePressable, loadingText}: TLoadingModalProps): React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    // const [visible, setVisible] = useState<boolean>(true)
    function dismissModal(){
        onDismissModal?.();
        changeVisibility(false);
    }

    const { height, width } = useWindowDimensions();

    const insets = useSafeAreaInsets()
    return(
        <View style={styles.outerContainer}>

            <Modal
                visible={visible}
                // visible={false}
                onRequestClose={onDismissModal ? dismissModal : undefined}
                // default(fullscreen) prevents covered screens from running any code in the background
                presentationStyle="overFullScreen"
                animationType="fade"
                transparent={true}
            >
                <View style={[styles.mainView, {height, width}]}>
                    {!disableClosePressable && (
                        <Animated.View 
                            style={[styles.closeView, 
                            {paddingTop: insets.top, paddingBottom: insets.bottom}
                        ]}>
                            <PressableIcon 
                                iconName={"close"} 
                                iconSize={30} 
                                iconColor={colors.normalIcon} 
                                onPress={dismissModal}
                                hitSlop={20}
                            />
                        </Animated.View>
                    )}
                    <View style={styles.loadingContainer}>
                        <ActivityIndicator size={"large"} color={colors.primaryColor}/>
                        <Text style={styles.loadingText}>{loadingText}</Text>
                    </View>
                </View>
            </Modal>
        </View>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    outerContainer: {
        display: "contents",
    },
    mainView: {
        flex: 1, 
        justifyContent: "center", 
        backgroundColor: colors.loadingModalBackground,
        // width: 400,
        // height: 500,
        // position: "absolute",
        // borderColor: "red",
        // borderWidth: 2
    },
    closeView: {
        position: "absolute", 
        left: 20, 
        top: 10,
    },
    loadingContainer: {
        alignItems: 'center',
        gap: 16,
    },
    loadingText: {
        fontSize: 16,
        color: colors.primaryColor,
        textAlign: 'center',
    }
})