import React from "react";
import { StyleSheet } from "react-native";
import * as Progress from 'react-native-progress';


export default function BufferingSpinner() : React.JSX.Element {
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

const styles = StyleSheet.create({
    spinner: {
        position: 'absolute',
        zIndex: 1,  // Ensure spinner is behind the icon
        // width: "100%"
      },
    // playPressable: {
    // zIndex: 2, // Ensure the icon is in front of the spinner
    // }
    
})