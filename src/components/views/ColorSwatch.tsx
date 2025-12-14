import React from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";
import { ColorSwatchProps } from "@/src/types/props";
import { TColorObject } from "../ui/colors";
import { useThemedStyles } from "@/src/hooks/useThemedStyles";



const ColorSwatch: React.FC<ColorSwatchProps> = ({ colors, onSelect, selectedColor }) => {
    const styles = useThemedStyles(makeStyles);
    return (
        <View style={styles.swatchContainer}>
            {Object.entries(colors).map(([colorName, colorValue]) => (
                <TouchableOpacity
                    key={`${colorName}`}
                    style={[
                        styles.swatch,
                        { backgroundColor: colorValue },
                        selectedColor === colorValue && styles.selectedSwatch
                    ]}
                    onPress={() => onSelect(colorValue)}
                    hitSlop={5}
                />
            ))}
        </View>
    );
};

const makeStyles = (colors: TColorObject) => StyleSheet.create({
    swatchContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 10,
        justifyContent: "center",
        marginTop: 10,
    },
    swatch: {
        width: 25,
        height: 25,
        borderRadius: 30,
        borderWidth: 3,
        borderColor: "transparent",
    },
    selectedSwatch: {
        borderColor: colors.primaryColor,
        borderWidth: 3,
    }
});

export default ColorSwatch;
