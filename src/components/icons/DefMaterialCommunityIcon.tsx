import React from "react";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import FontAwesome6 from "react-native-vector-icons/FontAwesome6";
import Colors from "../ui/colors";
import { ColorValue, Platform, StyleProp, TextStyle, ViewStyle } from "react-native";

type TIconProps ={
    name: string,
    iosName?: string | undefined,
    iconColor?: number | ColorValue | undefined,
    style?: StyleProp<ViewStyle>,
    size?: number | undefined
}

export default function MaterialCommunityIcon(props: TIconProps): React.JSX.Element {
    return (
        // <F
        <MaterialCommunityIcons
            name={Platform.OS === 'ios' ? (props.iosName ? props.iosName : props.name) : props.name}
            color={props.iconColor ? props.iconColor : Colors.general.white}
            size={props.size ? props.size : 25}
            style={[props.style]}
            // solid={props.light ? false : true}
        />
    )
}

export function FA6Icon(props: TIconProps): React.JSX.Element {
    return (
        // <F
        <FontAwesome6
            name={Platform.OS === 'ios' ? (props.iosName ? props.iosName : props.name) : props.name}
            color={props.iconColor ? props.iconColor : Colors.general.white}
            size={props.size ? props.size : 25}
            style={[props.style]}
            // solid={props.light ? false : true}
        />
    )
}