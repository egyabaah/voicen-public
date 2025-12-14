import React from "react";
import { MaterialIcons } from "@expo/vector-icons";
import { TColorObject } from "../ui/colors";
import { ColorValue, Platform, StyleProp, TextStyle, ViewStyle } from "react-native";
import { useTheme } from "@/src/contexts/ThemeContext";

type TMaterialIconProps ={
    name: keyof typeof MaterialIcons.glyphMap,
    iosName?: keyof typeof MaterialIcons.glyphMap | undefined,
    iconColor?: ColorValue,
    style?: StyleProp<TextStyle>,
    size?: number | undefined
}

export default function MaterialIcon(props: TMaterialIconProps): React.JSX.Element {
    const { colors } = useTheme();
    return (
        <MaterialIcons
            name={Platform.OS === 'ios' ? (props.iosName ? props.iosName : props.name) : props.name}
            color={props.iconColor ? props.iconColor : colors.normalIcon}
            size={props.size ? props.size : 25}
            style={[props.style]}
            // solid={props.light ? false : true}
        />
    )
}