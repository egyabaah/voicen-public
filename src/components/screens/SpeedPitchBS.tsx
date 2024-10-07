import React, { useMemo, useRef, useState } from "react";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";
import TrueBottomSheetView from "../views/TrueBottomSheetView";
import Colors from "../ui/colors";
import Slider from "../slider/Slider";
import GeneralStyles from "../ui/styles/generalStyles";
import { useSharedValue } from "react-native-reanimated";
import { Margins } from "../ui/styles/styles";
import { DEFAULT_PITCH, DEFAULT_SPEED } from "../others/constants";
import { TBaseTrueBottomSheetProps,  TSliderRef } from "../../types/props";
import SliderAnimatedTextView from "../slider/components/SliderTextView";
import { pitch_slider_label, pitch_slider_text_view_label, speed_slider_label, speed_slider_text_view_label } from "../others/strings";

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

    const TopComponent = useMemo(() => {
        return (
            <View style={styles.topView}/> 
        )
    }, [])
    return (

        <TrueBottomSheetView 
            sheetRef={sheetRef} 
            shouldUseScrollView={true} 
            snapPoints={[350]}
            topComponent={TopComponent}
            backgroundColor={"white"}
        >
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
        // paddingTop: 0,
        paddingHorizontal: 20,
        // flexGrow: 1,
        justifyContent: "center",
        // alignItems: "center",
        width: "100%",
        height: 330,
        flexDirection: "row",
        alignSelf: "center"
        // marginVertical: "auto",
        // marginTop: -20,
        // backgroundColor: "red",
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
        // marginVertical: "auto",
    },
    rightView: {
        marginLeft: "auto",
        // marginVertical: "auto",
        // alignItems: "center",

    },
    centerView: {
        marginRight: "auto",
        marginTop: "auto",
        marginBottom: "auto"
    },
    topView: {
        width: "100%",
        height: 20,
        // backgroundColor: "red",
        // position: "absolute",
        // bottom: 0,        
        // marginBottom: 10
    },
})