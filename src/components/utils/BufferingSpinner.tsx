import React from "react";
import { StyleSheet } from "react-native";
import * as Progress from 'react-native-progress';
import { useThemedStyles } from "@/src/hooks/useThemedStyles";
import { TColorObject } from "../ui/colors";

export default function BufferingSpinner() : React.JSX.Element {
    const styles = useThemedStyles(makeStyles);
    return(
        <Progress.Circle 
            size={60} 
            thickness={30} 
            indeterminate={true} 
            fill="transparent" 
            color={"#245F96"} 
            style={styles.spinner} 
            borderWidth={2} 
            strokeCap="round" 
            endAngle={0.8}/>
    )
}

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    spinner: {
        position: 'absolute',
        zIndex: 1,  // Ensure spinner is behind the icon
        // width: "100%"
      },
    // playPressable: {
    // zIndex: 2, // Ensure the icon is in front of the spinner
    // }
    
})