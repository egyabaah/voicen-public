import React from "react";
import { StyleSheet, Text, View } from "react-native";
import AnimatedTextInput from "../../animated/AnimatedTextInput";
import PressableIcon from "../../buttons/PressableIcon";
import { Margins } from "../../ui/styles/styles";
import { TColorObject } from "../../ui/colors";
import { useGeneralStyles } from "../../ui/styles/generalStyles";
import { TSliderAnimatedTextViewProps } from "../../../types/props";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from "@/src/contexts/ThemeContext";



export default function SliderAnimatedTextView(props: TSliderAnimatedTextViewProps) : React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    const GeneralStyles = useGeneralStyles();
    return (
        <View style={{marginTop: props.marginTop??0}}>
            {/* SpeedTextBox */}
            <Text style={styles.labelText}>{props.label}</Text>
            <View style={styles.speedButtonsContainer}>
                <PressableIcon
                    iconName="remove"
                    iconColor={colors.primaryColor}
                    iconSize={30}
                    pressableStyle={styles.pressableIcon}
                    onPress={props.onMinusButtonPress}
                    rippleColor={colors.cardBackground}
                    shouldUseRNGestureHandler={true}
                    
                    // materialCommunity={true}
                />


                <AnimatedTextInput
                    text={props.text}
                    numberOfLines={1}
                    style={[GeneralStyles.titleText, styles.textInput]}
                />
                <PressableIcon
                    iconName="add"
                    iconColor={colors.primaryColor}
                    iconSize={30}
                    pressableStyle={styles.pressableIcon}
                    onPress={props.onAddButtonPress}
                    rippleColor={colors.cardBackground}
                    shouldUseRNGestureHandler={true}
                />
            </View>
        </View>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    labelText: {
        color: colors.subtitleText,
        fontSize: 18,
        textAlign: "center",
        marginBottom: Margins.m
    },
    speedButtonsContainer: {
        backgroundColor: colors.white,
        borderColor: colors.listBottomDivider,
        borderWidth: 1,
        flexDirection: "row",
        height: 50,
        width: 150,
        borderRadius: 12,
        justifyContent: "center",
    },
    pressableIcon: {
        borderRadius: 30,
        width: 50,
        height: 50,
        justifyContent: "center",
        alignItems: "center",
    },
    scrollView: {
        backgroundColor: colors.white,
    },
    container: {
        paddingHorizontal: 20,
        flexGrow: 1,
        alignItems: "center",
        width: "100%",
        flexDirection: "row",
        justifyContent: "space-between",
    },
    keyboardAvoidingView: {
        flex: 1 
    },
    textInput: {
        flexGrow: 1, 
        color: colors.titleText,
        textAlign: "center",
        fontSize: 20,
        textAlignVertical: "center",
        paddingVertical: 0
    }
});