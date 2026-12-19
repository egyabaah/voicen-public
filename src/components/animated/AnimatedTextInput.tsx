/**
 * https://github.com/wcandillon/react-native-redash/blob/master/src/ReText.tsx
 */
import React, { useEffect } from "react";
import type { TextInputProps, TextProps as RNTextProps } from "react-native";
import { StyleSheet, TextInput } from "react-native";
import Animated, { AnimatedProps, SharedValue, useAnimatedProps } from "react-native-reanimated";

Animated.addWhitelistedNativeProps({ text: true });

interface AnimatedTextProps extends Omit<TextInputProps, "value" | "style"> {
  text: SharedValue<string>;
  style?: AnimatedProps<RNTextProps>["style"];
}

const ReAnimatedTextInput = Animated.createAnimatedComponent(TextInput);

const AnimatedTextInput = ({ style, text, ...rest }: AnimatedTextProps) => {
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
      style={[style || undefined]}
      {...rest}
      animatedProps={animatedProps}
    />
  );
};

export default AnimatedTextInput;