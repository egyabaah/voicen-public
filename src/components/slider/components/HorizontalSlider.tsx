import React from "react";
import { StyleSheet } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, { clamp, useAnimatedStyle, useSharedValue } from "react-native-reanimated";

interface HorizontalSliderProps {
  sliderLength: number;
  knobSize: number;
  onValueChange?: (value: number) => void;
}

export default function HorizontalSlider(props: HorizontalSliderProps): React.JSX.Element {
  const { sliderLength, knobSize, onValueChange } = props;

  const translateX = useSharedValue(20);
  const isSliding = useSharedValue(false);
  const offsetX = useSharedValue(0);

  const panGesture = Gesture.Pan()
    .onStart(() => {
      isSliding.value = true;
      offsetX.value = translateX.value;
    })
    .onUpdate((event) => {
      translateX.value = clamp(event.translationX + offsetX.value, 0, sliderLength);
      // if (onValueChange) onValueChange(translateX.value);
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
        translateX.value = event.x
    });

    const gestures = Gesture.Exclusive(panGesture, tapGesture);

  const animatedKnobStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
    };
  });

  const progressStyle = useAnimatedStyle(() => {
    return {
      width: translateX.value,
    };
  });

  return (
    <GestureDetector gesture={gestures}>
      <Animated.View style={[styles.slider, { width: sliderLength }]}>
        <Animated.View style={[styles.knob, { width: knobSize }]} />
        <Animated.View style={[styles.progress, progressStyle]} />
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  slider: {
    height: 50,
    backgroundColor: "gray",
    justifyContent: "flex-start",
    borderRadius: 8,
    overflow: "hidden",
  },
  progress: {
    backgroundColor: "green",
    height: "100%",
  },
  knob: {
    height: 10,
    backgroundColor: "transparent",
  },
});
