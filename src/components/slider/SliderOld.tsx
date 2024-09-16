import React from "react";
import { StyleSheet, View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, { clamp, useAnimatedStyle, useSharedValue } from "react-native-reanimated";
import VerticalSlider from "./components/VerticalSliderOld";
import HorizontalSlider from "./components/HorizontalSliderOld";

export default function Slider() : React.JSX.Element {
      const isVertical = true;
    return (
        <>
            {isVertical ? <VerticalSlider/> : <HorizontalSlider/>}
        </>

    )
}

const styles = StyleSheet.create({
    slider: {

        width: 200,
        height: 50,
        backgroundColor: "gray",
        flexDirection: "row",
    },
    progress: {
        backgroundColor: "green",
        height: "100%"
    },
    knob: {
        width: 10,
        backgroundColor: "red",
        height: "100%"
    }
})