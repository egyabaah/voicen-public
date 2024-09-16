import React, { useRef, useState } from "react";
import { Button, ScrollView, StyleSheet, Text, View } from "react-native";
import TrueBottomSheetView from "../views/TrueBottomSheetView";
import { TrueSheet } from "@lodev09/react-native-true-sheet";
import Colors from "../ui/colors";
import { BottomSheetModal, BottomSheetView } from "@gorhom/bottom-sheet";
import DefBottomSheetModalView from "../views/BottomSheetView";
import Slider from "../slider/Slider";
import GeneralStyles from "../ui/styles/generalStyles";
import AnimatedTextInput from "../animated/AnimatedTextInput";
import { useSharedValue } from "react-native-reanimated";
import PressableIcon from "../buttons/IconPressable";
import { Margins } from "../ui/styles/styles";
import { DEFAULT_PITCH, DEFAULT_SPEED } from "../others/constants";
import { TBaseTrueBottomSheetProps, TDefBottomSheetProps, TSliderRef } from "../../types/props";
import SliderAnimatedTextView from "../slider/components/SliderTextView";
import { pitch_slider_label, pitch_slider_text_view_label, speed_slider_label, speed_slider_text_view_label } from "../others/strings";
import BSTopMenu from "../views/BSTopMenu";

export default function SpeedPitchBS({sheetRef}: TBaseTrueBottomSheetProps): React.JSX.Element {
    // const sheetRef = useRef<TrueSheet>(null);
    // const sheetRef = useRef<BottomSheetModal>(null)
    const speedSliderRef = useRef<TSliderRef>(null)
    const pitchSliderRef = useRef<TSliderRef>(null)

    const [value, setValue] = useState(0);
    const initialSpeed = DEFAULT_SPEED;
    const initialPitch = DEFAULT_PITCH

    const speedText = useSharedValue(initialSpeed.toFixed(2))
    const pitchText = useSharedValue(initialPitch.toFixed(2))

    function decreaseSpeed(){
        speedSliderRef.current?.decreaseValue()
    }
    function increaseSpeed(){
        speedSliderRef.current?.increaseValue()
    }
    function decreasePitch(){
        pitchSliderRef.current?.decreaseValue()
    }
    function increasePitch(){
        pitchSliderRef.current?.increaseValue()
    }
    return (

        <TrueBottomSheetView sheetRef={sheetRef} shouldUseScrollView={true} snapPoints={[350]}>
            <View style={styles.container}>
                <View style={styles.leftView}>
                    <Slider 
                        isVertical={true} 
                        sliderLength={250} 
                        knobSize={10} 
                        step={0.01} 
                        onValueChange={(value)=>{console.log("VALE: ", value)}} 
                        maxValue={5.0}
                        sliderTintColor={Colors.light.activeTabIconBackground}
                        progressTintColor={Colors.light.primaryColor}
                        text={speedText}
                        initialValue={initialSpeed}
                        ref={speedSliderRef}
                    />
                    <Text style={[GeneralStyles.titleText, GeneralStyles.centerAlignedText]}>{speed_slider_label}</Text>
                </View>

                <View style={styles.centerView}>
                    {/* SpeedTextBox */}
                    <SliderAnimatedTextView 
                        text={speedText} 
                        onAddButtonPress={increaseSpeed} 
                        onMinusButtonPress={decreaseSpeed}
                        label={speed_slider_text_view_label}
                    /> 
                    {/* PitchTextBox */}
                    <SliderAnimatedTextView 
                        text={pitchText} 
                        onAddButtonPress={increasePitch} 
                        onMinusButtonPress={decreasePitch}
                        label={pitch_slider_text_view_label}
                        marginTop={Margins.l}
                    /> 
                </View>

                <View>

                    <Slider 
                        isVertical={true} 
                        sliderLength={250} 
                        knobSize={10} 
                        step={0.01} 
                        onValueChange={(value)=>{console.log("VALE: ", value)}} 
                        maxValue={25}
                        sliderTintColor={Colors.light.activeTabIconBackground}
                        progressTintColor={Colors.light.primaryColor}
                        text={pitchText}
                        initialValue={initialPitch}
                        ref={pitchSliderRef}
                    />
                    <Text style={[GeneralStyles.titleText, GeneralStyles.centerAlignedText]}>{pitch_slider_label}</Text>
                </View>
            </View>

        </TrueBottomSheetView>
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
        // flexGrow: 1,
        justifyContent: "center",
        alignItems: "center",
        width: "100%",
        height: "100%",
        flexDirection: "row",
        // justifyContent: "space-between",
        // height: 400
    },
    keyboardAvoidingView: {
        flex: 1 
    },
    leftView: {
        marginRight: "auto",
        // justifyContent: "center",
        // alignItems: "center",
        marginVertical: "auto",

    },
    rightView: {
        marginLeft: "auto",
        marginVertical: "auto",
        // alignItems: "center",

    },
    centerView: {
        marginRight: "auto",
        marginVertical: "auto"
    }
})