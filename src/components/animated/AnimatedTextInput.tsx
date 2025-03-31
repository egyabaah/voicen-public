/**
 * https://github.com/wcandillon/react-native-redash/blob/master/src/ReText.tsx
 */
import React, { useEffect } from "react";
import type { TextInputProps, TextProps as RNTextProps } from "react-native";
import { StyleSheet, TextInput } from "react-native";
import Animated, { AnimatedProps, SharedValue, useAnimatedProps } from "react-native-reanimated";

// const styles = StyleSheet.create({
//   baseStyle: {
//     color: "black",
//   },
// });
Animated.addWhitelistedNativeProps({ text: true });

interface AnimatedTextProps extends Omit<TextInputProps, "value" | "style"> {
  text: SharedValue<string>;
  style?: AnimatedProps<RNTextProps>["style"];
}

const ReAnimatedTextInput = Animated.createAnimatedComponent(TextInput);

const AnimatedTextInput = ({ style, text, ...rest }: AnimatedTextProps) => {
  // const { style, text, ...rest } = props;
  // useEffect(()=>{
  //   console.log("TEXT: ", text.value)
  // }, [text.value])
  // const animatedProps = useAnimatedProps(() => {
  //   return {
  //     text: text.value,
  //     // Here we use any because the text prop is not available in the type
  //     // eslint-disable-next-line @typescript-eslint/no-explicit-any
  //   } as any;
  // });
  // Use animatedProps to update the TextInput's value based on the animated shared value.
  const animatedProps = useAnimatedProps(() => {
    return {
      text: text.value, // Use text.value as animated prop
      value: text.value
    } as any;
  }, [text]);
  return (
    <ReAnimatedTextInput
      underlineColorAndroid="transparent"
      editable={false}
      // value={text.value}
      style={[style || undefined]}
      {...rest}
      animatedProps={animatedProps}
    />
  );
};

export default AnimatedTextInput;