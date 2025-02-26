import React from "react";
import { StyleSheet, View } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, { clamp, useAnimatedStyle, useDerivedValue, useSharedValue } from "react-native-reanimated";

export default function VerticalSlider() : React.JSX.Element {

    const SLIDER_WIDTH = 50;
    const SLIDER_HEIGHT = 250;
    const KNOB_WIDTH = 50;
    const KNOB_HEIGHT = 10;
    const translateY = useSharedValue(0)
    const isSliding = useSharedValue(false)
    const offsetY = useSharedValue(0); 
    function convertValue(value: number) : number {
        'worklet'; 
        
        const p = []
        let an = Math.round((value/SLIDER_HEIGHT) * 8) / 8 * SLIDER_HEIGHT
        return an;
      }
    const panGesture = Gesture.Pan()
                        .onStart((event)=>{
                            isSliding.value = true;
                            offsetY.value = translateY.value;
                        })
                        .onUpdate((event)=>{
                            // console.log(event.translationY)
                            translateY.value = clamp(
                                (event.translationY * - 1) + offsetY.value,
                                0,
                                SLIDER_HEIGHT
                            )
                            // translateY.value =translateY.value
                        })
                        .onEnd(()=>{
                            isSliding.value = false;
                            offsetY.value = 0;
                        })
    const tapGesture = Gesture.Tap()
                .numberOfTaps(1)
                .maxDuration(500)
                .maxDelay(500)
                .maxDistance(10)
                .onStart((event) => {
                    // console.log(event.y);
                    translateY.value = SLIDER_HEIGHT - event.y
                });


    const animatedKnobStyle = useAnimatedStyle(()=>{
        return {
            transform: [{ translateY: translateY.value }],
        };
    })
    const scrollTranslationStyle = useAnimatedStyle(() => {
        return { transform: [{ translateY: translateY.value }] }
      })
      
      const progressStyle = useAnimatedStyle(() => {
        return {
          height: convertValue(translateY.value) ,
        }
      })
    
      const gestures = Gesture.Exclusive(panGesture, tapGesture)

      

      // Event listeners 
      useDerivedValue(()=>{
        //   console.log("VALUE: ", Math.round((translateY.value/SLIDER_HEIGHT) * 20))
        //   console.log("VALUE: ", translateY.value, SLIDER_HEIGHT, 20)
      }, [translateY])
    return (
        // <View style={[styles.slider, {width: SLIDER_WIDTH, height: SLIDER_HEIGHT}]}>
            <GestureDetector gesture={gestures}>
                {/* <Animated.View style={[styles.knob, {width: KNOB_WIDTH, height:KNOB_HEIGHT}]}>

                </Animated.View> */}
                <Animated.View style={[styles.slider, {width: SLIDER_WIDTH, height: SLIDER_HEIGHT}]}>
                    <Animated.View style={[styles.knob, {width: KNOB_WIDTH, height:KNOB_HEIGHT}]}/>
                    <Animated.View style={[styles.progress, progressStyle]}/>
                </Animated.View>
            </GestureDetector>
        // </View>

    )
}

const styles = StyleSheet.create({
    slider: {
        width: 50,
        height: 260,
        backgroundColor: "gray",
        justifyContent: "flex-end", 
        borderRadius: 8,
        overflow: "hidden"
    },
    progress: {
        backgroundColor: "green",
        width: "100%",
        // marginTop: "auto"
    },
    knob: {
        width: 10,
        backgroundColor: "transparent",
        // backgroundColor: "yellow",
        height: "100%"
    },
    innerSlider: {height: "100%", backgroundColor: "red", justifyContent: "flex-end"},
})