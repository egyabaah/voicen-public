import React, { useMemo, useRef, useState } from "react";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";
import TrueBottomSheetView from "../views/TrueBottomSheetView";
import { TColorObject } from "../ui/colors";
import Slider from "../slider/Slider";
import { useGeneralStyles } from "../ui/styles/generalStyles";
import { useSharedValue } from "react-native-reanimated";
import { Margins } from "../ui/styles/styles";
import { DEFAULT_PITCH, DEFAULT_SPEED, INITIAL_PITCH_STORAGE_KEY, INITIAL_SPEED_STORAGE_KEY, IS_IOS, MAX_PITCH, MAX_SPEED, MIN_PITCH, MIN_SPEED } from "../others/constants";
import { TBaseTrueBottomSheetProps,  TSliderRef } from "../../types/props";
import SliderAnimatedTextView from "../slider/components/SliderTextView";
import { pitch_slider_label, pitch_slider_text_view_label, speed_slider_label, speed_slider_text_view_label } from "../others/strings";
import { useTranslation } from "react-i18next";
import { PlaybackService } from "@/src/services/playback/PlaybackService";
import { useMMKV, useMMKVNumber, useMMKVString } from "react-native-mmkv";
import storage from "@/src/data/rnmmkv/storage";
import { eventEmitter } from "../utils/EventEmitter";
import { EventEmitterEvents } from "@/src/types/EventEmitterEvents";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { useTheme } from "@/src/contexts/ThemeContext";

export default function SpeedPitchBS({sheetRef}: TBaseTrueBottomSheetProps): React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    const { colors } = useTheme();
    const GeneralStyles = useGeneralStyles();
    const { t } = useTranslation();
    const insets = useSafeAreaInsets();
    // const sheetRef = useRef<TrueSheet>(null);
    // const sheetRef = useRef<BottomSheetModal>(null)
    const speedSliderRef = useRef<TSliderRef>(null)
    const pitchSliderRef = useRef<TSliderRef>(null)

    const playbackService = PlaybackService.getInstance();

    const [value, setValue] = useState(0);
    const [initialSpeed, setInitialSpeed] = useMMKVNumber(INITIAL_SPEED_STORAGE_KEY, storage);
    const [rawInitialPitch, setInitialPitch] = useMMKVNumber(INITIAL_PITCH_STORAGE_KEY, storage);
    const initialPitch = (rawInitialPitch || DEFAULT_PITCH) - 0.5;
    // const initialSpeed = DEFAULT_SPEED;
    // const initialPitch = DEFAULT_PITCH

    const speedText = useSharedValue((initialSpeed || DEFAULT_SPEED).toFixed(2))
    const pitchText = useSharedValue(initialPitch.toFixed(2))

    function decreaseSpeed(){
        try {
            if (parseFloat(speedText.value) > MIN_SPEED){
                speedSliderRef.current?.decreaseValue();

            }
        } catch (error) {
            ;
        }
    }
    function increaseSpeed(){
        try {
            if (parseFloat(speedText.value) < MAX_SPEED){
                speedSliderRef.current?.increaseValue();
            }
        } catch (error) {
            ;
        }
    }
    function decreasePitch(){
        try {
            if (parseFloat(pitchText.value) > MIN_PITCH){
                pitchSliderRef.current?.decreaseValue()
            }
        } catch (error) {
            ;
        }
    }
    function increasePitch(){
        try {
            if (parseFloat(pitchText.value) < MAX_PITCH){
                pitchSliderRef.current?.increaseValue()
            }
        } catch (error) {
            ;
        }
    }
    function handleRateChange(value: number) {
        // consolo
        // setInitialSpeed(value);
        // storage.delete(INITIAL_SPEED_STORAGE_KEY)
        storage.set(INITIAL_SPEED_STORAGE_KEY, value)
        playbackService.setRate(value);
        eventEmitter.emit(EventEmitterEvents.SPEED_CHANGED);
    }
    function handlePitchChange(value: number) {
        // console.log("PITCH :", value)
        setInitialPitch(value);
        playbackService.setPitch(value);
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
            snapPoints={[(390 + Math.max(insets.bottom, 20))]}
            topComponent={TopComponent}
            backgroundColor={colors.cardBackground}
        >
            <View style={styles.container}>
                {/* <View style={styles.leftView}> */}
                <View style={styles.leftView}>
                    <Slider 
                        isVertical={true} 
                        sliderLength={250} 
                        knobSize={10} 
                        step={0.1} 
                        onValueChange={handleRateChange} 
                        maxValue={MAX_SPEED}
                        minValue={MIN_SPEED}
                        sliderTintColor={colors.activeTabIconBackground}
                        progressTintColor={colors.primaryColor}
                        text={speedText}
                        initialValue={initialSpeed}
                        ref={speedSliderRef}
                    />
                    <Text 
                        style={[
                            GeneralStyles.titleText, 
                            GeneralStyles.centerAlignedText, 
                            {width: 70}
                        ]}
                        numberOfLines={1}
                    >{t("sliders.speed_label")}</Text>
                </View>

                <View style={styles.centerView}>
                    {/* SpeedTextBox */}
                    <SliderAnimatedTextView 
                        text={speedText} 
                        onAddButtonPress={increaseSpeed} 
                        onMinusButtonPress={decreaseSpeed}
                        label={t("sliders.speed_text_view_label")}
                    /> 
                    {/* PitchTextBox */}
                    <SliderAnimatedTextView 
                        text={pitchText} 
                        onAddButtonPress={increasePitch} 
                        onMinusButtonPress={decreasePitch}
                        label={t("sliders.pitch_text_view_label")}
                        marginTop={Margins.l}
                    /> 
                </View>

                <View style={styles.rightView}>

                    <Slider 
                        isVertical={true} 
                        sliderLength={250} 
                        knobSize={10} 
                        step={0.1} 
                        onValueChange={handlePitchChange} 
                        maxValue={MAX_PITCH}
                        sliderTintColor={colors.activeTabIconBackground}
                        progressTintColor={colors.primaryColor}
                        text={pitchText}
                        initialValue={initialPitch}
                        textOffset={0.5}
                        ref={pitchSliderRef}
                    />
                    <Text style={[GeneralStyles.titleText, GeneralStyles.centerAlignedText, {width: 70}]}>{t("sliders.pitch_label")}</Text>
                </View>
            </View>

        </TrueBottomSheetView>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    scrollView: {
        backgroundColor: colors.cardBackground,
        // backgroundColor: "transparent",
        // backgroundColor: "#dee4e9",
    },
    container: {
        // paddingTop: 0,
        paddingHorizontal: 10,
        flexGrow: 1,
        justifyContent: "center",
        // alignItems: "center",
        width: "100%",
        height: IS_IOS? 390 : "100%",
        // height: 390,
        flexDirection: "row",
        alignSelf: "center",
        // paddingBottom: 80,
        paddingVertical: Margins.xl,
        // backgroundColor: "indigo"
        // marginVertical: "auto",
        // marginTop: -20,
        // backgroundColor: "red",
        // justifyContent: "space-between",
        // height: 400
    },
    keyboardAvoidingView: {
        flexGrow: 1 
    },
    leftView: {
        marginRight: "auto",
        justifyContent: "center",
        alignItems: "center",
        // marginVertical: "auto",
    },
    rightView: {
        marginLeft: "auto",
        alignItems: "center", 
        justifyContent: "center",
    },
    centerView: {
        marginHorizontal: "auto",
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