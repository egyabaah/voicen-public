import React, { forwardRef, useImperativeHandle } from "react";
import { ColorValue, StyleSheet } from "react-native";
import { Gesture, GestureDetector, gestureHandlerRootHOC, GestureHandlerRootView } from "react-native-gesture-handler";
import Animated, { clamp, runOnJS, SharedValue, useAnimatedStyle, useDerivedValue, useSharedValue } from "react-native-reanimated";
import { convertSliderValueToValue, formatSliderTranslateValue } from "./utils/utils";
import { text } from "@nozbe/watermelondb/decorators";
import { TSliderProps, TSliderRef } from "../../../types/props";


// export default function VerticalSlider<>(props: VerticalSliderProps): React.JSX.Element {
  const VerticalSlider = forwardRef<TSliderRef, TSliderProps>((props, ref) => {
  const { sliderLength, knobSize, onValueChange, maxValue, decimalPlaces, step:sliderStep, sliderTintColor, progressTintColor, text, initialValue, textOffset, minValue } = props;
  const step = sliderStep? (sliderStep / (maxValue??sliderLength)) * sliderLength : 1;
  const adjustedInitialValue = initialValue ? initialValue / (maxValue??sliderLength) * sliderLength : minValue ? minValue : 0;

  const translateY = useSharedValue(adjustedInitialValue);
  const isSliding = useSharedValue(false);
  const offsetY = useSharedValue(adjustedInitialValue);

  // Exported functions
  function increaseValue(){
    // console.log("HERE")
    // console.log("OFFSET: ", textOffset);
    translateY.value = translateY.value + step;
  }
  function decreaseValue(){
    translateY.value = translateY.value - step;
  }
  // This will expose the functions to the parent
  useImperativeHandle(ref, () => ({
    increaseValue,
    decreaseValue,
  }));

  const panGesture = Gesture.Pan()
    .blocksExternalGesture()
    .onStart(() => {
      isSliding.value = true;
      offsetY.value = translateY.value;
    })
    .onUpdate((event) => {
      translateY.value = clamp(event.translationY * -1 + offsetY.value, 0, sliderLength);
      translateY.value = formatSliderTranslateValue(translateY.value, minValue??0, maxValue??sliderLength, sliderLength, decimalPlaces, step);
    //   if (onValueChange) onValueChange(translateY.value);
    })
    .onEnd(() => {
      isSliding.value = false;
    });
    const tapGesture = Gesture.Tap()
    .numberOfTaps(1)
    .maxDuration(500)
    .maxDelay(500)
    .maxDistance(10)
    .onStart((event) => {
        // console.log(event.y);
        translateY.value = sliderLength - event.y
        translateY.value = formatSliderTranslateValue(translateY.value, minValue??0, maxValue??sliderLength, sliderLength, decimalPlaces, step);
    });

    const gestures = Gesture.Exclusive(panGesture, tapGesture);

  const animatedKnobStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateY: translateY.value }],
    };
  });

  const progressStyle = useAnimatedStyle(() => {
    return {
      height: translateY.value,
    };
  });

  useDerivedValue(()=>{
    if (text){
      text.value = (convertSliderValueToValue(translateY.value, minValue??0, maxValue??sliderLength, sliderLength, step) + (textOffset || 0)).toFixed(2);
    }
    if (onValueChange && !isSliding.value) {
        let value = convertSliderValueToValue(translateY.value, minValue??0, maxValue??sliderLength, sliderLength, step) + (textOffset || 0);
        runOnJS(onValueChange)(value)
    }
  }, [translateY])
  

  

  return (
    <GestureHandlerRootView style={{}}>

      <GestureDetector gesture={gestures}>
        <Animated.View style={[styles.slider, { height: sliderLength, backgroundColor: sliderTintColor ?? "gray" }]}>
          <Animated.View style={[styles.knob, { height: knobSize }]} />
          <Animated.View style={[styles.progress, progressStyle, { backgroundColor: progressTintColor ?? "green" }]} />
        </Animated.View>
      </GestureDetector>
    </GestureHandlerRootView>
  );
})

const styles = StyleSheet.create({
  slider: {
    width: 50,
    backgroundColor: "gray",
    justifyContent: "flex-end",
    borderRadius: 8,
    overflow: "hidden",
  },
  progress: {
    backgroundColor: "green",
    width: "100%",
  },
  knob: {
    width: 10,
    backgroundColor: "transparent",
  },
});

// const VerticalSlider = gestureHandlerRootHOC(VerticalSliderBase);

// Wrap the base component with gestureHandlerRootHOC and forward the ref
// const VerticalSlider = gestureHandlerRootHOC<TSliderProps & React.RefAttributes<TSliderRef>>(
//   forwardRef<TSliderRef, TSliderProps>((props, ref) => (
//     <VerticalSliderBase {...props} ref={ref} />
//   ))
// );
export default VerticalSlider;
