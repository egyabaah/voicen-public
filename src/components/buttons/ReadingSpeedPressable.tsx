import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import GeneralStyles from "../ui/styles/generalStyles";
import { TMainPlayerCustomPressableProps } from "../../types/props";
import { useTranslation } from "react-i18next";
import MaterialIcon from "../icons/DefMaterialIcon";
import Colors from "../ui/colors";
import Animated from "react-native-reanimated";
import { usePressableOpacity } from "@/src/hooks/usePressableOpacity";

export default function ReadingSpeedPressable(props: TMainPlayerCustomPressableProps) : React.JSX.Element {
    const { t } = useTranslation();
    const { onPressInAnimation, onPressOutAnimation, pressableAnimatedStyle } = usePressableOpacity();
    // const [isPressedIn, setIsPressedIn] = useState(false);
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
                    color: Colors.general.rippleColor
                }}
            >
                <View style={{marginHorizontal: "auto"}}>
                    <MaterialIcon name={"speed"} iconColor={Colors.light.primaryColor} size={40}/>
                </View>
                <View style={styles.textView}>
                    <Text 
                        style={[GeneralStyles.subtitleText, styles.labelText]} 
                        numberOfLines={1}
                    >{t("player.speed_label_text")}</Text>
                </View>
            </Pressable>
        </Animated.View>
    )
}

const styles = StyleSheet.create({
    container: {
        height: 60,
        width: 60,
        borderRadius: 12,
        overflow: "hidden",
        padding: 0,
    },
    pressable: {
        width: "100%",
        height: "100%",
        justifyContent: "center",
        alignItems: "center",
        alignContent: "center"
    },
    speedText: {
        textAlign: "center",
        textAlignVertical: "center",
        fontSize: 20,
    },
    labelText: {
        marginTop: -5
    },
    textView: {
        justifyContent: "center",
    },
})