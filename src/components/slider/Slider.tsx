import React from "react";
import VerticalSlider from "./components/VerticalSlider";
import HorizontalSlider from "./components/HorizontalSlider";
import { ColorValue } from "react-native";
import { SharedValue } from "react-native-reanimated";
import { text } from "@nozbe/watermelondb/decorators";
import { TBaseSliderProps, TSliderProps, TSliderRef } from "../../types/props";

// interface SliderProps {
//   isVertical?: boolean;
//   sliderLength: number;
//   knobSize?: number;
//   onValueChange?: (value: number) => void;
//   maxValue?: number;
//   decimalPlaces?: number;
//   step?: number;
//   sliderTintColor?: ColorValue,
//   progressTintColor?: ColorValue,
//   text?: SharedValue<string>,
//   initialValue?: number,
//   ref: React.Ref<VerticalSliderRef>
// }


const Slider = React.forwardRef<TSliderRef, TBaseSliderProps>((props, ref) => {
  const { isVertical = true, sliderLength, knobSize = 10, onValueChange, maxValue, decimalPlaces, step, sliderTintColor, progressTintColor, text, initialValue, textOffset, minValue } = props;

  return (
    <>
      {isVertical ? (
        <VerticalSlider 
          sliderLength={sliderLength} 
          knobSize={knobSize} 
          onValueChange={onValueChange} 
          maxValue={maxValue} 
          minValue={minValue}
          decimalPlaces={decimalPlaces}
          step={step}
          sliderTintColor={sliderTintColor}
          progressTintColor={progressTintColor}
          text={text}
          initialValue={initialValue}
          textOffset={textOffset}
          ref={ref}
        />
      ) : (
        <HorizontalSlider sliderLength={sliderLength} knobSize={knobSize} onValueChange={onValueChange} />
      )}
    </>
  );
})

export default Slider;
