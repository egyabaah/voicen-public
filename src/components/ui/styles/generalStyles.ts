import { StyleSheet } from "react-native";
import Colors from "../colors";
import { FontStyles } from "./styles";

const GeneralStyles = StyleSheet.create({
    titleText: {
        fontFamily: FontStyles.title.fontName,
        fontSize: FontStyles.title.fontSize,
        color: Colors.light.titleText,
    },
    subtitleText: {
        fontFamily: FontStyles.subtitle.fontName,
        fontSize: FontStyles.subtitle.fontSize,
        color: Colors.light.subtitleText,
    },
    centerAlignedText: {
        textAlign: "center",
        textAlignVertical: "center"
    }
})

export default GeneralStyles;