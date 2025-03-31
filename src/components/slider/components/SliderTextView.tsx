import React from "react";
import { StyleSheet, Text, View } from "react-native";
import AnimatedTextInput from "../../animated/AnimatedTextInput";
import PressableIcon from "../../buttons/PressableIcon";
import { Margins } from "../../ui/styles/styles";
import Colors from "../../ui/colors";
import GeneralStyles from "../../ui/styles/generalStyles";
import { TSliderAnimatedTextViewProps } from "../../../types/props";



export default function SliderAnimatedTextView(props: TSliderAnimatedTextViewProps) : React.JSX.Element {
    return (
        <View style={{marginTop: props.marginTop??0}}>
            {/* SpeedTextBox */}
            <Text style={styles.labelText}>{props.label}</Text>
            <View style={styles.speedButtonsContainer}>
                <PressableIcon
                    iconName="remove"
                    iconColor={Colors.light.primaryColor}
                    iconSize={30}
                    pressableStyle={styles.pressableIcon}
                    onPress={props.onMinusButtonPress}
                    rippleColor={Colors.general.white}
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
                    iconColor={Colors.light.primaryColor}
                    iconSize={30}
                    pressableStyle={styles.pressableIcon}
                    onPress={props.onAddButtonPress}
                    rippleColor={Colors.general.white}
                    shouldUseRNGestureHandler={true}
                />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    scrollView: {
        backgroundColor: Colors.general.white,
        // backgroundColor: "transparent",
        // backgroundColor: "#dee4e9",
    },
    container: {
        // paddingTop: 50,
        paddingHorizontal: 20,
        flexGrow: 1,
        // justifyContent: "center",
        alignItems: "center",
        width: "100%",
        flexDirection: "row",
        justifyContent: "space-between",
    },
    keyboardAvoidingView: {
        flex: 1 
    },
    speedButtonsContainer: {
        backgroundColor: Colors.general.white,
        borderColor: Colors.general.listBottomDivider,
        borderWidth: 1,
        flexDirection: "row",
        height: 50,
        width: 150,
        borderRadius: 12,
        justifyContent: "center",
    },
    pressableIcon: {
        width: 40,
        "height": "100%"
    },
    textInput: {
        // margin: "auto", 
        flexGrow: 1, 
        // height: "100%", 
        color: "black",
        textAlign: "center",
        fontSize: 20,
        textAlignVertical: "center",
        paddingVertical: 0
    },
    labelText: {
        fontSize: 18,
        textAlign: "center",
        marginBottom: Margins.m
    }
})