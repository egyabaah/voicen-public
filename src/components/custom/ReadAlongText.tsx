import React from "react";
import { TReadAlongTextProps } from "../../types/props";
import { StyleSheet, Text } from "react-native";

export default function ReadAlongText(props: TReadAlongTextProps): React.JSX.Element {
    let beforeHighlight = "", highlight = "", afterHighlight = "";
    if (props.currentStartPosition === - 1){
        beforeHighlight = props.text;
    } else{
        // Text before highlight
        beforeHighlight = props.text.slice(0, props.currentStartPosition);
        highlight = props.text.slice(props.currentStartPosition, props.currentEndPosition + 1)
        afterHighlight = props.text.slice(props.currentEndPosition + 1)
    }

    return(
        <Text style={styles.mainText}>
            <Text>{beforeHighlight}</Text>
            <Text style={styles.highlight}>{highlight}</Text>
            <Text>{afterHighlight}</Text>
        </Text>
    )
}

const styles = StyleSheet.create({
    highlight: {
        backgroundColor: "#f528914a",
        opacity: 0.1
        
    },
    mainText: {
        backgroundColor: "green"
    }
})