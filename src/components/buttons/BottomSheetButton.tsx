import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import Colors, { TColorObject } from "../ui/colors";
import { FontStyles, Margins } from "../ui/styles/styles";
import { TBottomSheetButtonProps} from "../../types/props";
import MaterialCommunityIcon from "../icons/DefMaterialCommunityIcon";
import MaterialIcon from "../icons/DefMaterialIcon";
import { Pressable } from "react-native-gesture-handler";
import { usePressableOpacity } from "@/src/hooks/usePressableOpacity";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from "@/src/contexts/ThemeContext";
import Animated from "react-native-reanimated";

export default function BottomSheetButton(props: TBottomSheetButtonProps) : React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    const { onPressInAnimation, onPressOutAnimation, pressableAnimatedStyle } = usePressableOpacity();
    const [isPressedIn, setIsPressedIn] = useState(false);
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
                {
                    width: props.width??100,
                    marginTop: props.marginTop ?? Margins.xl,
                    marginBottom: props.marginBottom ?? Margins.xl,
                    borderColor: props.isActive? props.activeBorderColor ?? colors.accentColor : (props.borderColor ?? colors.primaryBackground),
                    backgroundColor: props.isActive ? colors.accentColor : colors.cardBackground,
                    marginLeft: props.marginLeft ?? 0,
                    marginRight: props.marginRight ?? 0,

                },
                pressableAnimatedStyle
            ]}
        >

            <Pressable 
                onPressIn={handlePressIn}  
                onPressOut={handlePressOut}
                style={[
                    styles.pressableView,
                ]}
                onPress={props.onPress}
                android_ripple={{
                    color: colors.rippleColor
                }}
            >
                <View style={[
                    styles.textView,
                ]}>
                    <Text style={[
                        styles.buttonText,
                        {
                            color: props.isActive? Colors.general.white : colors.subtitleText
                        },
                    ]}>{props.labelText}</Text>
                    {props.iconName?
                        (
                            props.materialCommunity ? 
                            <MaterialCommunityIcon name={props.iconName!!} iconColor={props.iconColor} size={props.iconSize} style={[styles.icon, props.iconStyle]}/>
                            :
                            <MaterialIcon name={props.iconName!!} iconColor={props.iconColor} size={props.iconSize} style={[styles.icon, props.iconStyle]}/>
                        )
                        : null
                    }
                </View>
            </Pressable>
        </Animated.View>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    container: {
        // width: 150,
        height: 40,
        borderRadius: 20,
        // backgroundColor: colors.primaryColor,
        marginVertical: Margins.xl,
        // borderColor: colors.primaryColor,
        borderWidth: 1,
        backgroundColor: colors.cardBackground,
        // elevation: 1,
        overflow: "hidden",
        alignItems: "center",
    },
    pressableView: {
        width: "100%",
        height: "100%",
        justifyContent: "center",
        alignItems: "center",
    },
    buttonText: {
        // color: Colors.general.black,
        textAlign: "center",
        textAlignVertical: "center",
        fontSize: FontStyles.body.fontSize,
        fontFamily: FontStyles.body.fontName
    },
    textView: {
        paddingHorizontal: 10,
        flexDirection: "row"
        // backgroundColor: "red",
        // width: 20
    },
    icon: {
        marginTop: "auto",
        marginBottom: "auto",
    }
})