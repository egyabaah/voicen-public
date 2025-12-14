import React from "react";
import { MaterialCommunityIcons, FontAwesome6 } from "@expo/vector-icons";
import { TColorObject } from "../ui/colors";
import { ColorValue, Platform, StyleProp, TextStyle, ViewStyle } from "react-native";
import { useTheme } from "@/src/contexts/ThemeContext";

type TIconProps ={
    name: string,
    iosName?: string | undefined,
    iconColor?: number | ColorValue | undefined,
    style?: StyleProp<ViewStyle>,
    size?: number | undefined
}

type TMaterialCommunityIconProps ={
    name: keyof typeof MaterialCommunityIcons.glyphMap,
    iosName?: keyof typeof MaterialCommunityIcons.glyphMap | undefined,
    iconColor?: ColorValue,
    style?: StyleProp<TextStyle>,
    size?: number | undefined
}
export default function MaterialCommunityIcon(props: TMaterialCommunityIconProps): React.JSX.Element {
    const { colors } = useTheme();
    return (
        <MaterialCommunityIcons
            name={Platform.OS === 'ios' ? (props.iosName ? props.iosName : props.name) : props.name}
            color={props.iconColor ? props.iconColor : colors.normalIcon}
            size={props.size ? props.size : 25}
            style={[props.style]}
            // solid={props.light ? false : true}
        />
    )
}

export function FA6Icon(props: TIconProps): React.JSX.Element {
    const { colors } = useTheme();
    return (
        // <F
        <FontAwesome6
            name={Platform.OS === 'ios' ? (props.iosName ? props.iosName : props.name) : props.name}
            color={props.iconColor ? props.iconColor : colors.normalIcon}
            size={props.size ? props.size : 25}
            style={[props.style]}
            // solid={props.light ? false : true}
        />
    )
}