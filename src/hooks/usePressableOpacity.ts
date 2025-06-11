import { useSharedValue, withTiming, useAnimatedStyle, cancelAnimation } from 'react-native-reanimated';
import { Platform } from 'react-native';

export const usePressableOpacity = (duration: number = 100) => {
    const opacityAnim = useSharedValue(1);

    const onPressInAnimation = () => {
        if (Platform.OS === 'ios') {
            opacityAnim.value = withTiming(0.25, { duration });
        }
    };

    const onPressOutAnimation = () => {
        if (Platform.OS === 'ios') {
            cancelAnimation(opacityAnim);
            opacityAnim.value = withTiming(1, { duration: 100 });
        }
    };

    const pressableAnimatedStyle = useAnimatedStyle(() => ({
        // opacity: opacityAnim.value
        opacity: opacityAnim.value,
    }), [opacityAnim]);

    return {
        onPressInAnimation,
        onPressOutAnimation,
        pressableAnimatedStyle
    };
}; 