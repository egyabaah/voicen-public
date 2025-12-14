import { StyleSheet } from "react-native";
import Colors from "../colors";
import { FontStyles } from "./styles";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";

type Palette = typeof Colors.light;

const makeGeneralStyles = (c: Palette) =>
    StyleSheet.create({
        titleText: {
            fontFamily: FontStyles.title.fontName,
            fontSize: FontStyles.title.fontSize,
            color: c.titleText,
        },
        subtitleText: {
            fontFamily: FontStyles.subtitle.fontName,
            fontSize: FontStyles.subtitle.fontSize,
            color: c.subtitleText,
        },
        centerAlignedText: {
            textAlign: "center",
            textAlignVertical: "center",
        },
    });

// Hook for components to get themed styles
export const useGeneralStyles = () => useThemedStyles(makeGeneralStyles);

// Factory export for callers who want to supply their own colors object
export const getGeneralStyles = makeGeneralStyles;

// Backward-compatible static export (light palette)
const GeneralStyles = makeGeneralStyles(Colors.light);
export default GeneralStyles;