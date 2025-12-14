import React, { useEffect, useState } from "react";
// import { Animated, StyleSheet } from "react-native";
import { TColorObject } from "../ui/colors";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { TRippleViewProps } from "../../types/props";
import Animated, { cancelAnimation, interpolate, useAnimatedStyle, useSharedValue, withSpring, withTiming } from "react-native-reanimated";
import { StyleSheet } from "react-native";

// export default function RippleEffectView(props: TRippleViewProps) : React.JSX.Element {
const RippleEffectView = React.memo((props: TRippleViewProps) => {
    const styles = useThemedStyles(makeStyles);
    // const [rippleViewWidth] = useState(new Animated.Value(0))
    // const [rippleViewBorderRadius] = useState(new Animated.Value(1))
    const rippleViewWidth = useSharedValue(0);
    // const 



    const handlePressIn = () => {
        // Animated.parallel([
        //     Animated.spring(rippleViewWidth, {
        //         toValue: 1,
        //         useNativeDriver: false,
        //     }),
        //     Animated.spring(rippleViewBorderRadius, {
        //         toValue: 0,
        //         useNativeDriver: false,
        //     })
        // ]).start();
        rippleViewWidth.value = withSpring(1, {
            duration: !Number.isNaN(props.duration) ? props.duration : 100
        })
        // rippleViewBorderRadius.value = withSpring(1)

    };

    const handlePressOut = () => {
        cancelAnimation(rippleViewWidth)
        rippleViewWidth.value = withTiming(0,{
            duration: 0
        });
        // rippleViewBorderRadius.value = 0;
    };

    const rippleViewAnimatedStyle = useAnimatedStyle(()=>({
        width: `${interpolate(rippleViewWidth.value, [0,1], [0, 100])}%`,
        borderRadius: interpolate(rippleViewWidth.value, [0, 1], [90, 0]),
    }), [rippleViewWidth])
    // const handlePressIn = () => {
    //     Animated.parallel([
    //         Animated.spring(rippleViewWidth, {
    //             toValue: 1,
    //             useNativeDriver: false,
    //         }),
    //         Animated.spring(rippleViewBorderRadius, {
    //             toValue: 0,
    //             useNativeDriver: false,
    //         })
    //     ]).start();

    // };

    // const handlePressOut = () => {
    //     rippleViewWidth.setValue(0);
    //     rippleViewBorderRadius.setValue(1);
    // };

    useEffect(()=>{
        if (props.isPressedIn){
            handlePressIn();
        } else {
            handlePressOut();
        }

    }, [props.isPressedIn])

    
    return (
        <Animated.View style={[
            styles.mainView,
            {
                // width:  `${interpolateWidth}%`,
                // width: interpolate(rippleViewWidth{
                //     inputRange: [0,1],
                //     outputRange: ["0%", "100%"]
                // }),
                // borderRadius: rippleViewBorderRadius.interpolate({
                //     inputRange: [0,1],
                //     outputRange: [0, 90]
                // }),

            },
            rippleViewAnimatedStyle,
            props.color ? {backgroundColor: props.color} : null
        ]}></Animated.View>
    )
})

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    mainView: {
        position: "absolute",
        // width: "100%",
        height: "100%",
        backgroundColor: colors.rippleColor,
        // opacity: 0.1,
        alignSelf: "center"
    }
})

export default RippleEffectView;