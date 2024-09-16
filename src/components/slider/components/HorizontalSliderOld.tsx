import React from "react";
import { StyleSheet, View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, { clamp, useAnimatedStyle, useSharedValue } from "react-native-reanimated";

export default function HorizontalSlider() : React.JSX.Element {

    const SLIDER_WIDTH = 200;
    const KNOB_WIDTH = 50;
    const translateX = useSharedValue(0)
    const isSliding = useSharedValue(false)
    const offsetX = useSharedValue(0); 
    const panGesture = Gesture.Pan()
                        .onStart((event)=>{
                            isSliding.value = true;
                            offsetX.value = translateX.value;
                        })
                        .onUpdate((event)=>{
                            translateX.value = clamp(
                                event.translationX + offsetX.value,
                                0,
                                SLIDER_WIDTH - KNOB_WIDTH
                            )
                        })
                        .onEnd(()=>{
                            isSliding.value = false;
                            offsetX.value = 0;
                        })

    const animatedKnobStyle = useAnimatedStyle(()=>{
        return {
            transform: [{ translateX: translateX.value }],
        };
    })
    const scrollTranslationStyle = useAnimatedStyle(() => {
        return { transform: [{ translateX: translateX.value }] }
      })
      
      const progressStyle = useAnimatedStyle(() => {
        return {
          width: translateX.value + 10,
        }
      })
    return (
        <View style={[styles.slider, {width: SLIDER_WIDTH}]}>
            <Animated.View style={[styles.progress, progressStyle]} />
            <GestureDetector gesture={panGesture}>
                <Animated.View style={[styles.knob, {width: KNOB_WIDTH}]}>

                </Animated.View>
            </GestureDetector>
        </View>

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