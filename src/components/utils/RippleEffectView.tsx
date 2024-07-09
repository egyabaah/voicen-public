import React, { useEffect, useState } from "react";
import { Animated, StyleSheet } from "react-native";
import Colors from "../ui/colors";

type TRippleViewProps = {
    isPressedIn: boolean,
}


export default function RippleEffectView(props: TRippleViewProps) : React.JSX.Element {
    const [rippleViewWidth] = useState(new Animated.Value(0))
    const [rippleViewBorderRadius] = useState(new Animated.Value(1))


    const handlePressIn = () => {
        Animated.parallel([
            Animated.spring(rippleViewWidth, {
                toValue: 1,
                useNativeDriver: false,
            }),
            Animated.spring(rippleViewBorderRadius, {
                toValue: 0,
                useNativeDriver: false,
            })
        ]).start();

    };

    const handlePressOut = () => {
        rippleViewWidth.setValue(0);
        rippleViewBorderRadius.setValue(1);
    };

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
                width: rippleViewWidth.interpolate({
                    inputRange: [0,1],
                    outputRange: ["0%", "100%"]
                }),
                borderRadius: rippleViewBorderRadius.interpolate({
                    inputRange: [0,1],
                    outputRange: [0, 90]
                }),

            }
        ]}></Animated.View>
    )
}

const styles = StyleSheet.create({
    mainView: {
        position: "absolute",
        // width: "100%",
        height: "100%",
        backgroundColor: Colors.general.rippleColor,
        // opacity: 0.1,
        alignSelf: "center"
    }
})